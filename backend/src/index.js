// backend/src/index.js


require('dotenv').config()
const express = require('express');
const cors = require('cors');
const {Pool} = require('pg')
const {initializeDatabase} = require("./db_init");
// --- ИМПОРТ ВРЕМЕННОГО ХРАНИЛИЩА ---
const {projects, getNextProjectId} = require('./memoryDB');
const projectService = require('./services/projectService');

const app = express();
// ИСПОЛЬЗУЕМ ЗАПАСНОЕ ЗНАЧЕНИЕ 5000
const PORT = process.env.PORT || 8000;
const DATABASE_URL = process.env.DATABASE_URL;

const pool = new Pool({
    connectionString: DATABASE_URL,
})

console.log('Проверяемая строка подключения:', DATABASE_URL);

// pool.connect()
//     .then(client =>{
//         console.log('Connection to DB is successful!');
//         client.release()
//         // !!! ЗАПУСКАЕМ СОЗДАНИЕ ТАБЛИЦ !!!
//         initializeDatabase(pool);
//     })
//     .catch((err) => {
//         console.error('❌ Ошибка подключения к базе данных:', err.stack)
//     })


// --- MIDDLEWARE ---
app.use(cors());
app.use(express.json());

async function startServer() {
    try {
        // Проверяем подключение с помощью pool.query()
        // await pool.query('SELECT 1');
        // console.log('🔗 Успешное подключение к PostgresSQL!');

        // Создаем таблицы
        // await initializeDatabase(pool);

        // Запускаем сервер
        app.listen(PORT, () => {
            console.log(`🚀 Сервер запущен на порту ${PORT}`);
        });

    } catch (err) {
        // Если ошибка ETIMEDOUT или другая ошибка подключения
        console.error('❌ Ошибка при запуске сервера/подключении к БД:', err.stack);
    }
}

startServer();


// --- МАРШРУТЫ ---
// Первый тестовый роут
app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        message: 'TaskFlow backend работает!',
        timestamp: new Date().toISOString()
    });
});

// 2. GET: Получение всех проектов
app.get('/api/projects', async (req, res) => {
    try {
        const projects = await projectService.getAllProjects()
        // Возвращаем данные со статусом 200 OK
        return res.json(projects);
    } catch (err) {
        console.error('Ошибка GET /api/projects:', error);
        // Возвращаем статус 500 (Internal Server Error) при сбое
        return res.status(500).json({error: 'Ошибка сервера при получении списка проектов.'});
    }
})

// 3. POST: Создание нового проекта
app.post('/api/projects', async (req, res) => {
    const {name, color} = req.body
    const newProject = await projectService.createProject(name, color);
    return res.status(201).json(newProject);
})

// 4. GET: Получение одного проекта по ID
app.get('/api/projects/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const project = await projectService.getProjectById(id);

        if (!project) {
            return res.status(404).json({error: 'Проект не найден.'});
        }
        return res.json(project);
    } catch (err) {
        console.error('Ошибка получения проекта:', err)
        return res.status(500).json({error: 'Ошибка сервера'})
    }

})

app.put('/api/projects/:id', async (req, res) => {
    const projectId = req.params.id
    const {name, color} = req.body
    try {
        const updatedProject = await projectService.updateProject(projectId, name, color);

        if (!updatedProject) {
            res.status(404).json({error: 'Проект не найден для обновления.'});
        }

        return res.json(updatedProject);
    } catch (err) {
        console.error('Ошибка обновления проекта', err)
        return res.status(500).json({error: 'Ошибка сервера'})
    }


})

// 6. DELETE: Удаление проекта по ID
app.delete('/api/projects/:id', async (req, res) => {
    try {
        const projectId = req.params.id;

        await projectService.deleteProject(projectId);

// Статус 204 означает "Успешно, но нет содержимого для возврата"
        res.status(204).send();

    } catch (err) {
        console.error('Ошибка удаления проекта', err)
        return res.status(500).json({error: 'Ошибка сервера'})
    }

});

module.exports = {app, pool}; // Экспортируем pool, чтобы использовать его в db_init.js