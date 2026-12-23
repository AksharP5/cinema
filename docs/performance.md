# Performance

These times are the best of five runs of `scripts/bench.sh` on an Intel Core i5-14400F with 16 threads, Linux 7.3, Chromium 159, ffmpeg 9.1 and Blood 0.0.19. It was a desktop in normal use, so expect some noise.

| | Time | |
|---|---:|---|
| Record 9.4 s of the tracker at 60 fps | 1.6 s | 6 times faster than it plays |
| Record it with `--reference` | 10.1 s | 147 pictures taken by Chromium |
| Render it flat, 1440x900 mp4 | 1.8 s | 568 frames, 320 per second |
| Render the demo film, 1920x1080 mp4 | 9.9 s | 1440 frames, 146 per second |
| One still, 1440x900 PNG | 23 ms | |

The render times include reading the take, planning the film and encoding it with x264.

The first two rows show why Cinema records layers. Taking a picture of each different frame adds 8.5 seconds, or 58 ms a picture.

## Drawing one frame

`blood bench` times the painter alone, on one thread.

| | Time |
|---|---:|
| `bench_flat`: 60 cards with shadows and rounded corners, 1440x900 | 2.4 ms |
| `bench_apart`: the same cards lifted and turned in 3D | 30.5 ms |
| `bench_fill`: one see-through rectangle over the whole window | 0.50 ms |

The 3D view costs more because every lifted card gets a second, wider shadow, and every shadow has to be bent into perspective.

## Where the time goes

- Chromium reports the page's layout once per frame. A frame that didn't change is recognized from the raw answer and not read again.
- Edges use exact area coverage gathered in one pass over the shape. Long runs of equal coverage are filled eight pixels at a time.
- Flat text is drawn once per glyph, size and quarter pixel, and stamped after that. In 3D, each letter is drawn from its outline.
- A shadow is blurred once per size and reused. Wide ones are kept small, since a wide blur has no detail to lose.
- Frames are drawn in parallel, one per thread. A frame identical to the last isn't drawn again.

## Run it yourself

```sh
blood build cinema.main -o cinema
scripts/bench.sh
blood bench
```

`scripts/fidelity.sh PAGE...` measures how close replays of other pages are. It produced the table in the README, from pages under `/usr/share/doc` and `/usr/lib/libreoffice/help` on Arch Linux.
