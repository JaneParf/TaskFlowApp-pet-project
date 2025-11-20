// backend/src/index.js

const express = require('express');
const cors = require('cors');
require('dotenv').config(); // Загружаем переменные окружения

const app = express();
// ИСПОЛЬЗУЕМ ЗАПАСНОЕ ЗНАЧЕНИЕ 5000
const PORT = process.env.PORT || 8080;

// --- MIDDLEWARE ---
app.use(cors());
app.use(express.json());

// --- МАРШРУТЫ ---
// Первый тестовый роут
app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        message: 'TaskFlow backend работает!',
        timestamp: new Date().toISOString()
    });
});

// --- ЗАПУСК СЕРВЕРА ---
// Чистый синтаксис JavaScript
app.listen(PORT, () => {
    console.log(`🚀 Сервер запущен на порту ${PORT}`);
});
