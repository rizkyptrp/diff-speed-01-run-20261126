# Fast drop-in for makefun-diff 1.0.0

An entry for the make.fun bounty `diff-speed-01-run-20261126` ("Diff two texts
faster, 27 November 2026").

`solve.js` exports `run(input)`, which returns make.fun's own patch of
`{ old, new }` — byte for byte identical to makefun-diff 1.0.0 — but computed
with a tight typed-array Myers search instead of jsdiff's object-allocated
path lists. `main.ts` is the harness driver: it reads every case from
`/input/cases.json`, answers each with `run`, and writes
`/output/answers.json`.

How it stays identical: lines are interned to integer ids (a bare last line
gets a fresh id nothing else shares, so id equality is line equality with
the newline included); common prefix, then common suffix, then Myers's
greedy search with make.fun's exact rules (furthest into the old text wins,
deletion wins a tie, no move past either end, no edge pruning, first path
scanning k ascending wins); the V array of every d is kept and the script is
recovered by walking the same choices backwards; the patch (header, hunks,
3 lines of context, `%` after a line with no newline) follows the same
rules as makefun-diff 1.0.0.

Where the speed comes from: no object is allocated inside the search loop;
line comparison is one integer compare on Int32Arrays; tokenising never
builds line strings; the middle arrays carry a sentinel past the end so the
snake needs no bounds checks; output is assembled as array pieces and
joined once.

Measured on the practice set (fresh `node` processes, whole driver):
~0.65 s vs ~1.55 s for the house baseline (~2.5x end to end; ~3.9x on the
diff computation alone). Verified identical on the practice set, on 755
random differential cases, and on 12 cases drawn by the kit's own generator
from fresh seeds.
