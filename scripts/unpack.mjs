import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const blobDir = join(root, "scripts/blobs");
const manifest = JSON.parse(await readFile(join(blobDir, "manifest.json"), "utf8"));

let written = 0;
for (const [rel, file] of Object.entries(manifest)) {
  const dest = join(root, rel);
  try {
    await access(dest);
    continue;
  } catch {
    // Missing, so write it.
  }
  await mkdir(dirname(dest), { recursive: true });
  const encoded = await readFile(join(blobDir, file), "utf8");
  await writeFile(dest, Buffer.from(encoded, "base64"));
  written += 1;
}

if (written > 0) console.log(`unpacked ${written} media file${written === 1 ? "" : "s"}`);
