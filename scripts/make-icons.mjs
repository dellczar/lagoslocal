// Generates placeholder PWA icons. Replace public/icons/*.png with the real app icon when ready.
import sharp from "sharp";

// "LL" drawn with rectangles so no font is needed. pad = safe-zone inset for maskable icons.
const svg = (pad) => {
  const s = 512, inner = s - pad * 2, u = inner / 10;
  const x0 = pad + u * 2.2, y0 = pad + u * 2.4, h = u * 5.2, w = u * 0.95, foot = u * 2.4;
  const L = (x) => `<rect x="${x}" y="${y0}" width="${w}" height="${h}" rx="${u * 0.15}"/>` +
    `<rect x="${x}" y="${y0 + h - w}" width="${foot}" height="${w}" rx="${u * 0.15}"/>`;
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}">
<rect width="${s}" height="${s}" fill="#F6C90E"/>
<g fill="#111111">${L(x0)}${L(x0 + u * 3)}</g></svg>`);
};

await sharp(svg(40)).resize(192, 192).png().toFile("public/icons/icon-192.png");
await sharp(svg(40)).png().toFile("public/icons/icon-512.png");
await sharp(svg(90)).png().toFile("public/icons/icon-512-maskable.png");
await sharp(svg(40)).resize(48, 48).png().toFile("app/icon.png");
console.log("icons written");
