const jwt = require('jsonwebtoken');
const User = require('../models/user');

// 认证中间件：验证 JWT，并在 req.user 上附加当前用户
async function authenticate(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ')
      ? authHeader.slice(7)
      : null;

    if (!token) {
      return res.status(401).json({ error: '未提供认证令牌' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.getById(decoded.userId);
    if (!user) {
      return res.status(401).json({ error: '用户不存在或已被删除' });
    }

    req.user = user;
    req.userId = user.id;
    next();
  } catch (err) {
    console.error('认证失败:', err.message);
    return res.status(401).json({ error: '认证失败或令牌无效' });
  }
}

module.exports = {
  authenticate,
};

