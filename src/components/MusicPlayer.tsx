import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Disc } from 'lucide-react';
import { motion } from 'motion/react';

const TRACKS = [
  {
    id: 1,
    title: "NEURAL_LINK_BETA",
    artist: "CYBER_CORE",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    color: "#00ffff"
  },
  {
    id: 2,
    title: "SYNTH_PSYCHOSIS",
    artist: "MODULAR_UNIT_04",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    color: "#ff00ff"
  },
  {
    id: 3,
    title: "VOID_PROTOCOL",
    artist: "BINARY_STORM",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    color: "#ff3e3e"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log("Autoplay blocked", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleSkip = (direction: 'next' | 'prev') => {
    if (direction === 'next') {
      setCurrentTrackIndex((i) => (i + 1) % TRACKS.length);
    } else {
      setCurrentTrackIndex((i) => (i - 1 + TRACKS.length) % TRACKS.length);
    }
    setIsPlaying(true);
  };

  return (
    <div className="w-full max-w-[400px] border border-neon-cyan/20 bg-black/40 p-4 font-terminal relative overflow-hidden group">
      {/* Glitch Overlay */}
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
      
      <div className="flex gap-4 items-center">
        <motion.div 
          animate={{ rotate: isPlaying ? 360 : 0 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 border border-neon-cyan flex items-center justify-center relative"
        >
          <Disc className="text-neon-cyan w-8 h-8" />
          <div className="absolute inset-0 border-t-2 border-neon-magenta animate-pulse opacity-50"></div>
        </motion.div>

        <div className="flex-1 overflow-hidden">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] bg-neon-cyan/20 text-neon-cyan px-1 uppercase leading-none">audio_sink</span>
            <span className="text-xs text-neon-magenta/50">TRACK_{currentTrack.id.toString().padStart(2, '0')}</span>
          </div>
          <h3 className="font-pixel text-[10px] truncate text-white mb-1 tracking-wider glitch-text" data-text={currentTrack.title}>
            {currentTrack.title}
          </h3>
          <p className="text-xs text-neon-cyan/70 uppercase tracking-[0.2em]">
            SRC: {currentTrack.artist}
          </p>
        </div>
      </div>

      <div className="mt-4 space-y-3">
        {/* Progress Bar */}
        <div className="h-1 bg-white/10 w-full relative">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-neon-cyan" 
            style={{ width: `${progress}%` }}
            transition={{ type: "spring", bounce: 0, duration: 0.2 }}
          />
          <div className="absolute top-0 right-0 h-full w-[2px] bg-neon-magenta shadow-[0_0_5px_rgba(255,0,255,1)]"></div>
        </div>

        <div className="flex justify-between items-center px-2">
          <div className="flex gap-4">
            <button onClick={() => handleSkip('prev')} className="text-neon-cyan hover:text-white transition-colors cursor-pointer">
              <SkipBack size={18} />
            </button>
            <button 
              onClick={() => setIsPlaying(!isPlaying)} 
              className="w-10 h-10 border border-neon-cyan flex items-center justify-center text-neon-cyan hover:bg-neon-cyan hover:text-black transition-all cursor-pointer shadow-[0_0_10px_rgba(0,255,255,0.2)]"
            >
              {isPlaying ? <Pause size={20} /> : <Play size={20} className="ml-1" />}
            </button>
            <button onClick={() => handleSkip('next')} className="text-neon-cyan hover:text-white transition-colors cursor-pointer">
              <SkipForward size={18} />
            </button>
          </div>

          <div className="flex items-center gap-2 text-neon-magenta">
            <Volume2 size={14} />
            <span className="text-[10px] tracking-widest">AMP_MAX</span>
          </div>
        </div>
      </div>

      <audio 
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => handleSkip('next')}
      />

      <div className="absolute -right-4 -bottom-4 opacity-5 pointer-events-none rotate-12">
        <Disc size={120} />
      </div>
    </div>
  );
}
