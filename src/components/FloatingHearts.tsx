
import React from 'react';
import { motion } from 'framer-motion';

interface FloatingHeartsProps {
  isRomanticMode: boolean;
}

export const FloatingHearts: React.FC<FloatingHeartsProps> = ({ isRomanticMode }) => {
  const heartsCount = isRomanticMode ? 35 : 15;
  const hearts = Array.from({ length: heartsCount });
  const colors = ['#ff257e', '#ff2644', '#d60000', '#ffc5e6'];

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {hearts.map((_, i) => (
        <motion.div
          key={i}
          className="absolute select-none"
          style={{ 
            color: colors[i % colors.length], 
            opacity: isRomanticMode ? 0.35 : 0.2,
            filter: isRomanticMode ? 'drop-shadow(0 0 10px rgba(255,37,126,0.6))' : 'none'
          }}
          initial={{ 
            x: Math.random() * 100 + "%", 
            y: "110%", 
            scale: Math.random() * 1 + 0.5,
            rotate: Math.random() * 360
          }}
          animate={{ 
            y: "-10%",
            x: (Math.random() * 100) + "%",
            rotate: Math.random() * 360
          }}
          transition={{ 
            duration: Math.random() * 10 + (isRomanticMode ? 6 : 10), 
            repeat: Infinity, 
            ease: "linear",
            delay: Math.random() * 10
          }}
        >
          <span className="material-icons" style={{ fontSize: `${Math.random() * 4 + 2}rem` }}>favorite</span>
        </motion.div>
      ))}
    </div>
  );
};
