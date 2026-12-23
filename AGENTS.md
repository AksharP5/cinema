# Working on Cinema

Cinema is written in Blood 0.0.19. Follow the [language guide](https://github.com/anomalyco/blood) when the syntax surprises you.

```sh
blood pkg fetch
blood check
blood test
blood build cinema.main -o cinema
```

## Where things are

| | |
|---|---|
| `main` | Arguments, output, exit codes |
| `browser`, `capture`, `scripts`, `steps`, `darkroom` | Driving Chromium and recording |
| `snapshot`, `trace` | Turning its reports into layers, and colors into the variables behind them |
| `take`, `interchange` | The recording, on disk and as shared JSON |
| `film`, `stage`, `theme`, `wording` | Directing: the script, the camera, new colors, new words |
| `paint`, `raster`, `effects`, `vector`, `css` | Drawing a scene |
| `font`, `postscript`, `variation`, `shaping`, `webfont` | Letters |
| `render`, `check`, `assets` | Frames, video, comparison with the browser |

A recording must be enough by itself. `render`, `still`, `layers` and `check` never start a browser.

## Proving a change

Chromium's own pixels decide what is right. If a change touches recording or drawing, compare all three examples before and after it:

```sh
for page in tracker/offline settings/settings gallery/gallery; do
    ./cinema capture examples/${page%/*}/index.html --steps examples/$page.steps --reference -o examples/$page.take
    ./cinema check examples/$page.take --max 0.5
done
```

`check TAKE -o worst.png` shows the worst frame next to the original. A new kind of page content belongs in `examples/gallery`.

- If something can't be recorded, say so with a `note:` and add it to `docs/limitations.md`.
- Error messages say what was wrong and what to do next.
- Anything private must stay out of `take.json`, `images/` and `prints/`. Add a test when you touch that code.
- Run `scripts/bench.sh` before and after work on speed, and update `docs/performance.md`.
