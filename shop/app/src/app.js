const express = require('express');
const booksRouter = require('./routes/books.routes');
const notFound = require('./middlewares/notFound');
const error = require('./middlewares/error');
const { initDatabase } = require('./database/connection');

const app = express();

// Middleware для парсинга JSON
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    timestamp: new Date().toISOString(),
    service: 'bookstore-api',
    database: 'connected'
  });
});

// Корневой маршрут
app.get('/', (req, res) => {
  res.json({ 
    message: 'Добро пожаловать в книжный магазин! 🚀',
    version: '1.0.0',
    endpoints: {
      books: '/books',
      health: '/health'
    }
  });
});

// Инициализация базы данных при запуске
initDatabase().catch(console.error);

// Роуты книг
app.use('/books', booksRouter);

// Обработчики ошибок
app.use(notFound);
app.use(error);

module.exports = app;