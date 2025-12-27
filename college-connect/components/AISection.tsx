
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User } from '../types';
import { Sparkles, Send, Bot, Briefcase, Map, Target, Zap, Loader2, ArrowRight } from 'lucide-react';
import { getAIAdvice } from '../services/geminiService';

interface Recommendation {
  type: 'job' | 'skill' | 'roadmap';
  title: string;
  description: string;
  relevance: string;
}

const AISection: React.FC<{ user: User }> = ({ user }) => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<string | null>(null);
  const [recs, setRecs] = useState<Recommendation[]>([]);

  useEffect(() => {
    const fetchRecs = async () => {
      setLoading(true);
      const advice = await getAIAdvice(`Based on my profile: ${user.name}, a ${user.role} at ${user.college} with skills: ${user.skills?.join(', ')}, suggest 3 immediate career actions or opportunities.`);
      if (advice) setResponse(advice);
      setRecs([
        { type: 'job', title: 'Full Stack Intern @ Stripe', description: 'Matching your React & Python skills.', relevance: '98% Match' },
        { type: 'skill', title: 'System Design Fundamentals', description: 'Recommended for Junior Developers moving to Mid-level.', relevance: 'High Priority' },
        { type: 'roadmap', title: 'Open Source Contribution Path', description: 'Build authority in the React ecosystem.', relevance: 'Strategic' }
      ]);
      setLoading(false);
    };
    fetchRecs();
  }, [user]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    const result = await getAIAdvice(query, user);
    setResponse(result);
    setLoading(false);
    setQuery('');
  };

  return (
    <div className="space-y-12 pb-20">
      <header className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-orange-600 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-600/20">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-4xl font-black uppercase tracking-tighter italic italic-bold">AI Copilot</h2>
          </div>
          <p className="text-zinc-500 font-medium ml-1">Hyper-personalized career intelligence.</p>
        </div>
      </header>

      {/* Grid of Recommendations */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {recs.map((rec, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-8 rounded-[2.5rem] group hover:bg-orange-600/5 transition-all cursor-pointer border-zinc-900/50"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="w-12 h-12 bg-zinc-900 rounded-2xl flex items-center justify-center group-hover:bg-orange-600 transition-colors">
                {rec.type === 'job' && <Briefcase className="w-6 h-6 text-zinc-400 group-hover:text-white" />}
                {rec.type === 'skill' && <Target className="w-6 h-6 text-zinc-400 group-hover:text-white" />}
                {rec.type === 'roadmap' && <Map className="w-6 h-6 text-zinc-400 group-hover:text-white" />}
              </div>
              <span className="text-[9px] font-black uppercase tracking-[0.2em] text-orange-600 bg-orange-600/10 px-3 py-1.5 rounded-full">
                {rec.relevance}
              </span>
            </div>
            <h4 className="font-black text-lg mb-2 uppercase tracking-tight group-hover:text-orange-500 transition-colors leading-tight">{rec.title}</h4>
            <p className="text-zinc-500 text-xs font-medium leading-relaxed">{rec.description}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
        {/* Futuristic Chat Box */}
        <div className="lg:col-span-3 flex flex-col h-full">
          <div className="glass-card rounded-[3rem] p-10 min-h-[500px] flex flex-col relative overflow-hidden border-orange-600/10">
            {/* Ambient Glows */}
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-orange-600/10 blur-[100px] pointer-events-none" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-blue-600/5 blur-[100px] pointer-events-none" />
            
            <div className="flex-1 overflow-y-auto space-y-8 pr-4 custom-scrollbar">
              <AnimatePresence mode="wait">
                {loading ? (
                  <motion.div 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    className="flex flex-col items-center justify-center h-full text-center"
                  >
                    <Loader2 className="w-12 h-12 text-orange-600 animate-spin mb-6" />
                    <p className="text-zinc-500 font-black uppercase tracking-[0.2em] text-[10px]">Processing Intelligence</p>
                  </motion.div>
                ) : response ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                  >
                    <div className="flex gap-6">
                      <div className="w-12 h-12 bg-orange-600 rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-orange-600/30">
                        <Bot className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1 text-zinc-300 leading-relaxed font-medium space-y-4 prose prose-invert max-w-none prose-sm md:prose-base">
                        {response}
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center p-8">
                    <div className="w-20 h-20 bg-zinc-900 rounded-3xl flex items-center justify-center mb-8">
                      <Zap className="w-10 h-10 text-zinc-700" />
                    </div>
                    <h3 className="text-2xl font-black uppercase italic mb-4">Hello, {user.name.split(' ')[0]}</h3>
                    <p className="text-zinc-500 font-medium max-w-sm">Ask me about specific companies, skills to learn, or how to bridge your professional gaps.</p>
                  </div>
                )}
              </AnimatePresence>
            </div>

            <form onSubmit={handleSearch} className="mt-10 relative">
              <input 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask your career pilot..."
                className="w-full bg-zinc-950/80 border border-zinc-900 rounded-3xl py-6 pl-8 pr-20 text-lg font-medium focus:outline-none focus:border-orange-600/50 transition-all placeholder:text-zinc-800"
              />
              <button 
                type="submit"
                disabled={loading}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-14 h-14 bg-white hover:bg-orange-600 group disabled:opacity-30 text-black hover:text-white rounded-2xl transition-all shadow-xl active:scale-95"
              >
                <ArrowRight className="w-6 h-6 mx-auto transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          </div>
        </div>

        {/* Sidebar Insights */}
        <div className="lg:col-span-2 space-y-8">
          <div className="glass-card p-10 rounded-[3rem]">
            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600 mb-8 flex items-center gap-3">
              <Zap className="w-4 h-4 text-orange-600" />
              Quick Actions
            </h3>
            <div className="space-y-4">
              {[
                "Match my skills with Netflix",
                "Find alumni at Goldman Sachs",
                "Generate a DevOps roadmap",
                "Refine my profile summary"
              ].map((prompt, i) => (
                <button
                  key={i}
                  onClick={() => setQuery(prompt)}
                  className="w-full text-left p-5 bg-zinc-900/30 border border-zinc-900/50 rounded-2xl text-xs font-black uppercase tracking-widest text-zinc-500 hover:text-white hover:bg-zinc-900 transition-all border-glow"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-orange-600 p-10 rounded-[3rem] text-white shadow-2xl shadow-orange-600/20 relative overflow-hidden group cursor-pointer">
             <div className="absolute top-0 right-0 p-8 opacity-20 transition-transform group-hover:scale-110">
               <Sparkles className="w-20 h-20" />
             </div>
             <h3 className="text-2xl font-black uppercase italic mb-3 relative z-10">Pro Insights</h3>
             <p className="text-sm font-bold opacity-80 leading-relaxed relative z-10 max-w-[200px]">
               Students using AI roadmaps are 3x more likely to secure internships in their junior year.
             </p>
             <button className="mt-8 bg-black text-white px-8 py-3.5 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-zinc-900 transition-all relative z-10">
               Get Blueprint
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AISection;
