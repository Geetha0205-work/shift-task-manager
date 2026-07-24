import React, { useState, useEffect } from 'react';
import './App.css';
import Dashboard from './components/Dashboard';
import TaskChecklist from './components/TaskChecklist';
import Reports from './components/Reports';
import { loadData, saveData } from './utils/storage';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [teamMembers] = useState([
    'Person 1', 'Person 2', 'Person 3', 'Person 4',
    'Person 5', 'Person 6', 'Person 7', 'Person 8'
  ]);
  const [currentUser, setCurrentUser] = useState('Person 1');
  const [tasks, setTasks] = useState(() => loadData('tasks') || {});
  const [completionHistory, setCompletionHistory] = useState(() => loadData('completionHistory') || []);

  useEffect(() => {
    saveData('tasks', tasks);
  }, [tasks]);

  useEffect(() => {
    saveData('completionHistory', completionHistory);
  }, [completionHistory]);

  const handleTaskComplete = (shiftType, taskIndex, completed, completedAt) => {
    setTasks(prev => ({
      ...prev,
      [shiftType]: (prev[shiftType] || []).map((task, idx) =>
        idx === taskIndex ? { ...task, completed, completedAt } : task
      )
    }));

    // Log to history
    setCompletionHistory(prev => [...prev, {
      taskIndex,
      shiftType,
      person: currentUser,
      completedAt,
      timestamp: new Date().toISOString()
    }]);
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>📋 Shift Task Manager</h1>
        <div className="header-controls">
          <select value={currentUser} onChange={(e) => setCurrentUser(e.target.value)} className="user-select">
            {teamMembers.map(member => (
              <option key={member} value={member}>{member}</option>
            ))}
          </select>
          <div className="nav-buttons">
            <button 
              className={`nav-btn ${currentView === 'dashboard' ? 'active' : ''}`}
              onClick={() => setCurrentView('dashboard')}
            >
              Dashboard
            </button>
            <button 
              className={`nav-btn ${currentView === 'checklist' ? 'active' : ''}`}
              onClick={() => setCurrentView('checklist')}
            >
              Tasks
            </button>
            <button 
              className={`nav-btn ${currentView === 'reports' ? 'active' : ''}`}
              onClick={() => setCurrentView('reports')}
            >
              Reports
            </button>
          </div>
        </div>
      </header>

      <main className="container">
        {currentView === 'dashboard' && (
          <Dashboard teamMembers={teamMembers} tasks={tasks} completionHistory={completionHistory} />
        )}
        {currentView === 'checklist' && (
          <TaskChecklist 
            currentUser={currentUser} 
            tasks={tasks}
            onTaskComplete={handleTaskComplete}
          />
        )}
        {currentView === 'reports' && (
          <Reports completionHistory={completionHistory} teamMembers={teamMembers} tasks={tasks} />
        )}
      </main>
    </div>
  );
}

export default App;