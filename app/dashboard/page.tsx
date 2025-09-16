import React from 'react'

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white p-6">
      {/* Greeting */}
      <h1 className="text-3xl font-bold mb-6">Good morning, James!</h1>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <MetricCard title="Total Revenue" value="$143,624" />
        <MetricCard title="Invoices Created" value="12" />
        <MetricCard title="Employees Today" value="7" />
        <MetricCard title="Expenses" value="$3,287.49" />
      </div>

      {/* Client & Invoice Panel */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <MetricCard title="New Clients" value="54" />
        <MetricCard title="Invoices Overdue" value="6" />
      </div>

      {/* Revenue Graph Placeholder */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-10">
        <h2 className="text-xl font-semibold mb-2">Revenue</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Last 7 days vs prior week</p>
        <div className="h-48 bg-gray-200 dark:bg-gray-700 rounded">📈 Graph Placeholder</div>
      </div>

      {/* Recent Emails */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-10">
        <h2 className="text-xl font-semibold mb-4">Recent Emails</h2>
        <ul className="space-y-2">
          <EmailItem sender="Hannah Morgan" subject="Meeting scheduled" time="1:24 PM" />
          <EmailItem sender="Kevin Hawkins" subject="New marketing campaign" time="12:04 PM" />
          <EmailItem sender="William Jones" subject="20% increase in sales" time="9:30 AM" />
          <EmailItem sender="Tony Williams" subject="James just closed Dapper!" time="Yesterday 8:45 PM" />
        </ul>
      </div>

      {/* To-Do List */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-10">
        <h2 className="text-xl font-semibold mb-4">To-Do List</h2>
        <ul className="space-y-2">
          <TodoItem task="Send out NDA request" done />
          <TodoItem task="Review brand kit" done />
          <TodoItem task="Fill in onboarding Tony Williams" />
        </ul>
      </div>

      {/* Board Meeting Reminder */}
      <div className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 p-4 rounded-lg shadow">
        <strong>Board Meeting</strong> — Today at 3:00 PM
      </div>
    </div>
  )
}

// Reusable Components
const MetricCard = ({ title, value }) => (
  <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
    <h3 className="text-sm text-gray-500 dark:text-gray-400">{title}</h3>
    <p className="text-xl font-bold">{value}</p>
  </div>
)

const EmailItem = ({ sender, subject, time }) => (
  <li className="flex justify-between items-center">
    <div>
      <strong>{sender}</strong>: {subject}
    </div>
    <span className="text-sm text-gray-500 dark:text-gray-400">{time}</span>
  </li>
)

const TodoItem = ({ task, done }) => (
  <li className="flex items-center">
    <input type="checkbox" checked={done} readOnly className="mr-2" />
    <span className={done ? 'line-through text-gray-500' : ''}>{task}</span>
  </li>
)

export default Dashboard
