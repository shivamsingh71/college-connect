
import React from 'react';
import { motion } from 'framer-motion';
import { User, UserRole } from '../types';
import { Award, Briefcase, GraduationCap, MapPin, Edit3, Globe, Twitter, Linkedin } from 'lucide-react';

const ProfileSection: React.FC<{ user: User }> = ({ user }) => {
  return (
    <div className="space-y-8">
      {/* Cover/Header */}
      <div className="relative">
        <div className="h-48 bg-gradient-to-r from-orange-600 to-red-600 rounded-[2.5rem]" />
        <div className="absolute -bottom-16 left-8 flex items-end gap-6">
          <div className="relative">
            <img 
              src={user.avatar} 
              className="w-32 h-32 rounded-[2rem] border-8 border-black grayscale bg-black" 
              alt={user.name} 
            />
            <div className="absolute bottom-2 right-2 p-1.5 bg-white rounded-lg shadow-lg">
              <Edit3 className="w-4 h-4 text-black" />
            </div>
          </div>
          <div className="mb-4">
            <h2 className="text-4xl font-black tracking-tighter uppercase italic">{user.name}</h2>
            <div className="flex items-center gap-4 text-zinc-500 text-sm font-bold">
              <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> San Francisco</span>
              <span className="flex items-center gap-1"><GraduationCap className="w-4 h-4" /> {user.college}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Column - About */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-zinc-900/40 border border-zinc-900 p-8 rounded-[2rem]">
            <h3 className="text-lg font-black uppercase tracking-widest text-zinc-500 mb-4">Biography</h3>
            <p className="text-zinc-300 leading-relaxed text-lg">
              {user.bio} Passionate about building products that make a difference. Currently exploring the intersection of AI and professional networking.
            </p>
          </div>

          <div className="bg-zinc-900/40 border border-zinc-900 p-8 rounded-[2rem]">
            <h3 className="text-lg font-black uppercase tracking-widest text-zinc-500 mb-6">Experience & Achievements</h3>
            <div className="space-y-8">
              {[
                { title: 'Senior Backend Engineer', org: 'Meta', date: '2021 - Present', icon: Briefcase },
                { title: 'Open Source Contributor', org: 'React Native', date: '2020', icon: Award },
                { title: 'CS Excellence Award', org: 'Stanford University', date: '2019', icon: GraduationCap }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="w-12 h-12 bg-zinc-800 rounded-2xl flex items-center justify-center shrink-0">
                    <item.icon className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">{item.title}</h4>
                    <p className="text-zinc-500 font-medium">{item.org} • {item.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Stats & Skills */}
        <div className="space-y-6">
          <div className="bg-zinc-900/40 border border-zinc-900 p-8 rounded-[2rem]">
            <h3 className="text-lg font-black uppercase tracking-widest text-zinc-500 mb-4">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {user.skills?.map((skill) => (
                <span key={skill} className="px-4 py-2 bg-white text-black rounded-xl font-bold text-sm uppercase tracking-tighter">
                  {skill}
                </span>
              ))}
              <button className="px-4 py-2 border border-zinc-800 text-zinc-500 rounded-xl font-bold text-sm hover:text-white transition-colors">
                + Add
              </button>
            </div>
          </div>

          <div className="bg-zinc-900/40 border border-zinc-900 p-8 rounded-[2rem]">
            <h3 className="text-lg font-black uppercase tracking-widest text-zinc-500 mb-4">Connect</h3>
            <div className="space-y-4">
              <a href="#" className="flex items-center gap-3 text-zinc-400 hover:text-white transition-colors font-bold">
                <Globe className="w-5 h-5" /> Portfolio.dev
              </a>
              <a href="#" className="flex items-center gap-3 text-zinc-400 hover:text-white transition-colors font-bold">
                <Twitter className="w-5 h-5" /> @twitter_handle
              </a>
              <a href="#" className="flex items-center gap-3 text-zinc-400 hover:text-white transition-colors font-bold">
                <Linkedin className="w-5 h-5" /> /in/profile
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileSection;
