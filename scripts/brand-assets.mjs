import sharp from "sharp";
import {writeFile} from "node:fs/promises";
const og=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#142A35"/><path d="M900 550V240l150-110 150 110v310h-100V400H1000v150Z" fill="none" stroke="#86978B" stroke-width="2"/><text x="85" y="135" font-family="Arial" font-size="34" letter-spacing="8" fill="#F7F5F0">HUURBAKEN</text><text x="85" y="290" font-family="Georgia" font-size="68" fill="#F7F5F0">Your rented property.</text><text x="85" y="375" font-family="Georgia" font-size="68" font-style="italic" fill="#a9baac">Our next step.</text><text x="85" y="535" font-family="Arial" font-size="18" letter-spacing="3" fill="#D7C9B4">RESIDENTIAL REAL ESTATE · GERMANY</text></svg>`;
await sharp(Buffer.from(og)).png().toFile('public/opengraph-image.png');
const png=await sharp('public/favicon.svg').resize(32,32).png().toBuffer();
const header=Buffer.alloc(22); header.writeUInt16LE(1,2);header.writeUInt16LE(1,4);header[6]=32;header[7]=32;header.writeUInt16LE(1,10);header.writeUInt16LE(32,12);header.writeUInt32LE(png.length,14);header.writeUInt32LE(22,18);
await writeFile('public/favicon.ico',Buffer.concat([header,png]));
