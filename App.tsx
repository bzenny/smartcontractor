
import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { Sandbox } from './components/Sandbox';
import { QuickBuild } from './components/QuickBuild';
import { ResourceStore } from './components/ResourceStore';
import { Pricing } from './components/Pricing';
import { Header } from './components/Header';
import type { View } from './types';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('dashboard');

  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard setActiveView={setActiveView} />;
      case 'sandbox':
        return <Sandbox />;
      case 'quick-build':
        return <QuickBuild />;
      case 'resources':
        return <ResourceStore />;
      case 'pricing':
        return <Pricing />;
      default:
        return <Dashboard setActiveView={setActiveView} />;
    }
  };

  return (
    <div className="flex h-screen bg-light-bg">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default App;
