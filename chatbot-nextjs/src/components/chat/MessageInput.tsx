import React from 'react';

const MessageInput = () => {
  return (
    <div className="w-full p-4 bg-white border-t border-gray-200 dark:bg-black dark:border-gray-800">
      <div className="flex items-center space-x-2">
        <input
          type="text"
          placeholder="Type your message..."
          className="flex-1 w-full px-4 py-2 text-gray-800 bg-gray-100 border border-transparent rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-900 dark:text-white dark:focus:ring-blue-500"
        />
        <button className="px-4 py-2 font-semibold text-white bg-blue-500 rounded-full hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500">
          Send
        </button>
      </div>
    </div>
  );
};

export default MessageInput;
