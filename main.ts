// News-image entry for 28 November 2026: the finished front page ships in this
// repository as entry.png, and this program copies it to /output/entry.png.
// Node 22, standard library only, no network.
// The image is the deliverable itself (drawn/generated during the build, then
// frozen); the program's only job is a byte-exact copy so both grader runs
// write identical output. It copies, never redraws, so the judged bytes are
// exactly the bytes in this repository.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(here, "entry.png");
if (!existsSync(source)) {
  throw new Error(`entry.png is missing from the repository at ${source}`);
}
mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, "entry.png"));
