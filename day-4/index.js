import { readFileSync } from "node:fs";

const barcodes = readFileSync("./day-4/input.txt", "utf-8").split("\n");

function chunk(barcode, size) {
  let chunks = [];

  for (let i = 0; i < barcode.length; i += size) {
    chunks = [...chunks, barcode.slice(i, i + size)];
  }

  return chunks;
}

function allEqual(chunks) {
  for (let i = 0; i < chunks[0].length; i++) {
    const column = chunks
      .map((chunk) => chunk.at(i))
      .filter((char) => char !== undefined && char !== "?");

    if (new Set(column).size > 1) {
      return false;
    }
  }
  return true;
}

function print(barcode) {
  for (let i = 1; i < barcode.length; i++) {
    const chunks = chunk(barcode, i);
    if (allEqual(chunks)) {
      return i;
    }
  }

  return barcode.length;
}

console.log(barcodes.reduce((total, barcode) => total + print(barcode), 0)); // 7993
console.log(print(barcodes.join(""))); // 1709
