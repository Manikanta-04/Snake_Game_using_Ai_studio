/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Track } from '../constants';

interface MusicPlayerProps {
  tracks: Track[];
  currentTrackIndex: number;
  onTrackChange: (index: number) => void;
  isPlaying: boolean;
  onPlayPause: (playing: boolean) => void;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({
  tracks,
  currentTrackIndex,
  onTrackChange,
  isPlaying,
  onPlayPause,
}) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [progress, setProgress] = useState(0);
  const currentTrack = tracks[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log('Autoplay blocked:', e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p);
    }
  };

  const handleSkip = (direction: 'next' | 'prev') => {
    let nextIndex = currentTrackIndex + (direction === 'next' ? 1 : -1);
    if (nextIndex >= tracks.length) nextIndex = 0;
    if (nextIndex < 0) nextIndex = tracks.length - 1;
    onTrackChange(nextIndex);
  };

  return (
    <div className="w-full bg-black border-2 border-[#00FFFF] p-6 shadow-[8px_8px_0_#FF00FF] relative overflow-hidden">
      <audio
        ref={audioRef}
        src={currentTrack.audioUrl}
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => handleSkip('next')}
      />

      <div className="flex flex-col sm:flex-row items-center gap-6 mb-8 relative z-10">
        <motion.div
          key={currentTrack.id}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative w-32 h-32 flex-shrink-0"
        >
          <img
            src={currentTrack.albumArt}
            alt={currentTrack.title}
            className="w-full h-full object-cover grayscale contrast-125 border-2 border-white"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-0 left-0 w-full h-full bg-magenta-500/20 mix-blend-color" />
        </motion.div>

        <div className="flex-1 min-w-0 text-center sm:text-left">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTrack.id}
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
            >
              <h3 className="text-2xl font-display font-bold text-white uppercase glitch-heavy tracking-tight" data-text={currentTrack.title}>
                {currentTrack.title}
              </h3>
              <p className="text-magenta-500 font-mono text-sm tracking-[0.2em] uppercase font-bold mt-1">
                SRC: {currentTrack.artist}
              </p>
            </motion.div>
          </AnimatePresence>
          
          <div className="mt-4 flex flex-wrap justify-center sm:justify-start gap-2">
            <div className="px-2 py-1 bg-white text-black text-[10px] font-bold uppercase tracking-widest">
              STATUS: SYNCED
            </div>
            <div className="px-2 py-1 border border-[#00FFFF] text-[#00FFFF] text-[10px] font-bold uppercase tracking-widest">
              BIT_RATE: 2048kbps
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {/* Progress Bar */}
        <div className="relative h-4 w-full bg-slate-900 border border-white/20 p-0.5">
          <motion.div
            className="h-full bg-white transition-colors"
            style={{ width: `${progress}%` }}
          />
          <div className="absolute inset-0 flex justify-between px-2 items-center pointer-events-none opacity-50">
            <div className="w-px h-full bg-white/20" />
            <div className="w-px h-full bg-white/20" />
            <div className="w-px h-full bg-white/20" />
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between font-mono">
          <div className="text-[10px] text-slate-500 tracking-tighter uppercase font-bold">
            CHANNEL_A // ACTIVE
          </div>

          <div className="flex items-center gap-6">
            <button
              id="prev-btn"
              onClick={() => handleSkip('prev')}
              className="text-white hover:text-[#00FFFF] transition-colors"
            >
              <SkipBack fill="currentColor" size={24} />
            </button>

            <button
              id="play-pause-btn"
              onClick={() => onPlayPause(!isPlaying)}
              className="w-14 h-14 bg-white text-black hover:bg-magenta-500 hover:text-white transition-colors flex items-center justify-center p-0"
            >
              {isPlaying ? (
                <Pause fill="currentColor" size={28} />
              ) : (
                <Play fill="currentColor" size={28} className="ml-1" />
              )}
            </button>

            <button
              id="next-btn"
              onClick={() => handleSkip('next')}
              className="text-white hover:text-[#00FFFF] transition-colors"
            >
              <SkipForward fill="currentColor" size={24} />
            </button>
          </div>

          <div className="text-[10px] text-slate-500 tracking-tighter uppercase font-bold text-right">
            MOD: FM_DISTORT
          </div>
        </div>
      </div>
    </div>
  );
};
