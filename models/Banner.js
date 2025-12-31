const pool = require('../config/database');

class Banner {
  static async getAll(filters = {}) {
    let query = 'SELECT * FROM banners WHERE 1=1';
    const params = [];

    if (filters.status) {
      query += ' AND status = ?';
      params.push(filters.status);
    }

    if (filters.position) {
      query += ' AND position = ?';
      params.push(filters.position);
    }

    query += ' ORDER BY order_index ASC, created_at DESC';

    const [rows] = await pool.execute(query, params);
    return rows;
  }

  static async getActive() {
    const [rows] = await pool.execute(
      'SELECT * FROM banners WHERE status = "active" ORDER BY order_index ASC, created_at DESC'
    );
    return rows;
  }

  static async getById(id) {
    const [rows] = await pool.execute(
      'SELECT * FROM banners WHERE id = ?',
      [id]
    );
    return rows[0];
  }

  static async create(data) {
    const { title, image, link, position, order_index, status } = data;
    const [result] = await pool.execute(
      'INSERT INTO banners (title, image, link, position, order_index, status) VALUES (?, ?, ?, ?, ?, ?)',
      [title || null, image, link || null, position || 'home', order_index || 0, status || 'active']
    );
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
      `UPDATE banners SET ${fields.join(', ')} WHERE id = ?`,
      values
    );
    return this.getById(id);
  }

  static async delete(id) {
    await pool.execute('DELETE FROM banners WHERE id = ?', [id]);
    return true;
  }
}

module.exports = Banner;

