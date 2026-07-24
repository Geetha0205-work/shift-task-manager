import React, { useState, useEffect } from 'react';
import './TaskChecklist.css';
import { getDefaultTasks } from '../utils/taskDefaults';

function TaskChecklist({ currentUser, tasks, onTaskComplete }) {
  const [selectedShift, setSelectedShift] = useState('earlyTrading');
  const [currentTasks, setCurrentTasks] = useState([]);

  const shifts = [
    { name: 'Early Trading', type: 'earlyTrading' },
    { name: 'Early Sales', type: 'earlySales' },
    { name: 'Late Trading', type: 'lateTrading' },
    { name: 'Late Sales', type: 'lateSales' }
  ];

  useEffect(() => {
    const defaultTasks = getDefaultTasks();
    const shiftTasks = tasks[selectedShift] || defaultTasks[selectedShift];
    setCurrentTasks(shiftTasks);
  }, [selectedShift, tasks]);

  const handleToggleTask = (index) => {
    const task = currentTasks[index];
    const now = new Date();
    const dueTime = new Date(now.toDateString() + ' ' + task.dueTime);
    const isLate = now > dueTime && task.completed === false;
    
    onTaskComplete(
      selectedShift,
      index,
      !task.completed,
      { time: now.toLocaleTimeString(), date: now.toLocaleDateString(), isLate }
    );
  };

  const getTaskStatus = (task) => {
    if (!task.completed) return 'pending';
    const now = new Date();
    const dueTime = new Date(now.toDateString() + ' ' + task.dueTime);
    return now > dueTime ? 'late' : 'ontime';
  };

  const completedCount = currentTasks.filter(t => t.completed).length;
  const totalCount = currentTasks.length;

  return (
    <div className="checklist-container">
      <div className="checklist-header">
        <h2>✅ Task Checklist</h2>
        <p>Logged in as: <strong>{currentUser}</strong></p>
      </div>

      <div className="shift-selector">
        {shifts.map(shift => (
          <button
            key={shift.type}
            className={`shift-btn ${selectedShift === shift.type ? 'active' : ''}`}
            onClick={() => setSelectedShift(shift.type)}
          >
            {shift.name}
          </button>
        ))}
      </div>

      <div className="checklist-progress">
        <div className="progress-info">
          <span>{completedCount} of {totalCount} tasks completed</span>
          <div className="progress-bar-large">
            <div 
              className="progress-fill-large" 
              style={{ width: `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%` }}
            />
          </div>
        </div>
      </div>

      <div className="tasks-list">
        {currentTasks.map((task, index) => {
          const status = getTaskStatus(task);
          return (
            <div 
              key={index} 
              className={`task-item status-${status} ${task.completed ? 'completed' : ''}`}
            >
              <div className="task-checkbox">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggleTask(index)}
                  id={`task-${index}`}
                />
                <label htmlFor={`task-${index}`} />
              </div>
              <div className="task-details">
                <h4>{task.name}</h4>
                <p className="task-description">{task.description}</p>
                <div className="task-meta">
                  <span className="due-time">Due: {task.dueTime}</span>
                  {task.completed && (
                    <span className={`completion-badge ${status}`}>
                      {status === 'ontime' ? '✓ On Time' : '⚠ Late'}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {currentTasks.length === 0 && (
        <div className="empty-tasks">
          <p>No tasks for this shift yet. Tasks will be auto-loaded.</p>
        </div>
      )}
    </div>
  );
}

export default TaskChecklist;