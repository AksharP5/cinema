# Limitations

Cinema draws a page again from what the browser reported about it. Most of that is live: boxes, text, shadows, gradients and icons. A few things are pictures the browser drew while recording, and the list below says what that costs. `capture` prints a `note:` line when it meets something it can't keep.

## Kept as pictures

These replay correctly, and they stay sharp up to three times their size. They can't be edited afterwards.

- Emoji, and scripts that join or reorder letters, such as Arabic, Hebrew, Hindi and Thai. `text` can replace them with words in a script Cinema draws itself.
- Native checkboxes, sliders, date and color pickers, and other controls without `appearance: none`.
- Background images, radial and conic gradients, and SVGs that use patterns, text or `<use>`.
- `<canvas>` and `<video>`, once per frame at the size the page drew them.

`theme` doesn't recolor these. Icons made of plain SVG shapes do change, by color instead of by variable, so two variables with the same color change an icon together.

## Not drawn

- Animated GIFs show one frame.
- Masks on a box with other elements in it, unless the mask is a linear gradient.
- A progress bar with no value has the right shape, but its moving part may be in another place.
- Canvases the page itself may not read, because they hold an image from another site.
- Variable font axes other than weight and optical size stay at their default.

## Films

- Editing text doesn't move anything around it.
- `text` changes the first text in a layer. Address the others by name, such as `issue/text.2`.
- `theme` follows variables set on `html` or `body`. One that is set only further down the page is matched by its color.
- There is no sound.

## Recording

- Linux is the only system it has been tested on. It needs `fontconfig`, and `ffmpeg` for video.
- A take has one page and one window. A click that opens a new tab isn't followed.
- Loading times of pages that keep a request open, such as live updates, can differ between recordings.
- Two recordings of the same page have the same frames and layers. Positions can differ by a fraction of a pixel in the middle of a CSS transition.
- Pages are recorded at a device scale of 1. Films render at any size.
- A few pages take three times as long to record, as [the clock](capture.md#the-clock) explains.
