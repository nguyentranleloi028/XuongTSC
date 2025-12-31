const pool = require('../config/database');

class Comment {
  static async getByProductId(productId) {
    const [rows] = await pool.execute(
      `SELECT c.*, u.name as user_name, u.email as user_email 
       FROM comments c 
       LEFT JOIN users u ON c.user_id = u.id 
       WHERE c.product_id = ? AND c.status = "approved" 
       ORDER BY c.created_at DESC`,
      [productId]
    );
    return rows;
  }

  static async getAll(filters = {}) {
    let query = `SELECT c.*, u.name as user_name, p.name as product_name 
                 FROM comments c 
                 LEFT JOIN users u ON c.user_id = u.id 
                 LEFT JOIN products p ON c.product_id = p.id 
                 WHERE 1=1`;
    const params = [];

    if (filters.product_id) {
      query += ' AND c.product_id = ?';
      params.push(filters.product_id);
    }

    if (filters.status) {
      query += ' AND c.status = ?';
      params.push(filters.status);
    }

    query += ' ORDER BY c.created_at DESC';

    if (filters.limit) {
      query += ' LIMIT ?';
      params.push(parseInt(filters.limit));
    }

    const [rows] = await pool.execute(query, params);
    return rows;
  }

  static async getById(id) {
    const [rows] = await pool.execute(
      `SELECT c.*, u.name as user_name, p.name as product_name 
       FROM comments c 
       LEFT JOIN users u ON c.user_id = u.id 
       LEFT JOIN products p ON c.product_id = p.id 
       WHERE c.id = ?`,
      [id]
    );
    return rows[0];
  }

  static async create(data) {
    const { product_id, user_id, rating, content } = data;

    const [result] = await pool.execute(
      'INSERT INTO comments (product_id, user_id, rating, content) VALUES (?, ?, ?, ?)',
      [product_id, user_id, rating, content]
    );

    // Update product rating
    const Product = require('./Product');
    await Product.updateRating(product_id);

    return this.getById(result.insertId);
  }

  static async update(id, data) {
    const fields = [];
    const values = [];

    Object.keys(data).forEach(key => {
      if (data[key] !== undefined) {
        fields.push(`${key} = ?`);
        values.push(data[key]);
      }
    });

    if (fields.length === 0) return this.getById(id);

    values.push(id);
    await pool.execute(
      `UPDATE comments SET ${fields.join(', ')} WHERE id = ?`,
      values
    );

    const comment = await this.getById(id);
    if (comment) {
      const Product = require('./Product');
      await Product.updateRating(comment.product_id);
    }

    return comment;
  }

  static async delete(id) {
    const comment = await this.getById(id);
    await pool.execute('DELETE FROM comments WHERE id = ?', [id]);

    if (comment) {
      const Product = require('./Product');
      await Product.updateRating(comment.product_id);
    }

    return true;
  }
}

module.exports = Comment;

