# Celes Bot Emojis

2000 Discord-ready emojis (128×128, each ≤ 256 KiB): exactly the limit of **application emojis** one bot can own.

| Folder / prefix | Count | What |
|---|---|---|
| `static/i_*.png` | 1600 | Icon tiles: dark rounded square, coloured line icon |
| `animated/a_*.gif` | 400 | Animated icon tiles: spin, shake, bounce, pulse, glow, status dots |

- `manifest.json`: one entry per emoji (`name`, `file`, `animated`, `bytes`, `source`, `category`/`animation`).
- The file name (without extension) is the emoji name, and every name follows Discord's naming rule (2–32 characters, letters, digits, `_`).

## Upload to Discord

1. Copy `.env.example` to `.env` at the repository root (or `emote/.env`) and set `DISCORD_TOKEN=` to your bot token.
2. Check the files: `node emote/scripts/upload-emojis.mjs --dry-run`
3. Upload: `node emote/scripts/upload-emojis.mjs`. It is safe to stop and re-run, because emojis that already exist are skipped and rate limits are handled automatically.
   - `--only a_` uploads only names starting with a prefix.
   - `--limit 50` stops after 50 uploads.

The script writes `emoji-ids.json` (`{ "i_settings": { id, animated, tag } }`). Use `tag` in message text, or `{ id, name, animated }` for button or select-menu emojis. Example tags: `<:i_settings:ID>` (static), `<a:a_settings:ID>` (animated).

## Credits & licenses

- **Icon artwork (`i_*`, `a_*`)**: [Tabler Icons](https://tabler.io/icons) v3.62.0, MIT License (text below). Tiles, colours and animations were added on top.
- **Status dots (`a_status_*`)**: drawn for this project.

```
MIT License

Copyright (c) 2020-2026 Paweł Kuna

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
