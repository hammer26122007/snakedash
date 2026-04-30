import { useState, useEffect, useCallback, useRef } from 'react';

type Point = { x: number; y: number };
type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

const GRID_SIZE = 20;
const INITIAL_SPEED = 150;

export function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>([
    { x: 10, y: 10 },
    { x: 10, y: 11 },
    { x: 10, y: 12 },
  ]);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>('UP');
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  
  const directionRef = useRef(direction);
  const snakeRef = useRef(snake);
  const speedRef = useRef(INITIAL_SPEED);

  useEffect(() => {
    directionRef.current = direction;
    snakeRef.current = snake;
  }, [direction, snake]);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // Make sure food doesn't spawn on snake
      // eslint-disable-next-line no-loop-func
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    const initialSnake = [
      { x: 10, y: 10 },
      { x: 10, y: 11 },
      { x: 10, y: 12 },
    ];
    setSnake(initialSnake);
    setDirection('UP');
    directionRef.current = 'UP';
    setScore(0);
    speedRef.current = INITIAL_SPEED;
    setIsGameOver(false);
    setFood(generateFood(initialSnake));
    setIsPlaying(true);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent scrolling when playing
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (!isPlaying) {
        if (e.key === ' ' || e.key === 'Enter') {
          resetGame();
        }
        return;
      }

      const currentDir = directionRef.current;
      
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
          if (currentDir !== 'DOWN') setDirection('UP');
          break;
        case 'ArrowDown':
        case 's':
          if (currentDir !== 'UP') setDirection('DOWN');
          break;
        case 'ArrowLeft':
        case 'a':
          if (currentDir !== 'RIGHT') setDirection('LEFT');
          break;
        case 'ArrowRight':
        case 'd':
          if (currentDir !== 'LEFT') setDirection('RIGHT');
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying]);

  useEffect(() => {
    if (!isPlaying || isGameOver) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const currentDir = directionRef.current;
        const newHead = { ...head };

        switch (currentDir) {
          case 'UP': newHead.y -= 1; break;
          case 'DOWN': newHead.y += 1; break;
          case 'LEFT': newHead.x -= 1; break;
          case 'RIGHT': newHead.x += 1; break;
        }

        // Collision with walls
        if (
          newHead.x < 0 || 
          newHead.x >= GRID_SIZE || 
          newHead.y < 0 || 
          newHead.y >= GRID_SIZE ||
          prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)
        ) {
          setIsGameOver(true);
          setIsPlaying(false);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Eat food
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 10);
          setFood(generateFood(newSnake));
          speedRef.current = Math.max(50, INITIAL_SPEED - Math.floor(score / 50) * 10);
        } else {
          newSnake.pop(); // Remove tail if no food eaten
        }

        return newSnake;
      });
    };

    const interval = setInterval(moveSnake, speedRef.current);
    return () => clearInterval(interval);
  }, [isPlaying, isGameOver, food, score, generateFood]);

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-neutral-950/90 border-2 border-fuchsia-500 shadow-[0_0_20px_rgba(217,70,239,0.5)] backdrop-blur-sm relative">
      <div className="absolute inset-0 pointer-events-none opacity-[0.05] bg-[linear-gradient(transparent_50%,rgba(0,0,0,1)_50%)] bg-[length:100%_4px]"></div>
      
      {/* HUD */}
      <div className="w-full flex justify-between items-center mb-6 px-4 font-pixel text-fuchsia-400">
        <div className="flex flex-col gap-1 text-xs">
          <span>SCORE</span>
          <span className="text-xl text-yellow-300 drop-shadow-[0_0_8px_rgba(253,224,71,0.8)]">
            {score.toString().padStart(4, '0')}
          </span>
        </div>
        <div className="text-xs uppercase blink-slow text-red-500">
          {isGameOver ? 'SYS_FAIL' : isPlaying ? 'ACTIVE' : 'STANDBY'}
        </div>
      </div>

      {/* Game Grid */}
      <div 
        className="grid bg-[#050510] border border-fuchsia-500/30 relative"
        style={{ 
          gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
          width: 'min(70vh, 100%)',
          aspectRatio: '1/1'
        }}
      >
        {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
          const x = i % GRID_SIZE;
          const y = Math.floor(i / GRID_SIZE);
          const isSnake = snake.some(s => s.x === x && s.y === y);
          const isHead = snake[0].x === x && snake[0].y === y;
          const isFood = food.x === x && food.y === y;
          
          return (
            <div 
              key={i} 
              className={`w-full h-full border border-neutral-900/40 ${
                isHead ? 'bg-fuchsia-300 shadow-[0_0_10px_#f0abfc]' : 
                isSnake ? 'bg-fuchsia-600 shadow-[0_0_5px_#c026d3]' : 
                isFood ? 'bg-yellow-400 shadow-[0_0_12px_#facc15]' : 
                'bg-transparent'
              }`}
            />
          );
        })}

        {/* Overlay block for start / game over */}
        {!isPlaying && (
          <div className="absolute inset-0 bg-neutral-950/80 flex flex-col items-center justify-center font-pixel text-center p-4">
            {isGameOver ? (
              <>
                <h2 className="text-red-500 text-2xl mb-4 drop-shadow-[0_0_10px_#ef4444]">CRASH</h2>
                <p className="text-neutral-400 text-xs mb-8">FINAL SCORE: {score}</p>
                <button 
                  onClick={resetGame}
                  className="bg-fuchsia-600 text-neutral-950 px-6 py-3 text-sm hover:bg-fuchsia-500 hover:shadow-[0_0_15px_#d946ef] transition-all"
                >
                  REBOOT SYS
                </button>
              </>
            ) : (
              <>
                <h2 className="text-fuchsia-400 text-xl lg:text-3xl mb-8 drop-shadow-[0_0_10px_#d946ef] animate-pulse">SNAKE_PROTOCOL</h2>
                <button 
                  onClick={resetGame}
                  className="bg-cyan-500 text-neutral-950 px-6 py-3 text-xs lg:text-sm hover:bg-cyan-400 hover:shadow-[0_0_15px_#22d3ee] transition-all"
                >
                  INITIALIZE
                </button>
                <div className="mt-8 text-neutral-500 text-[10px] font-mono">USE ARROW KEYS OR WASD</div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
