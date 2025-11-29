const memory = require('../memoryDB')
// const {pool} = require('../index')

async function getAllProjects() {
    //В будущем const result = await pool.query('SELECT * FROM projects')
    // return result.rows
    return memory.projects
}

async function getProjectById(id) {
    //В будущем
    // // $1 — это параметр, который защищает от SQL-инъекций
    // const result = await pool.query('SELECT * FROM projects WHERE id = $1', [id]);
    //
    // // Возвращаем первую строку, если она есть, иначе null
    // return result.rows[0] || null;
    const projectId = Number(id)
    const project = await memory.projects.find(id => id === projectId)
    return project || null
}

async function createProject(name, color) {
       //В будущем
    // const queryText = `
    //     INSERT INTO projects(name, color, created_at, updated_at)
    //     VALUES($1, $2, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
    //     RETURNING *;`; // RETURNING * возвращает созданную строку
    //
    // const result = await pool.query(queryText, [name, color]);
    // return result.rows[0]; // Возвращаем первую (и единственную) созданную строку

    const newProject = {
            id: memory.getNextProjectId(),
            name,
            color: color || '#3b82f6',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };
        memory.projects.push(newProject);
        return newProject;
}

async function updateProject(id, name, color) {
    // В будущем const queryText = `
    // UPDATE projects
    // SET name = COALESCE($1, name),
    //     color = COALESCE ($2, color),
    //     updatedAt = CURRENT_TIMESTAMP
    // WHERE id = $3
    // RETURNING *;`
    //
    // const result = await pool.query(queryText, [name, color, id])
    //
    // return result.rows[0] || null;

    const projectId = Number(id)
    const projectIndex = memory.projects.findIndex(p => p.id === projectId)

    if (projectIndex === -1) {
        // Если проект не найден
        return null;
    }

    memory.projects[projectIndex] = {
        ...memory.projects[projectIndex],
        name: name || memory.projects[projectIndex].name,
        color: color || memory.projects[projectIndex].color,
        updatedAt: new Date().toISOString(),
    }

    return memory.projects[projectIndex];
}

async function deleteProject(id) {
    // В будущем const result = await pool.query('DELETE FROM projects WHERE id = $1', [id])
    //
    // // Проверяем, была ли удалена хотя бы одна строка
    // return result.rowCount > 0;
    //
    const projectId = Number(id)
    const projectIndex = memory.projects.findIndex(p => p.id === projectId)

    if (projectIndex === -1) {
        // Если проект не найден, просто считаем, что удаление прошло "успешно"
        return true;
    }

    memory.projects.splice(projectIndex, 1)

    return true
}

module.exports = {
    getAllProjects,
    createProject,
    getProjectById, // <-- Экспорт
    updateProject,  // <-- Экспорт
    deleteProject,  // <-- Экспорт
};



