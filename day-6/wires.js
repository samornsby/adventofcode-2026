import { readFileSync } from "node:fs";

export function createGrid() {
  const wires = mapWires("./day-6/input.txt");
  const size = Math.sqrt(wires.size);
  const grid = new Array(size).fill(undefined).map((_) => new Array(size));
  const visited = new Set();

  let id = [...wires.keys()].find((key) => wires.get(key).size === 2);

  let row = grid[0];
  let next = id;

  for (let i = 0; i < size; i++) {
    row[i] = next;
    visited.add(next);

    next = [...wires.get(next)].find(
      (connection) =>
        !visited.has(connection) && wires.get(connection).size < 4,
    );
  }

  for (let i = 1; i < size; i++) {
    for (let j = 0; j < size; j++) {
      const previous = grid[i - 1][j];

      const next = [...wires.get(previous)].find((previousConnections) => {
        const nextConnections = wires.get(previousConnections);
        const visitedCount = [...nextConnections].filter((connection) =>
          visited.has(connection),
        ).length;

        return (
          !visited.has(previousConnections) &&
          nextConnections.size - visitedCount < 4
        );
      });

      grid[i][j] = next;
      visited.add(next);
    }
  }

  return grid;
}

function mapWires(path) {
  const wireMap = new Map();

  readFileSync(path, "utf-8")
    .split("\n")
    .forEach((line) => {
      let [id, connections] = line.trim().split("-");
      const connectionIds = connections.split(",");

      putOrUpdate(wireMap, id, connectionIds);
      connectionIds.forEach((connectionId) =>
        putOrUpdate(wireMap, connectionId, [id]),
      );
    });

  return wireMap;
}

function putOrUpdate(map, key, values) {
  if (map.has(key)) {
    map.set(key, new Set([...map.get(key), ...values]));
  } else {
    map.set(key, new Set(values));
  }
}
