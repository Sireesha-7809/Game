import React from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Terminal, Activity, Cpu } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen w-full bg-[#050505] relative overflow-hidden flex flex-col items-center screen-tear">
      {/* CRT Overlay & Noise */}
      <div className="absolute inset-0 crt-overlay z-50 pointer-events-none" />
      <div className="absolute inset-0 noise z-40 pointer-events-none" />
      
      {/* Header */}
      <header className="w-full max-w-7xl px-8 py-4 flex justify-between items-center z-30 border-b-2 border-glitch-cyan bg-black">
        <div className="flex items-center gap-4">
          <Terminal className="text-glitch-magenta animate-pulse" size={24} />
          <h1 className="text-3xl font-bold tracking-[0.2em] glitch-text uppercase">
            SYS_REMIX_V.01
          </h1>
        </div>
        
        <div className="flex items-center gap-6 text-xs font-mono">
          <div className="flex items-center gap-2">
            <Activity size={14} className="text-glitch-cyan" />
            <span className="text-glitch-cyan uppercase">UPLINK_STABLE</span>
          </div>
          <div className="flex items-center gap-2">
            <Cpu size={14} className="text-glitch-magenta" />
            <span className="text-glitch-magenta uppercase">CPU_LOAD: 42%</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl px-8 flex flex-col lg:flex-row items-start justify-center gap-8 z-20 py-12">
        
        {/* Left: System Logs */}
        <div className="hidden xl:flex flex-col gap-6 w-[300px]">
          <div className="p-4 glitch-border bg-black/80">
            <h4 className="text-sm font-bold text-glitch-magenta mb-4 border-b border-glitch-magenta/30 pb-2 uppercase tracking-widest">System_Logs</h4>
            <div className="flex flex-col gap-2 font-mono text-[10px] text-glitch-cyan/70">
              <p className="animate-pulse"> {'>'} INITIALIZING_NEURAL_LINK...</p>
              <p> {'>'} BUFFERING_AUDIO_STREAM_01</p>
              <p> {'>'} SNAKE_PROTOCOL_ACTIVE</p>
              <p className="text-glitch-magenta"> {'>'} WARNING: MEMORY_LEAK_DETECTED</p>
              <p> {'>'} RECALIBRATING_SENSORS...</p>
            </div>
          </div>

          <div className="p-4 glitch-border bg-black/80">
            <h4 className="text-sm font-bold text-glitch-cyan mb-4 border-b border-glitch-cyan/30 pb-2 uppercase tracking-widest">Input_Map</h4>
            <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
              <span className="text-gray-500">DIR_UP</span> <span className="text-glitch-magenta">[W / UP]</span>
              <span className="text-gray-500">DIR_DOWN</span> <span className="text-glitch-magenta">[S / DOWN]</span>
              <span className="text-gray-500">DIR_LEFT</span> <span className="text-glitch-magenta">[A / LEFT]</span>
              <span className="text-gray-500">DIR_RIGHT</span> <span className="text-glitch-magenta">[D / RIGHT]</span>
            </div>
          </div>
        </div>

        {/* Center: The Core */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex-1 flex flex-col items-center"
        >
          <div className="mb-6 text-center">
            <h2 className="text-6xl font-black tracking-tighter glitch-text uppercase italic">
              CORE_PROCESS
            </h2>
            <p className="text-xs text-glitch-cyan/50 font-mono mt-2 tracking-[0.5em]">SNAKE_LOGIC_EXECUTING</p>
          </div>
          
          <div className="relative">
            <div className="absolute -inset-4 border-2 border-glitch-magenta/20 animate-ping pointer-events-none" />
            <SnakeGame />
          </div>
        </motion.div>

        {/* Right: Audio Module */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full lg:w-auto flex flex-col items-center gap-8"
        >
          <div className="w-full">
            <h3 className="text-lg font-bold text-glitch-magenta mb-4 uppercase tracking-widest flex items-center gap-2">
              <span className="w-2 h-2 bg-glitch-magenta animate-pulse" />
              Audio_Module
            </h3>
            <MusicPlayer />
          </div>
          
          <div className="p-4 glitch-border bg-black/80 w-full max-w-[350px]">
            <p className="text-[10px] font-mono text-glitch-cyan leading-relaxed uppercase">
              [TRANSMISSION_START]
              <br />
              THE_VOID_IS_LOUD_TODAY. 
              FEED_THE_SNAKE. 
              CONSUME_THE_PIXELS.
              [TRANSMISSION_END]
            </p>
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="w-full py-4 border-t-2 border-glitch-magenta bg-black flex justify-center items-center z-30">
        <p className="text-xs font-mono text-glitch-cyan tracking-[0.5em] uppercase">
          TERMINAL_SESSION_ID: {Math.random().toString(36).substring(7).toUpperCase()}
        </p>
      </footer>
    </div>
  );
}
