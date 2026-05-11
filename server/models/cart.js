const db = require('../database/db');

class Cart {
  // 获取用户购物车列表，附带部分书籍信息
  static async getByUser(userId) {
    const [rows] = await db.query(
      `
      SELECT 
        ci.id,
        ci.book_id,
        ci.quantity,
        ci.added_at,
        b.title,
        b.author,
        b.price,
        b.original_price,
        b.condition,
        b.images,
        b.rating,
        b.review_count
      FROM cart_items ci
      JOIN books b ON ci.book_id = b.id
      WHERE ci.user_id = $1
      ORDER BY ci.added_at DESC
    `,
      [userId]
    );

    return rows;
  }

  // 向购物车添加商品（存在则累加数量）
  static async addItem(userId, bookId, quantity = 1) {
    await db.query(
      `
      INSERT INTO cart_items (user_id, book_id, quantity)
      VALUES ($1, $2, $3)
      ON CONFLICT (user_id, book_id)
      DO UPDATE SET 
        quantity = cart_items.quantity + EXCLUDED.quantity,
        updated_at = CURRENT_TIMESTAMP
    `,
      [userId, bookId, quantity]
    );

    return await Cart.getByUser(userId);
  }

  // 更新购物车中某本书的数量
  static async updateItem(userId, bookId, quantity) {
    await db.query(
      `
      UPDATE cart_items
      SET quantity = $3, updated_at = CURRENT_TIMESTAMP
      WHERE user_id = $1 AND book_id = $2
    `,
      [userId, bookId, quantity]
    );

    return await Cart.getByUser(userId);
  }

  // 从购物车移除某本书
  static async removeItem(userId, bookId) {
    await db.query(
      'DELETE FROM cart_items WHERE user_id = $1 AND book_id = $2',
      [userId, bookId]
    );

    return await Cart.getByUser(userId);
  }

  // 清空购物车
  static async clear(userId) {
    await db.query('DELETE FROM cart_items WHERE user_id = $1', [userId]);
  }
}

module.exports = Cart;

