
import React from 'react';
import { motion } from 'framer-motion';

const EntryEffect: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] } }}
      className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Dynamic Aura */}
      <motion.div 
        animate={{ 
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-[100vw] h-[100vh] bg-[radial-gradient(circle_at_center,rgba(234,88,12,0.15)_0%,transparent_70%)] blur-[100px] -z-10"
      />
      
      <div className="flex flex-col items-center">
        <div className="relative overflow-hidden h-[100px] md:h-[140px] flex items-center">
          <motion.h1 
            initial={{ y: "110%", skewY: 10 }}
            animate={{ y: 0, skewY: 0 }}
            transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1], delay: 0.4 }}
            className="text-8xl md:text-[10rem] font-black tracking-tighter uppercase leading-none"
          >
            COLLEGE
          </motion.h1>
        </div>
        
        <div className="relative overflow-hidden h-[100px] md:h-[140px] flex items-center">
          <motion.h1 
            initial={{ y: "110%", skewY: 10 }}
            animate={{ y: 0, skewY: 0 }}
            transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1], delay: 0.6 }}
            className="text-8xl md:text-[10rem] font-black tracking-tighter uppercase leading-none text-orange-600 italic"
          >
            CONNECT
          </motion.h1>
        </div>
      </div>

      <motion.div 
        initial={{ width: 0 }}
        animate={{ width: "200px" }}
        transition={{ duration: 2, ease: "easeInOut", delay: 1.2 }}
        className="h-[2px] bg-gradient-to-r from-transparent via-zinc-700 to-transparent mt-12"
      />

      <motion.div
        initial={{ opacity: 0, letterSpacing: "1em" }}
        animate={{ opacity: 1, letterSpacing: "0.5em" }}
        transition={{ delay: 1.8, duration: 1.5, ease: "easeOut" }}
        className="text-zinc-500 uppercase text-[10px] mt-8 font-medium"
      >
        Bridging Generations
      </motion.div>
    </motion.div>
  );
};

export default EntryEffect;
