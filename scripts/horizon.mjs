import sharp from "sharp";
const w = 1920,
  h = 1260,
  data = new Uint8ClampedArray(w * h * 4);
let seed = 33818;
function rand() {
  seed = (1664525 * seed + 1013904223) >>> 0;
  return seed / 4294967296;
}
const clamp = (t) => Math.max(0, Math.min(1, t)),
  smooth = (t) => clamp(t) ** 2 * (3 - 2 * clamp(t));
for (let i = 0; i < w; i++) {
  const x = (i / w) * 2 - 1,
    edge = x * x;
  const rim =
    0.288 +
    0.135 * edge +
    0.007 * Math.cos(7 * x) +
    0.003 * Math.sin(11 * x + 0.5);
  const front = 0.745 - 0.14 * edge + 0.014 * Math.sin(x * 3.2 - 0.9);
  for (let j = 0; j < h; j++) {
    const y = j / h,
      k = (j * w + i) * 4;
    const pink = smooth((y - 0.15) / 0.25),
      sun = 1 - edge * 0.63,
      light = sun * (0.71 + 0.29 * Math.sin(y * 10));
    const sky = smooth(0.52 - (y - rim) * 7.3),
      shade = smooth((y - 0.58) / 0.22);
    const violet =
      Math.exp(-Math.abs(y - rim - 0.021) * 29) * (0.97 - edge * 0.37);
    const glow =
      Math.exp(-Math.abs(y - front) * (y < front ? 136 : 28)) *
      (0.83 + 0.36 * edge + 0.18 * x);
    const haze = edge * Math.exp(-Math.abs(y - 0.48) * 11);
    const grain =
      (rand() + rand() + rand() - 1.5) *
      (26 * sky + 38 * violet + 68 * glow + 27 * haze + 4 * (1 - shade));
    data[k] =
      5 +
      sky * (135 + 115 * light + pink * (101 - 85 * light)) +
      violet * 101 +
      glow * 206 +
      grain +
      haze * 128;
    data[k + 1] =
      4 +
      sky * (133 + 107 * light + pink * (22 - 66 * light)) +
      violet * 64 +
      glow * (110 + 18 * x) +
      grain +
      haze * 68;
    data[k + 2] =
      7 +
      sky * (169 + 66 * light + pink * (-18 - 16 * light)) +
      violet * 124 +
      glow * (134 - 24 * x) +
      grain +
      haze * 73;
    data[k + 3] = 255;
  }
}

await sharp(Buffer.from(data), { raw: { width: w, height: h, channels: 4 } })
  .webp({ quality: 89 })
  .toFile("public/horizon.webp");
