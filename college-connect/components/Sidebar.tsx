
import React from 'react';
import { motion } from 'framer-motion';
import { Home, Compass, User, LogOut, GraduationCap, Map, Sparkles } from 'lucide-react';
import { UserRole, User as UserType } from '../types';

interface SidebarProps {
  activeTab: 'feed' | 'roadmaps' | 'ai' | 'profile';
  setActiveTab: (tab: 'feed' | 'roadmaps' | 'ai' | 'profile') => void;
  user: UserType;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, user, onLogout }) => {
  const navItems = [
    { id: 'feed', icon: Home, label: 'Feed' },
    { id: 'roadmaps', icon: Map, label: 'Roadmaps' },
    { id: 'ai', icon: Sparkles, label: 'AI Copilot' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <nav className="w-20 md:w-64 flex flex-col p-4 md:p-6 bg-black">
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="w-10 h-10 bg-orange-600 rounded-xl flex items-center justify-center">
          <GraduationCap className="text-white w-6 h-6" />
        </div>
        <h1 className="hidden md:block text-xl font-black tracking-tighter uppercase italic">Connect</h1>
      </div>

      <div className="flex-1 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id as any)}
            className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all ${
              activeTab === item.id 
                ? 'bg-zinc-900 text-orange-600 font-bold' 
                : 'text-zinc-500 hover:text-white hover:bg-zinc-900/50'
            }`}
          >
            <item.icon className={`w-6 h-6 ${item.id === 'ai' && activeTab === 'ai' ? 'animate-pulse' : ''}`} />
            <span className="hidden md:block">{item.label}</span>
          </button>
        ))}
      </div>

      <div className="pt-6 border-t border-zinc-900 mt-auto">
        <div className="hidden md:flex items-center gap-3 mb-6 px-2">
          <img src={user.avatar} className="w-10 h-10 rounded-full object-cover grayscale" alt={user.name} />
          <div className="min-w-0">
            <p className="font-bold text-sm truncate">{user.name}</p>
            <p className="text-zinc-500 text-xs truncate capitalize">{user.role.toLowerCase()}</p>
          </div>
        </div>
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-4 p-4 rounded-2xl text-zinc-500 hover:text-red-500 hover:bg-red-500/10 transition-all"
        >
          <LogOut className="w-6 h-6" />
          <span className="hidden md:block">Logout</span>
        </button>
      </div>
    </nav>
  );
};

export default Sidebar;
