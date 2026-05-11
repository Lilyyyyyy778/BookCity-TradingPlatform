const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const Cart = require('../models/cart');

// 所有购物车接口都需要登录
router.use(authenticate);

// 获取当前用户购物车
router.get('/', async (req, res) => {
  try {
    const items = await Cart.getByUser(req.userId);
    res.json(items);
  } catch (err) {
    console.error('获取购物车失败:', err);
    res.status(500).json({ error: '服务器内部错误' });
  }
});

// 添加商品到购物车
router.post('/', async (req, res) => {
  try {
    const { bookId, quantity = 1 } = req.body;
    if (!bookId) {
      return res.status(400).json({ error: '缺少书籍ID' });
    }

    const items = await Cart.addItem(req.userId, bookId, Number(quantity) || 1);
    res.status(201).json(items);
  } catch (err) {
    console.error('添加购物车失败:', err);
    res.status(500).json({ error: '服务器内部错误' });
  }
});

// 更新购物车中某本书的数量
router.put('/:bookId', async (req, res) => {
  try {
    const { bookId } = req.params;
    const { quantity } = req.body;

    if (!quantity || quantity <= 0) {
      return res.status(400).json({ error: '数量必须大于0' });
    }

    const items = await Cart.updateItem(
      req.userId,
      bookId,
      Number(quantity)
    );
    res.json(items);
  } catch (err) {
    console.error('更新购物车失败:', err);
    res.status(500).json({ error: '服务器内部错误' });
  }
});

// 从购物车移除某本书
router.delete('/:bookId', async (req, res) => {
  try {
    const { bookId } = req.params;
    const items = await Cart.removeItem(req.userId, bookId);
    res.json(items);
  } catch (err) {
    console.error('删除购物车商品失败:', err);
    res.status(500).json({ error: '服务器内部错误' });
  }
});

module.exports = router;

