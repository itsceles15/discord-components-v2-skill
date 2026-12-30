# Discord Components V2 Skill

A compact, production-grade **Discord Components V2** design system skill paired with **2,000 custom Discord-ready icon tiles** (128×128, dark rounded tiles powered by [Tabler Icons](https://tabler.io/icons) v3.62.0) and a zero-dependency application emoji uploader.

## Repository Structure

```text
discord-components-v2-skill/
├── discord-components-v2/          # Standalone agent skill package
│   ├── SKILL.md                    # Core rules, blueprints, and quick start
│   ├── references/
│   │   ├── LAYOUT_SYSTEM.md        # Card anatomy, typography, accent & button rules
│   │   ├── EMOTE_SYSTEM.md         # Token inventory, tile specs, stroke palette & animations
│   │   ├── SEMANTIC_MAP.md         # Verified emote pairings by bot domain
│   │   ├── EMOTE_CATALOG.md        # Full directory of 2,000 live emojis (+ 200 fallbacks)
│   │   └── LEARNED_PATTERNS.md     # Empirical analysis of 275 real Components V2 messages
│   └── resources/
│       ├── componentsV2.js         # 31 production templates + builder helpers (zero-dep)
│       ├── emotes.js               # Live emote resolver with a_* → i_* auto-fallback
│       └── emoji-ids.json          # Bundled standalone snapshot of emoji-ids.json
├── emote/
│   ├── assets/emojis/
│   │   ├── static/                 # 1,600 static PNG icon tiles (i_*.png)
│   │   ├── animated/               # 400 animated GIF icon tiles (a_*.gif)
│   │   ├── manifest.json           # Asset metadata for all 2,000 local files
│   │   ├── emoji-ids.json          # Uploaded Discord application emoji IDs (2,000 entries)
│   │   └── README.md               # Emote pack notes & Tabler Icons MIT license
│   └── scripts/
│       └── upload-emojis.mjs       # Zero-dependency Node 18+ Discord emoji uploader
├── .env.example                    # Environment variable template for uploading emojis
├── package.json                    # Convenience check & uploader scripts (no dependencies)
└── LICENSE                         # MIT License
```

> `discord-components-v2/resources/emoji-ids.json` is an intentional standalone copy of `emote/assets/emojis/emoji-ids.json` so you can drop the `discord-components-v2/` folder directly into an agent skills directory without external paths. When run inside this repo, `emotes.js` prefers `emote/assets/emojis/emoji-ids.json` automatically (or `CELES_EMOJI_IDS` if set).

## Install the Skill

Copy `discord-components-v2/` into your agent's skills directory (for example `~/.gemini/config/skills/discord-components-v2` or `~/.claude/skills/discord-components-v2`).

## Quick Start

Both `emotes.js` and `componentsV2.js` have **zero runtime dependencies** (REST v10 mode requires only Node.js 18+; `discord.js` v14+ is optional for `buildPayload` / `createMessage`).

```js
const { createMessage, toRawPayload, SPECS } = require('./discord-components-v2/resources/componentsV2');

// discord.js v14+ (includes flags: MessageFlags.IsComponentsV2)
await interaction.reply(
  createMessage('moderation', {
    action: 'Ban',
    targetId: '123456789012345678',
    moderatorId: interaction.user.id,
    caseId: 'CASE-2048',
    reason: 'Repeated phishing links',
    duration: 'Permanent',
  })
);

// Zero-dependency Discord REST v10 payload
const body = toRawPayload(SPECS.economyWallet({ avatarUrl: 'https://example.com/avatar.png' }));
```

### 31 Included Templates

| Archetype | Templates |
| :--- | :--- |
| **Inline-Action Card** | `error`, `warning`, `moderation`, `giveaway`, `poll`, `ticketPanel`, `ticketRoom`, `feedback`, `serverStatus`, `helpDashboard` |
| **3-Band Command** | `success`, `slowmode`, `rulesPanel`, `payment` |
| **Hero Thumbnail** | `welcome`, `economyWallet`, `musicPlayer`, `rankCard`, `userProfile` |
| **Stacked Action List** | `shopPanel`, `votePanel`, `settingsDashboard` |
| **Interactive Panel** | `info`, `maintenance`, `lockdown`, `selfRoles`, `verify` |
| **Media Showcase / Compact** | `announce`, `loading`, `cooldown`, `reminder` |

## Emote Pack & Uploading to Your Own Bot

Discord caps **application emojis** at **2,000 per bot**.

- Local assets (`emote/assets/emojis/`): `1,600` static `i_*.png` + `400` animated `a_*.gif` (`manifest.json`).
- Sample `emoji-ids.json`: `1,600` `i_*` + `200` `a_*` + `200` `e_*` (expressive emojis live on the reference bot; the 200 un-uploaded `a_*` GIFs have live `i_*` twins, handled automatically by `emotes.js`).

To upload the local icon pack to your own Discord bot:

1. Copy `.env.example` to `.env` at the repository root (or `emote/.env`) and set `DISCORD_TOKEN`.
2. Validate files without uploading:
   ```bash
   npm run emojis:dry
   ```
3. Upload missing emojis (resumable, rate-limit aware):
   ```bash
   npm run emojis:upload
   ```
   Optional flags: `--only a_` (upload by prefix), `--limit 50` (cap uploads per run).
4. Copy the newly generated `emote/assets/emojis/emoji-ids.json` to `discord-components-v2/resources/emoji-ids.json` if you deploy the skill standalone.

## Verification

```bash
npm run check
```

Runs syntax checks on all JS/MJS modules and executes the uploader manifest validation in `--dry-run` mode.

## Credits & License

- **Repository code & design system**: [MIT License](LICENSE).
- **Icon artwork (`i_*`, `a_*`)**: [Tabler Icons](https://tabler.io/icons) v3.62.0 (MIT License, Copyright © 2020-2026 Paweł Kuna). Full notice in [emote/assets/emojis/README.md](emote/assets/emojis/README.md).
- **Status dots (`a_status_*`)**: Drawn for this project.
