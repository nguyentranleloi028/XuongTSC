const pool = require('../config/database');
const bcrypt = require('bcryptjs');

class User {
  static async getAll() {
    const [rows] = await pool.execute(
      'SELECT id, name, email, phone, address, role, status, created_at FROM users ORDER BY created_at DESC'
    );
    return rows;
  }

  static async getById(id) {
    const [rows] = await pool.execute(
      'SELECT id, name, email, phone, address, role, status, created_at FROM users WHERE id = ?',
      [id]
    );
    return rows[0];
  }

  static async getByEmail(email) {
    const [rows] = await pool.execute(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );
    return rows[0];
  }

  static async create(data) {
    const { name, email, password, phone, address, role } = data;
    const hashedPassword = await bcrypt.hash(password, 10);

    const [result] = await pool.execute(
      'INSERT INTO users (name, email, password, phone, address, role) VALUES (?, ?, ?, ?, ?, ?)',
      [name, email, hashedPassword, phone || null, address || null, role || 'customer']
    );
    return this.getById(result.insertId);
  }

  static async update(id, data) {
    const fields = [];
    const values = [];

    if (data.password) {
      data.password = await bcrypt.hash(data.password, 10);
    }

    Object.keys(data).forEach(key => {
      if (data[key] !== undefined) {
        fields.push(`${key} = ?`);
        values.push(data[key]);
      }
    });

    if (fields.length === 0) return this.getById(id);

    values.push(id);
    await pool.execute(
      `UPDATE users SET ${fields.join(', ')} WHERE id = ?`,
      values
    );
    return this.getById(id);
  }

  static async delete(id) {
    await pool.execute('UPDATE users SET status = "inactive" WHERE id = ?', [id]);
    return true;
  }

  static async comparePassword(password, hashedPassword) {
    return await bcrypt.compare(password, hashedPassword);
  }
}

module.exports = User;

