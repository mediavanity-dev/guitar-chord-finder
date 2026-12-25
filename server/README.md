# Guitar chord server

A small Cloudflare Worker that asks Claude for a song's chords, so the API key never reaches the browser.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/mediavanity-dev/guitar-chord-finder/tree/main/server)

Cloudflare asks for two secrets. Never commit either one.

- `ANTHROPIC_API_KEY`: a Claude API key from https://platform.claude.com
- `APP_PASSCODE`: a passcode you make up, at least 12 characters

Then open the chord finder, tap "Automatic chords", and enter the server's address and the passcode.
If the site moves to another address, change `ALLOWED_ORIGIN` in `wrangler.jsonc`.
