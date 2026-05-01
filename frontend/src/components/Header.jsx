import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { ArrowRightOnRectangleIcon } from '@heroicons/react/24/outline';

const Header = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-6 sticky top-0 z-10">
      <div className="text-gray-500 font-medium text-sm">
        Welcome back, <span className="text-gray-900 font-semibold">{user?.name}</span>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100">
          <div className="w-6 h-6 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold text-xs">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <span className="text-xs font-semibold text-gray-700">{user?.role}</span>
        </div>
        <button
          onClick={logout}
          className="text-gray-400 hover:text-red-500 transition-colors p-1.5 rounded-md hover:bg-red-50"
          title="Logout"
        >
          <ArrowRightOnRectangleIcon className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
};

export default Header;
