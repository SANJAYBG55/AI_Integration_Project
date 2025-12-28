import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { insightsAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [insights, setInsights] = useState('');
  const [recentActivity, setRecentActivity] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsRes, insightsRes, activityRes] = await Promise.all([
        insightsAPI.getStats(),
        insightsAPI.getDailyInsights(),
        insightsAPI.getRecentActivity()
      ]);

      setStats(statsRes.data.data);
      setInsights(insightsRes.data.data.insights);
      setRecentActivity(activityRes.data.data);
    } catch (error) {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Good {getGreeting()}, {user?.name}!
        </h1>
        <p className="mt-1 text-gray-600">Here's your productivity overview</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatCard
          title="Total Tasks"
          value={stats?.totalTasks || 0}
          icon="📋"
          color="blue"
        />
        <StatCard
          title="Completed"
          value={stats?.completedTasks || 0}
          icon="✅"
          color="green"
        />
        <StatCard
          title="In Progress"
          value={stats?.inProgressTasks || 0}
          icon="🔄"
          color="yellow"
        />
        <StatCard
          title="Overdue"
          value={stats?.overdueTasks || 0}
          icon="⚠️"
          color="red"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* AI Insights */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center mb-4">
            <span className="text-2xl mr-2">🤖</span>
            <h2 className="text-lg font-semibold text-gray-900">AI Daily Insights</h2>
          </div>
          <div className="bg-primary-50 rounded-lg p-4">
            <pre className="whitespace-pre-wrap text-sm text-gray-700 font-sans">
              {insights || 'No insights available yet. Create some tasks to get started!'}
            </pre>
          </div>
        </div>

        {/* Progress Overview */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Progress Overview</h2>
          <div className="space-y-4">
            <ProgressBar
              label="Completion Rate"
              value={stats?.completionRate || 0}
              color="green"
            />
            <ProgressBar
              label="High Priority Tasks"
              value={stats?.highPriorityTasks || 0}
              max={stats?.totalTasks || 1}
              color="red"
              showCount
            />
            <ProgressBar
              label="Notes Created"
              value={stats?.totalNotes || 0}
              max={Math.max(stats?.totalNotes || 1, 10)}
              color="blue"
              showCount
            />
          </div>
        </div>

        {/* Upcoming Tasks */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Upcoming Tasks</h2>
            <Link to="/tasks" className="text-sm text-primary-600 hover:text-primary-700">
              View all →
            </Link>
          </div>
          <div className="space-y-3">
            {recentActivity?.upcomingTasks?.length > 0 ? (
              recentActivity.upcomingTasks.map(task => (
                <TaskItem key={task.id} task={task} />
              ))
            ) : (
              <p className="text-gray-500 text-sm">No upcoming tasks</p>
            )}
          </div>
        </div>

        {/* Recent Notes */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Recent Notes</h2>
            <Link to="/notes" className="text-sm text-primary-600 hover:text-primary-700">
              View all →
            </Link>
          </div>
          <div className="space-y-3">
            {recentActivity?.recentNotes?.length > 0 ? (
              recentActivity.recentNotes.map(note => (
                <NoteItem key={note.id} note={note} />
              ))
            ) : (
              <p className="text-gray-500 text-sm">No notes yet</p>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          to="/tasks"
          className="btn-primary inline-flex items-center"
        >
          <span className="mr-2">+</span> New Task
        </Link>
        <Link
          to="/notes"
          className="btn-secondary inline-flex items-center"
        >
          <span className="mr-2">+</span> New Note
        </Link>
      </div>
    </div>
  );
};

// Helper Components
const StatCard = ({ title, value, icon, color }) => {
  const colorClasses = {
    blue: 'bg-blue-50 border-blue-200',
    green: 'bg-green-50 border-green-200',
    yellow: 'bg-yellow-50 border-yellow-200',
    red: 'bg-red-50 border-red-200'
  };

  return (
    <div className={`rounded-xl p-4 border ${colorClasses[color]}`}>
      <div className="flex items-center justify-between">
        <span className="text-2xl">{icon}</span>
        <span className="text-2xl font-bold text-gray-900">{value}</span>
      </div>
      <p className="mt-2 text-sm text-gray-600">{title}</p>
    </div>
  );
};

const ProgressBar = ({ label, value, max = 100, color, showCount }) => {
  const percentage = max > 0 ? Math.min((value / max) * 100, 100) : 0;
  const colorClasses = {
    green: 'bg-green-500',
    red: 'bg-red-500',
    blue: 'bg-blue-500'
  };

  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-600">{label}</span>
        <span className="font-medium">
          {showCount ? value : `${Math.round(percentage)}%`}
        </span>
      </div>
      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full ${colorClasses[color]} transition-all duration-300`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

const TaskItem = ({ task }) => {
  const priorityColors = {
    low: 'bg-green-100 text-green-800',
    medium: 'bg-yellow-100 text-yellow-800',
    high: 'bg-red-100 text-red-800'
  };

  return (
    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 truncate">{task.title}</p>
        {task.due_date && (
          <p className="text-xs text-gray-500">Due: {formatDate(task.due_date)}</p>
        )}
      </div>
      <span className={`ml-2 px-2 py-1 text-xs font-medium rounded-full ${priorityColors[task.priority]}`}>
        {task.priority}
      </span>
    </div>
  );
};

const NoteItem = ({ note }) => (
  <div className="p-3 bg-gray-50 rounded-lg">
    <p className="text-sm font-medium text-gray-900 truncate">{note.title}</p>
    <p className="text-xs text-gray-500 mt-1">
      Updated: {formatDate(note.updated_at)}
    </p>
  </div>
);

// Helper Functions
const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'morning';
  if (hour < 17) return 'afternoon';
  return 'evening';
};

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric'
  });
};

export default Dashboard;
