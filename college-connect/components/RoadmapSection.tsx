
import React from 'react';
import { motion } from 'framer-motion';
import { Roadmap } from '../types';
import { Map, CheckCircle, ChevronRight, Sparkles } from 'lucide-react';

const MOCK_ROADMAPS: Roadmap[] = [
  {
    id: 'r1',
    title: 'Modern Frontend Engineering',
    description: 'The exact path I took to land a Senior Engineer role at Airbnb.',
    author: 'Elena Rossi',
    steps: [
      { title: 'Foundation', description: 'Deep dive into JS closures, Event Loop, and DOM.' },
      { title: 'React Ecosystem', description: 'Patterns, Performance, and State Management.' },
      { title: 'System Design', description: 'Scale, Security, and Edge computing.' }
    ]
  },
  {
    id: 'r2',
    title: 'Breaking into Investment Banking',
    description: 'A guide for non-finance majors on landing a Bulge Bracket offer.',
    author: 'Marcus Wright',
    steps: [
      { title: 'Networking', description: 'How to leverage college alumni databases.' },
      { title: 'Technical Prep', description: 'DCF modeling and financial statement analysis.' },
      { title: 'Behavioral Mastery', description: 'Storytelling for high-pressure interviews.' }
    ]
  }
];

const RoadmapSection: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-4xl font-black uppercase tracking-tighter italic">Career Paths</h2>
          <p className="text-zinc-500">Structured guidance from people who walked the path.</p>
        </div>
        <button className="flex items-center gap-2 bg-zinc-900 text-orange-500 border border-orange-500/30 px-6 py-3 rounded-2xl font-bold hover:bg-orange-500 hover:text-white transition-all">
          <Sparkles className="w-4 h-4" />
          AI Generator
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {MOCK_ROADMAPS.map((roadmap) => (
          <motion.div
            key={roadmap.id}
            whileHover={{ y: -5 }}
            className="bg-zinc-900/40 border border-zinc-900 p-8 rounded-[2rem] flex flex-col hover:border-orange-500/20 transition-all group"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-orange-600 rounded-2xl">
                <Map className="text-white w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold leading-tight">{roadmap.title}</h3>
                <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest">By {roadmap.author}</p>
              </div>
            </div>
            
            <p className="text-zinc-400 text-sm mb-6 leading-relaxed">
              {roadmap.description}
            </p>

            <div className="space-y-4 mb-8 flex-1">
              {roadmap.steps.map((step, idx) => (
                <div key={idx} className="flex gap-4 relative">
                  {idx !== roadmap.steps.length - 1 && (
                    <div className="absolute left-[9px] top-6 w-0.5 h-full bg-zinc-800" />
                  )}
                  <div className="w-5 h-5 rounded-full border-2 border-orange-600/50 bg-black z-10 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-orange-600 rounded-full" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-zinc-300">{step.title}</h4>
                    <p className="text-xs text-zinc-500 line-clamp-1">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className="w-full bg-white text-black py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 group-hover:bg-orange-600 group-hover:text-white transition-colors">
              Enroll Now
              <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default RoadmapSection;
