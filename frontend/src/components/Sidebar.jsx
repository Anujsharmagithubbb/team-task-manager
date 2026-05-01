import React from 'react';
import { NavLink } from 'react-router-dom';
import { HomeIcon, FolderIcon } from '@heroicons/react/24/outline';

const navigation = [
  { name: 'Dashboard', href: '/', icon: HomeIcon },
  { name: 'Projects', href: '/projects', icon: FolderIcon },
];

const Sidebar = () => {
  return (
    <div className="flex flex-col w-64 bg-gray-900 text-white min-h-screen border-r border-gray-800">
      <div className="flex items-center justify-center h-16 border-b border-gray-800 px-4">
        <span className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
          <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center text-white font-black">
            T
          </div>
          TaskFlow
        </span>
      </div>
      <div className="flex-1 overflow-y-auto py-4">
        <nav className="px-3 space-y-1">
          {navigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              className={({ isActive }) =>
                `group flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                  isActive
                    ? 'bg-gray-800 text-white'
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                }`
              }
            >
              <item.icon className="flex-shrink-0 mr-3 h-5 w-5 text-gray-400 group-hover:text-gray-300" aria-hidden="true" />
              {item.name}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;
