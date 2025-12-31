const pool = require('../config/database');

class Category {
  static async getAll() {
    const [rows] = await pool.execute(
      'SELECT * FROM categories WHERE status = "active" ORDER BY created_at DESC'
    );
    return rows;
  }

  static async getById(id) {
    const [rows] = await pool.execute(
      'SELECT * FROM categories WHERE id = ? AND status = "active"',
      [id]
    );
    return rows[0];
  }

  static async getBySlug(slug) {
    const [rows] = await pool.execute(
      'SELECT * FROM categories WHERE slug = ? AND status = "active"',
      [slug]
    );
    return rows[0];
  }

  static async getHotCategories() {
    const [rows] = await pool.execute(
      'SELECT * FROM categories WHERE is_hot = TRUE AND status = "active" ORDER BY created_at DESC LIMIT 10'
    );
    return rows;
  }

  static async create(data) {
    const { name, slug, description, image, is_hot } = data;
    const [result] = await pool.execute(
      'INSERT INTO categories (name, slug, description, image, is_hot) VALUES (?, ?, ?, ?, ?)',
      [name, slug, description || null, image || null, is_hot || false]
    );
    return this.getById(result.insertId);
  }

  static async update(id, data) {
    const { name, slug, description, image, is_hot, status } = data;
    const fields = [];
    const values = [];

    if (name) { fields.push('name = ?'); values.push(name); }
    if (slug) { fields.push('slug = ?'); values.push(slug); }
    if (description !== undefined) { fields.push('description = ?'); values.push(description); }
    if (image !== undefined) { fields.push('image = ?'); values.push(image); }
    if (is_hot !== undefined) { fields.push('is_hot = ?'); values.push(is_hot); }
    if (status) { fields.push('status = ?'); values.push(status); }

    if (fields.length === 0) return this.getById(id);

    values.push(id);
    await pool.execute(
      `UPDATE categories SET ${fields.join(', ')} WHERE id = ?`,
      values
    );
    return this.getById(id);
  }

  static async delete(id) {
    await pool.execute('UPDATE categories SET status = "inactive" WHERE id = ?', [id]);
    return true;
  }
}

module.exports = Category;

