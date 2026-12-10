import { readFileSync } from "node:fs";

function mapRegion(regionString) {
  const grid = regionString.split("\n").map((row) => row.split(""));
  const robotLocations = [];

  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[y].length; x++) {
      if (grid[y][x] === "@") robotLocations.push({ x, y });
    }
  }

  return { grid, robotLocations };
}

function traverse(
  region,
  x,
  y,
  distance = 0,
  visited = region.map((row) => row.map((_) => false)),
) {
  const position = region[y][x];
  if (position === "S") {
    return distance;
  }
  if (visited[y][x] || position === "#") {
    return Infinity;
  }

  visited[y][x] = true;

  return Math.min(
    traverse(region, x, y - 1, distance + 1, visited),
    traverse(region, x + 1, y, distance + 1, visited),
    traverse(region, x, y + 1, distance + 1, visited),
    traverse(region, x - 1, y, distance + 1, visited),
  );
}

function parallelTraverse(
  region,
  positions,
  distance = 0,
  visited = new Map(),
) {
  if (positions.every(({ x, y }) => region[y][x] === "S")) {
    return distance;
  }

  const positionString = positions.map(({ x, y }) => `(${x},${y})`).join("");
  if (visited.has(positionString) && visited.get(positionString) < distance) {
    return Infinity;
  }

  visited.set(positionString, distance);

  return Math.min(
    parallelTraverse(
      region,
      positions.map(({ x, y }) =>
        region[y - 1][x] === "#" ? { x, y } : { x, y: y - 1 },
      ),
      distance + 1,
      visited,
    ),
    parallelTraverse(
      region,
      positions.map(({ x, y }) =>
        region[y][x + 1] === "#" ? { x, y } : { x: x + 1, y },
      ),
      distance + 1,
      visited,
    ),
    parallelTraverse(
      region,
      positions.map(({ x, y }) =>
        region[y + 1][x] === "#" ? { x, y } : { x, y: y + 1 },
      ),
      distance + 1,
      visited,
    ),
    parallelTraverse(
      region,
      positions.map(({ x, y }) =>
        region[y][x - 1] === "#" ? { x, y } : { x: x - 1, y },
      ),
      distance + 1,
      visited,
    ),
  );
}

function traverseAllRobots({ grid, robotLocations }) {
  return robotLocations
    .map(({ x, y }) => traverse(grid, x, y))
    .reduce((total, value) => total + value, 0);
}

function traverseAllRegions(regions) {
  return regions.reduce(
    (total, region) => traverseAllRobots(region) * total,
    1,
  );
}

const regions = readFileSync("day-10/input.txt", "utf-8")
  .replaceAll("\r", "")
  .split("\n\n")
  .map(mapRegion);

console.log(traverseAllRegions(regions)); // 74370816000
// console.log(parallelTraverse(regions[1].grid, regions[1].robotLocations));
