import { useEffect, useState } from 'react'
import Board from './components/Board'
import './App.css'
import { generateHamiltonianCycle, key } from "./components/hamelton";
import type { Coord } from "./components/hamelton";


interface coords {
  x: number,
  y: number
}

function App() {
  const GRID_SIZE = 20;
  const [snakePos, setSnakePos] = useState<coords[]>([{ x: 0, y: 0 }]);
  const [direction, setDirection] = useState<{ dx: number, dy: number }>({ dx: 1, dy: 0 });
  const [food, setFood] = useState<coords>({
    x: Math.floor(Math.random() * GRID_SIZE),
    y: Math.floor(Math.random() * GRID_SIZE)
  });
  const [gameOver, setGameOver] = useState<boolean>(false);
  const [points, setPoints] = useState<number>(0);
  const [nextDirection, setNextDirection] = useState<{ dx: number; dy: number }>({ dx: 1, dy: 0 });
  const [timer, setTimer] = useState<number>(0);
  const [isAuto, setIsAuto] = useState<boolean>(false);

  // Generate Hamiltonian cycle once
  const { path, nextMap } = generateHamiltonianCycle(GRID_SIZE);

  const spawnFood = (snakeBody: coords[]) => {
    let newFood: coords;
    do {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE)
      };
    } while (snakeBody.some(pos => pos.x === newFood.x && pos.y === newFood.y));
    setFood(newFood);
  };

  const moveSnake = () => {
    const head = snakePos[0];
    setDirection(nextDirection);

    const newHead = { x: head.x + nextDirection.dx, y: head.y + nextDirection.dy };

    // Collision checks
    if (newHead.x < 0 || newHead.y < 0 || newHead.x >= GRID_SIZE || newHead.y >= GRID_SIZE) {
      setGameOver(true);
      return;
    }
    if (snakePos.some(pos => pos.x === newHead.x && pos.y === newHead.y)) {
      setGameOver(true);
      return;
    }

    let newSnakePos = [newHead, ...snakePos];

    // Eating food
    if (newHead.x === food.x && newHead.y === food.y) {
      setPoints(prev => prev + 1);
      spawnFood(newSnakePos);
    } else {
      newSnakePos.pop();
    }

    setSnakePos(newSnakePos);
  };

  // Input handling
  useEffect(() => {
    if (!isAuto) {
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'ArrowUp' && direction.dy !== 1) setNextDirection({ dx: 0, dy: -1 });
        if (e.key === 'ArrowDown' && direction.dy !== -1) setNextDirection({ dx: 0, dy: 1 });
        if (e.key === 'ArrowLeft' && direction.dx !== 1) setNextDirection({ dx: -1, dy: 0 });
        if (e.key === 'ArrowRight' && direction.dx !== -1) setNextDirection({ dx: 1, dy: 0 });
      };

      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    } else {
      // Auto mode: follow Hamiltonian cycle
      const head = snakePos[0];
      const next = nextMap.get(key(head));
      if(!next) return;
      const dx = next.x - head.x;
      const dy = next.y - head.y;
      setNextDirection({ dx, dy });
    }
  }, [direction, snakePos, isAuto]);

  // Snake movement interval
  useEffect(() => {
    if (gameOver) return;

    const interval = setInterval(() => {
      moveSnake();
    }, 150);
    return () => clearInterval(interval);
  }, [gameOver, direction, snakePos, nextDirection]);

  // Timer
  useEffect(() => {
    const intervaltimer = setInterval(() => {
      setTimer(prev => prev + 1);
    }, 1000);
    return () => clearInterval(intervaltimer);
  }, []);

  const reset = () => {
    setPoints(0);
    setSnakePos([{ x: 5, y: 5 }]);
    setDirection({ dx: 1, dy: 0 });
    setFood({
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE)
    });
    setGameOver(false);
    setTimer(0);
  };

  return (
    <>
      <Board
        gridSize={GRID_SIZE}
        snake={snakePos}
        food={food}
        points={points}
        reset={reset}
        timer={timer}
        setisAuto={setIsAuto}
        isAuto={isAuto}
      />
    </>
  );
}

export default App;
