import React from 'react';
import './App.css';
import ProjectList from './components/ProjectList';

const API_URL = 'http://localhost:8080/api';

function App() {
    return (
        <div>
            <header className="App-header">
                <h1>🚀 TaskFlow Backend Health</h1>
            </header>

            {/* !!! ВСТАВЛЯЕМ НОВЫЙ КОМПОНЕНТ !!! */}
            <ProjectList />
            {/* ---------------------------------- */}
        </div>
    )
}

export default App;
