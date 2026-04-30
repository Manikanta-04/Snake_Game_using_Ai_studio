/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { TRACKS } from './constants';
import { Trophy, Activity, Zap } from 'lucide-react';

export default function App() {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const currentTrack = TRACKS[currentTrackIndex];

  const handleScoreChange = (newScore: number) => {
    setScore(newScore);
    if (newScore > highScore) {
      setHighScore(newScore);
    }
  };

  return (
    <div className="min-h-screen bg-black text-[#00FFFF] font-mono selection:bg-magenta-500 overflow-hidden relative selection:text-white">
      {/* Visual FX Layers */}
      <div className="static-noise" />
      <div className="scanline" />
      <div className="crt-vignette" />

      {/* Header Overlay */}
      <nav className="absolute top-0 left-0 w-full p-6 flex justify-between items-center z-20">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 border-2 border-magenta-500 flex items-center justify-center bg-black shadow-[2px_2px_0_#00FFFF]">
            <Zap className="animate-pulse text-magenta-500" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-display font-bold tracking-tight text-white glitch-heavy" data-text="M_TRIX_REVENGE">
              M_TRIX_REVENGE
            </h1>
            <span className="text-[10px] font-mono tracking-widest text-[#00FFFF] block">SIGNAL_STRENGTH: 98%</span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-12">
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-bold tracking-widest uppercase opacity-60">SYSTEM_CORE</span>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-[#39FF14]">RUNNING_WITHOUT_ERROR</span>
            </div>
          </div>
        </div>
      </nav>

      <main className="relative z-10 container mx-auto h-screen flex flex-col items-center justify-center gap-8 px-4">
        
        {/* Game Area */}
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-7xl w-full">
          
          {/* Stats Bar (Left) */}
          <div className="flex flex-row lg:flex-col gap-4 w-full lg:w-32 order-2 lg:order-1">
            <motion.div 
              className="flex-1 p-4 bg-black border-2 border-magenta-500 shadow-[4px_4px_0_#00FFFF] flex flex-col items-center justify-center gap-2"
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
            >
              <Activity className="text-[#00FFFF]" size={24} />
              <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">SCORE</span>
              <span className="text-4xl font-display font-bold text-white glitch-heavy" data-text={score}>{score}</span>
            </motion.div>

            <motion.div 
              className="flex-1 p-4 bg-black border-2 border-[#00FFFF] shadow-[4px_4px_0_#FF00FF] flex flex-col items-center justify-center gap-2"
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              <Trophy className="text-magenta-500" size={24} />
              <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">RECORD</span>
              <span className="text-4xl font-display font-bold text-white glitch-heavy" data-text={highScore}>{highScore}</span>
            </motion.div>
          </div>

          {/* Central Game Stage */}
          <div className="relative order-1 lg:order-2 flex-shrink-0">
            <div className="absolute -inset-4 border border-magenta-500/20 animate-pulse pointer-events-none" />
            <div className="absolute -inset-8 border border-cyan-500/10 animate-pulse pointer-events-none delay-75" />
            <SnakeGame onScoreChange={handleScoreChange} gameColor={currentTrack.color} />
          </div>

          {/* Controls & Player (Right) */}
          <div className="flex flex-col gap-6 order-3 w-full lg:max-w-md">
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <MusicPlayer
                tracks={TRACKS}
                currentTrackIndex={currentTrackIndex}
                onTrackChange={setCurrentTrackIndex}
                isPlaying={isPlaying}
                onPlayPause={setIsPlaying}
              />
            </motion.div>
            
            {/* Guide */}
            <motion.div 
              className="p-6 bg-black border-2 border-slate-800 shadow-[4px_4px_0_#333]"
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#00FFFF] mb-3">COMMAND_LIST</h4>
              <ul className="text-sm text-slate-500 space-y-2 font-mono leading-tight uppercase">
                <li className="flex justify-between"><span>MOVE:</span> <span className="text-white">&lt;ARROWS&gt;</span></li>
                <li className="flex justify-between"><span>PAUSE:</span> <span className="text-white">&lt;SPACE&gt;</span></li>
                <li className="flex justify-between"><span>GOAL:</span> <span className="text-white">CONSUME_NODES</span></li>
                <li className="flex justify-between"><span>WARN:</span> <span className="text-magenta-500">AVOID_SELF</span></li>
              </ul>
            </motion.div>
          </div>
        </div>
      </main>

      {/* Decorative vertical rail text */}
      <div className="fixed left-8 top-1/2 -translate-y-1/2 flex items-center gap-6 writing-vertical opacity-30 pointer-events-none">
        <span className="text-[10px] font-bold uppercase tracking-[0.8em] text-magenta-500">M_CHINE_SYNCODE_EST_2026</span>
        <div className="h-32 w-px bg-white/20" />
      </div>

      <div className="fixed right-8 top-1/2 -translate-y-1/2 flex items-center gap-6 writing-vertical rotate-180 opacity-30 pointer-events-none">
        <span className="text-[10px] font-bold uppercase tracking-[0.8em] text-[#00FFFF]">SIGNAL_INTERCEPT_ACTIVE</span>
        <div className="h-32 w-px bg-white/20" />
      </div>

      <style>{`
        .writing-vertical {
          writing-mode: vertical-rl;
        }
      `}</style>
    </div>
  );
}
