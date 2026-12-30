---
name: discord-components-v2
description: >-
  Modern, compact, production-grade Discord Components V2 design system
  synthesized from 275 real-world Project C messages, iteratively refined on
  live Discord Desktop renders, and powered by the 2,000 live custom emotes of
  Celestial Emote Manage (1,600 static i_*, 200 animated a_*, 200 animated
  expressive e_*). Use whenever designing, building, refactoring, or auditing
  Discord bot UI cards, command replies, dashboards, shop/vote/settings panels,
  moderation logs, tickets, economy wallets, rank cards, music players, or
  interactive messages with Components V2.
---

# Discord Components V2 — Celestial Design System

A crisp, compact, modern UI system for **Discord Components V2** (`ContainerBuilder`, `SectionBuilder`, `TextDisplayBuilder`, `ThumbnailBuilder`, `MediaGalleryBuilder`, `SeparatorBuilder`, `ActionRowBuilder`, `ButtonBuilder`), built around the **2,000 live custom emotes** of `Celestial Emote Manage` (`resources/emoji-ids.json`).

---

## 1. Visual Blueprint

```markdown
-# `/mod ban` • Public

┌─ Container (accent_color: 0xf23f43) ─────────────────────────┐
│ ### {a_ban} Kỷ luật {i_chevron_right} Xử lý thành viên       │
│ ──────────────────────────────────────────────────────────── │
│ {i_user} **Thông tin xử lý**                     [ Lịch sử ] │
│ - **Thành viên:** <@123456>                                  │
│ - **Người xử lý:** <@987654>                                 │
│ - **Hình thức:** `Ban`                                       │
│                                                              │
│ {i_file_alert} **Biên bản vi phạm**            [ Kháng cáo ] │
│ - **Mã hồ sơ:** `CASE-2048`                                  │
│ - **Thời hạn:** Vĩnh viễn                                    │
│ - **Lý do:** Gửi liên kết lừa đảo nhiều lần                  │
│ - **Thời điểm:** <t:1798284952:R>                            │
│ ──────────────────────────────────────────────────────────── │
│ -# {i_scale} Moderation • Đã lưu Audit                       │
└──────────────────────────────────────────────────────────────┘
```

**Stacked Action List blueprint** (`settingsDashboard`, `shopPanel`, `votePanel`):

```markdown
┌─ Container (accent_color: 0x5865f2) ─────────────────────────┐
│ ### {a_settings} Cài đặt {i_chevron_right} Module máy chủ    │
│ ──────────────────────────────────────────────────────────── │
│ {i_dashboard} **Tổng quan trạng thái cấu hình**              │
│ - **Gói hiện tại:** `Pro`                                    │
│ - **Đang bật:** `17/17` module                               │
│ ──────────────────────────────────────────────────────────── │
│ {i_inbox} **Tickets & Auto-Shop**               [ Đang bật ] │
│ {i_coins} **Economy & RPG**                     [ Đang bật ] │
│ {i_gamepad} **Minigames tương tác**             [ Đang bật ] │
│ {i_music} **Music & Temp Voice**                [ Đang bật ] │
│ ──────────────────────────────────────────────────────────── │
│ [ Trước ]  [ 2 / 5 ]  [ Sau ]                                │
│ ──────────────────────────────────────────────────────────── │
│ -# {i_settings} Settings • Cấu hình máy chủ                  │
└──────────────────────────────────────────────────────────────┘
```

---

## 2. The 12 Core Design Rules (Non-Negotiable)

1. **Components V2 native only:**
   - Always send `flags: MessageFlags.IsComponentsV2` and `allowed_mentions: { parse: [] }`.
   - Never pass top-level `content`, `embeds`, `stickers`, or `poll`.
   - Keep `≤ 40` total components (nested included) and `≤ 4,000` `TextDisplay` characters.

2. **Title is ALWAYS concise `### {icon} {Loại} {i_chevron_right} {2–4 từ}` (`≤ 325` est. px):**
   - Exact **1 single line** in Title/Sentence case (`headerBlock(icon, 'Loại - Mô tả ngắn')` auto-replaces `' - '` with `i_chevron_right`).
   - **Never** use `#`, `##`, plain text, `**bold-only**`, or em-dash `—` in titles.
   - **Never** add a `-#` subtext line directly beneath `###` — go straight to `SeparatorBuilder(divider: true, spacing: Small)`.
   - Optional top-level breadcrumb **above** `ContainerBuilder` for slash-command replies only: ``-# `/command` • Public`` (plain text, no icon). Omit on permanent panels.

3. **Zero ALL-CAPS anywhere in display text:**
   - Applies to titles, field headers, labels, body prose, buttons, and footers.
   - Uppercase is allowed **only** for real acronyms/codes (`ID`, `XP`, `RAM`, `CPU`, `URL`, `VIP`, `SLA`, `ERR_DB_TIMEOUT`, `CASE-2048`).

4. **Zero italics anywhere in rendered card text:**
   - Never wrap words in single `*...*` or `_..._`.
   - Format blend is strictly: **`**Bold**`** (field headers, attribute labels, percentages), **`` `Code` ``** (IDs, codes, commands, currency, metrics, progress bars `▓▓▓▓▓░`), **`-#`** (breadcrumb & footer), and **`<t:unix:R/t/D/f>`** (every date, time, schedule, uptime, countdown).

5. **Short, crisp Field-Group bullets (`≤ 44` visible chars per line):**
   - Field header: `{i_icon} **Tên field**` (1 semantic static `i_*` icon, then newline).
   - Items: native markdown bullet `- ` — **one item per line**, concise (`≤ 44` visible chars, no verbose clauses).
   - Never join two `**Nhãn:** giá trị` pairs with ` • ` on a body line (` • ` is reserved for breadcrumbs and footers).
   - Separate multiple static field groups with 1 blank line (`\n\n`).

6. **Stacked Action Lists = icon + name + button ONLY (no `-#` description):**
   - In `settingsDashboard`, `shopPanel`, `votePanel`, each row is `{i_icon} **Tên mục**` with its action button on the right.
   - Never add a repeated `-#` description line beneath list items.

7. **Place action buttons inline beside their matching field (`Section`):**
   - Whenever a button maps directly to a field (`error`, `warning`, `moderation`, `giveaway`, `poll`, `ticketPanel`, `ticketRoom`, `feedback`, `serverStatus`, `helpDashboard`), attach it as that `Section`'s button accessory (separate sibling field sections with `Separator(divider: false, spacing: Small)`).
   - Reserve bottom `ActionRow`s for shared controls, pagination (`Trước` / `2 / 5` / `Sau`), playback, poll options, and role grids.

8. **Button labels: strictly 1–2 words (+ static `i_*` icon):**
   - Title/Sentence case only (`Thử lại`, `Báo lỗi`, `Xác nhận`, `Hủy bỏ`, `Mở phiếu`, `Nhận phiếu`, `Đóng phiếu`, `Tổng quan`, `Cài đặt`, `Hướng dẫn`, `Trước`, `Sau`, `Nhắc`, `Rương`, `Chuỗi`, `Bình chọn ↗`).
   - Always append `↗` to `Link` buttons. Disabled counter buttons (`1 / 1`, `2 / 5`) stay icon-free.
   - Never let a button row exceed the card's body width by more than `40` est. px — move buttons inline beside fields or split into 2–3 compact rows (e.g. `musicPlayer`: 2×2, `selfRoles`: 3×3).

9. **Avoid `StringSelectMenu` on compact cards:**
   - Discord Desktop always forces `StringSelectMenu` to `width: 100%` (~`435–450 px` minimum), which stretches narrow containers and leaves empty space on the right.
   - Use compact `Button` rows / inline `Section` buttons instead so every `Container` hugs its content cleanly. Use `StringSelectMenu` only when there are genuinely `> 8` filterable items (every option with a static `i_*` icon).

10. **Simple footer with static `i_*` icon (`tagline ≤ 26` chars):**
    - Format: `-# {i_icon} Module • 2–4 từ` (no explanatory sentences like "Cảm ơn bạn đã..." or "Vui lòng mô tả...").
    - `footerBlock(moduleName, tagline, icon)` auto-maps each module to a matching static `i_*` icon via `FOOTER_ICONS`.

11. **Purposeful custom emotes only (ZERO Unicode emojis):**
    - Resolve every emote through `resources/emotes.js` (`ROLE`, `tag()`, `button()`, `option()`). Never mix Unicode (`✅`, `⚠️`, `🔄`, `🔥`) with dark `#1e1f22` tiles.
    - **Where emotes go:** hero icon in `###`, `i_chevron_right` header separator, 1 static `i_*` per field header, 1 static `i_*` per Stacked Action List row, 1 static `i_*` in footer, contextual value icons **after** the value (`` `28,500 Xu` `` `{i_coin}`, `` `120 Gems` `` `{i_diamond}`, `Nitro` `{e_confetti_ball}`, `<@user>` `{e_party_popper}`), and 1 static `i_*` on every actionable button.
    - **Where to skip emotes:** top-level command breadcrumbs, start of `- ` bullets, and disabled page counter buttons.

12. **Semantic `BRAND` accent palette & clean separators:**
    - Default ON (`accentMode: 'semantic'`): `brand #5865f2` · `success #2dc770` · `purple #9b6dff` · `warning #f5a623` · `economy #f0b232` · `danger #f23f43` · `music #1ed760` · `live #ff0000` · `muted #383a40`. Pass `accentMode: 'clean'` only when explicitly wanting `accent_color: null`.
    - Every `SeparatorBuilder` uses `spacing: Small` (`1`); `divider: true` between bands, `divider: false` between sibling `Section` field+button blocks or before media. Never leave back-to-back or trailing separators.

---

## 3. Six Production Archetypes (31 Templates)

| Archetype | Structure | Templates |
| :--- | :--- | :--- |
| **Inline-Action Card** | `[breadcrumb?]` `Container[###, Sep, Sec(Field+Btn)×N, Row?, Sep, -# Footer]` | `error`, `warning`, `moderation`, `giveaway`, `poll`, `ticketPanel`, `ticketRoom`, `feedback`, `serverStatus`, `helpDashboard` |
| **3-Band Command** | `[breadcrumb?]` `Container[###, Sep, Fields / Sec+Btn, Row?, Sep, -# Footer]` | `success`, `slowmode`, `rulesPanel`, `payment` |
| **Hero Thumbnail** | `[breadcrumb?]` `Container[###, Sep, Sec(Fields+Thumb), Row?, Sep, -# Footer]` | `welcome`, `economyWallet`, `musicPlayer`, `rankCard`, `userProfile` |
| **Stacked Action List** | `Container[###, Sep, Summary?, Sec(i_icon+Name+Btn)×N, Pager?, Sep, -# Footer]` | `shopPanel`, `votePanel`, `settingsDashboard` |
| **Interactive Panel** | `Container[###, Sep, Fields / Sec+Btn, Rows?, Sep, -# Footer]` | `info`, `maintenance`, `lockdown`, `selfRoles`, `verify` |
| **Media Showcase / Compact** | `Container[###, Sep, Media? / Field / Sec+Btn, Sep, -# Footer]` | `announce`, `loading`, `cooldown`, `reminder` |

---

## 4. Quick Start (`discord.js` v14+ & REST v10)

```javascript
const { createMessage, toRawPayload, SPECS } = require('./resources/componentsV2');

// discord.js v14+ reply payload (includes flags: MessageFlags.IsComponentsV2)
await interaction.reply(
  createMessage('moderation', {
    action: 'Ban',
    targetId: '123456789012345678',
    moderatorId: interaction.user.id,
    caseId: 'CASE-2048',
    reason: 'Gửi liên kết lừa đảo nhiều lần',
    duration: 'Vĩnh viễn',
  })
);

// Zero-dependency REST v10 payload
const rawBody = toRawPayload(SPECS.economyWallet({ avatarUrl: 'https://...' }));
```

Custom one-off card using helpers:
```javascript
const { headerBlock, footerBlock, fieldGroup, toRawPayload } = require('./resources/componentsV2');
const { ROLE } = require('./resources/emotes');

const payload = toRawPayload({
  accentToken: 'success',
  breadcrumb: '`/verify` • Public',
  blocks: [
    headerBlock(ROLE.SHIELD_CHECK, 'Xác minh - Mở khóa kênh'),
    { type: 'separator', divider: true, spacing: 'Small' },
    {
      type: 'section',
      texts: [
        fieldGroup(ROLE.FINGERPRINT, 'Quyền nhận được', [
          '**Vai trò:** <@&555666777888999000>',
          '**Trạng thái:** Kích hoạt tức thì',
        ]),
      ],
      button: { customId: 'btn_verify_now', label: 'Xác minh', emoji: ROLE.CHECK_STATIC, style: 'Success' },
    },
    { type: 'separator', divider: true, spacing: 'Small' },
    footerBlock('Security', 'Bảo vệ máy chủ'),
  ],
});
```

---

## 5. References & Bundled Assets

- [references/LAYOUT_SYSTEM.md](references/LAYOUT_SYSTEM.md) — Exact anatomy, field-group grammar, formatting rules, accent palette, button/separator specs, and Discord V2 checklist.
- [references/EMOTE_SYSTEM.md](references/EMOTE_SYSTEM.md) — Live 2,000 inventory, 200/200 gap guide, tile anatomy (`#1e1f22` / `#3a3c42`), 16+2 stroke palette, 6 animations, Tabler suffixes.
- [references/SEMANTIC_MAP.md](references/SEMANTIC_MAP.md) — Verified live emote pairings by bot domain.
- [references/EMOTE_CATALOG.md](references/EMOTE_CATALOG.md) — Complete directory of all 2,000 live emojis (+ 200 un-uploaded `a_*` fallbacks).
- [references/LEARNED_PATTERNS.md](references/LEARNED_PATTERNS.md) — Empirical research report from the 275 mined Project C messages and final design convergence.
- [resources/emotes.js](resources/emotes.js) — Zero-dependency live resolver (`BRAND`, `ACCENT`, `ROLE`, `tag()`, `button()`, `option()`, `has()`, `resolve()`, `stats()`).
- [resources/componentsV2.js](resources/componentsV2.js) — 31 production templates + `FOOTER_ICONS`, `headerBlock()`, `footerBlock()`, `fieldGroup()`, `fields()`, `progressBar()`, `buildPayload()`, `toRawPayload()`, `createMessage()`, `createCard()`.
