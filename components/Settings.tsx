
import React from 'react';
import { UserProfile } from '../types';
import { Moon, Sun, User, Mail, Shield, Save, X } from 'lucide-react';

interface SettingsProps {
  profile: UserProfile;
  setProfile: (p: UserProfile) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  onClose: () => void;
}

const Settings: React.FC<SettingsProps> = ({ profile, setProfile, theme, toggleTheme, onClose }) => {
  return (
    <div className="space-y-6 animate-fadeIn pb-10 relative">
      <header className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Account Settings</h2>
          <p className="text-gray-500 dark:text-slate-400">Manage your profile and application preferences.</p>
        </div>
        <button 
          onClick={onClose}
          className="p-2 bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-xl text-gray-400 hover:text-gray-600 dark:hover:text-white shadow-sm transition-all hover:scale-110 active:scale-95"
          title="Close Settings"
        >
          <X className="w-6 h-6" />
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className="lg:col-span-2 space-y-6">
          <section className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-gray-100 dark:border-slate-700 shadow-sm">
            <h3 className="text-lg font-semibold mb-6 flex items-center dark:text-white">
              <User className="w-5 h-5 mr-2 text-indigo-500" />
              Profile Information
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">Display Name</label>
                <input 
                  type="text" 
                  value={profile.name}
                  onChange={(e) => setProfile({...profile, name: e.target.value})}
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">Email Address</label>
                <input 
                  type="email" 
                  value={profile.email}
                  onChange={(e) => setProfile({...profile, email: e.target.value})}
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-xl font-medium transition-colors flex items-center space-x-2">
                <Save className="w-4 h-4" />
                <span>Save Changes</span>
              </button>
            </div>
          </section>

          <section className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-gray-100 dark:border-slate-700 shadow-sm">
            <h3 className="text-lg font-semibold mb-6 flex items-center dark:text-white">
              <Shield className="w-5 h-5 mr-2 text-indigo-500" />
              App Preferences
            </h3>
            
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-700/50 rounded-xl">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${theme === 'dark' ? 'bg-indigo-900 text-indigo-400' : 'bg-orange-100 text-orange-600'}`}>
                  {theme === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">Appearance</p>
                  <p className="text-sm text-gray-500 dark:text-slate-400">Switch between light and dark themes</p>
                </div>
              </div>
              <button 
                onClick={toggleTheme}
                className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none bg-gray-200 dark:bg-indigo-600"
              >
                <span 
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${theme === 'dark' ? 'translate-x-6' : 'translate-x-1'}`} 
                />
              </button>
            </div>
          </section>
        </div>

        {/* Info Sidebar */}
        <div className="space-y-6">
          <section className="bg-gradient-to-br from-indigo-600 to-violet-700 p-6 rounded-2xl text-white shadow-xl shadow-indigo-200 dark:shadow-none">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-2xl font-bold">
                {profile.name.substring(0, 2).toUpperCase()}
              </div>
              <div>
                <p className="font-bold text-lg leading-none">{profile.name}</p>
                <p className="text-indigo-100 text-sm mt-1">{profile.role}</p>
              </div>
            </div>
            <div className="space-y-2 text-sm text-indigo-50 opacity-90">
              <p className="flex items-center"><Mail className="w-4 h-4 mr-2" /> {profile.email}</p>
              <p className="flex items-center"><Shield className="w-4 h-4 mr-2" /> Administrator Access</p>
            </div>
          </section>

          <section className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-gray-100 dark:border-slate-700 shadow-sm text-center">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">System Info</p>
            <p className="text-sm font-semibold dark:text-white">v2.4.0 Stable</p>
            <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">Last synced: Today, 10:42 AM</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Settings;
