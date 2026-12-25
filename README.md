# Guitar chord finder

Shows the easiest way to play a guitar chord, and turns a pasted chord chart into diagrams you can save and search.

It is a static site with no build step: `index.html` holds the page, `sw.js` makes it work offline. Songs are saved in the browser on each device; use "Back up your songs" to move them.

## Turn on GitHub Pages

1. Settings > General > Danger Zone > Change visibility > Public (free accounts need a public repo for Pages).
2. Settings > Pages > Deploy from a branch > `main`, `/ (root)` > Save.

## Automatic chords

`server/` is an optional Cloudflare Worker that asks Claude for chords. See `server/README.md`.
