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
    return rows[0];
  }

  static async getBySlug(slug) {
    const [rows] = await pool.execute(
      `SELECT p.*, c.name as category_name, c.slug as category_slug 
       FROM products p 
       LEFT JOIN categories c ON p.category_id = c.id 
       WHERE p.slug = ? AND p.status = "active"`,
      [slug]
    );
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
      images, stock, is_new, is_bestseller, is_promotion, promotion_percent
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
    return this.getById(result.insertId);
  }

  static async update(id, data) {
    const fields = [];
    const values = [];

    Object.keys(data).forEach(key => {
      if (data[key] !== undefined) {
        if (key === 'images') {
          fields.push('images = ?');
          values.push(JSON.stringify(data[key]));
        } else {
          fields.push(`${key} = ?`);
          values.push(data[key]);
        }
      }
    });

    if (fields.length === 0) return this.getById(id);

    values.push(id);
    await pool.execute(
      `UPDATE products SET ${fields.join(', ')} WHERE id = ?`,
      values
    );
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
}

module.exports = Product;

