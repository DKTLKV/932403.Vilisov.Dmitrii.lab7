const express = require('express');
const router = express.Router();
const { getComments, createComment, deleteComment } = require('../db');

router.get('/', (req, res) => {
  const postId = req.query.post_id || null;

  getComments(postId, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Ошибка базы данных' });
    }
    res.json(rows);
  });
});

router.post('/', (req, res) => {
  const { post_id, author, content } = req.body;

  if (!content || content.trim() === '') {
    return res.status(400).json({ error: 'content не может быть пустым' });
  }

  createComment({ post_id, author, content }, (err, comment) => {
    if (err) {
      return res.status(500).json({ error: 'Ошибка при создании комментария' });
    }
    res.status(201).json(comment);
  });
});

router.delete('/:id', (req, res) => {
  const id = req.params.id;

  deleteComment(id, (err, changes) => {
    if (err) {
      return res.status(500).json({ error: 'Ошибка при удалении' });
    }
    if (changes === 0) {
      return res.status(404).json({ error: 'Комментарий не найден' });
    }
    res.json({ message: 'Комментарий удалён' });
  });
});

module.exports = router;