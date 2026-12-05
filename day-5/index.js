import { readFileSync } from "node:fs";

const append = (value) => (total) => total * 10 + value;
const multiply = (value) => (total) => total * value;
const divide = (value) => (total) => Math.floor(total / value);
const replace = (a, b) => (total) => Number(String(total).replaceAll(a, b));
const octal = () => (total) => Number(total.toString(8));
const backspace = () => (total) => Math.floor(total / 10);

function parse(button) {
  const isAppend = Number(/\[([0-9]+)\]/.exec(button)?.at(1));
  if (isAppend) return append(isAppend);

  const isMultiply = Number(/\[\*([0-9]+)\]/.exec(button)?.at(1));
  if (isMultiply) return multiply(isMultiply);

  const isDivide = Number(/\[\/([0-9]+)\]/.exec(button)?.at(1));
  if (isDivide) return divide(isDivide);

  const isReplace = /\[([0-9]+)\-\>([0-9]+)\]/
    .exec(button)
    ?.slice(1, 3)
    .map(Number);
  if (isReplace) return replace(...isReplace);

  if (button === "[oct]") return octal();
  if (button === "[bksp]") return backspace();
}

const buttons = Object.fromEntries(
  readFileSync("./day-5/input.txt", "utf-8")
    .split(" ")
    .map((s) => [s, parse(s)]),
);

function press3() {
  const values = new Set([0]);

  const solve = (total = 0, pressCount = 0) => {
    if (pressCount === 3) {
      return;
    }

    Object.values(buttons).forEach((button) => {
      const nextTotal = button(total);
      values.add(nextTotal);
      solve(nextTotal, pressCount + 1);
    });
  };

  solve();
  return [...values].reduce((total, value) => total + value, 0);
}

function limit9999() {
  const values = new Set([0]);

  const solve = (total = 0) => {
    Object.values(buttons).forEach((button) => {
      let nextTotal = button(total);

      if (nextTotal > 9999 || values.has(nextTotal)) {
        return;
      }

      values.add(nextTotal);
      solve(nextTotal, values);
    });
  };

  solve();
  return [...values].reduce((total, value) => total + value, 0);
}

console.log(press3()); // 27797
console.log(limit9999()); // 37974037
