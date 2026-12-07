export function rotate90Clockwise(coordinate, origin) {
  return {
    x: origin.x - (coordinate.y - origin.y),
    y: origin.y + (coordinate.x - origin.x),
  };
}

export function mirrorX(coordinate, center) {
  return { x: 2 * center.x - coordinate.y, y: coordinate.y };
}

export function mirrorY(coordinate, center) {
  return { x: coordinate.x, y: 2 * center.x - coordinate.y };
}

export function vec(c1, c2) {
  return { x: c1.x - c2.x, y: c1.y - c2.y };
}

export function findIndex2d(grid, value) {
  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[y].length; x++) {
      if (grid[y][x] == value) {
        return { x, y };
      }
    }
  }
}

function equal(c1, c2) {
  return c1.x === c2.x && c1.y === c2.y;
}

export function allEqual(coordinates) {
  return coordinates.every((coord) => equal(coordinates[0], coord));
}
