const fs = require("node:fs");
const sharp = require("sharp");
const mark = fs
  .readFileSync("public/compass.svg", "utf8")
  .replace(/<svg[^>]*>|<\/svg>/g, "")
  .replaceAll("#9A3412", "#9A3D22");
// Simplified compass points remain distinct in the browser's smallest tab.
const small =
  '<circle cx="50" cy="50" r="35" fill="none" stroke="#FAF9F5" stroke-width="6"/><path d="M50 5 60 40 95 50 60 60 50 95 40 60 5 50 40 40Z" fill="#FAF9F5"/><circle cx="50" cy="50" r="7" fill="#9A3D22"/>';
function svg(compact, mask = false) {
  const size = mask ? 0.72 : 0.82;
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="512" height="512"><rect width="100" height="100" rx="' +
    (compact ? 20 : 0) +
    '" fill="' +
    (compact ? "#9A3D22" : "#FAF9F5") +
    '"/>' +
    (compact
      ? small
      : '<g transform="translate(' +
        (1 - size) * 50 +
        " " +
        (1 - size) * 50 +
        ") scale(" +
        size +
        ')">' +
        mark +
        "</g>") +
    "</svg>"
  );
}
async function build() {
  fs.mkdirSync("public/icons", { recursive: true });
  fs.writeFileSync("src/app/icon.svg", svg(true));
  fs.writeFileSync("src/app/apple-icon.svg", svg(false));
  const frames = [];
  for (const [size, name] of [
    [16, "favicon-16"],
    [32, "favicon-32"],
    [48, "favicon-48"],
    [180, "apple-touch-icon"],
    [192, "kompas-192"],
    [512, "kompas-512"],
    [512, "kompas-maskable"],
  ]) {
    const png = await sharp(
      Buffer.from(svg(size <= 48, name.endsWith("maskable"))),
    )
      .resize(size, size)
      .png()
      .toBuffer();
    fs.writeFileSync("public/icons/" + name + ".png", png);
    if (size <= 48) frames.push({ size, png });
  }
  const header = Buffer.alloc(6 + 16 * frames.length);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(frames.length, 4);
  let offset = header.length;
  frames.forEach(({ size, png }, i) => {
    const idx = 6 + i * 16;
    header[idx] = header[idx + 1] = size;
    header.writeUInt16LE(1, idx + 4);
    header.writeUInt16LE(32, idx + 6);
    header.writeUInt32LE(png.length, idx + 8);
    header.writeUInt32LE(offset, idx + 12);
    offset += png.length;
  });
  fs.writeFileSync(
    "src/app/favicon.ico",
    Buffer.concat([header, ...frames.map((f) => f.png)]),
  );
}
build();
