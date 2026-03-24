import React, { useEffect, useRef, useState, useCallback } from 'react';
import { GameState } from '../types';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = 'UP';

export const SnakeGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameState, setGameState] = useState<GameState>({
    snake: INITIAL_SNAKE,
    food: { x: 5, y: 5 },
    direction: INITIAL_DIRECTION,
    score: 0,
    isGameOver: false,
    isPaused: true,
  });

  const [highScore, setHighScore] = useState(0);

  const generateFood = useCallback((snake: { x: number; y: number }[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // Check if food is on snake
      const onSnake = snake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!onSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setGameState({
      snake: INITIAL_SNAKE,
      food: generateFood(INITIAL_SNAKE),
      direction: INITIAL_DIRECTION,
      score: 0,
      isGameOver: false,
      isPaused: false,
    });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (gameState.direction !== 'DOWN') setGameState(prev => ({ ...prev, direction: 'UP' }));
          break;
        case 'ArrowDown':
          if (gameState.direction !== 'UP') setGameState(prev => ({ ...prev, direction: 'DOWN' }));
          break;
        case 'ArrowLeft':
          if (gameState.direction !== 'RIGHT') setGameState(prev => ({ ...prev, direction: 'LEFT' }));
          break;
        case 'ArrowRight':
          if (gameState.direction !== 'LEFT') setGameState(prev => ({ ...prev, direction: 'RIGHT' }));
          break;
        case ' ':
          setGameState(prev => ({ ...prev, isPaused: !prev.isPaused }));
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState.direction]);

  useEffect(() => {
    if (gameState.isGameOver || gameState.isPaused) return;

    const moveSnake = () => {
      setGameState(prev => {
        const head = { ...prev.snake[0] };
        switch (prev.direction) {
          case 'UP': head.y -= 1; break;
          case 'DOWN': head.y += 1; break;
          case 'LEFT': head.x -= 1; break;
          case 'RIGHT': head.x += 1; break;
        }

        // Check collisions
        if (
          head.x < 0 || head.x >= GRID_SIZE ||
          head.y < 0 || head.y >= GRID_SIZE ||
          prev.snake.some(segment => segment.x === head.x && segment.y === head.y)
        ) {
          if (prev.score > highScore) setHighScore(prev.score);
          return { ...prev, isGameOver: true };
        }

        const newSnake = [head, ...prev.snake];
        let newFood = prev.food;
        let newScore = prev.score;

        if (head.x === prev.food.x && head.y === prev.food.y) {
          newFood = generateFood(newSnake);
          newScore += 10;
        } else {
          newSnake.pop();
        }

        return { ...prev, snake: newSnake, food: newFood, score: newScore };
      });
    };

    const interval = setInterval(moveSnake, 150);
    return () => clearInterval(interval);
  }, [gameState.isGameOver, gameState.isPaused, generateFood, highScore]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Clear canvas
    ctx.fillStyle = '#050505';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid lines (jarring)
    ctx.strokeStyle = 'rgba(0, 255, 255, 0.1)';
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(canvas.width, i * cellSize);
      ctx.stroke();
    }

    // Draw snake
    gameState.snake.forEach((segment, index) => {
      ctx.fillStyle = index === 0 ? '#00ffff' : '#ff00ff';
      ctx.shadowBlur = 0;
      ctx.fillRect(segment.x * cellSize + 1, segment.y * cellSize + 1, cellSize - 2, cellSize - 2);
      
      // Add glitch lines to head
      if (index === 0 && Math.random() > 0.8) {
        ctx.fillStyle = '#ffff00';
        ctx.fillRect(segment.x * cellSize - 5, segment.y * cellSize + cellSize/2, 10, 1);
      }
    });

    // Draw food
    ctx.fillStyle = '#ffff00';
    ctx.shadowBlur = 0;
    ctx.fillRect(
      gameState.food.x * cellSize + 4,
      gameState.food.y * cellSize + 4,
      cellSize - 8,
      cellSize - 8
    );

  }, [gameState]);

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex justify-between w-full max-w-[400px] px-4 font-mono">
        <div className="text-glitch-magenta">
          SCORE: <span className="glitch-text">{gameState.score}</span>
        </div>
        <div className="text-glitch-cyan">
          HIGH: <span className="glitch-text">{highScore}</span>
        </div>
      </div>

      <div className="relative p-1 bg-black glitch-border overflow-hidden">
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="rounded shadow-2xl"
        />
        
        {(gameState.isGameOver || gameState.isPaused) && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center backdrop-blur-sm z-20">
            {gameState.isGameOver ? (
              <>
                <h2 className="text-5xl font-bold text-glitch-magenta mb-6 glitch-text uppercase tracking-widest">FATAL_ERROR</h2>
                <button
                  onClick={resetGame}
                  className="px-10 py-4 bg-glitch-magenta text-black font-bold uppercase tracking-widest hover:scale-105 transition-transform glitch-border"
                >
                  REBOOT_SYS
                </button>
              </>
            ) : (
              <>
                <h2 className="text-5xl font-bold text-glitch-cyan mb-6 glitch-text uppercase tracking-widest">SYS_HALT</h2>
                <button
                  onClick={() => setGameState(prev => ({ ...prev, isPaused: false }))}
                  className="px-10 py-4 bg-glitch-cyan text-black font-bold uppercase tracking-widest hover:scale-105 transition-transform glitch-border"
                >
                  RESUME_OP
                </button>
                <p className="mt-6 text-xs text-glitch-magenta font-mono animate-pulse tracking-widest">PRESS SPACE TO TOGGLE</p>
              </>
            )}
          </div>
        )}
      </div>

      <div className="grid grid-cols-3 gap-4 md:hidden">
        <div />
        <button onClick={() => setGameState(prev => ({ ...prev, direction: 'UP' }))} className="p-4 glitch-border bg-black text-glitch-cyan">↑</button>
        <div />
        <button onClick={() => setGameState(prev => ({ ...prev, direction: 'LEFT' }))} className="p-4 glitch-border bg-black text-glitch-cyan">←</button>
        <button onClick={() => setGameState(prev => ({ ...prev, direction: 'DOWN' }))} className="p-4 glitch-border bg-black text-glitch-cyan">↓</button>
        <button onClick={() => setGameState(prev => ({ ...prev, direction: 'RIGHT' }))} className="p-4 glitch-border bg-black text-glitch-cyan">→</button>
      </div>
    </div>
  );
};
