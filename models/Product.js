const pool = require('../config/database');

class Product {
  static async getAll(filters = {}) {
    let query = 'SELECT p.*, c.name as category_name, c.slug as category_slug FROM products p LEFT JOIN categories c ON p.category_id = c.id WHERE p.status = "active"';
    const params = [];

    if (filters.category_id) {
      query += ' AND p.category_id = ?';
      params.push(filters.category_id);
    }

    if (filters.search) {
      query += ' AND (p.name LIKE ? OR p.description LIKE ?)';
      const searchTerm = `%${filters.search}%`;
      params.push(searchTerm, searchTerm);
    }

    query += ' ORDER BY p.created_at DESC';

    if (filters.limit) {
      query += ' LIMIT ?';
      params.push(parseInt(filters.limit));
    }

    if (filters.offset) {
      query += ' OFFSET ?';
      params.push(parseInt(filters.offset));
    }

    const [rows] = await pool.execute(query, params);
    return rows;
  }

  static async getById(id) {
    const [rows] = await pool.execute(
      `SELECT p.*, c.name as category_name, c.slug as category_slug 
       FROM products p 
       LEFT JOIN categories c ON p.category_id = c.id 
       WHERE p.id = ? AND p.status = "active"`,
      [id]
    );
    if (rows[0]) {
      rows[0].variants = await this.getVariants(id);
    }
    return rows[0];
  }

  static async getById(id) {
  const [rows] = await pool.execute(
    `SELECT 
        p.*,
        c.name as category_name,
        c.slug as category_slug,
        AVG(r.rating) as averageRating
     FROM products p
     LEFT JOIN categories c ON p.category_id = c.id
     LEFT JOIN reviews r ON r.product_id = p.id
     WHERE p.id = ? 
       AND p.status = "active"
       AND p.deleted_at IS NULL
     GROUP BY p.id`,
    [id]
  );

  if (!rows.length) return null;

  const product = rows[0];

  // variants
  product.variants = await this.getVariants(id);

  // reviews list
  const [reviews] = await pool.execute(
    `SELECT r.*, u.name as user_name
     FROM reviews r
     JOIN users u ON r.user_id = u.id
     WHERE r.product_id = ?`,
    [id]
  );

  product.reviews = reviews;

  return product;
}

  static async getBySlug(slug) {
    const [rows] = await pool.execute(
      `SELECT p.*, c.name as category_name, c.slug as category_slug 
       FROM products p 
       LEFT JOIN categories c ON p.category_id = c.id 
       WHERE p.slug = ? AND p.status = "active"`,
      [slug]
    );
    if (rows[0]) {
      rows[0].variants = await this.getVariants(rows[0].id);
    }
    return rows[0];
  }

  static async getBestsellers(limit = 10) {
    const [rows] = await pool.execute(
      `SELECT p.*, c.name as category_name 
       FROM products p 
       LEFT JOIN categories c ON p.category_id = c.id 
       WHERE p.is_bestseller = TRUE AND p.status = "active" 
       ORDER BY p.rating DESC, p.total_reviews DESC 
       LIMIT ?`,
      [limit]
    );
    return rows;
  }

  //getTop10Sold

  static async getTop10Sold(limit = 10) {
    const [rows] = await pool.execute(
      `SELECT p.*, c.name as category_name 
       FROM products p 
       LEFT JOIN categories c ON p.category_id = c.id 
       WHERE p.status = "active" 
       ORDER BY p.sold DESC 
       LIMIT ?`,
      [limit]
    );
    return rows;
  }

  static async getNewArrivals(limit = 10) {
    const [rows] = await pool.execute(
      `SELECT p.*, c.name as category_name 
       FROM products p 
       LEFT JOIN categories c ON p.category_id = c.id 
       WHERE p.is_new = TRUE AND p.status = "active" 
       ORDER BY p.created_at DESC 
       LIMIT ?`,
      [limit]
    );
    return rows;
  }

  static async getPromotions(limit = 10) {
    const [rows] = await pool.execute(
      `SELECT p.*, c.name as category_name 
       FROM products p 
       LEFT JOIN categories c ON p.category_id = c.id 
       WHERE p.is_promotion = TRUE AND p.status = "active" 
       ORDER BY p.promotion_percent DESC 
       LIMIT ?`,
      [limit]
    );
    return rows;
  }

  static async create(data) {
    const {
      category_id, name, slug, description, price, sale_price,
      images, stock, is_new, is_bestseller, is_promotion, promotion_percent,
      variants
    } = data;

    const [result] = await pool.execute(
      `INSERT INTO products 
       (category_id, name, slug, description, price, sale_price, images, stock, 
        is_new, is_bestseller, is_promotion, promotion_percent) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        category_id, name, slug, description || null, price,
        sale_price || null, JSON.stringify(images || []), stock || 0,
        is_new || false, is_bestseller || false, is_promotion || false,
        promotion_percent || 0
      ]
    );

    const productId = result.insertId;

    // Create variants if provided
    if (variants && Array.isArray(variants) && variants.length > 0) {
      await this.createVariants(productId, variants);
    }

    return this.getById(productId);
  }

  static async update(id, data) {
    const fields = [];
    const values = [];
    const variants = data.variants;

    Object.keys(data).forEach(key => {
      if (data[key] !== undefined && key !== 'variants') {
        if (key === 'images') {
          fields.push('images = ?');
          values.push(JSON.stringify(data[key]));
        } else {
          fields.push(`${key} = ?`);
          values.push(data[key]);
        }
      }
    });

    if (fields.length > 0) {
      values.push(id);
      await pool.execute(
        `UPDATE products SET ${fields.join(', ')} WHERE id = ?`,
        values
      );
    }

    // Update variants if provided
    if (variants !== undefined) {
      // Delete existing variants
      await pool.execute('DELETE FROM product_variants WHERE product_id = ?', [id]);
      
      // Create new variants if provided
      if (Array.isArray(variants) && variants.length > 0) {
        await this.createVariants(id, variants);
      }
    }

    return this.getById(id);
  }

  static async delete(id) {
    await pool.execute('UPDATE products SET status = "inactive" WHERE id = ?', [id]);
    return true;
  }

  static async updateRating(productId) {
    const [comments] = await pool.execute(
      'SELECT AVG(rating) as avg_rating, COUNT(*) as total FROM comments WHERE product_id = ? AND status = "approved"',
      [productId]
    );

    const avgRating = comments[0].avg_rating || 0;
    const totalReviews = comments[0].total || 0;

    await pool.execute(
      'UPDATE products SET rating = ?, total_reviews = ? WHERE id = ?',
      [avgRating, totalReviews, productId]
    );
  }

  // Variant methods
  static async getVariants(productId) {
    const [rows] = await pool.execute(
      'SELECT * FROM product_variants WHERE product_id = ? ORDER BY created_at ASC',
      [productId]
    );
    return rows;
  }

  static async createVariants(productId, variants) {
    if (!Array.isArray(variants) || variants.length === 0) return;

    const values = variants.map(variant => [
      productId,
      variant.color || null,
      variant.size || null,
      variant.price,
      variant.price_sale || null,
      variant.stock || 0,
      variant.sold || 0
    ]);

    const placeholders = variants.map(() => '(?, ?, ?, ?, ?, ?, ?)').join(', ');
    const flatValues = values.flat();

    await pool.execute(
      `INSERT INTO product_variants 
       (product_id, color, size, price, price_sale, stock, sold) 
       VALUES ${placeholders}`,
      flatValues
    );
  }

  static async updateVariant(variantId, data) {
    const fields = [];
    const values = [];

    Object.keys(data).forEach(key => {
      if (data[key] !== undefined) {
        fields.push(`${key} = ?`);
        values.push(data[key]);
      }
    });

    if (fields.length === 0) return null;

    values.push(variantId);
    await pool.execute(
      `UPDATE product_variants SET ${fields.join(', ')} WHERE id = ?`,
      values
    );

    const [rows] = await pool.execute('SELECT * FROM product_variants WHERE id = ?', [variantId]);
    return rows[0];
  }

  static async deleteVariant(variantId) {
    await pool.execute('DELETE FROM product_variants WHERE id = ?', [variantId]);
    return true;
  }
}

module.exports = Product;

