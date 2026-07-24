export const getDefaultTasks = () => {
  return {
    earlyTrading: [
      {
        name: 'Market Opening Review',
        description: 'Review overnight market news and key levels',
        dueTime: '06:30',
        completed: false
      },
      {
        name: 'Trading System Check',
        description: 'Verify all trading systems are operational',
        dueTime: '07:00',
        completed: false
      },
      {
        name: 'Risk Assessment',
        description: 'Review daily risk parameters and limits',
        dueTime: '07:30',
        completed: false
      },
      {
        name: 'End of Session Report',
        description: 'Prepare daily trading summary',
        dueTime: '15:00',
        completed: false
      }
    ],
    earlySales: [
      {
        name: 'Client Contact',
        description: 'Reach out to key clients with market update',
        dueTime: '06:45',
        completed: false
      },
      {
        name: 'Sales Pipeline Review',
        description: 'Update and review sales opportunities',
        dueTime: '08:00',
        completed: false
      },
      {
        name: 'Quote Generation',
        description: 'Prepare quotes for pending inquiries',
        dueTime: '11:00',
        completed: false
      },
      {
        name: 'Daily Sales Report',
        description: 'Submit end of day sales metrics',
        dueTime: '15:00',
        completed: false
      }
    ],
    lateTrading: [
      {
        name: 'Afternoon Market Analysis',
        description: 'Analyze afternoon market movements',
        dueTime: '11:00',
        completed: false
      },
      {
        name: 'Position Review',
        description: 'Review and adjust open positions',
        dueTime: '14:00',
        completed: false
      },
      {
        name: 'Risk Rebalance',
        description: 'Rebalance portfolio risk as needed',
        dueTime: '17:00',
        completed: false
      },
      {
        name: 'Market Close Summary',
        description: 'Document end of day market activity',
        dueTime: '20:00',
        completed: false
      }
    ],
    lateSales: [
      {
        name: 'Afternoon Client Calls',
        description: 'Follow up with clients on daily activity',
        dueTime: '11:30',
        completed: false
      },
      {
        name: 'Order Processing',
        description: 'Process and confirm client orders',
        dueTime: '15:30',
        completed: false
      },
      {
        name: 'Proposal Follow-up',
        description: 'Follow up on pending proposals',
        dueTime: '18:00',
        completed: false
      },
      {
        name: 'Evening Report',
        description: 'Final end of day sales summary',
        dueTime: '19:45',
        completed: false
      }
    ]
  };
};