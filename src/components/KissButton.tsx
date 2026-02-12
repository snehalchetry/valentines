
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const KissButton: React.FC = () => {
  const [kisses, setKisses] = useState<{id: number, x: number}[]>([]);

  const handleKiss = () => {
    const newId = Date.now();
    setKisses(prev => [...prev, { id: newId, x: Math.random() * 160 - 80 }]);
    setTimeout(() => {
      setKisses(prev => prev.filter(k => k.id !== newId));
    }, 2000);
  };

  return (
    <div className="relative group flex flex-col items-end">
      <AnimatePresence>
        {kisses.map(kiss => (
          <motion.div
            key={kiss.id}
            initial={{ y: 0, opacity: 1, scale: 0.5 }}
            animate={{ y: -200, opacity: 0, scale: 2, x: kiss.x }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute right-6 pointer-events-none text-4xl"
          >
            💋
          </motion.div>
        ))}
      </AnimatePresence>

      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleKiss}
        className="glass-card flex items-center gap-3 p-3 rounded-full shadow-2xl hover:border-primary/50 transition-all border border-white/10 group"
      >
        <motion.div 
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-primary/40 transition-colors"
        >
          <span className="material-icons text-primary text-xl">favorite</span>
        </motion.div>
        
        <div className="max-w-0 group-hover:max-w-xs transition-all duration-500 overflow-hidden pr-2 whitespace-nowrap">
          <div className="text-left">
            <span className="font-playful text-lg text-white block leading-tight">
              50% off on kisses
            </span>
            <span className="text-[8px] uppercase tracking-widest text-secondary font-bold">
              on Valentines Day 💋
            </span>
          </div>
        </div>
      </motion.button>
    </div>
  );
};
