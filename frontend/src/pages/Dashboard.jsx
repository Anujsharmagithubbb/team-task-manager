import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { format } from 'date-fns';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await api.get('/tasks');
        setTasks(res.data.data);
      } catch (error) {
        console.error('Error fetching tasks', error);
      } finally {
        setLoading(false);
      }
    };
    fetchTasks();
  }, []);

  const stats = {
    total: tasks.length,
    todo: tasks.filter(t => t.status === 'Todo').length,
    inProgress: tasks.filter(t => t.status === 'In Progress').length,
    completed: tasks.filter(t => t.status === 'Completed').length,
    overdue: tasks.filter(t => t.status !== 'Completed' && t.dueDate && new Date(t.dueDate) < new Date()).length
  };

  const overdueTasks = tasks.filter(t => t.status !== 'Completed' && t.dueDate && new Date(t.dueDate) < new Date());

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Dashboard Overview</h1>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="text-sm font-semibold text-gray-500 mb-1">Total Tasks</div>
          <div className="text-3xl font-extrabold text-gray-900">{stats.total}</div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="text-sm font-semibold text-gray-500 mb-1">To Do</div>
          <div className="text-3xl font-extrabold text-gray-900">{stats.todo}</div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-blue-100 shadow-sm hover:shadow-md transition-shadow bg-gradient-to-br from-white to-blue-50">
          <div className="text-sm font-semibold text-blue-600 mb-1">In Progress</div>
          <div className="text-3xl font-extrabold text-blue-700">{stats.inProgress}</div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-green-100 shadow-sm hover:shadow-md transition-shadow bg-gradient-to-br from-white to-green-50">
          <div className="text-sm font-semibold text-green-600 mb-1">Completed</div>
          <div className="text-3xl font-extrabold text-green-700">{stats.completed}</div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-red-200 shadow-sm hover:shadow-md transition-shadow bg-gradient-to-br from-white to-red-50">
          <div className="text-sm font-semibold text-red-600 mb-1">Overdue</div>
          <div className="text-3xl font-extrabold text-red-700">{stats.overdue}</div>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Overdue Tasks Highlight</h2>
        {overdueTasks.length === 0 ? (
          <div className="bg-white p-12 text-center rounded-2xl border border-gray-100 border-dashed text-gray-500 font-medium shadow-sm">
            🎉 No overdue tasks. Great job staying on top of things!
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
            <ul className="divide-y divide-gray-100">
              {overdueTasks.map(task => (
                <li key={task._id} className="p-5 hover:bg-gray-50 transition-colors flex items-center justify-between group">
                  <div>
                    <p className="text-base font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">{task.title}</p>
                    <p className="text-sm text-gray-500 mt-1">Project: <span className="font-medium text-gray-700">{task.project?.name}</span></p>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-red-100 text-red-800 border border-red-200">
                      Due: {format(new Date(task.dueDate), 'MMM d, yyyy')}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
