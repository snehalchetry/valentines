
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Particle {
  id: number;
  x: number;
  y: number;
  angle: number;
  velocity: number;
  size: number;
}

interface ClickParticlesProps {
  isRomanticMode: boolean;
}

export const ClickParticles: React.FC<ClickParticlesProps> = ({ isRomanticMode }) => {
  const [particles, setParticles] = useState<Particle[]>([]);
  const colors = ['#ff257e', '#ff2644', '#d60000', '#ffc5e6'];

  const addParticles = useCallback((e: MouseEvent) => {
    const newParticles: Particle[] = [];
    const count = isRomanticMode ? 16 : 8;
    const clickId = Date.now();

    for (let i = 0; i < count; i++) {
      newParticles.push({
        id: clickId + i,
        x: e.clientX,
        y: e.clientY,
        angle: (Math.PI * 2 * i) / count + (Math.random() * 0.5),
        velocity: Math.random() * (isRomanticMode ? 150 : 100) + 50,
        size: Math.random() * (isRomanticMode ? 15 : 10) + 5,
      });
    }

    setParticles((prev) => [...prev, ...newParticles]);

    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => !newParticles.find((np) => np.id === p.id)));
    }, 1000);
  }, [isRomanticMode]);

  useEffect(() => {
    window.addEventListener('mousedown', addParticles);
    return () => window.removeEventListener('mousedown', addParticles);
  }, [addParticles]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9998] overflow-hidden">
      <AnimatePresence>
        {particles.map((p, idx) => (
          <motion.div
            key={p.id}
            initial={{ 
              x: p.x, 
              y: p.y, 
              opacity: 1, 
              scale: 0 
            }}
            animate={{ 
              x: p.x + Math.cos(p.angle) * p.velocity,
              y: p.y + Math.sin(p.angle) * p.velocity,
              opacity: 0,
              scale: [0, 1.5, 0.5],
              rotate: p.angle * 180 / Math.PI
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute"
            style={{ 
              fontSize: p.size, 
              color: colors[idx % colors.length],
              filter: isRomanticMode ? 'drop-shadow(0 0 8px rgba(255,37,126,0.8))' : 'none'
            }}
          >
            <span className="material-icons" style={{ fontSize: 'inherit' }}>favorite</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
