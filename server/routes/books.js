const express = require('express');
const router = express.Router();
const Book = require('../models/book');

// 获取所有书籍
router.get('/', async (req, res) => {
  try {
    const books = await Book.getAll();
    res.json(books);
  } catch (err) {
    console.error('获取书籍列表错误:', err);
    res.status(500).json({ error: '服务器内部错误' });
  }
});

// 获取单本书籍
router.get('/:id', async (req, res) => {
  try {
    const book = await Book.getById(req.params.id);
    if (!book) {
      return res.status(404).json({ error: '书籍未找到' });
    }
    res.json(book);
  } catch (err) {
    console.error('获取书籍详情错误:', err);
    res.status(500).json({ error: '服务器内部错误' });
  }
});

// 搜索书籍
router.get('/search/:query', async (req, res) => {
  try {
    const { query } = req.params;
    const { category } = req.query;
    const books = await Book.search(query, category);
    res.json(books);
  } catch (err) {
    console.error('搜索书籍错误:', err);
    res.status(500).json({ error: '服务器内部错误' });
  }
});

// 创建新书籍
router.post('/', async (req, res) => {
  try {
    const newBook = await Book.create(req.body);
    res.status(201).json(newBook);
  } catch (err) {
    console.error('创建书籍错误:', err);
    res.status(400).json({ error: err.message });
  }
});

// 更新书籍
router.put('/:id', async (req, res) => {
  try {
    const updatedBook = await Book.update(req.params.id, req.body);
    res.json(updatedBook);
  } catch (err) {
    console.error('更新书籍错误:', err);
    res.status(400).json({ error: err.message });
  }
});

// 删除书籍（标记为已售出）
router.delete('/:id', async (req, res) => {
  try {
    await Book.delete(req.params.id);
    res.json({ message: '书籍已标记为已售出' });
  } catch (err) {
    console.error('删除书籍错误:', err);
    res.status(500).json({ error: '服务器内部错误' });
  }
});

module.exports = router;