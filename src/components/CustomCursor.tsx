
import React, { useEffect, useState, useCallback } from 'react';
import { motion, useSpring, useMotionValue, AnimatePresence } from 'framer-motion';

interface Sparkle {
  id: number;
  x: number;
  y: number;
  size: number;
  rotation: number;
}

export const CustomCursor: React.FC = () => {
  const [isPointer, setIsPointer] = useState(false);
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 25, stiffness: 300 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  const addSparkle = useCallback((x: number, y: number) => {
    const id = Date.now() + Math.random();
    setSparkles(prev => [
      ...prev.slice(-15), // Limit number of sparkles for performance
      {
        id,
        x: x + (Math.random() - 0.5) * 10,
        y: y + (Math.random() - 0.5) * 10,
        size: Math.random() * 4 + 2,
        rotation: Math.random() * 360,
      }
    ]);

    setTimeout(() => {
      setSparkles(prev => prev.filter(s => s.id !== id));
    }, 800);
  }, []);

  useEffect(() => {
    let lastX = 0;
    let lastY = 0;

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      
      const dist = Math.sqrt(Math.pow(e.clientX - lastX, 2) + Math.pow(e.clientY - lastY, 2));
      if (dist > 15) { // Only add sparkles when moving
        addSparkle(e.clientX, e.clientY);
        lastX = e.clientX;
        lastY = e.clientY;
      }
      
      const target = e.target as HTMLElement;
      setIsPointer(
        window.getComputedStyle(target).cursor === 'pointer' || 
        target.tagName.toLowerCase() === 'button' ||
        target.tagName.toLowerCase() === 'a' ||
        target.closest('button') !== null
      );
    };

    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, [cursorX, cursorY, addSparkle]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] hidden md:block">
      {/* Glitter Trail */}
      <AnimatePresence>
        {sparkles.map(s => (
          <motion.div
            key={s.id}
            initial={{ opacity: 1, scale: 0 }}
            animate={{ opacity: 0, scale: 1.5, rotate: s.rotation }}
            exit={{ opacity: 0 }}
            style={{ left: s.x, top: s.y }}
            className="absolute"
          >
            <div 
              style={{ width: s.size, height: s.size }}
              className="bg-white rounded-full shadow-[0_0_10px_white]"
            />
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Main Cursor Animations (No Heart Icon) */}
      <motion.div
        style={{
          translateX: cursorXSpring,
          translateY: cursorYSpring,
          left: -12,
          top: -12,
        }}
        animate={{
          scale: isPointer ? 1.5 : 1,
          rotate: isPointer ? 15 : 0,
        }}
        className="drop-shadow-[0_0_10px_rgba(255,37,126,0.8)]"
      >
        {/* Heart icon removed as requested */}
      </motion.div>
      
      {/* Glow */}
      <motion.div
        style={{
          translateX: cursorX,
          translateY: cursorY,
          left: -20,
          top: -20,
        }}
        animate={{
          scale: isPointer ? 2.5 : 1.5,
          opacity: isPointer ? 0.4 : 0.2
        }}
        className="w-10 h-10 bg-primary/40 rounded-full blur-2xl"
      />
    </div>
  );
};
