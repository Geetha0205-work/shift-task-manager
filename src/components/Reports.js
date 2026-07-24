import React, { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line
} from 'recharts';
import './Reports.css';

function Reports({ completionHistory, teamMembers, tasks }) {
  const [reportType, setReportType] = useState('completion');

  // Prepare data for completion by person
  const getCompletionByPerson = () => {
    const data = {};
    teamMembers.forEach(member => {
      const memberHistory = completionHistory.filter(h => h.person === member);
      data[member] = {
        name: member,
        completed: memberHistory.filter(h => h.completedAt).length,
        delayed: memberHistory.filter(h => h.completedAt && h.completedAt.isLate).length,
        pending: memberHistory.filter(h => !h.completedAt).length
      };
    });
    return Object.values(data);
  };

  // Prepare data for on-time vs late
  const getOnTimeVsLate = () => {
    let onTime = 0;
    let late = 0;
    completionHistory.forEach(entry => {
      if (entry.completedAt) {
        if (entry.completedAt.isLate) {
          late++;
        } else {
          onTime++;
        }
      }
    });
    return [
      { name: 'On Time', value: onTime, fill: '#22c55e' },
      { name: 'Delayed', value: late, fill: '#ef4444' }
    ];
  };

  // Prepare data for shift performance
  const getShiftPerformance = () => {
    const shiftData = {};
    const shifts = ['earlyTrading', 'earlySales', 'lateTrading', 'lateSales'];
    
    shifts.forEach(shift => {
      const shiftTasks = tasks[shift] || [];
      const completed = shiftTasks.filter(t => t.completed).length;
      const total = shiftTasks.length;
      shiftData[shift] = {
        name: shift.replace(/([A-Z])/g, ' $1').trim(),
        completed,
        pending: total - completed
      };
    });
    
    return Object.values(shiftData);
  };

  // Get completion trend
  const getCompletionTrend = () => {
    const historyByDate = {};
    completionHistory.forEach(entry => {
      const date = new Date(entry.timestamp).toLocaleDateString();
      if (!historyByDate[date]) {
        historyByDate[date] = 0;
      }
      if (entry.completedAt) {
        historyByDate[date]++;
      }
    });
    
    return Object.keys(historyByDate).map(date => ({
      date,
      tasks: historyByDate[date]
    })).slice(-7); // Last 7 days
  };

  const completionData = getCompletionByPerson();
  const onTimeData = getOnTimeVsLate();
  const shiftData = getShiftPerformance();
  const trendData = getCompletionTrend();

  return (
    <div className="reports-container">
      <div className="reports-header">
        <h2>📈 Reports & Analytics</h2>
        <div className="report-type-selector">
          <button 
            className={reportType === 'completion' ? 'active' : ''}
            onClick={() => setReportType('completion')}
          >
            Completion by Person
          </button>
          <button 
            className={reportType === 'ontime' ? 'active' : ''}
            onClick={() => setReportType('ontime')}
          >
            On-Time vs Delayed
          </button>
          <button 
            className={reportType === 'shift' ? 'active' : ''}
            onClick={() => setReportType('shift')}
          >
            Shift Performance
          </button>
          <button 
            className={reportType === 'trend' ? 'active' : ''}
            onClick={() => setReportType('trend')}
          >
            Trend
          </button>
        </div>
      </div>

      <div className="report-content">
        {reportType === 'completion' && (
          <div className="report-section">
            <h3>Tasks Completed by Team Member</h3>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={completionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="completed" fill="#22c55e" name="Completed" />
                <Bar dataKey="delayed" fill="#ef4444" name="Delayed" />
                <Bar dataKey="pending" fill="#94a3b8" name="Pending" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {reportType === 'ontime' && (
          <div className="report-section">
            <h3>On-Time vs Delayed Completion</h3>
            {onTimeData[0].value + onTimeData[1].value > 0 ? (
              <ResponsiveContainer width="100%" height={400}>
                <PieChart>
                  <Pie
                    data={onTimeData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value, percent }) => `${name}: ${value} (${(percent * 100).toFixed(0)}%)`}
                    outerRadius={120}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {onTimeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="no-data">No completion data yet</p>
            )}
          </div>
        )}

        {reportType === 'shift' && (
          <div className="report-section">
            <h3>Shift Performance</h3>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={shiftData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="completed" fill="#667eea" name="Completed" />
                <Bar dataKey="pending" fill="#cbd5e1" name="Pending" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {reportType === 'trend' && (
          <div className="report-section">
            <h3>Daily Completion Trend</h3>
            {trendData.length > 0 ? (
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="tasks" 
                    stroke="#667eea" 
                    strokeWidth={2}
                    name="Tasks Completed"
                    dot={{ fill: '#667eea', r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <p className="no-data">No trend data yet</p>
            )}
          </div>
        )}
      </div>

      <div className="report-stats">
        <h3>Summary Statistics</h3>
        <div className="stats-cards">
          <div className="stat-card-small">
            <p className="stat-label">Total Tasks Completed</p>
            <p className="stat-value">{completionHistory.filter(h => h.completedAt).length}</p>
          </div>
          <div className="stat-card-small">
            <p className="stat-label">On-Time</p>
            <p className="stat-value" style={{ color: '#22c55e' }}>
              {completionHistory.filter(h => h.completedAt && !h.completedAt.isLate).length}
            </p>
          </div>
          <div className="stat-card-small">
            <p className="stat-label">Delayed</p>
            <p className="stat-value" style={{ color: '#ef4444' }}>
              {completionHistory.filter(h => h.completedAt && h.completedAt.isLate).length}
            </p>
          </div>
          <div className="stat-card-small">
            <p className="stat-label">Team Members</p>
            <p className="stat-value">{completionHistory.length > 0 ? new Set(completionHistory.map(h => h.person)).size : 0}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reports;