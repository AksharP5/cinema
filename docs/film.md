# Films

A `.film` file says which take to show and what happens. Paths in it are relative to the file. Lengths are in CSS pixels of the page, times in milliseconds, angles in degrees.

```
take app.take
size 1920x1080
play end
```

## Frame

These describe the whole film.

| | |
|---|---|
| `take PATH` | A take folder, or [shared JSON](interchange.md) |
| `size 1920x1080` | Size of the video. The page's own size if you leave it out |
| `fps 60` | Frames per second |
| `pad 80` | Space around the page, in pixels of the video |
| `radius 12` | Rounded corners for the page |
| `backdrop #cfd4de` | What is behind it |

## Time

Only `play` and `hold` move the film forward. Any other line starts at the point the film has reached and runs alongside what follows. Lines that take `over MS` spread their change across that long.

| | |
|---|---|
| `play MARK` | Run the app until a mark, a time, or `end`. Add `speed 2` to go faster |
| `hold MS` | Keep the app still while the camera or anything else moves |
| `jump MARK` | Cut to another moment, forward or back |

## Camera

| | |
|---|---|
| `view yaw A pitch B roll C spread D` | Turn the page and lift its layers apart |
| `view aim LAYER zoom 2 ...` | Center a layer |
| `home` | Lie flat again, exactly where the page was |
| `lift LAYER PIXELS` | Raise one layer, with everything inside it |

`view` keeps any part you leave out from the view before it. Without `zoom` or `aim`, Cinema picks a size and position that keep every layer in the frame. `spread` is the distance between one level and the next. `view` and `home` take 1200 ms unless you add `over`, and `lift` takes 600.

A named layer becomes a sheet of its own when you spread the page. A layer rests one level above the highest sheet it covers. A named layer that paints nothing and only holds others stays flat. If the page names three layers or fewer, every box it paints becomes a sheet.

## Edits

| | |
|---|---|
| `theme app.css [over MS]` | Set every `--name: color` in a stylesheet. If a name comes up twice, the last one counts |
| `theme app.css .dark [over MS]` | Set only those under one selector |
| `theme --accent #2f6bff [over MS]` | Set one variable |
| `text LAYER "words" [over MS]` | Replace the first text in a layer. With `over`, it is typed |

`theme` changes what the page colored with a variable and nothing else, even if something nearby happened to be the same color. Colors mixed from a variable follow it too, through `color-mix()`, an opacity, or another variable. Values can be any CSS color, including `oklch()` and bare triples such as `222 47% 11%`.

Native controls and detailed backgrounds are stored as pictures and keep their colors.

`text` keeps the alignment of the words it replaces. A single line stays a single line. A paragraph wraps at its old width. Nothing else moves to make room, because there is no browser left to lay the page out again.

## Extras

| | |
|---|---|
| `caption "words"` | A line under the page. `caption off` removes it |
| `names on` | Outline the sheets and label them. `names off` stops |
| `pointer off` | Hide the pointer |
| `original 0.5 [over MS]` | Show Chromium's own pixels on the left half of the page. `1` is all of it, `0` none. Needs a take recorded with `--reference` |
