import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music } from 'lucide-react';
import { Track } from '../types';
import { motion, AnimatePresence } from 'motion/react';

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Pulse',
    artist: 'Cyber Synth',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://picsum.photos/seed/neon1/300/300'
  },
  {
    id: '2',
    title: 'Cyber Drift',
    artist: 'Digital Ghost',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://picsum.photos/seed/neon2/300/300'
  },
  {
    id: '3',
    title: 'Synth Wave',
    artist: 'Retro Future',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://picsum.photos/seed/neon3/300/300'
  }
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const skipBackward = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.src = currentTrack.url;
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log("Audio play failed:", e));
      }
    }
  }, [currentTrackIndex]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      const p = (audio.currentTime / audio.duration) * 100;
      setProgress(isNaN(p) ? 0 : p);
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', skipForward);
    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('ended', skipForward);
    };
  }, []);

  return (
    <div className="w-full max-w-[350px] bg-black p-6 glitch-border flex flex-col gap-6 relative overflow-hidden">
      <audio ref={audioRef} />
      
      <div className="relative aspect-square glitch-border overflow-hidden group">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentTrack.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            src={currentTrack.cover}
            alt={currentTrack.title}
            className="w-full h-full object-cover grayscale contrast-150"
            referrerPolicy="no-referrer"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-glitch-magenta/20 mix-blend-overlay pointer-events-none" />
        <div className="absolute top-2 left-2 px-2 py-1 bg-black text-[8px] font-mono text-glitch-cyan border border-glitch-cyan">
          IMG_DATA_01
        </div>
      </div>

      <div className="flex flex-col items-start gap-1">
        <h3 className="text-2xl font-bold text-glitch-cyan glitch-text uppercase tracking-tighter">{currentTrack.title}</h3>
        <p className="text-glitch-magenta text-xs font-mono uppercase tracking-[0.3em]">[{currentTrack.artist}]</p>
      </div>

      <div className="flex flex-col gap-3">
        <div className="h-4 w-full bg-gray-900 border border-glitch-cyan/30 relative overflow-hidden">
          <motion.div 
            className="h-full bg-glitch-cyan"
            animate={{ width: `${progress}%` }}
            transition={{ type: 'spring', bounce: 0, duration: 0.1 }}
          />
          <div className="absolute inset-0 flex items-center justify-center text-[8px] font-mono text-white mix-blend-difference">
            LOADING_BUFFER... {Math.floor(progress)}%
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4">
        <button onClick={skipBackward} className="text-glitch-cyan hover:text-glitch-magenta transition-colors">
          <SkipBack size={24} />
        </button>
        <button 
          onClick={togglePlay}
          className="flex-1 h-12 bg-glitch-magenta text-black font-bold uppercase tracking-widest flex items-center justify-center glitch-border hover:bg-glitch-cyan transition-colors"
        >
          {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" />}
        </button>
        <button onClick={skipForward} className="text-glitch-cyan hover:text-glitch-magenta transition-colors">
          <SkipForward size={24} />
        </button>
      </div>

      <div className="flex items-center gap-4 text-glitch-cyan/50">
        <Volume2 size={14} />
        <div className="h-1 flex-1 bg-gray-900 border border-glitch-cyan/20">
          <div className="h-full w-2/3 bg-glitch-magenta" />
        </div>
      </div>
    </div>
  );
};
