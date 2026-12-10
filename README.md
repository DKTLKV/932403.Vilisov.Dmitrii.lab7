```markdown
# Лабораторная работа №7. Работа с базой данных (SQLite) и CRUD-операции

**Вариант 6:** «Комментарии к посту» (вложенность через `post_id`)

## Описание

REST-подобный API на Node.js и Express с использованием базы данных SQLite.  
Реализованы операции создания, чтения и удаления комментариев к постам.  
Обновление (PUT) по условию варианта не реализуется.

## Возможности

- создание базы данных SQLite и таблицы `comments`;
- модульные CRUD-функции (вынесены в отдельный файл);
- маршруты:
  - `GET /api/comments` — получить все комментарии;
  - `GET /api/comments?post_id=5` — фильтр по посту;
  - `POST /api/comments` — создать комментарий;
  - `DELETE /api/comments/:id` — удалить комментарий;
- сортировка комментариев по дате (новые сверху);
- валидация: пустой `content` возвращает ошибку 400;
- несуществующий `post_id` не является ошибкой.

## Технологии

Node.js, Express, SQLite3.

## Запуск

```bash
npm install
npm start
```

После запуска в консоли появится сообщение:
```
Сервер запущен на http://localhost:3001
```

Приложение доступно по адресу: <http://localhost:3001>

## Маршруты

| Метод  | Путь                        | Описание                          |
|--------|-----------------------------|-----------------------------------|
| GET    | `/api/comments`             | Получить все комментарии          |
| GET    | `/api/comments?post_id=5`   | Получить комментарии к посту      |
| POST   | `/api/comments`             | Создать комментарий               |
| DELETE | `/api/comments/:id`         | Удалить комментарий по id         |

### POST /api/comments

Тело запроса (JSON):

```json
{
  "post_id": 1,
  "author": "Dmitry",
  "content": "My first comment"
}
```

Успешный ответ (201):

```json
{
  "id": 1,
  "post_id": 1,
  "author": "Dmitry",
  "content": "My first comment",
  "created_at": "2026-12-10 18:47:39"
}
```

Ошибка при пустом `content` (400):

```json
{
  "error": "content не может быть пустым"
}
```

### GET /api/comments

Возвращает массив комментариев, отсортированных по дате (DESC).

Пример с фильтром:

```
GET /api/comments?post_id=1
```

### DELETE /api/comments/:id

Успешный ответ:

```json
{
  "message": "Комментарий удалён"
}
```

Если комментарий не найден — статус 404.

## Как получить итоговый результат

1. Запустить сервер командой `npm start`.
2. Отправлять HTTP-запросы к API (через PowerShell, Postman, Thunder Client и т.д.).

Примеры команд для PowerShell:

**Создать комментарий:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3001/api/comments" -Method POST -ContentType "application/json" -Body '{"post_id":1,"author":"Dmitry","content":"My comment"}'
```

**Получить все комментарии:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3001/api/comments" -Method GET
```

**Получить комментарии к посту:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3001/api/comments?post_id=1" -Method GET
```

**Удалить комментарий:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3001/api/comments/1" -Method DELETE
```

## Структура проекта

```
lab7/
├── package.json
├── package-lock.json
├── server.js              # точка входа, подключение маршрутов
├── db.js                  # подключение к SQLite + CRUD-функции
├── comments.db            # файл базы данных (создаётся автоматически)
└── routes/
    └── comments.js        # Express-маршруты для /api/comments
```
```