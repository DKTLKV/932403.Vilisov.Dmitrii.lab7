const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'comments.db');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS comments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      post_id INTEGER,
      author TEXT,
      content TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
});

function getComments(postId, callback) {
  let sql = 'SELECT * FROM comments';
  const params = [];

  if (postId) {
    sql += ' WHERE post_id = ?';
    params.push(postId);
  }

  sql += ' ORDER BY created_at DESC';

  db.all(sql, params, callback);
}

function createComment({ post_id, author, content }, callback) {
  const sql = `
    INSERT INTO comments (post_id, author, content)
    VALUES (?, ?, ?)
  `;
  db.run(sql, [post_id, author, content], function (err) {
    if (err) return callback(err);
    // Возвращаем созданную запись
    db.get('SELECT * FROM comments WHERE id = ?', [this.lastID], callback);
  });
}

function deleteComment(id, callback) {
  db.run('DELETE FROM comments WHERE id = ?', [id], function (err) {
    if (err) return callback(err);
    callback(null, this.changes);
  });
}

module.exports = {
  db,
  getComments,
  createComment,
  deleteComment
};