
import React from 'react';
import axios from 'axios';
import './App.css';

const API_URL = 'http://localhost:8080/api';

function App() {
    const [healthStatus, setHealthStatus] = React.useState<string>('Проверяем...');

    const checkBackend = async () => {
        try {
            const response = await axios.get(`${API_URL}/health`);
            setHealthStatus(`✅ Backend работает: ${response.data.message}`);
        } catch (error) {
            setHealthStatus('❌ Backend недоступен');
        }
    };

    React.useEffect(() => {
        checkBackend();
    }, []);

    return (
        <div className="App">
            <header className="App-header">
                <h1>🚀 TaskFlow</h1>
                <p>Платформа управления задачами</p>
                <div>
                    <p>{healthStatus}</p>
                    <button onClick={checkBackend}>Проверить подключение</button>
                </div>
            </header>
        </div>
    );
}

export default App;
