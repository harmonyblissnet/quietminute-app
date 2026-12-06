# Ambient audio — The Daily Practice

These MP3s are the loop beds for the premium breathing session. The filenames are
referenced in `src/practice/data.ts` (the `sounds` array):

- `singing-bowls.mp3` — "Singing bowls"
- `flute.mp3` — "Flute"
- `ocean.mp3` — "Ocean waves"
- `rain.mp3` — "Rain"

"Silence" uses no file. Each track is streamed via an `<audio loop>` element and
routed through a Web Audio gain node for a gentle fade in/out (see
`BreathingSession.tsx`). The files are authored with loop crossfades so the loop
is seamless; keep that when replacing them.

Attribution and licences are in `SOUND-CREDITS.txt` and shown in-app under
"sound credits" on the sound-picker screen. The rain recording is CC BY 4.0 — keep
its author, source, licence and the modification notice if you change anything.
