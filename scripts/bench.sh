#!/bin/sh
# Times each stage on the tracker example, best of five. See docs/performance.md.
#
#   scripts/bench.sh [path to cinema]
set -eu
cd "$(dirname "$0")/.."
cinema=${1:-./cinema}
work=$(mktemp -d)
trap 'rm -r "$work"' EXIT

best() {
    label=$1
    shift
    low=
    for _ in 1 2 3 4 5; do
        rm -rf "$work/out.take"
        from=$(date +%s%N)
        "$@" >/dev/null
        ms=$((($(date +%s%N) - from) / 1000000))
        if [ -z "$low" ] || [ "$ms" -lt "$low" ]; then low=$ms; fi
    done
    printf '%-44s %6d ms\n' "$label" "$low"
}

page=examples/tracker/index.html
steps=examples/tracker/offline.steps
"$cinema" capture "$page" --steps "$steps" -o "$work/tracker.take" >/dev/null
printf 'take tracker.take\nsize 1440x900\nfps 60\nplay end\n' >"$work/flat.film"
sed -e "s|^take .*|take tracker.take|" -e '/^original/d' examples/tracker/offline.film >"$work/apart.film"
cp examples/tracker/light.css "$work"

best "capture 9.4 s" "$cinema" capture "$page" --steps "$steps" -o "$work/out.take"
best "  with the browser's pixels (147 pictures)" "$cinema" capture "$page" --steps "$steps" --reference -o "$work/out.take"
best "render 568 flat frames, 1440x900 mp4" "$cinema" render "$work/flat.film" -o "$work/flat.mp4"
best "render 1440 film frames, 1920x1080 mp4" "$cinema" render "$work/apart.film" -o "$work/apart.mp4"
best "one still, 1440x900 png" "$cinema" still "$work/tracker.take" --at 2900 -o "$work/still.png"
