
import React from 'react';
import { ViewType } from '../types';
import { 
  LayoutDashboard, 
  Users, 
  CheckSquare, 
  FileBarChart,
  Settings as SettingsIcon,
  X
} from 'lucide-react';

interface SidebarProps {
  currentView: ViewType;
  setView: (view: ViewType) => void;
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView, isOpen, onClose }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'members', label: 'Members', icon: Users },
    { id: 'payments', label: 'Payments', icon: CheckSquare },
    { id: 'reports', label: 'Reports', icon: FileBarChart },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
  ] as const;

  const handleNavClick = (view: ViewType) => {
    setView(view);
    if (window.innerWidth < 1024) {
      onClose();
    }
  };

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      <aside className={`fixed lg:static inset-y-0 left-0 w-64 bg-indigo-950 dark:bg-slate-950 text-white flex flex-col h-full shrink-0 z-50 transition-all duration-300 transform ${
        isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0 lg:hidden'
      }`}>
        <div className="p-6 flex items-center justify-between border-b border-indigo-900/50 dark:border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="bg-indigo-600 p-2 rounded-xl">
              <LayoutDashboard className="text-white w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">FundTracker</h1>
          </div>
          <button onClick={onClose} className="lg:hidden p-1 hover:bg-indigo-900 rounded-md text-indigo-300">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <nav className="flex-1 mt-6 px-3 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                currentView === item.id 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/20' 
                  : 'text-indigo-300 hover:text-white hover:bg-indigo-900/40 dark:hover:bg-slate-900'
              }`}
            >
              <item.icon className={`w-5 h-5 ${currentView === item.id ? 'text-white' : 'text-indigo-400'}`} />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-indigo-900/50 dark:border-slate-800">
          <div className="bg-indigo-900/40 dark:bg-slate-900 rounded-2xl p-4">
            <p className="text-[10px] text-indigo-400 dark:text-slate-500 uppercase tracking-widest font-bold mb-2">Network Status</p>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
              <span className="text-sm font-medium text-indigo-100">Live Sync</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
