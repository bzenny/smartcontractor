
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="flex-shrink-0 bg-white shadow-sm">
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center">
          {/* Future search bar or breadcrumbs could go here */}
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-sm font-medium text-gray-600">Welcome, Thomas</span>
          <img
            className="h-9 w-9 rounded-full"
            src="https://picsum.photos/100/100"
            alt="User avatar"
          />
        </div>
      </div>
    </header>
  );
};