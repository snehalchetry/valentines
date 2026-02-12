
import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface SetupScreenProps {
  onStart: (name: string, video: string | null) => void;
}

export const SetupScreen: React.FC<SetupScreenProps> = ({ onStart }) => {
  const [name, setName] = useState('');
  const [videoUrl, setVideoUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onStart(name, videoUrl.trim() || null);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-card p-10 rounded-3xl w-full max-w-md shadow-2xl relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-4 opacity-10 text-primary">
        <span className="material-icons text-8xl">favorite</span>
      </div>

      <h2 className="text-3xl font-extrabold mb-2 text-white">Personalize It ✨</h2>
      <p className="text-white/50 text-sm mb-8">Enter the details of your special someone to generate a custom proposal link.</p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-widest font-bold text-white/40 ml-1">Recipient Name</label>
          <input 
            type="text" 
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Sarah"
            className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-white/20"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs uppercase tracking-widest font-bold text-white/40 ml-1">Video URL (Optional)</label>
          <input 
            type="url" 
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
            placeholder="Direct link to a .mp4 file"
            className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-white/20"
          />
          <p className="text-[10px] text-white/30 italic">Tip: Use a shared Google Drive or Dropbox link. We'll try to convert it for you!</p>
        </div>

        <button 
          type="submit"
          className="bg-primary hover:bg-secondary text-white font-bold py-5 rounded-2xl mt-4 glow-primary transition-all flex items-center justify-center gap-2 group shadow-xl"
        >
          Create Proposal
          <span className="material-icons group-hover:translate-x-1 transition-transform">arrow_forward</span>
        </button>
      </form>

      <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-center gap-2 text-white/10">
        <span className="material-icons text-sm">favorite</span>
        <span className="text-[10px] uppercase tracking-widest font-bold">Made with Love</span>
      </div>
    </motion.div>
  );
};
