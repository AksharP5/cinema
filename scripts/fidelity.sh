#!/bin/sh
# Records pages with Chromium's own pictures and prints how far the replay is from them.
#
#   scripts/fidelity.sh PAGE...        each an .html file or an address on this machine
#   CINEMA=path/to/cinema scripts/fidelity.sh PAGE...
set -eu
cinema=${CINEMA:-$(dirname "$0")/../cinema}
work=$(mktemp -d)
trap 'rm -r "$work"' EXIT
printf 'wait 400\nscroll page 500 over 600\nwait 300\n' >"$work/scroll.steps"

for page in "$@"; do
    "$cinema" capture "$page" --steps "$work/scroll.steps" --reference -o "$work/page.take" >/dev/null
    printf '%s\n' "$page"
    "$cinema" check "$work/page.take" | sed -n '2,4p'
    rm -r "$work/page.take"
done
