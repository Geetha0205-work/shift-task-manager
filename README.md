# Shift Task Manager

A modern, responsive web application for managing shift-based tasks with team collaboration and analytics.

## Features

✅ **Shift Management**
- 4 shift types: Early Trading, Early Sales, Late Trading, Late Sales
- Predefined tasks for each shift with due times
- Team member rotation tracking

✅ **Task Checklist**
- Mark tasks complete/incomplete
- Track completion time
- Automatic detection of late completions
- Progress tracking per shift

✅ **Analytics & Reporting**
- Bar charts showing task completion by team member
- On-time vs delayed completion tracking
- Shift performance metrics
- Daily completion trends
- Pie charts for completion ratio

✅ **Team Features**
- Support for 8 team members
- User selector
- Activity history tracking
- Team performance dashboard

## Tech Stack

- **Frontend:** React 18
- **Charts:** Recharts
- **Styling:** CSS3
- **Storage:** Browser LocalStorage
- **Deployment:** GitHub Pages

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/Geetha0205-work/shift-task-manager.git
cd shift-task-manager
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

## Usage

### Dashboard
View overview of all shifts, team performance, and recent activity.

### Tasks
1. Select your shift
2. Mark tasks complete as you finish them
3. System automatically tracks if tasks are completed on-time or late

### Reports
View analytics including:
- Completion rates by team member
- On-time vs delayed metrics
- Shift performance comparison
- Completion trends over time

## Deployment

Deploy to GitHub Pages:

```bash
npm run deploy
```

Your app will be available at: `https://Geetha0205-work.github.io/shift-task-manager`

## Data Storage

All data is stored locally in the browser using LocalStorage:
- Tasks and completion status
- Completion history and timestamps
- No backend server required

## Customization

### Add/Edit Tasks
Edit `src/utils/taskDefaults.js` to customize tasks for each shift:

```javascript
name: 'Task Name',
description: 'Task Description',
dueTime: 'HH:MM',
completed: false
```

### Change Team Members
Edit the `teamMembers` array in `src/App.js`

### Customize Shifts
Edit the `shifts` array in components to add or modify shift schedules

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

## Support

For issues or feature requests, please create a GitHub issue.
