import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Terminal, Cpu, Radio, ShieldAlert } from 'lucide-react';

const SystemStatus = () => (
  <div className="hidden lg:flex flex-col gap-4 font-terminal text-[10px] uppercase tracking-widest fixed left-8 top-1/2 -translate-y-1/2 border-l border-neon-cyan/20 pl-4 py-8">
    <div className="flex items-center gap-2 text-neon-cyan animate-pulse">
      <Cpu size={12} />
      <span>OS_VERSION: v.GLITCH-1.0</span>
    </div>
    <div className="flex items-center gap-2 text-neon-magenta">
      <Radio size={12} />
      <span>FREQ: 88.4 MHz</span>
    </div>
    <div className="flex items-center gap-2 text-neon-cyan/50">
      <ShieldAlert size={12} />
      <span>SECURITY: COMPROMISED</span>
    </div>
    <div className="mt-8 space-y-1 text-neon-cyan/30">
      <p>0x00A1F » INITIALIZING...</p>
      <p>0x00B22 » SYNC_ESTABLISHED</p>
      <p>0x00C44 » MEMORY_LEAK_DETECTED</p>
      <p>0x00D99 » NEURAL_LINK_ACTIVE</p>
    </div>
  </div>
);

const Header = () => (
  <header className="flex justify-between items-center px-8 py-4 border-b border-white/10 backdrop-blur-sm relative z-50">
    <div className="flex items-center gap-4">
      <div className="w-8 h-8 bg-neon-magenta flex items-center justify-center font-pixel text-black text-[10px]">
        G
      </div>
      <div>
        <h1 className="font-pixel text-xs tracking-tighter text-white glitch-text" data-text="GLITCH_SYNAPSE">
          GLITCH_SYNAPSE
        </h1>
        <p className="font-terminal text-[10px] text-neon-cyan opacity-70">X_COORD: 45.22 | Y_COORD: 10.05</p>
      </div>
    </div>

    <div className="flex gap-8 font-terminal text-xs text-neon-cyan/60">
      <span className="hover:text-neon-magenta transition-colors cursor-crosshair">[ DATA_VAULT ]</span>
      <span className="hover:text-neon-magenta transition-colors cursor-crosshair">[ NETWORK_NODES ]</span>
      <span className="hover:text-neon-magenta transition-colors cursor-crosshair text-neon-magenta">[ NEURAL_PLAY ]</span>
    </div>
  </header>
);

export default function App() {
  const [glitchFactor, setGlitchFactor] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitchFactor(Math.random());
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-black relative flex flex-col selection:bg-neon-magenta selection:text-white">
      {/* Background Static Logic */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-0">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/60-lines.png')]"></div>
      </div>

      <Header />
      <SystemStatus />

      <main className="flex-1 flex flex-col lg:flex-row items-center justify-center gap-12 p-8 relative z-10">
        {/* Game Window Container */}
        <div className="relative group">
          {/* Decorative Corner Glitches */}
          <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-neon-cyan group-hover:scale-150 transition-transform"></div>
          <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-neon-magenta group-hover:scale-150 transition-transform"></div>
          
          <SnakeGame />
        </div>

        {/* Music Player Container */}
        <div className="flex flex-col gap-6 w-full lg:w-auto">
          <div className="font-pixel text-[8px] text-neon-magenta flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-neon-magenta animate-ping"></span>
            LIVE_AUDIO_SYNC_ACTIVE
          </div>
          <MusicPlayer />
          
          <div className="p-4 border border-white/5 bg-white/5 font-terminal text-[10px] text-neon-cyan/40">
            <p className="mb-2 border-b border-white/10 pb-1 text-neon-cyan/60 tracking-widest uppercase italic">Console_Feed:</p>
            <div className="space-y-1">
              <p>{'>'} USER_INPUT_DETECTED: OK</p>
              <p>{'>'} AUDIO_BUFFER_STREAMING: 128KBPS</p>
              <p>{'>'} SNAKE_POS_X_Y: UPDATING...</p>
              <p className="text-neon-magenta/60">{'>'} WARNING: REALITY_SKEW_THRESHOLD_REACHED</p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer / Status Bar */}
      <footer className="px-8 py-4 border-t border-white/10 flex justify-between items-center font-terminal text-[10px] text-neon-cyan/40">
        <div className="flex gap-4">
          <span>LATENCY: 12ms</span>
          <span>UPTIME: 99.9%</span>
          <span className="text-neon-magenta">CPU_LOAD: 82%</span>
        </div>
        <div className="flex gap-2">
          <span>© 20XX_GLITCH_CORP</span>
          <span className="text-white/20">|</span>
          <span>ENCRYPTION: AES-256</span>
        </div>
      </footer>

      {/* Screen Glitch Effect Overlay */}
      {glitchFactor > 0.95 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] pointer-events-none bg-neon-magenta/20 backdrop-invert h-1/2 top-4 animate-pulse"
        />
      )}
    </div>
  );
}
