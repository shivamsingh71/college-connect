
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Post, UserRole } from '../types';
import Sidebar from './Sidebar';
import Feed from './Feed';
import RoadmapSection from './RoadmapSection';
import ProfileSection from './ProfileSection';
import AISection from './AISection';
import { Search, Bell, MessageSquare, PlusCircle } from 'lucide-react';

interface DashboardProps {
  user: User;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState<'feed' | 'roadmaps' | 'ai' | 'profile'>('feed');

  return (
    <div className="flex h-screen bg-black overflow-hidden">
      {/* Mobile-First Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} user={user} onLogout={onLogout} />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 border-x border-zinc-900 overflow-y-auto">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-black/80 backdrop-blur-xl border-b border-zinc-900 p-4 flex items-center justify-between">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative flex-1 max-w-md hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input 
                type="text" 
                placeholder="Search for roadmaps, jobs, or people..." 
                className="w-full bg-zinc-900 border border-zinc-800 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-orange-600 transition-colors"
              />
            </div>
            <h2 className="sm:hidden text-lg font-bold uppercase tracking-tight">
              {activeTab === 'feed' ? 'Timeline' : activeTab === 'roadmaps' ? 'Roadmaps' : activeTab === 'ai' ? 'AI Copilot' : 'Profile'}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-zinc-400 hover:text-white transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-orange-600 rounded-full border-2 border-black" />
            </button>
            <button className="p-2 text-zinc-400 hover:text-white transition-colors">
              <MessageSquare className="w-5 h-5" />
            </button>
            <button className="flex items-center gap-2 bg-orange-600 text-white px-4 py-2 rounded-full font-bold text-sm hover:bg-orange-700 transition-colors">
              <PlusCircle className="w-4 h-4" />
              <span className="hidden md:inline">Create</span>
            </button>
          </div>
        </header>

        <div className="flex-1 p-4 md:p-8 max-w-5xl mx-auto w-full">
          {activeTab === 'feed' && <Feed user={user} />}
          {activeTab === 'roadmaps' && <RoadmapSection />}
          {activeTab === 'ai' && <AISection user={user} />}
          {activeTab === 'profile' && <ProfileSection user={user} />}
        </div>
      </main>

      {/* Right Sidebar - Trends/Suggestions */}
      <aside className="hidden lg:flex w-80 flex-col p-6 gap-6">
        <div className="bg-zinc-900/50 border border-zinc-900 rounded-3xl p-6">
          <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-4">Trending Roadmaps</h3>
          <div className="space-y-4">
            {['Frontend Mastery 2024', 'Quant Trading 101', 'LLM Engineering'].map((item) => (
              <div key={item} className="group cursor-pointer">
                <p className="text-zinc-600 text-xs font-bold uppercase">Trending in Tech</p>
                <p className="font-bold group-hover:text-orange-500 transition-colors">{item}</p>
                <p className="text-zinc-500 text-xs">2.4k students enrolled</p>
              </div>
            ))}
          </div>
          <button className="mt-4 text-orange-600 text-sm font-bold hover:underline">Show more</button>
        </div>

        <div className="bg-zinc-900/50 border border-zinc-900 rounded-3xl p-6">
          <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-4">Top Alumni</h3>
          <div className="space-y-4">
            {[
              { name: 'David Hoffman', company: 'Google' },
              { name: 'Elena Rossi', company: 'Tesla' },
              { name: 'Marcus Wright', company: 'Y Combinator' }
            ].map((alumnus) => (
              <div key={alumnus.name} className="flex items-center gap-3">
                <img src={`https://picsum.photos/seed/${alumnus.name}/40`} className="w-10 h-10 rounded-full" alt="" />
                <div>
                  <p className="font-bold text-sm">{alumnus.name}</p>
                  <p className="text-zinc-500 text-xs">{alumnus.company}</p>
                </div>
                <button className="ml-auto bg-white text-black text-xs font-bold px-3 py-1.5 rounded-full">Follow</button>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
};

export default Dashboard;
