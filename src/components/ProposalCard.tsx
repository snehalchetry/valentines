
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ProposalCardProps {
  name: string;
  onAccept: () => void;
}

interface GlitterHeart {
  id: number;
  x: number;
  delay: number;
  size: number;
}

export const ProposalCard: React.FC<ProposalCardProps> = ({ name, onAccept }) => {
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0, rotate: 0 });
  const [rejectCount, setRejectCount] = useState(0);
  const [glitterHearts, setGlitterHearts] = useState<GlitterHeart[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  const funnyMessages = [
    "Are you sure? 🥺",
    "Try again 😘",
    "Think about the kisses! 💋",
    "Don't break my heart 💔",
    "I'll ask again... 🌹",
    "Is that your final answer? 😿"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      const newHeart: GlitterHeart = {
        id: Date.now(),
        x: (Math.random() - 0.5) * 160,
        size: Math.random() * 15 + 10,
        delay: Math.random() * 0.5
      };
      setGlitterHearts(prev => [...prev.slice(-15), newHeart]);
    }, 400);

    return () => clearInterval(interval);
  }, []);

  const handleNoHover = () => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      
      // Calculate a position that feels like a "dodge"
      // We want to move it reasonably far but keep it within the card
      const padding = 80;
      const maxX = (rect.width / 2) - padding;
      const maxY = (rect.height / 2) - padding;
      
      // Pick a random spot that is significantly different from the current one
      let newX = (Math.random() * maxX * 2) - maxX;
      let newY = (Math.random() * maxY * 2) - maxY;
      
      // Ensure it's not too close to the current position to make the "jump" feel real
      const dist = Math.sqrt(Math.pow(newX - noButtonPos.x, 2) + Math.pow(newY - noButtonPos.y, 2));
      if (dist < 100) {
        newX = newX > 0 ? newX + 50 : newX - 50;
        newY = newY > 0 ? newY + 50 : newY - 50;
      }

      setNoButtonPos({ 
        x: newX, 
        y: newY,
        rotate: (Math.random() * 40) - 20 // Playful tilt
      });
      setRejectCount(prev => prev + 1);
    }
  };

  return (
    <div className="flex flex-col items-center gap-8 w-full">
      <div className="relative group">
        <div className="absolute inset-0 bg-primary/30 blur-3xl rounded-full scale-125 group-hover:scale-150 transition-transform duration-700"></div>
        <div className="w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden relative shadow-2xl border-4 border-white/20 z-10">
          <img 
            alt="Romantic Memory" 
            className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110" 
            src="https://picsum.photos/seed/love/800/800"
          />
        </div>
        <motion.div 
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-6 -right-6 w-16 h-16 bg-primary rounded-full flex items-center justify-center shadow-lg z-20"
        >
          <span className="material-icons text-white text-3xl">favorite</span>
        </motion.div>
      </div>

      <div 
        ref={containerRef}
        className="glass-card w-full p-8 md:p-12 rounded-3xl text-center relative overflow-hidden"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={rejectCount}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="mb-8"
          >
            <h1 className="text-2xl md:text-4xl font-extrabold leading-tight text-white">
              {rejectCount === 0 ? (
                <>Will you be my <br/><span className="text-primary italic font-playful text-3xl md:text-5xl text-glow">Valentine?</span> 💖</>
              ) : (
                <span className="text-secondary">{funnyMessages[(rejectCount - 1) % funnyMessages.length]}</span>
              )}
            </h1>
          </motion.div>
        </AnimatePresence>

        <div className="flex flex-col gap-4 w-full items-center relative min-h-[180px] justify-center">
          <div className="absolute pointer-events-none inset-0 flex justify-center items-center">
            <AnimatePresence>
              {glitterHearts.map((heart) => (
                <motion.span
                  key={heart.id}
                  initial={{ opacity: 0, y: 0, x: heart.x, scale: 0 }}
                  animate={{ opacity: [0, 1, 0], y: -100, x: heart.x + (Math.random() - 0.5) * 40, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 2, ease: "easeOut" }}
                  className="absolute text-primary/60 pointer-events-none select-none material-icons"
                  style={{ fontSize: heart.size, filter: 'blur(0.5px)' }}
                >
                  favorite
                </motion.span>
              ))}
            </AnimatePresence>
          </div>

          <motion.button
            // Grow the Yes button slightly as they try to click No
            animate={{ 
              scale: [1, 1.05, 1],
              width: 240 + (rejectCount * 10)
            }}
            transition={{ 
              scale: { duration: 2, repeat: Infinity, ease: "easeInOut" },
              width: { type: "spring", stiffness: 300, damping: 20 }
            }}
            whileHover={{ scale: 1.1, backgroundColor: "#ff2644" }}
            whileTap={{ scale: 0.9 }}
            onClick={onAccept}
            className="z-10 w-full max-w-[340px] bg-primary text-white font-extrabold py-5 px-8 rounded-full text-lg glow-primary transition-all flex items-center justify-center gap-2 relative shadow-xl"
          >
            Yes ❤️
          </motion.button>

          <motion.button
            animate={{ 
              x: noButtonPos.x, 
              y: noButtonPos.y,
              rotate: noButtonPos.rotate
            }}
            transition={{ 
              type: "spring", 
              stiffness: 400, 
              damping: 25,
              mass: 0.8
            }}
            onMouseEnter={handleNoHover}
            onClick={handleNoHover}
            className="absolute bg-white/5 border border-white/10 text-white/40 font-medium py-3 px-8 rounded-full text-sm hover:bg-white/10 transition-all flex items-center gap-2 whitespace-nowrap z-0"
          >
            No 💔
          </motion.button>
        </div>

        <p className="mt-8 text-white/20 text-[10px] uppercase tracking-widest leading-relaxed font-bold">
          {rejectCount > 5 ? "Resistance is futile. Just click Yes. 😘" : "Crafted with love and a little bit of magic."}
        </p>
      </div>
    </div>
  );
};
