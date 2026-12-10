const express = require('express');
const commentsRouter = require('./routes/comments');

const app = express();
const PORT = 3001;

app.use(express.json());

app.use('/api/comments', commentsRouter);

app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});