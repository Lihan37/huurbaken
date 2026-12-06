import sharp from "sharp";
import { readFile, writeFile } from "node:fs/promises";
const photo = await sharp("public/images/berlin-residence.webp")
  .resize(450, 630, { fit: "cover", position: "centre" })
  .toBuffer();
const logo = await sharp(await readFile("public/brand/logo-light.svg"))
  .resize(260)
  .png()
  .toBuffer();
for (const locale of ["en", "nl"]) {
  const type = await sharp(
    await readFile(`public/brand/social-type-${locale}.svg`),
  )
    .png()
    .toBuffer();
  const rules = Buffer.from(
    '<svg width="1200" height="630"><path d="M74 548H667" stroke="#ffffff35"/><path d="M730 0V630" stroke="#B5815B" stroke-width="2"/></svg>',
  );
  await sharp({
    create: { width: 1200, height: 630, channels: 4, background: "#142A35" },
  })
    .composite([
      { input: photo, left: 750, top: 0 },
      { input: logo, left: 74, top: 64 },
      { input: type, left: 74, top: 113 },
      { input: rules, left: 0, top: 0 },
    ])
    .png()
    .toFile(
      locale === "en"
        ? "public/opengraph-image.png"
        : "public/opengraph-image-nl.png",
    );
}
const png = await sharp("public/favicon.svg").resize(32, 32).png().toBuffer();
const header = Buffer.alloc(22);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(1, 4);
header[6] = 32;
header[7] = 32;
header.writeUInt16LE(1, 10);
header.writeUInt16LE(32, 12);
header.writeUInt32LE(png.length, 14);
header.writeUInt32LE(22, 18);
await writeFile("public/favicon.ico", Buffer.concat([header, png]));
await sharp("public/favicon.svg")
  .resize(180, 180)
  .png()
  .toFile("public/apple-touch-icon.png");
console.log(
  "Generated two localized social previews, ICO and Apple touch icon",
);
