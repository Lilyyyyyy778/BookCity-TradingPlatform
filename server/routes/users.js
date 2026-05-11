const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const User = require('../models/user');

// 所有用户信息接口都需要登录
router.use(authenticate);

// 获取当前用户信息
router.get('/me', async (req, res) => {
  try {
    const user = await User.getById(req.userId);
    if (!user) {
      return res.status(404).json({ error: '用户不存在' });
    }
    res.json(user);
  } catch (err) {
    console.error('获取用户信息失败:', err);
    res.status(500).json({ error: '服务器内部错误' });
  }
});

// 更新当前用户资料
router.put('/me', async (req, res) => {
  try {
    const profileData = (({ full_name, avatar_url, phone, address }) => ({
      full_name,
      avatar_url,
      phone,
      address,
    }))(req.body || {});

    const user = await User.updateProfile(req.userId, profileData);
    res.json(user);
  } catch (err) {
    console.error('更新用户信息失败:', err);
    res.status(500).json({ error: '服务器内部错误' });
  }
});

module.exports = router;

