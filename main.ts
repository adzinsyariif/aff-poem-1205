// A Poem for the Last Message You Never Sent
// Writes one original poem to /output/entry.txt.
// Deterministic: no network, no randomness, no environment input.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";

const POEM = `2:47 a.m. Your name still lit
at the top of a dark screen.

I'm sorry I went quiet. I think about you
more than I ever say out loud.
I read it three times. I fixed the comma.
I said it to the ceiling instead.
Then the screen went black and kept it.

It lives in drafts now, filed between
a grocery list and a birthday I also missed.
Three years on, it has outlived
the silence it was apologizing for.

Some nights I open it just to watch
the cursor blink at the end of us.`;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), POEM, "utf8");
