import { readFileSync } from "node:fs";

function buildFns(value) {
  const add = /^acc = acc \+ (?<value>\-?\d+)/.exec(value)?.groups;
  if (add) {
    const num = Number.parseInt(add.value);
    return { fn: (acc) => acc + num, fnInverse: (acc) => acc - num };
  }

  const minus = /^acc = (?<value>\-?\d+) \- acc/.exec(value)?.groups;
  if (minus) {
    const num = Number.parseInt(minus.value);
    return { fn: (acc) => num - acc, fnInverse: (acc) => num - acc };
  }

  throw new Error("Invalid expression");
}

function buildCondition(value) {
  const less = /if acc \< (?<value>\-?\d+)/.exec(value)?.groups;
  if (less) {
    return (acc) => acc < Number.parseInt(less.value);
  }

  const greater = /if acc \> (?<value>\-?\d+)/.exec(value)?.groups;
  if (greater) {
    return (acc) => acc > Number.parseInt(greater.value);
  }

  return () => true;
}

function buildInstruction(value) {
  return {
    ...buildFns(value),
    canRun: buildCondition(value),
  };
}

function run(initial, instructions) {
  let acc = initial;

  for (const instruction of instructions.map(buildInstruction)) {
    if (instruction.canRun(acc)) {
      acc = instruction.fn(acc);
    }
  }
  return acc;
}

function invert(initial, instructions) {
  let accs = [initial];

  for (const i of instructions.toReversed()) {
    console.log(i, accs.length);
    const instruction = buildInstruction(i);
    const nextAccs = [];

    accs.forEach((acc) => {
      if (!instruction.canRun(acc)) {
        nextAccs.push(acc);
      }
      const next = instruction.fnInverse(acc);
      if (instruction.canRun(next)) {
        nextAccs.push(next);
      }
    });
    accs = nextAccs;
  }
  return accs.toSorted();
}

const instructions = readFileSync("day-11/input.txt", "utf-8").split("\n");
console.log(run(2026, instructions)); // 87339902

console.log(invert(2026, instructions).length); // 3545

console.log(run(410, instructions)); // 3545
