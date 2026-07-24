import React from 'react';
import './Dashboard.css';

function Dashboard({ teamMembers, tasks, completionHistory }) {
  const getShiftStats = (shiftType) => {
    const shiftTasks = tasks[shiftType] || [];
    if (shiftTasks.length === 0) return { completed: 0, total: 0, percentage: 0 };
    
    const completed = shiftTasks.filter(t => t.completed).length;
    const total = shiftTasks.length;
    const percentage = Math.round((completed / total) * 100);
    
    return { completed, total, percentage };
  };

  const getTeamStats = () => {
    const stats = {};
    teamMembers.forEach(member => {
      const memberTasks = completionHistory.filter(h => h.person === member);
      const completed = memberTasks.filter(h => h.completedAt).length;
      stats[member] = {
        completed,
        total: memberTasks.length
      };
    });
    return stats;
  };

  const shifts = [
    { name: 'Early Trading', type: 'earlyTrading', time: '06:00 - 15:15' },
    { name: 'Early Sales', type: 'earlySales', time: '06:00 - 15:15' },
    { name: 'Late Trading', type: 'lateTrading', time: '10:45 - 20:00' },
    { name: 'Late Sales', type: 'lateSales', time: '10:45 - 20:00' }
  ];

  const teamStats = getTeamStats();

  return (
    <div className="dashboard">
      <section className="dashboard-section">
        <h2>📊 Shift Overview</h2>
        <div className="stats-grid">
          {shifts.map(shift => {
            const stats = getShiftStats(shift.type);
            return (
              <div key={shift.type} className="stat-card">
                <h3>{shift.name}</h3>
                <p className="shift-time">{shift.time}</p>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${stats.percentage}%` }}
                  />
                </div>
                <p className="stat-text">{stats.completed}/{stats.total} tasks completed</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="dashboard-section">
        <h2>👥 Team Performance</h2>
        <div className="team-stats-grid">
          {teamMembers.map(member => {
            const stat = teamStats[member];
            const percentage = stat.total > 0 ? Math.round((stat.completed / stat.total) * 100) : 0;
            return (
              <div key={member} className="team-stat-card">
                <h4>{member}</h4>
                <p className="member-count">{stat.completed}/{stat.total} completed</p>
                <div className="mini-progress">
                  <div className="mini-fill" style={{ width: `${percentage}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="dashboard-section">
        <h2>📅 Recent Activity</h2>
        <div className="activity-list">
          {completionHistory.slice().reverse().slice(0, 10).map((entry, idx) => (
            <div key={idx} className="activity-item">
              <span className="activity-person">{entry.person}</span>
              <span className="activity-task">Task {entry.taskIndex + 1}</span>
              <span className="activity-shift">{entry.shiftType}</span>
              <span className="activity-time">{new Date(entry.timestamp).toLocaleTimeString()}</span>
            </div>
          ))}
          {completionHistory.length === 0 && (
            <p className="empty-state">No tasks completed yet</p>
          )}
        </div>
      </section>
    </div>
  );
}

export default Dashboard;