function isBackdrop(r: number, g: number, b: number) {
  const max = Math.max(r, g, b);
  if (max > 118) return false;
  return b >= r + 4 && b + 2 >= g && g + 8 >= r;
}

function isGrayLeftover(r: number, g: number, b: number) {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  if (max - min > 18) return false;
  if (max < 24 || max > 140) return false;
  if (r >= b + 8 && r + 2 >= g) return false;
  return true;
}

export function liftCake(image: HTMLImageElement, options?: { crop?: boolean }) {
  const canvas = document.createElement("canvas");
  const width = image.naturalWidth;
  const height = image.naturalHeight;
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return canvas;
  context.drawImage(image, 0, 0);
  const frame = context.getImageData(0, 0, width, height);
  const data = frame.data;
  const seen = new Uint8Array(width * height);
  const stack: number[] = [];

  const push = (x: number, y: number) => {
    if (x < 0 || y < 0 || x >= width || y >= height) return;
    const index = y * width + x;
    if (seen[index]) return;
    const offset = index * 4;
    if (!isBackdrop(data[offset], data[offset + 1], data[offset + 2])) return;
    seen[index] = 1;
    stack.push(index);
  };

  for (let x = 0; x < width; x += 1) {
    push(x, 0);
    push(x, height - 1);
  }
  for (let y = 0; y < height; y += 1) {
    push(0, y);
    push(width - 1, y);
  }

  while (stack.length) {
    const index = stack.pop() as number;
    data[index * 4 + 3] = 0;
    const x = index % width;
    const y = Math.floor(index / width);
    push(x - 1, y);
    push(x + 1, y);
    push(x, y - 1);
    push(x, y + 1);
  }

  const graySeen = new Uint8Array(width * height);
  const grayStack: number[] = [];
  const pushGray = (x: number, y: number) => {
    if (x < 0 || y < 0 || x >= width || y >= height) return;
    const index = y * width + x;
    if (graySeen[index] || data[index * 4 + 3] < 16) return;
    const offset = index * 4;
    if (!isGrayLeftover(data[offset], data[offset + 1], data[offset + 2])) return;
    const touchesClear =
      (x > 0 && data[(index - 1) * 4 + 3] < 16) ||
      (x + 1 < width && data[(index + 1) * 4 + 3] < 16) ||
      (y > 0 && data[(index - width) * 4 + 3] < 16) ||
      (y + 1 < height && data[(index + width) * 4 + 3] < 16);
    if (!touchesClear) return;
    graySeen[index] = 1;
    grayStack.push(index);
  };
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) pushGray(x, y);
  }
  while (grayStack.length) {
    const index = grayStack.pop() as number;
    data[index * 4 + 3] = 0;
    const x = index % width;
    const y = Math.floor(index / width);
    pushGray(x - 1, y);
    pushGray(x + 1, y);
    pushGray(x, y - 1);
    pushGray(x, y + 1);
  }

  for (let pass = 0; pass < 10; pass += 1) {
    const remove: number[] = [];
    const limit = pass < 4 ? 72 : 46;
    const chroma = pass < 4 ? 24 : 16;
    for (let y = 1; y < height - 1; y += 1) {
      for (let x = 1; x < width - 1; x += 1) {
        const offset = (y * width + x) * 4;
        if (data[offset + 3] < 16) continue;
        const red = data[offset];
        const green = data[offset + 1];
        const blue = data[offset + 2];
        const max = Math.max(red, green, blue);
        const min = Math.min(red, green, blue);
        if (max > limit || max - min > chroma) continue;
        const open =
          data[offset - 4 + 3] < 16 ||
          data[offset + 4 + 3] < 16 ||
          data[offset - width * 4 + 3] < 16 ||
          data[offset + width * 4 + 3] < 16;
        if (open) remove.push(offset);
      }
    }
    if (!remove.length) break;
    remove.forEach((offset) => {
      data[offset + 3] = 0;
    });
  }

  const owned = new Uint8Array(width * height);
  const group: number[] = [];
  let bestStart = 0;
  let bestCount = 0;
  for (let index = 0; index < width * height; index += 1) {
    if (owned[index] || data[index * 4 + 3] < 16) continue;
    group.length = 0;
    group.push(index);
    owned[index] = 1;
    for (let cursor = 0; cursor < group.length; cursor += 1) {
      const current = group[cursor];
      const x = current % width;
      const y = Math.floor(current / width);
      const neighbors = [
        x > 0 ? current - 1 : -1,
        x + 1 < width ? current + 1 : -1,
        y > 0 ? current - width : -1,
        y + 1 < height ? current + width : -1,
      ];
      neighbors.forEach((next) => {
        if (next < 0 || owned[next] || data[next * 4 + 3] < 16) return;
        owned[next] = 1;
        group.push(next);
      });
    }
    if (group.length > bestCount) {
      bestCount = group.length;
      bestStart = index;
    }
  }
  owned.fill(0);
  group.length = 0;
  if (bestCount > 0) {
    group.push(bestStart);
    owned[bestStart] = 1;
    for (let cursor = 0; cursor < group.length; cursor += 1) {
      const current = group[cursor];
      const x = current % width;
      const y = Math.floor(current / width);
      const neighbors = [
        x > 0 ? current - 1 : -1,
        x + 1 < width ? current + 1 : -1,
        y > 0 ? current - width : -1,
        y + 1 < height ? current + width : -1,
      ];
      neighbors.forEach((next) => {
        if (next < 0 || owned[next] || data[next * 4 + 3] < 16) return;
        owned[next] = 1;
        group.push(next);
      });
    }
  }
  for (let index = 0; index < width * height; index += 1) {
    if (!owned[index]) data[index * 4 + 3] = 0;
  }

  context.putImageData(frame, 0, 0);
  if (options?.crop === false) return canvas;

  let minX = width;
  let minY = height;
  let maxX = 0;
  let maxY = 0;
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      if (data[(y * width + x) * 4 + 3] < 16) continue;
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
    }
  }
  if (maxX <= minX || maxY <= minY) return canvas;

  const pad = 6;
  minX = Math.max(0, minX - pad);
  minY = Math.max(0, minY - pad);
  maxX = Math.min(width - 1, maxX + pad);
  maxY = Math.min(height - 1, maxY + pad);
  const cropWidth = maxX - minX + 1;
  const cropHeight = maxY - minY + 1;
  const cropped = document.createElement("canvas") as HTMLCanvasElement & {
    placeX?: number;
    placeY?: number;
    placeW?: number;
    placeH?: number;
  };
  cropped.width = cropWidth;
  cropped.height = cropHeight;
  cropped.placeX = minX;
  cropped.placeY = minY;
  cropped.placeW = width;
  cropped.placeH = height;
  cropped.getContext("2d")?.drawImage(canvas, minX, minY, cropWidth, cropHeight, 0, 0, cropWidth, cropHeight);
  return cropped;
}
