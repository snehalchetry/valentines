
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FloatingHearts } from './components/FloatingHearts';
import { ProposalCard } from './components/ProposalCard';
import { VideoSection } from './components/VideoSection';
import { Header } from './components/Header';
import { KissButton } from './components/KissButton';
import { SetupScreen } from './components/SetupScreen';
import { ClickParticles } from './components/ClickParticles';
import { CustomCursor } from './components/CustomCursor';
import confetti from 'canvas-confetti';

const App: React.FC = () => {
  const [step, setStep] = useState<'setup' | 'proposal' | 'accepted'>('setup');
  const [recipientName, setRecipientName] = useState<string>('');
  const [isMuted, setIsMuted] = useState(true);
  const [isRomanticMode, setIsRomanticMode] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const savedName = localStorage.getItem('recipientName');
    const savedAccepted = localStorage.getItem('proposalAccepted');
    const params = new URLSearchParams(window.location.search);
    const urlName = params.get('name');

    if (urlName) {
      setRecipientName(urlName);
      setStep('proposal');
    } else if (savedName) {
      setRecipientName(savedName);
      if (savedAccepted === 'true') {
        setStep('accepted');
      } else {
        setStep('proposal');
      }
    }
  }, []);

  const startAudio = () => {
    if (audioRef.current) {
      audioRef.current.play()
        .then(() => setIsMuted(false))
        .catch(e => console.log("Audio play blocked by browser. User must click volume button.", e));
    }
  };

  const handleStart = (name: string, video: string | null) => {
    setRecipientName(name);
    setVideoUrl(video);
    localStorage.setItem('recipientName', name);
    setStep('proposal');
    startAudio();
  };

  const handleAccept = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff257e', '#ff2644', '#d60000', '#ffc5e6']
    });
    
    localStorage.setItem('proposalAccepted', 'true');
    setStep('accepted');
    startAudio();
  };

  const handleRelive = () => {
    localStorage.removeItem('proposalAccepted');
    setStep('proposal');
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      if (isMuted) {
        audioRef.current.play().catch(e => console.log("Audio play blocked", e));
      } else {
        audioRef.current.pause();
      }
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className={`relative min-h-screen w-full flex flex-col overflow-hidden bg-background-dark transition-all duration-1000 ${isRomanticMode ? 'brightness-110' : ''}`}>
      <CustomCursor />
      <ClickParticles isRomanticMode={isRomanticMode} />

      {/* Background Effects */}
      <FloatingHearts isRomanticMode={isRomanticMode} />
      
      {/* Romantic Mode Pulsating Overlay */}
      <AnimatePresence>
        {isRomanticMode && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.1, 0.2, 0.1] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="fixed inset-0 bg-primary/20 pointer-events-none z-0 mix-blend-overlay"
          />
        )}
      </AnimatePresence>

      <div className="fixed inset-0 bg-gradient-to-b from-primary/10 via-transparent to-accent/5 pointer-events-none" />
      
      <audio 
        ref={audioRef} 
        loop 
        src="https://files.catbox.moe/oq14bs.webm" 
        preload="auto"
      />

      <Header 
        name={recipientName} 
        isMuted={isMuted} 
        onToggleMute={toggleMute} 
        showContent={step !== 'setup'}
        isRomanticMode={isRomanticMode}
        onToggleRomanticMode={() => setIsRomanticMode(!isRomanticMode)}
      />

      <main className="flex-grow flex flex-col items-center justify-center p-6 relative z-10">
        <AnimatePresence mode="wait">
          {step === 'setup' && (
            <SetupScreen key="setup" onStart={handleStart} />
          )}

          {step === 'proposal' && (
            <motion.div
              key="proposal"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md"
            >
              <ProposalCard 
                name={recipientName} 
                onAccept={handleAccept} 
              />
            </motion.div>
          )}

          {step === 'accepted' && (
            <motion.div
              key="accepted"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="w-full max-w-4xl h-full flex flex-col items-center"
            >
              <VideoSection videoUrl={videoUrl} onRelive={handleRelive} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {step !== 'setup' && (
        <div className="fixed bottom-6 right-6 z-50">
          <KissButton />
        </div>
      )}

      {/* Decorative Gradient Grain */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-[100]"></div>
    </div>
  );
};

export default App;
