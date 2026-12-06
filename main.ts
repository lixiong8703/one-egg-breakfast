// One Egg, One Legendary Breakfast — entry writer
// Competition: u-mfnakmal-one-egg-one-legendary-breakfast-92906f22
//
// Concept: fifteen breakfast ideas built around a single egg were scored
// against the judges' criteria in order (on-topic first, then appetite,
// clever use of the one egg, creativity, plating craft). The winner is a
// crisp shredded-potato nest holding one glossy fried egg with a whole,
// jewel-like yolk, served on a white plate with potato chunks, tomato and
// parsley. It wins on the first differing criterion: the egg reads
// instantly as one whole egg in a finished breakfast, where the runner-up
// (a whipped cloud souffle egg) could be mistaken for a pastry tower.
//
// The finished photograph ships next to this program as the binary asset
// entry.png (a JPEG stream, 1024x1024, written under the entry.png name
// the kit requires). This program validates the asset against the gate
// and copies it, byte for byte, to $MAKEFUN_OUTPUT_DIR/entry.png
// (default /output). Zero dependencies, no network, deterministic.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1_048_576; // gate: file must be at most 1 MiB
const MAX_DIM = 1024; // gate: neither side may exceed 1024 px

function fail(message: string): never {
  throw new Error(`gate check failed: ${message}`);
}

// Read pixel dimensions from a PNG IHDR header or a JPEG SOF segment.
function dimensions(buf: Buffer): { width: number; height: number; kind: string } {
  const isPng =
    buf.length > 24 &&
    buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
  if (isPng) {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20), kind: "PNG" };
  }
  const isJpeg = buf.length > 4 && buf[0] === 0xff && buf[1] === 0xd8;
  if (isJpeg) {
    let off = 2;
    while (off + 9 < buf.length) {
      if (buf[off] !== 0xff) fail("corrupt JPEG marker stream");
      const marker = buf[off + 1];
      const segLen = buf.readUInt16BE(off + 2);
      const isSof =
        (marker >= 0xc0 && marker <= 0xc3) ||
        (marker >= 0xc5 && marker <= 0xc7) ||
        (marker >= 0xc9 && marker <= 0xcb) ||
        (marker >= 0xcd && marker <= 0xcf);
      if (isSof) {
        return {
          height: buf.readUInt16BE(off + 5),
          width: buf.readUInt16BE(off + 7),
          kind: "JPEG",
        };
      }
      if (segLen < 2) fail("corrupt JPEG segment length");
      off += 2 + segLen;
    }
    fail("no JPEG SOF segment found");
  }
  return fail("asset is neither PNG nor JPEG");
}

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const asset = readFileSync(join(here, "entry.png"));

  if (asset.length === 0) fail("asset is empty");
  if (asset.length > MAX_BYTES) {
    fail(`asset is ${asset.length} bytes, over the ${MAX_BYTES} byte cap`);
  }
  const { width, height, kind } = dimensions(asset);
  if (width < 1 || height < 1) fail(`implausible dimensions ${width}x${height}`);
  if (width > MAX_DIM || height > MAX_DIM) {
    fail(`dimensions ${width}x${height} exceed ${MAX_DIM}x${MAX_DIM}`);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.png");
  writeFileSync(target, asset);
  console.log(`wrote ${target} (${asset.length} bytes, ${kind} ${width}x${height})`);
}

main();
