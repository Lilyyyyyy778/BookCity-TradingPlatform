const { Pool } = require('pg');
require('dotenv').config();

// 支持 DATABASE_URL 或单独的主机配置
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  host: process.env.DB_HOST || undefined,
  port: process.env.DB_PORT ? Number(process.env.DB_PORT) : undefined,
  user: process.env.DB_USER || undefined,
  password: process.env.DB_PASSWORD || undefined,
  database: process.env.DB_NAME || undefined,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
});

// 测试数据库连接
async function testConnection() {
  try {
    const client = await pool.connect();
    await client.query('SELECT 1');
    console.log('✅ PostgreSQL 数据库连接成功');
    client.release();
  } catch (error) {
    console.error('❌ PostgreSQL 数据库连接失败:', error.message);
  }
}

testConnection();

// 兼容旧的 mysql2 风格：返回 [rows, raw]
async function query(text, params) {
  const result = await pool.query(text, params);
  return [result.rows, result];
}

module.exports = {
  pool,
  query,
};