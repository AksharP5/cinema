# Recording

```sh
cinema capture PAGE --steps FILE -o DIR
```

`PAGE` is an `.html` file, or an address on this machine such as `http://localhost:3000`.

| Option | |
|---|---|
| `--size 1440x900` | Window size in CSS pixels |
| `--fps 60` | Frames per second, up to 240 |
| `--reference` | Also save Chromium's picture of every different frame, for `check` and `original`. About six times slower |
| `--allow-host HOST` | Let the page reach one more host. Repeat it for each |
| `--browser PATH` | The Chromium to use. `CINEMA_BROWSER` does the same |

## Steps

One instruction per line. Quote words that have spaces in them, and start a comment with `# `. Times are in milliseconds of the page's own clock.

| Step | |
|---|---|
| `wait MS` | Let time pass |
| `move TARGET [over MS]` | Move the pointer to the middle of something |
| `click TARGET [over MS]` | Move there and click |
| `type "TEXT" [over MS]` | Type into whatever has focus |
| `press KEY` | `Enter`, `Escape`, `Tab`, `Backspace`, `Delete`, `Space`, `Home`, `End` or an arrow such as `ArrowDown` |
| `scroll TARGET PIXELS [over MS]` | Turn the wheel over something. A negative number scrolls up |
| `mark NAME` | Name this moment for the film |

A target is a layer name, a CSS selector, or `page` for the middle of the window. Without `over`, the pointer takes a time that suits the distance.

## Names

Cinema takes a layer's name from `data-layer`, or from `id` if there is none. What sits inside a named layer is named after it: the first text in `title` is `title/text` and the third is `title/text.3`. Use `cinema layers TAKE --all` to see them.

If two elements share a name, the second becomes `name.2`. An element keeps the name it got first for the whole recording. If a framework throws an element away and creates a new one, the new one can take over the old name.

## What is in a take

A take is a folder.

| | |
|---|---|
| `take.json` | Layers, text, styles, CSS variables, frames, pointer events and marks |
| `fonts/` | The fonts the page painted with, whole |
| `images/` | The images it painted |
| `reference/` | Chromium's pictures, only with `--reference` |

`take.json` stores each layer again only when it changes, so the 568 frames of the demo take 380 KB. Fonts have licenses. Check them before you publish a take.

Cinema never writes these to `take.json`:

- the contents of password fields
- fields whose `autocomplete` is a password, a card detail or a one-time code
- text inside an element marked `data-private`
- which keys were pressed. A key event says only that a key went down

It doesn't save the page's HTML, scripts, requests, cookies or storage either.

Everything else the page shows is in the take, including text that is only briefly visible. Text covered by another element is there as well.

**Reference pictures are photographs.** They show `data-private` text as the page showed it. `capture` warns you when that happens. Delete `reference/` before you share such a take, or mask the text in the page.

## How the browser is kept apart

Each recording starts Chromium with an empty profile in a temporary folder and deletes it at the end. If you interrupt a recording, a `cinema-*` folder stays behind in `/tmp`, and you can delete it. Cinema talks to it over a pipe, not a network port, so no other program can connect. Host names other than this machine don't resolve inside it.

A page you record still runs its own code. Record apps you trust, as you would open them in a browser.
