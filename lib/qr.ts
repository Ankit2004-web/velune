function gfMul(a: number, b: number) {
  let result = 0;
  let aa = a;
  let bb = b;
  for (let i = 0; i < 8; i += 1) {
    if (bb & 1) result ^= aa;
    const hi = aa & 0x80;
    aa = (aa << 1) & 0xff;
    if (hi) aa ^= 0x11d;
    bb >>= 1;
  }
  return result;
}

function rsEncode(data: number[], ecCount: number) {
  const gen = [1];
  let root = 1;
  for (let i = 0; i < ecCount; i += 1) {
    const next = [0, ...gen];
    for (let j = 0; j < gen.length; j += 1) next[j] ^= gfMul(gen[j], root);
    gen.splice(0, gen.length, ...next);
    let r = root;
    let acc = 0;
    for (let bit = 0; bit < 8; bit += 1) {
      if (r & 1) acc ^= 1 << bit;
      r >>= 1;
    }
    root = gfMul(root, 2);
  }

  const result = data.slice();
  for (let i = 0; i < ecCount; i += 1) result.push(0);
  for (let i = 0; i < data.length; i += 1) {
    const factor = result[i];
    if (!factor) continue;
    for (let j = 0; j < gen.length; j += 1) {
      result[i + j] ^= gfMul(gen[j], factor);
    }
  }
  return result.slice(data.length);
}

const VERSION = 4;
const SIZE = 17 + 4 * VERSION;
const ECC_LEN = 26;
const DATA_CODEWORDS = 80;

function setModule(grid: number[][], x: number, y: number, value: number, reserved: boolean[][]) {
  if (x < 0 || y < 0 || x >= SIZE || y >= SIZE) return;
  grid[y][x] = value;
  reserved[y][x] = true;
}

function placeFinder(grid: number[][], reserved: boolean[][], x: number, y: number) {
  for (let dy = -1; dy <= 7; dy += 1) {
    for (let dx = -1; dx <= 7; dx += 1) {
      const xx = x + dx;
      const yy = y + dy;
      const on =
        dx >= 0 && dx <= 6 && dy >= 0 && dy <= 6 && (dx === 0 || dx === 6 || dy === 0 || dy === 6 || (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4));
      if (xx >= 0 && yy >= 0 && xx < SIZE && yy < SIZE) {
        setModule(grid, xx, yy, on ? 1 : 0, reserved);
      }
    }
  }
}

function placeTimingAndReserve(grid: number[][], reserved: boolean[][]) {
  for (let i = 0; i < SIZE; i += 1) {
    if (!reserved[6][i]) setModule(grid, i, 6, i % 2 === 0 ? 1 : 0, reserved);
    if (!reserved[i][6]) setModule(grid, 6, i, i % 2 === 0 ? 1 : 0, reserved);
  }
  setModule(grid, 8, SIZE - 8, 1, reserved);
}

function encodeBytes(text: string) {
  const bytes = Array.from(new TextEncoder().encode(text));
  const bits: number[] = [];
  const push = (value: number, len: number) => {
    for (let i = len - 1; i >= 0; i -= 1) bits.push((value >> i) & 1);
  };
  push(0b0100, 4);
  push(bytes.length, 8);
  bytes.forEach((byte) => push(byte, 8));
  push(0, Math.min(4, DATA_CODEWORDS * 8 - bits.length));
  while (bits.length % 8 !== 0) bits.push(0);
  const codewords: number[] = [];
  for (let i = 0; i < bits.length; i += 8) {
    let value = 0;
    for (let j = 0; j < 8; j += 1) value = (value << 1) | bits[i + j];
    codewords.push(value);
  }
  const pads = [0xec, 0x11];
  let pad = 0;
  while (codewords.length < DATA_CODEWORDS) {
    codewords.push(pads[pad % 2]);
    pad += 1;
  }
  return codewords.slice(0, DATA_CODEWORDS);
}

function maskFn(x: number, y: number) {
  return (x + y) % 2 === 0;
}

function buildGrid(text: string) {
  const grid = Array.from({ length: SIZE }, () => Array.from({ length: SIZE }, () => 0));
  const reserved = Array.from({ length: SIZE }, () => Array.from({ length: SIZE }, () => false));
  placeFinder(grid, reserved, 0, 0);
  placeFinder(grid, reserved, SIZE - 7, 0);
  placeFinder(grid, reserved, 0, SIZE - 7);
  placeTimingAndReserve(grid, reserved);

  for (let i = 0; i < 15; i += 1) {
    const bit = 0;
    if (i < 8) {
      if (!reserved[8][SIZE - 1 - i]) setModule(grid, SIZE - 1 - i, 8, bit, reserved);
      if (!reserved[8][i + (i >= 6 ? 1 : 0)]) setModule(grid, i + (i >= 6 ? 1 : 0), 8, bit, reserved);
    } else {
      if (!reserved[SIZE - 15 + i][8]) setModule(grid, 8, SIZE - 15 + i, bit, reserved);
      if (!reserved[8 - (i - 7) - (i >= 9 ? 1 : 0)]?.[0]) {
        setModule(grid, 8, 14 - i + (14 - i >= 6 ? 1 : 0), bit, reserved);
      }
    }
  }

  const data = encodeBytes(text);
  const ecc = rsEncode(data, ECC_LEN);
  const bits: number[] = [];
  [...data, ...ecc].forEach((word) => {
    for (let i = 7; i >= 0; i -= 1) bits.push((word >> i) & 1);
  });

  let bitIndex = 0;
  let goingUp = true;
  for (let col = SIZE - 1; col > 0; col -= 2) {
    if (col === 6) col -= 1;
    for (let i = 0; i < SIZE; i += 1) {
      const y = goingUp ? SIZE - 1 - i : i;
      for (const x of [col, col - 1]) {
        if (reserved[y][x]) continue;
        const bit = bits[bitIndex] ?? 0;
        bitIndex += 1;
        grid[y][x] = maskFn(x, y) ? bit ^ 1 : bit;
      }
    }
    goingUp = !goingUp;
  }

  return grid;
}

export function qrSvg(text: string, size = 192) {
  const grid = buildGrid(text);
  const module = size / (SIZE + 8);
  const cells = grid
    .flatMap((row, y) =>
      row.map((cell, x) =>
        cell
          ? `<rect x="${((x + 4) * module).toFixed(2)}" y="${((y + 4) * module).toFixed(2)}" width="${module.toFixed(2)}" height="${module.toFixed(2)}" />`
          : "",
      ),
    )
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="QR code"><title>${escapeXml(text)}</title><rect width="${size}" height="${size}" fill="#fff"/><g fill="#241F33">${cells}</g></svg>`;
}

function escapeXml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
