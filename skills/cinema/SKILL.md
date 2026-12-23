---
name: cinema
description: Record a local web page as layers with the `cinema` CLI and direct it as a film. Use to make a product video or demo of a web app, a 3D exploded view of an interface, or a still of one moment, or to change the theme or words of an existing `.take`.
---

# Cinema

A **take** is a recording of a page as layers: a folder made by `cinema capture`. A **film** is a text file that directs a take. Record once, then edit the film as often as you like. Rendering needs neither the browser nor the app.

The full references are `docs/capture.md`, `docs/film.md` and `docs/limitations.md` in https://github.com/AksharP5/cinema. Every command explains itself with `--help`, and `capture`, `layers`, `render` and `check` answer in JSON with `--json`.

## 1. Record

Write what happens on the page in a `.steps` file, one step per line:

```
wait 500
click search
type "Lamp" over 600
mark results
scroll page 400 over 800
press Enter
wait 800
```

Targets are layer names (`data-layer`, or `id`) or CSS selectors. If you can edit the app, add `data-layer="..."` to each part you want to lift, aim at or reword. Put a `mark` before every moment the film refers to. End with a `wait` so that animations finish.

```sh
cinema capture http://localhost:3000 --steps app.steps --reference -o app.take
cinema check app.take --max 1 -o worst.png
```

Read every `note:` that `capture` prints. Each one names something the replay won't show. If `check` exits with 3, look at `worst.png`, which shows the replay, the browser and the difference side by side.

Done when `check` passes and you can explain every note.

## 2. Find the layers

```sh
cinema layers app.take --at results --json
```

It lists the names on screen at a mark, with their places and text. `--all` adds unnamed parts, such as `title/text`. Take the names in the film from this list.

## 3. Direct

```
take app.take
size 1920x1080
pad 80
radius 12
backdrop #cfd4de

play results
view yaw -30 pitch 22 spread 110 over 1500
hold 2200
theme --accent #2f6bff over 600
text title "Desk lamp"
hold 1500
view aim title yaw 12 pitch 18 zoom 2 spread 60 over 1200
hold 2000
home over 1200
hold 1400
play end
```

Only `play` and `hold` move time forward. Every other line starts at the current moment and runs alongside what follows, so follow `view ... over 1500` with a `hold` or `play` longer than 1500, or the next camera move cuts it short.

`theme app.css .dark` applies the variables under one selector of a stylesheet. The other instructions are `jump`, `lift`, `caption`, `names on`, `pointer off` and `original`.

## 4. Look, then render

```sh
cinema still app.film --at 3000 -o look.png
cinema render app.film -o app.mp4
```

Open a still from the middle of each `view`, and one after each `theme` and `text`. Check that nothing important is cut off, that no layer hides the subject, and that new words fit their space. The output may also be `.webm`, `.mov`, `.gif`, or a folder for numbered PNGs.

Done when you have looked at a still of every camera position in the final film.

## Privacy

Passwords, card fields, one-time codes and anything inside `data-private` stay out of a take. Everything else on the page is in it, and `reference/` holds photographs of all of it. Record with made-up data. Delete `reference/` before you share a take.
