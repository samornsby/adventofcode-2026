import { readFileSync } from "node:fs";

const grid = readFileSync("./day-3/input.txt", "utf-8").split("\n");

function countSquares(grid, withDiamonds = false) {
  let count = 0;

  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid.length; x++) {
      if (grid.at(y).at(x) !== "#") {
        continue;
      }

      const rows = !withDiamonds
        ? [y]
        : [...new Array(grid.length - 1).keys()].map((_, i) => i).slice(y);

      for (const y2 of rows) {
        const row = grid.at(y2);

        for (let x2 = x + 1; x2 < row.length; x2++) {
          const next = row.at(x2);
          if (next !== "#") {
            continue;
          }

          const shift = { x: -(y2 - y), y: x2 - x };

          const bottomRight = grid[y2 + shift.y]?.[x2 + shift.x];
          const bottomLeft = grid[y + shift.y]?.[x + shift.x];

          if (bottomRight === "#" && bottomLeft === "#") {
            count++;
          }
        }
      }
    }
  }

  return count;
}

console.log(countSquares(grid)); // 306
console.log(countSquares(grid, true)); // 1254
