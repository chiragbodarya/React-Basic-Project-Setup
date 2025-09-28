import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar: React.FC = () => {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <aside className="bg-surface/95 backdrop-blur-md border-r border-border text-primary w-64 min-h-screen p-6 shadow-theme">
      <div className="mb-8">
        <h2 className="text-xl font-bold text-accent">Navigation</h2>
      </div>
      <nav className="space-y-3">
        <Link
          to="/dashboard"
          className={`block px-4 py-3 rounded-lg transition-all duration-200 ${
            isActive('/dashboard') 
              ? 'bg-accent text-secondary shadow-lg' 
              : 'text-muted hover:bg-primary/10 hover:text-primary'
          }`}
        >
          <span className="flex items-center">
            <span className="mr-3">📊</span>
            Dashboard
          </span>
        </Link>
        <Link
          to="/about"
          className={`block px-4 py-3 rounded-lg transition-all duration-200 ${
            isActive('/about') 
              ? 'bg-accent text-secondary shadow-lg' 
              : 'text-muted hover:bg-primary/10 hover:text-primary'
          }`}
        >
          <span className="flex items-center">
            <span className="mr-3">ℹ️</span>
            About
          </span>
        </Link>
        <Link
          to="/contact"
          className={`block px-4 py-3 rounded-lg transition-all duration-200 ${
            isActive('/contact') 
              ? 'bg-accent text-secondary shadow-lg' 
              : 'text-muted hover:bg-primary/10 hover:text-primary'
          }`}
        >
          <span className="flex items-center">
            <span className="mr-3">📧</span>
            Contact
          </span>
        </Link>
      </nav>
      
      <div className="mt-8 p-4 bg-primary/10 rounded-lg">
        <h3 className="text-sm font-semibold text-primary mb-2">Quick Actions</h3>
        <div className="space-y-2">
          <button className="bg-accent hover:opacity-80 text-secondary font-semibold py-2 px-4 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg w-full text-sm">New Project</button>
          <button className="bg-primary hover:opacity-80 text-secondary font-semibold py-2 px-4 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg w-full text-sm">Settings</button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
