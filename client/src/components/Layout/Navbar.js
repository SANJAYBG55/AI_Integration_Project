import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  if (!isAuthenticated) {
    return null;
  }

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo and nav links */}
          <div className="flex items-center">
            <Link to="/dashboard" className="flex items-center">
              <span className="text-2xl font-bold text-primary-600">SmartDesk</span>
            </Link>

            <div className="hidden md:flex ml-10 space-x-4">
              <Link
                to="/dashboard"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive('/dashboard')
                    ? 'bg-primary-100 text-primary-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                Dashboard
              </Link>
              <Link
                to="/tasks"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive('/tasks')
                    ? 'bg-primary-100 text-primary-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                Tasks
              </Link>
              <Link
                to="/notes"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive('/notes')
                    ? 'bg-primary-100 text-primary-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                Notes
              </Link>
            </div>
          </div>

          {/* User menu */}
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">
              Welcome, <span className="font-medium">{user?.name}</span>
            </span>
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        <div className="md:hidden pb-3 flex space-x-2">
          <Link
            to="/dashboard"
            className={`px-3 py-2 rounded-md text-sm font-medium ${
              isActive('/dashboard')
                ? 'bg-primary-100 text-primary-700'
                : 'text-gray-600'
            }`}
          >
            Dashboard
          </Link>
          <Link
            to="/tasks"
            className={`px-3 py-2 rounded-md text-sm font-medium ${
              isActive('/tasks')
                ? 'bg-primary-100 text-primary-700'
                : 'text-gray-600'
            }`}
          >
            Tasks
          </Link>
          <Link
            to="/notes"
            className={`px-3 py-2 rounded-md text-sm font-medium ${
              isActive('/notes')
                ? 'bg-primary-100 text-primary-700'
                : 'text-gray-600'
            }`}
          >
            Notes
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
