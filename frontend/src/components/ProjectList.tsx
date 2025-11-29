import React, {useEffect, useState} from "react";
import axios from "axios";


interface Project {
    id: number;
    name: string;
    color: string;
    createdAt: string;
}

const API_URL = 'http://localhost:8000/api/projects';

const ProjectList: React.FC = () => {
    // 2. Состояние: для хранения списка проектов и статуса загрузки
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    // 3. Функция получения данных
    const fetchProjects = async () => {
        try {
            const response = await axios.get(API_URL)
            setProjects(response.data);
            setError(null);
        } catch (err) {
            console.error('Ошибка получения проектов:', err)
            setError('Не удалось загрузить проекты с сервера.');
        } finally {
            setLoading(false);
        }

        // 4. useEffect: Запустить получение данных при первом рендере
        useEffect(() => {
            fetchProjects()
        }, [])

        // 5. Рендеринг (Отображение)
        if (loading) {
            return <h2>Loading...</h2>
        }

        if (error) {
            return <h2 style={{color: 'red'}}>Ошибка: {error}</h2>
        }
    }

    return (
        <div>
            <h1>Список проектов ({projects.length})</h1>
            {projects.map(project => (
                <div
                    key={project.id}
                    style={{
                    borderLeft: `5px solid ${project.color}`,
                    padding: '10px',
                    margin: '10px 0',
                    backgroundColor: '#f9f9f9'
                }}>
                    <h3>{project.name}</h3>
                    <p>ID: {project.id}</p>
                    <p>Дата создания:{new Date(project.createdAt).toLocaleDateString()}</p>
                </div>
                )
            )}
        </div>
    );
}

export default ProjectList;
