const pool = require('../config/database');

class Cart {
  static async getByUserId(userId) {
    const [rows] = await pool.execute(
      `SELECT c.*, p.name as product_name, p.price, p.sale_price, p.images, 
              p.stock, p.is_promotion, p.promotion_percent
       FROM cart c
       LEFT JOIN products p ON c.product_id = p.id
       WHERE c.user_id = ? AND p.status = "active"
       ORDER BY c.created_at DESC`,
      [userId]
    );
    return rows;
  }

  static async getItem(userId, productId) {
    const [rows] = await pool.execute(
      'SELECT * FROM cart WHERE user_id = ? AND product_id = ?',
      [userId, productId]
    );
    return rows[0];
  }

  static async addItem(userId, productId, quantity = 1) {
    const existingItem = await this.getItem(userId, productId);

    if (existingItem) {
      const [result] = await pool.execute(
        'UPDATE cart SET quantity = quantity + ? WHERE user_id = ? AND product_id = ?',
        [quantity, userId, productId]
      );
      return this.getItem(userId, productId);
    } else {
      const [result] = await pool.execute(
        'INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)',
        [userId, productId, quantity]
      );
      return this.getItem(userId, productId);
    }
  }

  static async updateQuantity(userId, productId, quantity) {
    if (quantity <= 0) {
      return this.removeItem(userId, productId);
    }

    await pool.execute(
      'UPDATE cart SET quantity = ? WHERE user_id = ? AND product_id = ?',
      [quantity, userId, productId]
    );
    return this.getItem(userId, productId);
  }

  static async removeItem(userId, productId) {
    await pool.execute(
      'DELETE FROM cart WHERE user_id = ? AND product_id = ?',
      [userId, productId]
    );
    return true;
  }

  static async clearCart(userId) {
    await pool.execute('DELETE FROM cart WHERE user_id = ?', [userId]);
    return true;
  }
}

module.exports = Cart;

