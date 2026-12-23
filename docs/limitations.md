# Limitations

Cinema draws a page again from what the browser reported about it. Anything the browser doesn't report, or Cinema doesn't draw, is missing. `capture` prints a `note:` line when it meets most of these.

## Not drawn

- `<canvas>`, `<video>` and `<iframe>` content. The box is there and it is empty.
- Background images, radial and conic gradients. Linear gradients work.
- `filter`, `backdrop-filter`, `clip-path`, `mask` and blend modes. They are ignored.
- Native checkboxes, radio buttons, sliders, and date, color and file pickers. Ones you style yourself with `appearance: none` work.
- Gradients, patterns, text and `<use>` inside an SVG.
- The highlight behind selected text.

## Drawn differently

- Rotated and skewed boxes are drawn upright.
- Corners with two radii, such as `border-radius: 50px / 20px`, use one.
- Gradient text gets the element's plain text color, which is often transparent.
- Dashed, dotted and double borders are solid.
- Underlines run straight through letters that hang below the line.
- Fields inside web components lose their text.

## Text

- Fonts must have TrueType outlines, in `.ttf`, `.woff` or `.woff2`. Fonts with PostScript outlines, which is most `.otf` files, aren't drawn.
- One font is used for each run of text. Characters it lacks, such as emoji or Chinese in a Latin font, are boxes.
- Kerning, ligatures and contextual alternates work. Right-to-left text and scripts that join or reorder letters don't.
- Variable fonts follow `font-weight` and optical size. Other axes stay at their default.

## Films

- Editing text doesn't reflow the page.
- `theme` replaces colors by value, so it can't tell apart two variables that had the same one. Colors mixed from a variable, with `color-mix()` or an opacity, don't follow it.
- `text` changes the first text in a layer. Address the others by name, such as `issue/text.2`.
- There is no sound.

## Recording

- Linux is the only system it has been tested on. It needs `fontconfig`, and `ffmpeg` for video.
- A take has one page and one window. A click that opens a new tab isn't followed.
- Pages that keep a request open, such as live updates, still record. Their loading times can differ between recordings.
- Two recordings of the same page have the same frames and layers. Positions can differ by a fraction of a pixel in the middle of a CSS transition.
- Chromium at a device scale of 1 is the only reference. Films render at any size.
