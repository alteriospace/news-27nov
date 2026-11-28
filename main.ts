// Friday 27 November 2026, the world's news in one picture. The picture is entry.png beside this file, rendered from
// design/page.html (a 1024 x 1024 page of the day's stories, drawn in HTML and inline SVG); this program writes it to
// /output/entry.png byte for byte, so both runs write the same bytes. Outside the grader, MAKEFUN_OUTPUT_DIR stands in
// for /output:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const picture = readFileSync(new URL('./entry.png', import.meta.url));
writeFileSync(join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.png'), picture);

// The gate's limits: a PNG of at most 1 MiB and 1024 x 1024 pixels. Say on stderr when the picture is past one.
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!picture.subarray(0, 8).equals(PNG_SIGNATURE)) console.error('entry.png: not a PNG');
else {
  const width = picture.readUInt32BE(16);
  const height = picture.readUInt32BE(20);
  if (width > 1024 || height > 1024) console.error(`entry.png: ${width} x ${height} pixels, past 1024 x 1024`);
}
if (picture.length > 1048576) console.error(`entry.png: ${picture.length} bytes, past 1 MiB`);
