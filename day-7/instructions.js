const AT = /([A-Z]+) is at ([0-9]+)\,([0-9]+)/;
const FROM = /([A-Z]+) is ([\+|\-][0-9]+)\,([\+|\-][0-9]+) from ([A-Z]+)/;
const BETWEEN = /([A-Z]+) is between ([A-Z]+) and ([A-Z]+)/;

export function parseInstruction(instruction) {
  let match = AT.exec(instruction);
  if (match) {
    const [, target, x, y] = match;
    return {
      type: "AT",
      target,
      x: Number.parseInt(x),
      y: Number.parseInt(y),
    };
  }

  match = FROM.exec(instruction);
  if (match) {
    const [, target, x, y, from] = match;
    return {
      type: "FROM",
      target,
      from,
      x: Number.parseInt(x),
      y: Number.parseInt(y),
    };
  }

  match = BETWEEN.exec(instruction);
  if (match) {
    const [, target, left, right] = match;
    return {
      type: "BETWEEN",
      target,
      left,
      right,
    };
  }

  throw new Error(`Cannot parse ${instruction}`);
}

export function buildEquations(instructions) {
  const equations = [];
  const dxs = [];
  const dys = [];

  const locationMap = new Map();

  instructions.map(parseInstruction).forEach((instruction) => {
    switch (instruction.type) {
      case "AT": {
        if (!locationMap.has(instruction.target)) {
          locationMap.set(instruction.target, locationMap.size);
          equations.forEach((row) => row.push(0));
        }

        equations.push(
          new Array(locationMap.size)
            .fill(0)
            .with(locationMap.get(instruction.target), 1),
        );
        dxs.push(instruction.x);
        dys.push(instruction.y);
        break;
      }
      case "FROM": {
        if (!locationMap.has(instruction.target)) {
          locationMap.set(instruction.target, locationMap.size);
          equations.forEach((row) => row.push(0));
        }
        if (!locationMap.has(instruction.from)) {
          locationMap.set(instruction.from, locationMap.size);
          equations.forEach((row) => row.push(0));
        }
        equations.push(
          new Array(locationMap.size)
            .fill(0)
            .with(locationMap.get(instruction.target), 1)
            .with(locationMap.get(instruction.from), -1),
        );
        dxs.push(instruction.x);
        dys.push(instruction.y);
        break;
      }
      case "BETWEEN": {
        if (!locationMap.has(instruction.target)) {
          locationMap.set(instruction.target, locationMap.size);
          equations.forEach((row) => row.push(0));
        }
        if (!locationMap.has(instruction.left)) {
          locationMap.set(instruction.left, locationMap.size);
          equations.forEach((row) => row.push(0));
        }
        if (!locationMap.has(instruction.right)) {
          locationMap.set(instruction.right, locationMap.size);
          equations.forEach((row) => row.push(0));
        }

        equations.push(
          new Array(locationMap.size)
            .fill(0)
            .with(locationMap.get(instruction.target), -2)
            .with(locationMap.get(instruction.left), 1)
            .with(locationMap.get(instruction.right), 1),
        );
        dxs.push(0);
        dys.push(0);
        break;
      }
    }
  });

  return [equations, dxs, dys, locationMap];
}
