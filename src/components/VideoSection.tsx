
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface VideoSectionProps {
  videoUrl: string | null;
  onRelive: () => void;
}

export const VideoSection: React.FC<VideoSectionProps> = ({ videoUrl, onRelive }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [loadingTextIndex, setLoadingTextIndex] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const playAttemptRef = useRef<number | null>(null);

  const loadingPhrases = [
    "Weaving the golden threads of our story...",
    "Gently unfolding the wings of our love...",
    "The universe is making room for our joy...",
    "Counting the beats until our song begins...",
    "Sketching our future on a canvas of stars...",
    "A moment of patience for a lifetime of us...",
    "Whispering our names to the soft evening light..."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setLoadingTextIndex((prev) => (prev + 1) % loadingPhrases.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [loadingPhrases.length]);

  const getDirectVideoUrl = (url: string | null): string => {
    if (!url) return "https://cdn.pixabay.com/vimeo/457100411/couple-51525.mp4?width=1280&hash=0693a778c7726487e91f6305608796850c954e9e";
    
    let processedUrl = url.trim();
    
    if (processedUrl.includes('dropbox.com')) {
      processedUrl = processedUrl
        .replace('www.dropbox.com', 'dl.dropboxusercontent.com')
        .replace('?dl=0', '')
        .replace('?dl=1', '');
    }
    
    if (processedUrl.includes('drive.google.com')) {
      let fileId = '';
      const dMatch = processedUrl.match(/\/d\/(.+?)(?:\/|$)/);
      const idMatch = processedUrl.match(/[?&]id=(.+?)(?:&|$)/);
      
      if (dMatch) fileId = dMatch[1];
      else if (idMatch) fileId = idMatch[1];
      
      if (fileId) {
        // Using the export=download endpoint for direct video stream access
        processedUrl = `https://docs.google.com/uc?export=download&id=${fileId}`;
      }
    }

    return processedUrl;
  };

  const finalVideoUrl = getDirectVideoUrl(videoUrl);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const attemptPlay = async () => {
      try {
        setIsLoading(true);
        setHasError(false);
        
        // Brief pause to allow DOM stabilization
        await new Promise(resolve => setTimeout(resolve, 800));
        
        if (videoRef.current) {
          videoRef.current.muted = true;
          videoRef.current.playsInline = true;
          const playPromise = videoRef.current.play();
          
          if (playPromise !== undefined) {
            await playPromise;
            setIsPaused(false);
            setIsLoading(false);
          }
        }
      } catch (error) {
        console.warn("Autoplay was prevented. Waiting for user interaction.", error);
        setIsPaused(true);
        setIsLoading(false);
      }
    };

    attemptPlay();

    return () => {
      if (playAttemptRef.current) window.clearTimeout(playAttemptRef.current);
    };
  }, [finalVideoUrl]);

  const handleManualPlay = () => {
    if (videoRef.current) {
      videoRef.current.muted = false;
      videoRef.current.play().catch(e => console.error("Could not play video:", e));
    }
    setIsPaused(false);
    setIsLoading(false);
  };

  return (
    <div className="w-full flex flex-col items-center gap-10 py-10">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="text-center"
      >
        <h2 className="font-playful text-6xl md:text-8xl text-primary mb-4 drop-shadow-lg text-glow">She said Yes! 💍</h2>
        <p className="text-white/70 text-lg md:text-2xl max-w-2xl mx-auto leading-relaxed italic font-light">
          Thank you for choosing me. I'm the luckiest person in the world today. Thank you for loving and caring for me so much. Here's a little something for you my dear love...
        </p>
      </motion.div>

      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 1 }}
        className="relative w-full aspect-video md:aspect-[16/9] max-w-5xl glass-card rounded-[2.5rem] overflow-hidden p-2 group shadow-[0_0_60px_rgba(255,37,126,0.15)]"
      >
        <AnimatePresence>
          {isLoading && !hasError && (
            <motion.div 
              key="loading-overlay"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#0f0105] backdrop-blur-2xl rounded-[2.3rem]"
            >
              <div className="relative">
                <motion.div
                  animate={{ 
                    scale: [1, 1.4, 1],
                    opacity: [0.2, 0.5, 0.2],
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 bg-primary/30 blur-3xl rounded-full"
                />
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="text-primary relative z-10"
                >
                  <span className="material-icons text-8xl drop-shadow-[0_0_20px_rgba(255,37,126,0.4)]">favorite</span>
                </motion.div>
              </div>
              
              <motion.div 
                key={loadingTextIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 1 }}
                className="mt-12"
              >
                <p className="text-tertiary/90 text-xl font-playful italic tracking-wide px-8 text-center max-w-lg">
                  "{loadingPhrases[loadingTextIndex]}"
                </p>
              </motion.div>
              
              <div className="absolute bottom-16 w-48 h-0.5 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  animate={{ x: [-200, 200] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                  className="w-full h-full bg-gradient-to-r from-transparent via-primary to-transparent"
                />
              </div>
            </motion.div>
          )}

          {hasError && (
            <motion.div 
              key="error-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-background-dark/95 backdrop-blur-3xl rounded-[2.3rem] p-12 text-center"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="mb-8"
              >
                <span className="material-icons text-secondary/20 text-9xl">heart_broken</span>
              </motion.div>
              <h3 className="text-3xl font-playful text-white mb-4 italic">A Soft Whisper in the Wind</h3>
              <p className="text-white/40 text-lg max-w-sm mb-10 leading-relaxed font-light">
                It seems our memory is taking a moment to catch its breath. Let's try to gently wake it up.
              </p>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.reload()}
                className="bg-primary text-white px-12 py-4 rounded-full text-sm font-bold uppercase tracking-[0.4em] shadow-2xl hover:brightness-110 transition-all border border-white/20"
              >
                Re-open the Gift
              </motion.button>
            </motion.div>
          )}

          {isPaused && !isLoading && !hasError && (
            <motion.div
              key="pause-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/50 backdrop-blur-sm transition-colors cursor-pointer group/overlay"
              onClick={handleManualPlay}
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-32 h-32 bg-primary/80 text-white rounded-full flex items-center justify-center shadow-[0_0_80px_rgba(255,37,126,0.5)] mb-8 border-2 border-white/20"
              >
                <span className="material-icons text-7xl ml-2">play_arrow</span>
              </motion.div>
              <p className="text-white font-playful text-3xl italic tracking-wider opacity-90 group-hover/overlay:opacity-100 transition-all">
                Tap to begin our journey
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <video 
          ref={videoRef}
          src={finalVideoUrl}
          controls={!isLoading && !isPaused}
          playsInline
          muted
          autoPlay
          crossOrigin="anonymous"
          onLoadStart={() => setIsLoading(true)}
          onCanPlay={() => setIsLoading(false)}
          onPlaying={() => {
            setIsLoading(false);
            setIsPaused(false);
          }}
          onWaiting={() => setIsLoading(true)}
          onPause={() => setIsPaused(true)}
          onPlay={() => {
            setIsPaused(false);
            setIsLoading(false);
          }}
          onError={(e) => {
            console.error("Video load error:", e);
            setIsLoading(false);
            setHasError(true);
          }}
          className="w-full h-full object-cover rounded-[2.3rem] shadow-2xl"
        />
        
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/50 via-transparent to-black/20 rounded-[2.3rem]"></div>
      </motion.div>

      <div className="flex flex-wrap justify-center gap-8 mt-6">
        <motion.button 
          whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
          whileTap={{ scale: 0.95 }}
          onClick={onRelive}
          className="flex items-center gap-3 bg-white/5 border border-white/10 px-12 py-5 rounded-full text-white/70 transition-all font-medium tracking-widest text-sm uppercase"
        >
          <span className="material-icons text-xl">auto_fix_high</span>
          Relive the Magic
        </motion.button>
        <motion.button 
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            const text = "They said Yes! 💍💖 Witness our beautiful journey:";
            const url = window.location.href;
            window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
          }}
          className="flex items-center gap-3 bg-primary text-white px-14 py-5 rounded-full font-bold shadow-2xl hover:brightness-110 transition-all border border-white/20 uppercase tracking-widest text-sm"
        >
          <span className="material-icons text-xl">share</span>
          Share Our Love
        </motion.button>
      </div>
    </div>
  );
};
