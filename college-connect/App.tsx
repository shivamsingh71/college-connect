
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserRole, User } from './types';
import Dashboard from './components/Dashboard';
import EntryEffect from './components/EntryEffect';

const App: React.FC = () => {
  const [showEntry, setShowEntry] = useState(true);
  const [user, setUser] = useState<User | null>(null);

  // Initial loading simulation
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowEntry(false);
    }, 4500); // Entry effect duration
    return () => clearTimeout(timer);
  }, []);

  const handleLogin = (role: UserRole) => {
    setUser({
      id: '1',
      name: role === UserRole.STUDENT ? 'Alex Rivera' : 'Sarah Chen',
      role,
      college: 'Stanford University',
      avatar: `https://picsum.photos/seed/${role}/200`,
      bio: role === UserRole.STUDENT ? 'Computer Science Junior' : 'Senior Engineering Manager at TechCorp',
      skills: role === UserRole.STUDENT ? ['React', 'Node.js', 'Python'] : ['Leadership', 'System Design', 'Strategy']
    });
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-orange-500 selection:text-white">
      <AnimatePresence mode="wait">
        {showEntry ? (
          <EntryEffect key="entry" />
        ) : !user ? (
          <motion.div
            key="login"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center min-h-screen px-4"
          >
            <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <motion.h1 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-6xl md:text-8xl font-black tracking-tighter mb-6 uppercase"
                >
                  Bridge <br />
                  <span className="text-orange-600">The Gap</span>
                </motion.h1>
                <motion.p 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-xl text-zinc-400 mb-8 max-w-md"
                >
                  The exclusive platform for students, alumni, and professionals to share roadmaps and unlock opportunities.
                </motion.p>
              </div>

              <div className="space-y-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleLogin(UserRole.STUDENT)}
                  className="w-full bg-white text-black py-6 rounded-2xl font-bold text-xl hover:bg-zinc-200 transition-colors flex items-center justify-center gap-3"
                >
                  Join as Student
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleLogin(UserRole.PROFESSIONAL)}
                  className="w-full border-2 border-zinc-800 bg-zinc-900/50 text-white py-6 rounded-2xl font-bold text-xl hover:bg-zinc-800 transition-colors flex items-center justify-center gap-3"
                >
                  Join as Professional
                </motion.button>
              </div>
            </div>
            
            <footer className="absolute bottom-10 text-zinc-600 text-sm uppercase tracking-widest font-bold">
              © 2024 College Connect ™
            </footer>
          </motion.div>
        ) : (
          <Dashboard key="dashboard" user={user} onLogout={() => setUser(null)} />
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
