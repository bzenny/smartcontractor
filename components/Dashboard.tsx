
import React from 'react';
import { Card } from './Card';
import { RECENT_PROJECTS, LEARNING_HUB_ARTICLES, IconCode, IconSparkles, IconBookOpen } from '../constants';
import type { View } from '../types';

interface DashboardProps {
  setActiveView: (view: View) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ setActiveView }) => {
  const quickStartItems = [
    { title: 'Start Quick-Build', icon: <IconSparkles className="w-8 h-8 text-indigo-500" />, view: 'quick-build' as View, hoverBg: 'hover:bg-indigo-50' },
    { title: 'Open Sandbox', icon: <IconCode className="w-8 h-8 text-emerald-500" />, view: 'sandbox' as View, hoverBg: 'hover:bg-emerald-50' },
    { title: 'Browse Templates', icon: <IconBookOpen className="w-8 h-8 text-amber-500" />, view: 'resources' as View, hoverBg: 'hover:bg-amber-50' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-emerald-500">Welcome back, Thomas</h1>
        <p className="text-gray-500 mt-1">Ready to build the future of the web?</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {quickStartItems.map((item) => (
          <button
            key={item.title}
            onClick={() => setActiveView(item.view)}
            className="group text-left p-6 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md hover:border-gray-300 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50"
          >
            <div className="flex items-center space-x-4">
              <div className={`p-3 rounded-full bg-gray-100 transition-colors ${item.hoverBg} group-hover:scale-110 transition-transform`}>
                {item.icon}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-dark-text">{item.title}</h3>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3">
          <h2 className="text-xl font-semibold text-dark-text mb-4">Recent Projects</h2>
          <Card>
            <ul className="divide-y divide-gray-200">
              {RECENT_PROJECTS.map((project) => (
                <li key={project.name} className="py-4 flex justify-between items-center">
                  <div>
                    <p className="font-mono text-indigo-600">{project.name}</p>
                    <p className="text-sm text-gray-500">Last edited: {project.lastEdited}</p>
                  </div>
                  <button onClick={() => setActiveView('sandbox')} className="text-sm font-medium text-indigo-600 hover:text-indigo-800">Open</button>
                </li>
              ))}
            </ul>
          </Card>
        </div>
        <div className="lg:col-span-2">
          <h2 className="text-xl font-semibold text-dark-text mb-4">Learning Hub</h2>
          <Card>
            <ul className="space-y-4">
              {LEARNING_HUB_ARTICLES.map((article) => (
                <li key={article.title}>
                  <a href="#" onClick={(e) => { e.preventDefault(); setActiveView('resources'); }} className="group block">
                    <span className={`inline-block text-xs font-semibold px-2 py-1 rounded-full mb-1 ${
                      article.category === 'Beginner' ? 'bg-emerald-100 text-emerald-800' :
                      article.category === 'Intermediate' ? 'bg-amber-100 text-amber-800' :
                      'bg-indigo-100 text-indigo-800'
                    }`}>
                      {article.category}
                    </span>
                    <p className="font-medium text-gray-800 group-hover:text-indigo-600">{article.title}</p>
                  </a>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
};