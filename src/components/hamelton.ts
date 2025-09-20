// utils/hamiltonian.ts

export interface Coord {
  x: number;
  y: number;
}

/**
 * Generate a Hamiltonian cycle for a square grid.
 * The cycle snakes across each row in a zigzag pattern.
 */
export function generateHamiltonianCycle(gridSize: number): {
  path: Coord[];
  nextMap: Map<string, Coord>;
} {
  const path: Coord[] = [];

  for (let y = 0; y < gridSize; y++) {
    if (y % 2 === 0) {
      // even row → left to right
      for (let x = 0; x < gridSize; x++) {
        path.push({ x, y });
      }
    } else {
      // odd row → right to left
      for (let x = gridSize - 1; x >= 0; x--) {
        path.push({ x, y });
      }
    }
  }

  // Build map: each cell points to the next cell
  const nextMap = new Map<string, Coord>();
  for (let i = 0; i < path.length; i++) {
    const current = path[i];
    const next = path[(i + 1) % path.length]; // wrap around to start
    nextMap.set(key(current), next);
  }

  return { path, nextMap };
}

/**
 * Helper: convert a coordinate into a unique string key.
 */
export function key(c: Coord): string {
  return `${c.x},${c.y}`;
}
