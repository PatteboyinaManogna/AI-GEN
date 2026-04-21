import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const BASE_SPEED = 150;

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [score, setScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [highScore, setHighScore] = useState(0);

  const moveSnake = useCallback(() => {
    if (isPaused || isGameOver) return;

    const newSnake = [...snake];
    const head = { ...newSnake[0] };
    head.x += direction.x;
    head.y += direction.y;

    // Boundary check
    if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
      handleGameOver();
      return;
    }

    // Self-collision check
    if (newSnake.some(segment => segment.x === head.x && segment.y === head.y)) {
      handleGameOver();
      return;
    }

    newSnake.unshift(head);

    // Food check
    if (head.x === food.x && head.y === food.y) {
      setScore(s => s + 10);
      spawnFood(newSnake);
    } else {
      newSnake.pop();
    }

    setSnake(newSnake);
  }, [snake, direction, food, isPaused, isGameOver]);

  const spawnFood = (currentSnake: typeof INITIAL_SNAKE) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    setFood(newFood);
  };

  const handleGameOver = () => {
    setIsGameOver(true);
    if (score > highScore) setHighScore(score);
  };

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
  };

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
          setIsPaused(p => !p);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    const interval = setInterval(moveSnake, BASE_SPEED - Math.min(BASE_SPEED - 50, score / 2));
    return () => clearInterval(interval);
  }, [moveSnake, score]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const unit = canvas.width / GRID_SIZE;

    // Clear board
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid lines
    ctx.strokeStyle = 'rgba(0, 255, 255, 0.05)';
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * unit, 0);
      ctx.lineTo(i * unit, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * unit);
      ctx.lineTo(canvas.width, i * unit);
      ctx.stroke();
    }

    // Draw snake
    snake.forEach((segment, i) => {
      ctx.fillStyle = i === 0 ? '#00ffff' : '#ff00ff';
      ctx.shadowBlur = i === 0 ? 15 : 5;
      ctx.shadowColor = i === 0 ? '#00ffff' : '#ff00ff';
      ctx.fillRect(segment.x * unit + 1, segment.y * unit + 1, unit - 2, unit - 2);
      ctx.shadowBlur = 0;
    });

    // Draw food
    ctx.fillStyle = '#ff00ff';
    ctx.shadowBlur = 20;
    ctx.shadowColor = '#ff3e3e';
    ctx.beginPath();
    ctx.arc(food.x * unit + unit / 2, food.y * unit + unit / 2, unit / 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
  }, [snake, food]);

  return (
    <div className="relative flex flex-col items-center">
      <div className="mb-4 flex justify-between w-full max-w-[400px] font-terminal text-2xl border-b border-neon-cyan/30 pb-2">
        <div className="flex flex-col">
          <span className="text-xs text-neon-magenta uppercase tracking-tighter opacity-70">data_points</span>
          <span className="score-glitch">{score.toString().padStart(6, '0')}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-xs text-neon-magenta uppercase tracking-tighter opacity-70">peak_sequence</span>
          <span>{highScore.toString().padStart(6, '0')}</span>
        </div>
      </div>

      <div className="relative p-2 border-2 border-neon-cyan shadow-[0_0_20px_rgba(0,255,255,0.2)] bg-black/50 backdrop-blur-sm">
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="block"
        />
        
        <AnimatePresence>
          {(isPaused || isGameOver) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center bg-black/80 backdrop-blur-md"
            >
              <div className="text-center p-8 border border-neon-magenta/50">
                <h2 className="font-pixel text-2xl mb-6 text-white glitch-text" data-text={isGameOver ? "TERMINATED" : "SYNC_PAUSED"}>
                  {isGameOver ? "TERMINATED" : "SYNC_PAUSED"}
                </h2>
                
                {isGameOver ? (
                  <button
                    onClick={resetGame}
                    className="font-pixel text-xs px-6 py-3 bg-neon-cyan text-black hover:bg-white transition-colors cursor-pointer"
                  >
                    REBOOT_CORE
                  </button>
                ) : (
                  <div className="flex flex-col gap-4">
                    <button
                      onClick={() => setIsPaused(false)}
                      className="font-pixel text-xs px-6 py-3 border border-neon-cyan text-neon-cyan hover:bg-neon-cyan hover:text-black transition-colors cursor-pointer"
                    >
                      RESUME_OPERATIONS
                    </button>
                    <p className="text-[10px] text-neon-magenta uppercase animate-pulse">
                      [ PRESS_SPACE_TO_CONTINUE ]
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-4 font-terminal text-sm text-neon-cyan/60 flex gap-4 uppercase tracking-widest">
        <span>[箭头键]_控制</span>
        <span>[空格]_挂起</span>
      </div>
    </div>
  );
}
