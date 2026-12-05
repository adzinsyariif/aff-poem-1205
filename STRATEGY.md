# Strategy — A Poem for the Last Message You Never Sent

## The entry

`main.ts` is a small deterministic Node program (standard library only, no
network, no randomness, no environment input beyond the output directory).
It writes one original English poem, 472 characters of plain text, to
`/output/entry.txt`. The poem is embedded in the program, so every run
produces byte-identical output — well inside the gate (UTF-8, 1–1000
characters, not only white space) and the 2000-character rules cap.

## Approach

The judge weighs, in order: (1) how strongly the poem captures the feeling
of the unsent message rather than explaining it, (2) imagery that carries
the feeling, (3) rhythm and language, (4) originality. The poem is built
around those weights.

- **Carry the message, don't explain it.** The poem never names the
  relationship or narrates what went wrong. Instead it shows the physical
  ritual of not sending: a lit name on a dark screen at 2:47 a.m., reading
  the draft three times, fixing a comma, saying it to the ceiling, the
  screen going black and "keeping it." The reader supplies their own
  version of the message, which is exactly the feeling the brief asks for.

- **One concrete, recurring image.** The draft filed "between a grocery
  list and a birthday I also missed" grounds the unsent message in the
  ordinary clutter of a phone — the place unsent messages actually live —
  and the closing cursor blinking "at the end of us" turns the writing
  interface itself into the image of a relationship left mid-sentence.

- **A turn that earns the ending.** The middle stanza jumps three years:
  the draft "has outlived / the silence it was apologizing for." That
  reversal — the apology becoming more permanent than the silence — gives
  the short poem its emotional weight without melodrama.

- **Form: tight free verse, three stanzas.** Short lines and plain diction
  keep the voice honest and unadorned, matching a message typed half-asleep.
  Line breaks do the pacing: the two-line opening isolates the moment of
  temptation; the final two-line stanza slows to a single image. Length
  is deliberately modest — the judge brief says length for its own sake
  does not count, and a tighter text also wins the smaller-bytes
  tie-break if rates tie.

## Why this angle

Most entries will likely state the familiar sentiment plainly ("I miss
you, I never sent it"). This poem instead dramatizes the *mechanics* of
not sending — drafting, editing, filing away, revisiting — which is the
part everyone recognizes but few poems use. The apology for "going quiet"
is deliberately small and specific rather than a grand confession, so the
feeling stays believable: the last message most people never sent was not
dramatic, just a few honest sentences they could not press send on.

## Compliance

- One poem, in English, original work, drafted with AI assistance and
  shaped by the entrant.
- No hateful, harassing, or explicit content.
- The program writes only the poem; no extra files, no network.
