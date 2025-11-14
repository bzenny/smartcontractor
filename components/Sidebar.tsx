
import React from 'react';
import type { View } from '../types';
import { NAV_ITEMS, IconCode } from '../constants';

interface SidebarProps {
  activeView: View;
  setActiveView: (view: View) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView }) => {
  return (
    <nav className="w-64 bg-slate-800 text-gray-300 flex flex-col">
      <div className="p-4 border-b border-slate-700">
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <svg xmlns="http://www.w.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-indigo-500">
                <path fillRule="evenodd" d="M12.963 2.286a.75.75 0 0 0-1.071 1.052A32.94 32.94 0 0 1 4.31 8.239a.75.75 0 1 0 1.38-.585 31.442 31.442 0 0 0 8.34-5.41.75.75 0 0 0-.115-1.066Z" clipRule="evenodd" />
                <path fillRule="evenodd" d="M4.757 10.15A.75.75 0 0 1 5.828 9.47a32.94 32.94 0 0 1 6.135 4.312.75.75 0 0 1-1.06 1.061 31.442 31.442 0 0 0-5.83-3.995.75.75 0 0 1-.318-1.098ZM18.06 8.239a.75.75 0 1 0-1.38-.585 31.442 31.442 0 0 0-8.34 5.41.75.75 0 1 0 1.186 1.066 32.94 32.94 0 0 1 8.42-5.952Z" clipRule="evenodd" />
                <path fillRule="evenodd" d="M18.172 14.53a.75.75 0 1 1-1.06-1.061 31.442 31.442 0 0 0-5.83 3.995.75.75 0 0 1-1.098.318 32.94 32.94 0 0 1-6.135-4.312.75.75 0 0 1 1.06-1.06 31.442 31.442 0 0 0 5.485 3.795.75.75 0 0 1 .543 1.33Z" clipRule="evenodd" />
            </svg>
          ContractForge
        </h1>
      </div>
      <div className="flex-1 p-4 space-y-2">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setActiveView(item.id);
            }}
            className={`flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              activeView === item.id
                ? 'bg-slate-900 text-white'
                : 'text-gray-300 hover:bg-slate-700 hover:text-white'
            }`}
          >
            {item.icon}
            <span>{item.label}</span>
          </a>
        ))}
      </div>
      <div className="p-4 mt-auto border-t border-slate-700">
         <div className="p-4 rounded-lg bg-slate-700">
            <h4 className="font-semibold text-white">Mid-Tech Plan</h4>
            <p className="text-sm text-gray-300 mt-1">Unlock the full sandbox and more templates.</p>
            <button
                onClick={() => setActiveView('pricing')}
                className="w-full mt-3 bg-indigo-600 text-white text-sm font-semibold py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors"
            >
                Upgrade Now
            </button>
        </div>
      </div>
    </nav>
  );
};