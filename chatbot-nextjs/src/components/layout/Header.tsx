import React from 'react';

const Header = () => {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between w-full h-16 px-4 bg-white border-b border-gray-200 dark:bg-black dark:border-gray-800">
      <div className="flex items-center space-x-2">
        {/* Logo */}
        <div className="w-8 h-8 bg-gray-300 rounded-full dark:bg-gray-700"></div>
        <h1 className="text-lg font-semibold text-gray-800 dark:text-white">Chatbot</h1>
      </div>
      <nav className="flex items-center space-x-4">
        {/* Navigation links can go here */}
      </nav>
    </header>
  );
};

export default Header;
