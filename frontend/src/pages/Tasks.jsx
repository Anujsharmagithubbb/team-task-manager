import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { PlusIcon, ArrowLeftIcon } from '@heroicons/react/24/outline';
import { format } from 'date-fns';

const Tasks = () => {
  const { projectId } = useParams();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { user } = useContext(AuthContext);

  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('Todo');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState('');

  const fetchData = async () => {
    try {
      const [projectRes, tasksRes] = await Promise.all([
        api.get(`/projects/${projectId}`),
        api.get(`/projects/${projectId}/tasks`)
      ]);
      setProject(projectRes.data.data);
      setTasks(tasksRes.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [projectId]);

  const handleCreateTask = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post(`/projects/${projectId}/tasks`, {
        title,
        description,
        status,
        dueDate: dueDate || undefined
      });
      setIsModalOpen(false);
      setTitle('');
      setDescription('');
      setStatus('Todo');
      setDueDate('');
      fetchData(); // Refresh tasks
    } catch (err) {
      setError(err.response?.data?.message || 'Error creating task');
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await api.put(`/tasks/${taskId}`, { status: newStatus });
      setTasks(tasks.map(t => t._id === taskId ? { ...t, status: newStatus } : t));
    } catch (err) {
      console.error('Error updating status', err);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!project) return <div>Project not found</div>;

  // Group tasks by status
  const todoTasks = tasks.filter(t => t.status === 'Todo');
  const inProgressTasks = tasks.filter(t => t.status === 'In Progress');
  const completedTasks = tasks.filter(t => t.status === 'Completed');

  const TaskColumn = ({ columnTitle, tasks, statusColor }) => (
    <div className="bg-gray-100/50 rounded-2xl p-4 min-h-[500px]">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-gray-900">{columnTitle}</h3>
        <span className="bg-gray-200 text-gray-700 text-xs font-bold px-2 py-1 rounded-full">
          {tasks.length}
        </span>
      </div>
      <div className="space-y-3">
        {tasks.map(task => (
          <div key={task._id} className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow group">
            <h4 className="font-bold text-gray-900 mb-1">{task.title}</h4>
            <p className="text-sm text-gray-500 mb-3">{task.description}</p>
            <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-50">
              <select
                value={task.status}
                onChange={(e) => handleStatusChange(task._id, e.target.value)}
                className={`text-xs font-bold rounded-full px-2 py-1 border-none focus:ring-0 cursor-pointer outline-none ${statusColor}`}
              >
                <option value="Todo" className="text-gray-900 bg-white">To Do</option>
                <option value="In Progress" className="text-gray-900 bg-white">In Progress</option>
                <option value="Completed" className="text-gray-900 bg-white">Completed</option>
              </select>
              {task.dueDate && (
                <span className={`text-xs font-medium ${new Date(task.dueDate) < new Date() && task.status !== 'Completed' ? 'text-red-600 font-bold' : 'text-gray-500'}`}>
                  {format(new Date(task.dueDate), 'MMM d')}
                </span>
              )}
            </div>
          </div>
        ))}
        {tasks.length === 0 && (
          <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 text-center text-sm text-gray-500">
            No tasks
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <Link to="/projects" className="p-2 text-gray-400 hover:text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors w-10 flex items-center justify-center">
          <ArrowLeftIcon className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">{project.name}</h1>
          <p className="text-sm text-gray-500">{project.description}</p>
        </div>
        <div className="sm:ml-auto">
          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none transition-colors"
          >
            <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
            Add Task
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 overflow-x-auto pb-4">
        <TaskColumn columnTitle="To Do" tasks={todoTasks} statusColor="bg-gray-100 text-gray-700" />
        <TaskColumn columnTitle="In Progress" tasks={inProgressTasks} statusColor="bg-blue-100 text-blue-700" />
        <TaskColumn columnTitle="Completed" tasks={completedTasks} statusColor="bg-green-100 text-green-700" />
      </div>

      {/* Create Task Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-x-hidden overflow-y-auto outline-none focus:outline-none px-4">
          <div className="fixed inset-0 bg-gray-900 bg-opacity-50 backdrop-blur-sm transition-opacity" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative w-full max-w-md mx-auto my-6 bg-white rounded-2xl shadow-xl z-50 transform transition-all">
            <div className="flex flex-col w-full outline-none focus:outline-none p-6">
              <div className="flex items-start justify-between border-b border-gray-100 pb-4 mb-4">
                <h3 className="text-xl font-bold text-gray-900">Add New Task</h3>
                <button
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                  onClick={() => setIsModalOpen(false)}
                >
                  <span className="text-2xl leading-none">&times;</span>
                </button>
              </div>
              <form onSubmit={handleCreateTask}>
                {error && (
                  <div className="mb-4 bg-red-50 border-l-4 border-red-400 p-3 rounded text-sm text-red-700">
                    {error}
                  </div>
                )}
                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Task Title</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500 sm:text-sm outline-none"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea
                      required
                      rows="2"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500 sm:text-sm outline-none resize-none"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                    ></textarea>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                      <select
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500 sm:text-sm outline-none bg-white"
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                      >
                        <option value="Todo">To Do</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
                      <input
                        type="date"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500 sm:text-sm outline-none text-gray-500"
                        value={dueDate}
                        onChange={(e) => setDueDate(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
                  <button
                    type="button"
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    onClick={() => setIsModalOpen(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-medium text-white bg-primary-600 border border-transparent rounded-lg hover:bg-primary-700 shadow-sm transition-colors"
                  >
                    Create Task
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tasks;
