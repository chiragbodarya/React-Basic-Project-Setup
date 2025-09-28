import React from 'react';
import ThemeSwitch from '../components/ThemeSwitch';

const Header: React.FC = () => {
  return (
    <header className="bg-surface/95 backdrop-blur-md border-b border-border text-primary p-4 shadow-theme">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold text-accent">My App</h1>
        <nav className="flex items-center space-x-4">
          <span className="text-sm bg-accent/10 text-accent px-3 py-1 rounded-full">
            Welcome User
          </span>
          <ThemeSwitch />
          <button className="bg-accent hover:opacity-80 text-secondary font-semibold py-2 px-4 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg text-sm">
            Profile
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
