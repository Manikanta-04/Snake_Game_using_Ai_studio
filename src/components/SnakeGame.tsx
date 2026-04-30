/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { GRID_SIZE, CANVAS_SIZE, INITIAL_SPEED, SPEED_INCREMENT, MIN_SPEED } from '../constants';

interface Point {
  x: number;
  y: number;
}

interface SnakeGameProps {
  onScoreChange: (score: number) => void;
  gameColor: string;
}

export const SnakeGame: React.FC<SnakeGameProps> = ({ onScoreChange, gameColor }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 15, y: 15 });
  const [direction, setDirection] = useState<Point>({ x: 0, y: -1 });
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [score, setScore] = useState(0);
  const [speed, setSpeed] = useState(INITIAL_SPEED);
  
  const lastUpdateRef = useRef<number>(0);
  const requestRef = useRef<number>(0);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood(generateFood([{ x: 10, y: 10 }]));
    setDirection({ x: 0, y: -1 });
    setIsGameOver(false);
    setIsPaused(false);
    setScore(0);
    setSpeed(INITIAL_SPEED);
    onScoreChange(0);
  };

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      // Check collision with self
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food collision
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(prev => {
          const newScore = prev + 10;
          onScoreChange(newScore);
          return newScore;
        });
        setFood(generateFood(newSnake));
        setSpeed(prev => Math.max(MIN_SPEED, prev - SPEED_INCREMENT));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused, generateFood, onScoreChange]);

  const gameLoop = useCallback((time: number) => {
    if (lastUpdateRef.current === 0) lastUpdateRef.current = time;
    const progress = time - lastUpdateRef.current;

    if (progress > speed) {
      moveSnake();
      lastUpdateRef.current = time;
    }

    requestRef.current = requestAnimationFrame(gameLoop);
  }, [moveSnake, speed]);

  useEffect(() => {
    requestRef.current = requestAnimationFrame(gameLoop);
    return () => cancelAnimationFrame(requestRef.current);
  }, [gameLoop]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x === 0) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          setIsPaused(prev => !prev);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const blockSize = CANVAS_SIZE / GRID_SIZE;

    // Clear canvas
    ctx.fillStyle = '#020617'; // slate-950
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    // Draw grid lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * blockSize, 0);
      ctx.lineTo(i * blockSize, CANVAS_SIZE);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * blockSize);
      ctx.lineTo(CANVAS_SIZE, i * blockSize);
      ctx.stroke();
    }

    // Draw snake
    snake.forEach((segment, i) => {
      const isHead = i === 0;
      ctx.fillStyle = isHead ? gameColor : '#fff';
      
      const padding = 1;
      ctx.fillRect(
        segment.x * blockSize + padding,
        segment.y * blockSize + padding,
        blockSize - padding * 2,
        blockSize - padding * 2
      );

      // Simple glitch effect on head
      if (isHead && Math.random() > 0.95) {
        ctx.fillStyle = '#ff00ff';
        ctx.fillRect(segment.x * blockSize - 5, segment.y * blockSize, 10, 2);
      }
    });

    // Draw food
    ctx.fillStyle = Math.random() > 0.5 ? '#00ffff' : '#ff00ff';
    ctx.fillRect(
      food.x * blockSize + 4,
      food.y * blockSize + 4,
      blockSize - 8,
      blockSize - 8
    );

  }, [snake, food, gameColor]);

  return (
    <div className="relative group">
      <canvas
        ref={canvasRef}
        width={CANVAS_SIZE}
        height={CANVAS_SIZE}
        className="border-4 border-magenta-500 shadow-[8px_8px_0_#00ffff]"
      />
      
      {(isGameOver || isPaused) && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/90 backdrop-blur-sm border-4 border-white">
          <div className="text-center p-8">
            <h2 className="text-4xl font-display font-bold mb-4 tracking-tighter text-white glitch-heavy" data-text={isGameOver ? 'SYSTEM_FAILURE' : 'SIGNAL_PAUSED'}>
              {isGameOver ? 'SYSTEM_FAILURE' : 'SIGNAL_PAUSED'}
            </h2>
            {isGameOver && (
              <p className="text-magenta-500 mb-6 font-mono font-bold tracking-widest uppercase">SCORE_FINAL: {score}</p>
            )}
            <button
              id="game-action-btn"
              onClick={isGameOver ? resetGame : () => setIsPaused(false)}
              className="px-10 py-4 bg-white text-black font-display font-bold uppercase tracking-[0.2em] hover:bg-magenta-500 hover:text-white transition-colors duration-150 active:translate-y-1 block mx-auto"
            >
              {isGameOver ? 'REBOOT' : 'CONTINUE'}
            </button>
            <p className="mt-6 text-[10px] text-slate-500 font-mono uppercase tracking-[0.3em]">
              INPUT: ARROWS | PAUSE: SPACE
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
