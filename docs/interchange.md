# Shared scene JSON

A small format for passing a recorded interface between tools. It says where every element was and what it said. It says nothing about how it looked.

```json
{
  "version": 1,
  "width": 1440,
  "height": 900,
  "durationMs": 12000,
  "frames": [
    {
      "tMs": 0,
      "elements": [
        { "id": "search", "x": 40, "y": 60, "w": 300, "h": 44, "text": "Search" }
      ],
      "focus": "search"
    }
  ]
}
```

- `version` is `1`.
- `width` and `height` are the window in CSS pixels.
- `frames` are in time order. `tMs` is a whole number of milliseconds, and the first is `0`.
- Every frame lists every element on screen, from back to front. An element missing from a frame isn't there.
- `x` and `y` are the top left corner, from the top left of the window. They may be fractions.
- `id` stays the same for the same element in every frame, and appears once in a frame.
- `text` and `focus` are optional. `focus` is the `id` of the element with keyboard focus.
- Readers ignore fields they don't know.

A frame holds until the next one. Before each change Cinema writes one more copy of the old state, so a reader that blends between frames doesn't start moving things early.

## Writing it

```sh
cinema export app.take -o app.json
```

This lists the layers your page named, each with the text inside it. `--all` lists every layer, with text on the lines it was drawn on.

Cinema adds one field, `events`, with what the pointer and keyboard did:

```json
"events": [
  { "tMs": 1383, "kind": "down", "x": 1248, "y": 35.5, "target": "search" }
]
```

`kind` is `move`, `down`, `up`, `key`, `scroll` or `mark`.

[`examples/tracker/offline.json`](../examples/tracker/offline.json) is the demo in this format. It uses `search`, `issue`, `status` and `back` for the parts that are clicked.

## Reading it

`layers`, `still` and `render` accept the JSON where they accept a take, and so does the `take` line of a film. There are no styles in it, so Cinema draws plain outlined boxes on a dark page. You can recolor them with `theme --ground`, `--ink` and `--focus`.
