import {
  rotate90Clockwise,
  mirrorX,
  mirrorY,
  vec,
  findIndex2d,
  allEqual,
} from "./coordinates";
import { createGrid } from "./wires";

function getValues(grid, values) {
  return values.map((value) => findIndex2d(grid, value));
}

function findPosition(grid, references, target) {
  const center = { x: 0, y: 0 };

  const ids = [...references.keys()];
  let [b1, b2, b3] = getValues(grid, ids);
  let b4 = findIndex2d(grid, target);

  for (let i = 0; i < 4; i++) {
    [b1, b2, b3, b4] = [b1, b2, b3, b4].map((coord) =>
      rotate90Clockwise(coord, center),
    );

    let [diff1, diff2, diff3] = [b1, b2, b3].map((coord, index) =>
      vec(coord, references.get(ids[index])),
    );
    if (allEqual([diff1, diff2, diff3])) {
      return vec(b4, diff1);
    }

    const mx = test([b1, b2, b3], b4, mirrorX, center);
    if (mx) {
      return mx;
    }

    const my = test([b1, b2, b3], b4, mirrorY, center);
    if (my) {
      return my;
    }
  }
}

function test(referenceCoordinates, targetCoordinate, fn, center) {
  if (
    allEqual(
      referenceCoordinates
        .map((coord) => fn(coord, center))
        .map((coord, index) => vec(coord, referenceCoordinates[index])),
    )
  ) {
    return vec(fn(targetCoordinate, center), diff1);
  }
}

const grid = createGrid();

console.log(grid[Math.floor(grid.length / 2)][Math.floor(grid.length / 2)]); // 700
const position = findPosition(
  grid,
  new Map([
    [1, { x: 47, y: 30 }],
    [2, { x: 29, y: 59 }],
    [3, { x: 56, y: 35 }],
  ]),
  2026,
);
console.log(`${position.x},${position.y}`); // 34,50
