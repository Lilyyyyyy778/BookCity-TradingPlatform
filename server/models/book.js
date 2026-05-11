const db = require('../database/db');

class Book {
  static async getAll() {
    const [rows] = await db.query(`
      SELECT b.*, c.name as category_name, u.username as seller_name
      FROM books b
      LEFT JOIN categories c ON b.category_id = c.id
      LEFT JOIN users u ON b.seller_id = u.id
      WHERE b.is_sold = false
      ORDER BY b.created_at DESC
    `);
    return rows;
  }

  static async getById(id) {
    const [rows] = await db.query(`
      SELECT b.*, c.name as category_name, u.username as seller_name, u.email as seller_email
      FROM books b
      LEFT JOIN categories c ON b.category_id = c.id
      LEFT JOIN users u ON b.seller_id = u.id
      WHERE b.id = $1
    `, [id]);
    return rows[0];
  }

  static async create(bookData) {
    const {
      title, author, description, isbn, publisher, publish_date, pages, language,
      condition, price, original_price, category_id, seller_id, stock_quantity, images
    } = bookData;
    
    const [rows] = await db.query(`
      INSERT INTO books (
        title, author, description, isbn, publisher, publish_date, pages, language,
        condition, price, original_price, category_id, seller_id, stock_quantity, images
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)
      RETURNING *
    `, [
      title, author, description, isbn, publisher, publish_date, pages, language,
      condition, price, original_price, category_id, seller_id, stock_quantity,
      images || []
    ]);
    
    return rows[0];
  }

  static async update(id, bookData) {
    const entries = Object.entries(bookData);
    if (entries.length === 0) {
      return await Book.getById(id);
    }

    const setClauses = entries.map(([key], index) => `${key} = $${index + 1}`).join(', ');
    const values = entries.map(([, value]) => value);
    
    await db.query(
      `UPDATE books SET ${setClauses} WHERE id = $${entries.length + 1}`,
      [...values, id]
    );
    return await Book.getById(id);
  }

  static async delete(id) {
    await db.query('UPDATE books SET is_sold = true WHERE id = $1', [id]);
  }

  static async search(query, categoryId = null) {
    let sql = `
      SELECT b.*, c.name as category_name, u.username as seller_name
      FROM books b
      LEFT JOIN categories c ON b.category_id = c.id
      LEFT JOIN users u ON b.seller_id = u.id
      WHERE b.is_sold = false AND (
        b.title ILIKE $1 OR b.author ILIKE $2 OR b.description ILIKE $3
      )
    `;
    
    let params = [`%${query}%`, `%${query}%`, `%${query}%`];
    
    if (categoryId) {
      sql += ' AND b.category_id = $4';
      params.push(categoryId);
    }
    
    sql += ' ORDER BY b.created_at DESC';
    
    const [rows] = await db.query(sql, params);
    return rows;
  }
}

module.exports = Book;