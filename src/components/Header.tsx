
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface HeaderProps {
  name: string;
  isMuted: boolean;
  onToggleMute: () => void;
  showContent: boolean;
  isRomanticMode: boolean;
  onToggleRomanticMode: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  name, 
  isMuted, 
  onToggleMute, 
  showContent, 
  isRomanticMode, 
  onToggleRomanticMode 
}) => {
  return (
    <header className="relative z-50 p-6 md:p-8 flex justify-between items-center w-full max-w-6xl mx-auto">
      <AnimatePresence>
        {showContent && (
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            className="flex flex-col"
          >
            <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-tertiary font-bold mb-1">
              For Someone Special
            </span>
            <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-primary text-glow">
              Hey {name || "Beautiful"} ✨
            </h2>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-3 md:gap-6">
        <AnimatePresence>
          {!isMuted && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="hidden lg:flex items-center gap-2 bg-white/5 px-4 py-1.5 rounded-full border border-primary/20 shadow-sm backdrop-blur-md"
            >
              <div className="flex gap-1 items-end h-3">
                {[1, 2, 3].map(i => (
                  <motion.div 
                    key={i}
                    animate={{ height: [4, 12, 4], backgroundColor: ['#ff257e', '#ff2644', '#ff257e'] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2 }}
                    className="w-1 rounded-full"
                  />
                ))}
              </div>
              <span className="text-[10px] font-bold text-white/80 uppercase tracking-widest">
                I Love You So - The Walters
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-center gap-2">
          {/* Romantic Mode Toggle */}
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onToggleRomanticMode}
            className={`w-12 h-12 rounded-full glass-card flex items-center justify-center transition-all group relative ${isRomanticMode ? 'border-primary/60 text-primary shadow-[0_0_20px_rgba(255,37,126,0.4)]' : 'text-white/40'}`}
          >
            <span className="material-icons relative z-10">
              {isRomanticMode ? 'auto_awesome' : 'auto_awesome_motion'}
            </span>
            {isRomanticMode && (
              <motion.div 
                layoutId="glow-romantic"
                className="absolute inset-0 rounded-full bg-primary/20 blur-md"
              />
            )}
            <div className="absolute -bottom-10 right-0 opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 px-2 py-1 rounded text-[8px] uppercase tracking-tighter whitespace-nowrap">
              Romantic Mode: {isRomanticMode ? 'On' : 'Off'}
            </div>
          </motion.button>

          {/* Volume Toggle */}
          <motion.button 
            animate={isMuted ? { scale: [1, 1.1, 1] } : {}}
            transition={{ duration: 2, repeat: Infinity }}
            onClick={onToggleMute}
            className={`w-12 h-12 rounded-full glass-card flex items-center justify-center transition-all group relative ${isMuted ? 'border-primary/40' : 'text-primary'}`}
          >
            <span className={`material-icons relative z-10 ${isMuted ? 'text-primary/60' : 'text-primary'}`}>
              {isMuted ? 'volume_off' : 'volume_up'}
            </span>
            {!isMuted && (
              <motion.div 
                layoutId="glow"
                className="absolute inset-0 rounded-full bg-primary/30 blur-md"
                initial={false}
              />
            )}
            {isMuted && (
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
              </span>
            )}
          </motion.button>
        </div>
      </div>
    </header>
  );
};
