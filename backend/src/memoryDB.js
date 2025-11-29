// Переменные для автоматической генерации ID
let nextProjectId = 1;
let nextTaskId = 1;

// Временное хранилище для проектов и задач
const projects = [];
const tasks = [];

// Добавляем тестовый проект, чтобы список не был пустым
projects.push({
    id: nextProjectId++,
    name: 'Первый Проект (В Памяти)',
    color: '#3b82f6',
    createdAt: new Date(),
    updatedAt: new Date(),
});

module.exports = {
    projects,
    tasks,
    getNextProjectId: () => nextProjectId++,
    getNextTaskId: () => nextTaskId++,
};