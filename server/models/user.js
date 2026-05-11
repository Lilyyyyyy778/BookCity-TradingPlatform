const db = require('../database/db');
const bcrypt = require('bcrypt');

class User {
  static async create(userData) {
    const { username, email, password } = userData;
    
    // 加密密码
    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(password, saltRounds);
    
    const [rows] = await db.query(
      `
      INSERT INTO users (username, email, password_hash) 
      VALUES ($1, $2, $3)
      RETURNING id, username, email, full_name, avatar_url, created_at
    `,
      [username, email, passwordHash]
    );
    
    return rows[0];
  }

  static async getById(id) {
    const [rows] = await db.query(
      'SELECT id, username, email, full_name, avatar_url, created_at FROM users WHERE id = $1',
      [id]
    );
    return rows[0];
  }

  static async findByEmail(email) {
    const [rows] = await db.query('SELECT * FROM users WHERE email = $1', [email]);
    return rows[0];
  }

  static async updateLastLogin(id) {
    await db.query('UPDATE users SET last_login = CURRENT_TIMESTAMP WHERE id = $1', [id]);
  }

  static async updateProfile(id, profileData) {
    const { full_name, avatar_url, phone, address } = profileData;
    
    await db.query(
      `
      UPDATE users 
      SET full_name = $1, avatar_url = $2, phone = $3, address = $4 
      WHERE id = $5
    `,
      [full_name, avatar_url, phone, address, id]
    );
    
    return await User.getById(id);
  }
}

module.exports = User;