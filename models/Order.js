const pool = require('../config/database');

class Order {
  static async getAll(filters = {}) {
    let query = `SELECT o.*, u.name as user_name, u.email as user_email 
                 FROM orders o 
                 LEFT JOIN users u ON o.user_id = u.id 
                 WHERE 1=1`;
    const params = [];

    if (filters.user_id) {
      query += ' AND o.user_id = ?';
      params.push(filters.user_id);
    }

    if (filters.order_status) {
      query += ' AND o.order_status = ?';
      params.push(filters.order_status);
    }

    query += ' ORDER BY o.created_at DESC';

    if (filters.limit) {
      query += ' LIMIT ?';
      params.push(parseInt(filters.limit));
    }

    const [rows] = await pool.execute(query, params);
    return rows;
  }

  static async getById(id) {
    const [rows] = await pool.execute(
      `SELECT o.*, u.name as user_name, u.email as user_email 
       FROM orders o 
       LEFT JOIN users u ON o.user_id = u.id 
       WHERE o.id = ?`,
      [id]
    );
    return rows[0];
  }

  static async getByOrderCode(orderCode) {
    const [rows] = await pool.execute(
      'SELECT * FROM orders WHERE order_code = ?',
      [orderCode]
    );
    return rows[0];
  }

  static async getOrderItems(orderId) {
    const [rows] = await pool.execute(
      'SELECT * FROM order_items WHERE order_id = ?',
      [orderId]
    );
    return rows;
  }

  static async create(data) {
    const {
      user_id, order_code, total_amount, shipping_address,
      shipping_phone, shipping_name, payment_method, notes
    } = data;

    const [result] = await pool.execute(
      `INSERT INTO orders 
       (user_id, order_code, total_amount, shipping_address, shipping_phone, 
        shipping_name, payment_method, notes) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        user_id, order_code, total_amount, shipping_address,
        shipping_phone, shipping_name, payment_method || 'cod', notes || null
      ]
    );

    return this.getById(result.insertId);
  }

  static async addOrderItem(orderId, item) {
    const { product_id, product_name, product_price, quantity, subtotal } = item;
    const [result] = await pool.execute(
      `INSERT INTO order_items 
       (order_id, product_id, product_name, product_price, quantity, subtotal) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [orderId, product_id, product_name, product_price, quantity, subtotal]
    );
    return result.insertId;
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
      `UPDATE orders SET ${fields.join(', ')} WHERE id = ?`,
      values
    );
    return this.getById(id);
  }

  static generateOrderCode() {
    return 'ORD' + Date.now() + Math.floor(Math.random() * 1000);
  }
}

module.exports = Order;

