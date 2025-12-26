
import React, { useState, useEffect } from 'react';
import { ViewType, UserProfile } from './types';
import { useCommunityStore } from './store';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Members from './components/Members';
import Payments from './components/Payments';
import Reports from './components/Reports';
import Settings from './components/Settings';
import { Bell, Menu, LayoutDashboard } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('theme') as 'light' | 'dark') || 'light';
  });
  
  const [profile, setProfile] = useState<UserProfile>({
    name: 'Admin User',
    role: 'Community Manager',
    email: 'admin@community.org',
    avatarColor: 'indigo'
  });

  const store = useCommunityStore();

  useEffect(() => {
    // Initial loading simulation
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard members={store.members} payments={store.payments} />;
      case 'members':
        return (
          <Members 
            members={store.members} 
            addMember={store.addMember}
            updateMember={store.updateMember}
            deleteMember={store.deleteMember}
          />
        );
      case 'payments':
        return (
          <Payments 
            members={store.members} 
            payments={store.payments} 
            togglePayment={store.togglePayment} 
          />
        );
      case 'reports':
        return <Reports members={store.members} payments={store.payments} />;
      case 'settings':
        return (
          <Settings 
            profile={profile} 
            setProfile={setProfile} 
            theme={theme} 
            toggleTheme={toggleTheme} 
            onClose={() => setCurrentView('dashboard')}
          />
        );
      default:
        return <Dashboard members={store.members} payments={store.payments} />;
    }
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-white dark:bg-slate-900 flex flex-col items-center justify-center z-[100]">
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-indigo-600/20 blur-xl rounded-full animate-pulse"></div>
          <div className="relative bg-indigo-600 p-5 rounded-2xl shadow-2xl animate-bounce">
            <LayoutDashboard className="w-10 h-10 text-white" />
          </div>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 tracking-tight">FundTracker</h1>
        <p className="text-gray-400 dark:text-slate-500 text-sm mb-6">Synchronizing database...</p>
        <div className="w-48 h-1 bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-600 w-1/2 animate-[loading_1.5s_ease-in-out_infinite]"></div>
        </div>
        <style>{`
          @keyframes loading {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(200%); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-slate-900 overflow-hidden transition-colors duration-300">
      <Sidebar 
        currentView={currentView} 
        setView={setCurrentView} 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white dark:bg-slate-800 border-b border-gray-100 dark:border-slate-700 flex items-center justify-between px-4 sm:px-8 shrink-0 z-30 transition-colors duration-300">
          <div className="flex items-center space-x-4">
            <button 
              onClick={toggleSidebar}
              className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg text-gray-600 dark:text-slate-400 transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="flex items-center text-gray-500 dark:text-slate-400 font-medium overflow-hidden">
              <span className="capitalize whitespace-nowrap">{currentView}</span>
              <span className="mx-2 text-gray-300 dark:text-slate-600">/</span>
              <span className="text-gray-900 dark:text-white font-bold whitespace-nowrap">Overview</span>
            </div>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-4">
            <button 
              onClick={() => setCurrentView('settings')}
              className="p-2 text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 dark:hover:bg-slate-700 rounded-full transition-colors"
            >
              <Bell className="w-5 h-5" />
            </button>
            <div className="w-px h-6 bg-gray-200 dark:bg-slate-700 mx-1 sm:mx-2"></div>
            <button 
              onClick={() => setCurrentView('settings')}
              className="flex items-center space-x-3 group"
            >
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-gray-900 dark:text-white leading-none group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{profile.name}</p>
                <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">{profile.role}</p>
              </div>
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-sm shadow-md shadow-indigo-100 dark:shadow-none shrink-0 group-hover:scale-105 transition-transform">
                {profile.name.substring(0, 2).toUpperCase()}
              </div>
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 sm:p-8">
          <div className="max-w-7xl mx-auto">
            {renderView()}
          </div>
        </div>
      </main>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: scale(0.95) translateY(20px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out forwards;
        }
        .animate-slideUp {
          animation: slideUp 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;
