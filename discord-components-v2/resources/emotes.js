'use strict';

/**
 * Celes Discord Components V2 — Live Emote Helper (Zero-Dependency)
 *
 * Resolution order for emoji-ids.json:
 *   1. Explicit opts.idsPath
 *   2. process.env.CELES_EMOJI_IDS
 *   3. ../../emote/assets/emojis/emoji-ids.json (live workspace source)
 *   4. ./emoji-ids.json (bundled snapshot for global skill usage)
 *
 * Safe auto-fallback: if an un-uploaded `a_<name>` is requested, resolves to
 * its live static twin `i_<name>` (100% of the 200 missing `a_*` have live `i_*`).
 */

const fs = require('node:fs');
const path = require('node:path');

const WORKSPACE_IDS_PATH = path.resolve(__dirname, '../../emote/assets/emojis/emoji-ids.json');
const BUNDLED_IDS_PATH = path.resolve(__dirname, './emoji-ids.json');

function findDefaultIdsPath() {
  if (process.env.CELES_EMOJI_IDS && fs.existsSync(process.env.CELES_EMOJI_IDS)) {
    return process.env.CELES_EMOJI_IDS;
  }
  if (fs.existsSync(WORKSPACE_IDS_PATH)) return WORKSPACE_IDS_PATH;
  return BUNDLED_IDS_PATH;
}

/** Brand / semantic accent colors mined from 275 real Project C V2 messages */
const BRAND = Object.freeze({
  brand: 0x5865f2,    // 51% — core, help, settings, rules, roles, ticket, AI
  success: 0x2dc770,  // 19% — success, verified, setup done, reputation, counting
  purple: 0x9b6dff,   // 11% — rank, leveling, RPG, collection, security lock
  warning: 0xf5a623,  //  8% — warning, AFK, alert not found, pending
  economy: 0xf0b232,  //  6% — wallet, bank, shop VietQR, vote, giveaway, payment
  danger: 0xf23f43,   //  3% — error, ban, honeypot, cooldown, anti-nuke
  music: 0x1ed760,    // music / now playing (Spotify green)
  live: 0xff0000,     // livestream / YouTube alerts
  muted: 0x383a40,    // offline / closed / slowmode log
});

/** Semantic hex color palette (tile strokes + brand accents) */
const ACCENT = Object.freeze({
  clean: null,
  ...BRAND,
  neutral: 0x5865f2,
  gold: 0xf0b232,
  info: 0x5865f2,
  sky: 0x5865f2,
  teal: 0x2dc770,
  apricot: 0xf5a623,
  pink: 0x9b6dff,
  offline: 0x383a40,
});

const ACCENT_HEX = Object.freeze(
  Object.fromEntries(
    Object.entries(ACCENT).map(([k, v]) => [k, v === null ? null : `#${v.toString(16).padStart(6, '0')}`])
  )
);

/** Semantic role constants — 100% directly live in emoji-ids.json */
const ROLE = Object.freeze({
  // Presence / Status dots (a_status_* only)
  STATUS_ONLINE: 'a_status_online',
  STATUS_IDLE: 'a_status_idle',
  STATUS_DND: 'a_status_dnd',
  STATUS_LIVE: 'a_status_live',
  STATUS_INFO: 'a_status_info',
  STATUS_OFFLINE: 'a_status_offline',

  // System & Status
  ERROR: 'a_alert_triangle',
  ERROR_STATIC: 'i_alert_triangle',
  CRITICAL: 'a_alert_octagon',
  FAIL: 'a_circle_x',
  WARNING: 'i_alert_circle',
  WARNING_ANIM: 'a_alert_circle',
  SUCCESS: 'i_check',
  SUCCESS_ANIM: 'a_circle_check',
  CHECK: 'a_check',
  CHECK_STATIC: 'i_check',
  CLOSE: 'i_x',
  INFO: 'a_info_circle',
  HELP: 'i_help',
  HELP_ANIM: 'a_help_circle',
  HASH: 'i_hash',
  SUBTASK: 'i_subtask',
  DOT: 'a_circle_dot',
  LOADING: 'a_loader_2',
  SYNC: 'a_loader_3',
  SETTINGS: 'i_settings',
  SETTINGS_ANIM: 'a_settings',
  SETTINGS_ALT: 'a_settings_2',
  AUTOMATION: 'a_settings_automation',
  REFRESH: 'i_refresh',
  REFRESH_ANIM: 'a_refresh',
  PING: 'a_wifi',
  BUG: 'a_bug',
  BRAIN: 'i_brain_ai',
  AI: 'i_ai',
  GAMEPAD: 'i_device_gamepad',
  CROWN: 'i_crown',
  CROWN_ANIM: 'a_crown',
  DIAMOND: 'i_diamond',
  DIAMOND_ANIM: 'a_diamond',

  // Maintenance & Time (i_clock / i_hourglass / i_calendar are live; a_* twins are NOT)
  ALARM: 'a_alarm',
  ALARM_PLUS: 'a_alarm_plus',
  CLOCK: 'i_clock',
  HOURGLASS: 'i_hourglass',
  STOPWATCH: 'i_stopwatch',
  CALENDAR: 'i_calendar',
  CALENDAR_EVENT: 'i_calendar_event',
  CALENDAR_CHECK: 'i_calendar_check',
  TOOL: 'i_tool',

  // Moderation & Security
  BAN: 'a_ban',
  MOD: 'a_gavel',
  TIMEOUT: 'a_hand_stop',
  LOCK: 'a_lock',
  UNLOCK: 'a_lock_open',
  SHIELD: 'i_shield',
  SHIELD_CHECK: 'a_shield_check',
  SHIELD_LOCK: 'a_shield_lock',
  KEY: 'a_key',
  FINGERPRINT: 'i_fingerprint',
  ADMIN: 'a_hammer',
  CLEAR: 'a_trash',
  HISTORY: 'i_history',
  SCALE: 'i_scale',

  // Community & Events
  SPARKLES: 'a_sparkles',
  ANNOUNCE: 'a_speakerphone',
  GIFT: 'a_gift',
  POLL: 'a_target',
  EVENT: 'a_confetti',
  BIRTHDAY: 'a_cake',
  BELL: 'a_bell_ringing',
  BELL_STATIC: 'i_bell',
  BELL_OFF: 'i_bell_off',
  USER_CHECK: 'a_user_check',
  USER_HEART: 'a_user_heart',
  VERIFIED: 'a_rosette_discount_check',
  ID_BADGE: 'a_id_badge',
  USERS: 'i_users',
  USER: 'i_user',
  HOME: 'i_home',
  DOOR: 'i_door',
  BOOK: 'i_book',
  NEWS: 'i_news',
  PIN: 'i_pin',
  FLAG: 'i_flag',

  // Support & Ticket
  TICKET: 'a_ticket',
  MAIL: 'a_mail',
  FEEDBACK: 'a_message_dots',
  REPORT: 'i_message_report',
  INBOX: 'i_inbox',
  CLIPBOARD_LIST: 'i_clipboard_list',
  CLIPBOARD_CHECK: 'i_clipboard_check',
  FILE_ALERT: 'i_file_alert',

  // Economy, Media & Rank
  PAYMENT: 'a_receipt',
  PAYMENT_STATIC: 'i_receipt',
  WALLET: 'a_wallet',
  WALLET_STATIC: 'i_wallet',
  COIN: 'a_coin',
  COINS: 'a_coins',
  COINS_STATIC: 'i_coins',
  TROPHY: 'i_trophy',
  TROPHY_ANIM: 'a_trophy',
  TROPHY_STATIC: 'i_trophy',
  MEDAL: 'a_medal',
  STAR: 'a_star',
  STAR_STATIC: 'i_star',
  FLAME: 'a_flame',
  BOLT: 'a_bolt',
  MUSIC: 'a_music',
  MUSIC_STATIC: 'i_music',
  DISC: 'a_disc',
  PLAYLIST: 'i_playlist',
  VOLUME: 'i_volume',
  PLAY: 'i_circle_play',
  PAUSE: 'i_circle_pause',
  STOP: 'i_circle_stop',
  REPEAT: 'i_repeat',
  SHUFFLE: 'i_arrows_shuffle',
  PODIUM: 'i_podium',
  CREDIT_CARD: 'i_credit_card',
  DOLLAR: 'i_currency_dollar',
  QRCODE: 'i_qrcode',
  EXCHANGE: 'i_exchange',
  SHOPPING_CART: 'i_shopping_cart',
  SHOPPING_BAG: 'i_shopping_bag',

  // Dev, Infra & Stats
  SERVER: 'a_server',
  DATABASE: 'a_database',
  TERMINAL: 'a_terminal',
  TERMINAL_STATIC: 'i_terminal',
  CODE: 'a_code',
  CPU: 'i_cpu',
  ROCKET: 'a_rocket',
  API: 'i_api',
  WEBHOOK: 'i_webhook',
  CHART_BAR: 'i_chart_bar',
  CHART_LINE: 'i_chart_line',
  CHART_PIE: 'i_chart_pie',
  DASHBOARD: 'i_dashboard',
  GAUGE: 'i_gauge',
  SEARCH: 'i_search',
  FILTER: 'i_filter',
  CATEGORY: 'i_category',
  PHOTO: 'i_photo',
  SETTINGS_STATIC: 'i_settings',
  GIFT_STATIC: 'i_gift',
  LOCK_STATIC: 'i_lock',
  CHECKBOX: 'i_checkbox',

  // Navigation (static default for secondary buttons)
  PREV: 'i_arrow_left',
  NEXT: 'i_arrow_right',
  CHEVRON_LEFT: 'i_chevron_left',
  CHEVRON_RIGHT: 'i_chevron_right',
  DOWNLOAD: 'i_download',
  UPLOAD: 'i_upload',
  GLOBE: 'i_globe',
  MAP_PIN: 'a_map_pin',
  WORLD: 'a_world',

  // Expressive animated emojis (e_* — warm community cards ONLY)
  E_PARTY: 'e_party_popper',
  E_CONFETTI: 'e_confetti_ball',
  E_SPARKLES: 'e_sparkles',
  E_100: 'e_100',
  E_WARM_SMILE: 'e_warm_smile',
  E_THINKING: 'e_thinking_face',
  E_FIRE: 'e_fire',
  E_HEART_EYES: 'e_heart_eyes',
  E_SALUTE: 'e_salute',
});

let cachedMap = null;
let cachedPath = null;

function loadEmojiIds(idsPath = findDefaultIdsPath()) {
  if (cachedMap && cachedPath === idsPath) return cachedMap;
  const raw = JSON.parse(fs.readFileSync(idsPath, 'utf8'));
  cachedMap = Object.freeze(raw);
  cachedPath = idsPath;
  return cachedMap;
}

function has(name, idsPath) {
  const map = loadEmojiIds(idsPath);
  return Object.prototype.hasOwnProperty.call(map, name);
}

/**
 * Resolve an emote name against emoji-ids.json.
 * Auto-falls back from un-uploaded `a_<name>` to live `i_<name>` unless `strict: true`.
 */
function resolve(name, opts = {}) {
  const { strict = false, idsPath } = opts;
  const map = loadEmojiIds(idsPath);

  if (Object.prototype.hasOwnProperty.call(map, name)) {
    const entry = map[name];
    return {
      name,
      id: entry.id,
      animated: Boolean(entry.animated),
      tag: entry.tag,
      fallback: false,
    };
  }

  if (!strict && typeof name === 'string' && name.startsWith('a_')) {
    const staticName = `i_${name.slice(2)}`;
    if (Object.prototype.hasOwnProperty.call(map, staticName)) {
      const entry = map[staticName];
      return {
        name: staticName,
        id: entry.id,
        animated: Boolean(entry.animated),
        tag: entry.tag,
        fallback: true,
      };
    }
  }

  if (strict) {
    throw new Error(`[discord-components-v2] Emoji "${name}" không có trong emoji-ids.json`);
  }
  return null;
}

/** Return Discord markdown tag `<:name:id>` or `<a:name:id>`. */
function tag(name, fallbackText = '', opts = {}) {
  const entry = resolve(name, opts);
  return entry ? entry.tag : fallbackText;
}

/** Return `{ id, name, animated }` for ButtonBuilder.setEmoji(). */
function button(name, opts = {}) {
  const entry = resolve(name, opts);
  if (!entry) return undefined;
  return { id: entry.id, name: entry.name, animated: entry.animated };
}

/** Return plain option object for StringSelectMenuBuilder.addOptions(...), preferring static `i_*`. */
function option(label, value, description, iconName) {
  const out = { label, value };
  if (description) out.description = description;
  if (iconName) {
    const preferred =
      iconName.startsWith('a_') && has(`i_${iconName.slice(2)}`)
        ? `i_${iconName.slice(2)}`
        : iconName;
    const emoji = button(preferred);
    if (emoji) out.emoji = emoji;
  }
  return out;
}

function listByPrefix(prefix, idsPath) {
  const map = loadEmojiIds(idsPath);
  return Object.keys(map).filter((k) => k.startsWith(prefix)).sort();
}

function stats(idsPath) {
  const map = loadEmojiIds(idsPath);
  const keys = Object.keys(map);
  return {
    total: keys.length,
    staticCount: keys.filter((k) => k.startsWith('i_')).length,
    animatedIconCount: keys.filter((k) => k.startsWith('a_')).length,
    expressiveEmojiCount: keys.filter((k) => k.startsWith('e_')).length,
    source: cachedPath,
  };
}

module.exports = {
  ACCENT,
  ACCENT_HEX,
  BRAND,
  ROLE,
  findDefaultIdsPath,
  loadEmojiIds,
  has,
  resolve,
  tag,
  button,
  option,
  listByPrefix,
  stats,
};
