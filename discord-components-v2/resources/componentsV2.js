'use strict';

/**
 * Celestial Discord Components V2 - Final Production Library (31 Presets)
 *
 * Design rules:
 *   1. Header: ALWAYS 1 line `### {icon} {Loại} {i_chevron_right} {2–4 từ}` (≤ 325 px, no `—`, no `-#` beneath)
 *              -> `Separator(divider: true, spacing: Small)`.
 *   2. Field groups: `{i_icon} **Tên field**` + native `- ` bullets (≤ 44 visible chars, 1 item per line).
 *   3. Stacked action lists (`shopPanel`, `votePanel`, `settingsDashboard`): `{i_icon} **Tên mục**` + button only (no `-#` desc).
 *   4. Inline field buttons: attach buttons directly beside matching fields via `Section` (`divider: false` between siblings).
 *   5. Buttons: strictly 1–2 words + static `i_*` icon; button row width ≤ `maxBody + 40` px; avoid `StringSelectMenu` on compact cards.
 *   6. Footer: `-# {i_icon} Module • 2–4 words` (`FOOTER_ICONS`, tagline ≤ 26 chars, zero explanatory prose).
 *   7. Format mix: `**bold**`, `` `code` ``, `-#`, `<t:unix:...>` ONLY (zero italics, zero ALL-CAPS, zero Unicode, zero `>` blockquotes).
 *   8. Semantic `BRAND` accent_color by default (`accentMode: 'clean'` optional for null); zero trailing separators.
 */

const { BRAND, ACCENT, ACCENT_HEX, ROLE, tag, button, option } = require('./emotes');

function unixNow() {
  return Math.floor(Date.now() / 1000);
}

function progressBar(current, total, length = 10) {
  const ratio = total > 0 ? Math.min(Math.max(current / total, 0), 1) : 0;
  const filled = Math.round(ratio * length);
  return '▓'.repeat(filled) + '░'.repeat(length - filled);
}

/** Universal single-line H3 header: ALWAYS `### {icon} {Loại} {i_chevron_right} {Mô tả}` (never #, ##, —, or `-#` beneath). */
function headerBlock(icon, title) {
  const cleanTitle = String(title).replace(/^#{1,6}\s+/, '').replace(/\s*\r?\n[\s\S]*$/, '').trim();
  const lead = icon ? `${tag(icon)} ` : '';
  const formatted = cleanTitle.replace(/\s+-\s+/, ` ${tag(ROLE.CHEVRON_RIGHT)} `);
  return {
    type: 'text',
    content: `### ${lead}${formatted}`,
  };
}

const FOOTER_ICONS = {
  System: ROLE.CPU,
  Config: ROLE.SETTINGS_STATIC,
  'Safety Guard': ROLE.SHIELD,
  Onboarding: ROLE.BOOK,
  'Queue Worker': ROLE.REFRESH,
  Maintenance: ROLE.TOOL,
  'Rate Limit': ROLE.CLOCK,
  Reminder: ROLE.BELL_STATIC,
  Moderation: ROLE.SCALE,
  'Security Guard': ROLE.SHIELD,
  'Channel Log': ROLE.HISTORY,
  'Self-Role': ROLE.USERS,
  'Release Notes': ROLE.NEWS,
  Giveaway: ROLE.GIFT_STATIC,
  Poll: ROLE.CHART_BAR,
  Support: ROLE.INBOX,
  'Ticket Room': ROLE.INBOX,
  Feedback: ROLE.REPORT,
  Security: ROLE.FINGERPRINT,
  'Auto-Shop': ROLE.SHOPPING_CART,
  Economy: ROLE.COINS_STATIC,
  'Vote Hub': ROLE.STAR_STATIC,
  Music: ROLE.MUSIC_STATIC,
  Leveling: ROLE.TROPHY_STATIC,
  Profile: ROLE.USER,
  Settings: ROLE.SETTINGS_STATIC,
  Infrastructure: ROLE.DASHBOARD,
  OmniBot: ROLE.TERMINAL_STATIC,
};

function footerBlock(moduleName, tagline, icon) {
  const ico = icon || FOOTER_ICONS[moduleName] || 'i_sparkles';
  const lead = ico ? `${tag(ico)} ` : '';
  return {
    type: 'text',
    content: tagline ? `-# ${lead}${moduleName} • ${tagline}` : `-# ${lead}${moduleName}`,
  };
}

function sep(divider = true) {
  return { type: 'separator', divider, spacing: 'Small' };
}

function fieldGroup(icon, title, items) {
  const head = icon ? `${tag(icon)} **${title}**` : `**${title}**`;
  return [head, ...items.map((item) => `- ${item}`)].join('\n');
}

function fields(...groups) {
  return groups.join('\n\n');
}

function resolveAccent(spec) {
  const mode = spec.accentMode || 'semantic';
  if (mode === 'clean') return null;
  if (spec.accentToken && ACCENT[spec.accentToken] !== undefined) {
    return ACCENT[spec.accentToken];
  }
  return BRAND.brand;
}

function normalizeSpec(spec) {
  const blocks = spec.blocks.slice();
  while (blocks.length && blocks[blocks.length - 1].type === 'separator') {
    blocks.pop();
  }
  return { ...spec, blocks };
}

function buildPayload(spec, djs = require('discord.js')) {
  const {
    ContainerBuilder,
    SectionBuilder,
    TextDisplayBuilder,
    ThumbnailBuilder,
    MediaGalleryBuilder,
    MediaGalleryItemBuilder,
    SeparatorBuilder,
    SeparatorSpacingSize,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle,
    StringSelectMenuBuilder,
    MessageFlags,
  } = djs;

  const s = normalizeSpec(spec);
  const styleMap = {
    Primary: ButtonStyle.Primary,
    Secondary: ButtonStyle.Secondary,
    Success: ButtonStyle.Success,
    Danger: ButtonStyle.Danger,
    Link: ButtonStyle.Link,
  };

  function makeButton(b) {
    const btn = new ButtonBuilder()
      .setLabel(b.label)
      .setStyle(styleMap[b.style] ?? ButtonStyle.Secondary);
    if (b.url) btn.setURL(b.url);
    else btn.setCustomId(b.customId);
    if (b.emoji) {
      const e = button(b.emoji);
      if (e) btn.setEmoji(e);
    }
    if (b.disabled) btn.setDisabled(true);
    return btn;
  }

  const container = new ContainerBuilder().setAccentColor(resolveAccent(s));

  for (const block of s.blocks) {
    if (block.type === 'text') {
      container.addTextDisplayComponents(new TextDisplayBuilder().setContent(block.content));
    } else if (block.type === 'separator') {
      container.addSeparatorComponents(
        new SeparatorBuilder()
          .setDivider(block.divider !== false)
          .setSpacing(SeparatorSpacingSize.Small)
      );
    } else if (block.type === 'section') {
      const validThumb = block.thumbnail && /^https?:\/\//.test(block.thumbnail.url || '');
      if (block.button || validThumb) {
        const sec = new SectionBuilder().addTextDisplayComponents(
          ...block.texts.slice(0, 3).map((t) => new TextDisplayBuilder().setContent(t))
        );
        if (block.button) sec.setButtonAccessory(makeButton(block.button));
        else {
          const thumb = new ThumbnailBuilder().setURL(block.thumbnail.url);
          if (block.thumbnail.description) thumb.setDescription(block.thumbnail.description);
          sec.setThumbnailAccessory(thumb);
        }
        container.addSectionComponents(sec);
      } else {
        container.addTextDisplayComponents(
          new TextDisplayBuilder().setContent(block.texts.join('\n'))
        );
      }
    } else if (block.type === 'media') {
      const valid = (block.items || []).filter((i) => /^https?:\/\//.test(i.url || ''));
      if (valid.length > 0) {
        container.addMediaGalleryComponents(
          new MediaGalleryBuilder().addItems(
            ...valid.map((i) => {
              const item = new MediaGalleryItemBuilder().setURL(i.url);
              if (i.description) item.setDescription(i.description);
              return item;
            })
          )
        );
      }
    } else if (block.type === 'buttons') {
      container.addActionRowComponents(
        new ActionRowBuilder().addComponents(...block.items.slice(0, 5).map(makeButton))
      );
    } else if (block.type === 'select') {
      container.addActionRowComponents(
        new ActionRowBuilder().addComponents(
          new StringSelectMenuBuilder()
            .setCustomId(block.customId)
            .setPlaceholder(block.placeholder)
            .addOptions(block.options.map((o) => option(o.label, o.value, o.description, o.emoji)))
        )
      );
    }
  }

  const components = [];
  if (s.breadcrumb) {
    components.push(new TextDisplayBuilder().setContent(`-# ${s.breadcrumb}`));
  }
  components.push(container);

  return {
    flags: MessageFlags.IsComponentsV2,
    components,
    allowedMentions: { parse: [] },
  };
}

function toRawPayload(spec) {
  const s = normalizeSpec(spec);
  const styleMap = { Primary: 1, Secondary: 2, Success: 3, Danger: 4, Link: 5 };
  const rawBtn = (b) => {
    const out = { type: 2, style: styleMap[b.style] ?? 2, label: b.label };
    if (b.url) out.url = b.url;
    else out.custom_id = b.customId;
    if (b.emoji) {
      const e = button(b.emoji);
      if (e) out.emoji = e;
    }
    if (b.disabled) out.disabled = true;
    return out;
  };

  const children = [];
  for (const b of s.blocks) {
    if (b.type === 'text') children.push({ type: 10, content: b.content });
    else if (b.type === 'separator') children.push({ type: 14, divider: b.divider !== false, spacing: 1 });
    else if (b.type === 'section') {
      const validThumb = b.thumbnail && /^https?:\/\//.test(b.thumbnail.url || '');
      if (b.button || validThumb) {
        children.push({
          type: 9,
          components: b.texts.slice(0, 3).map((t) => ({ type: 10, content: t })),
          accessory: b.button
            ? rawBtn(b.button)
            : {
                type: 11,
                media: { url: b.thumbnail.url },
                ...(b.thumbnail.description ? { description: b.thumbnail.description } : {}),
              },
        });
      } else {
        children.push({ type: 10, content: b.texts.join('\n') });
      }
    } else if (b.type === 'media') {
      const valid = (b.items || []).filter((i) => /^https?:\/\//.test(i.url || ''));
      if (valid.length > 0) {
        children.push({
          type: 12,
          items: valid.map((i) => ({
            media: { url: i.url },
            ...(i.description ? { description: i.description } : {}),
          })),
        });
      }
    } else if (b.type === 'buttons') {
      children.push({ type: 1, components: b.items.slice(0, 5).map(rawBtn) });
    } else if (b.type === 'select') {
      children.push({
        type: 1,
        components: [
          {
            type: 3,
            custom_id: b.customId,
            placeholder: b.placeholder,
            options: b.options.map((o) => option(o.label, o.value, o.description, o.emoji)),
          },
        ],
      });
    }
  }

  const accent = resolveAccent(s);
  const container = { type: 17, components: children };
  if (accent !== null) container.accent_color = accent;

  const components = [];
  if (s.breadcrumb) components.push({ type: 10, content: `-# ${s.breadcrumb}` });
  components.push(container);

  return {
    flags: 1 << 15,
    components,
    allowed_mentions: { parse: [] },
  };
}

// ============================================================================
// 31 SMOOTH, FULL, WELL-PROPORTIONED TEMPLATES (ALWAYS ###, ZERO ALL-CAPS)
// ============================================================================

const SPECS = {
  // ---- 1. Hệ thống & Trạng thái ----
  error({
    title = 'Lỗi - Mất kết nối dữ liệu',
    errorCode = 'ERR_DB_TIMEOUT',
    traceId = 'trc-892a-sg01',
    service = 'Celes Database SG-01',
    reason = 'Quá thời gian chờ phản hồi',
    solution = 'Thử lại sau vài giây hoặc báo lỗi',
    breadcrumb = '`/status` • Only user',
    timestampUnix = unixNow(),
    accentMode = 'semantic',
  } = {}) {
    return {
      key: 'error',
      archetype: '3-Band Command',
      accentToken: 'danger',
      accentMode,
      breadcrumb,
      blocks: [
        headerBlock(ROLE.ERROR, title),
        sep(),
        {
          type: 'section',
          texts: [
            fieldGroup(ROLE.FILE_ALERT, 'Chi tiết sự cố', [
              `**Mã lỗi:** \`${errorCode}\``,
              `**Nguyên nhân:** ${reason}`,
              `**Thời điểm:** <t:${timestampUnix}:R>`,
            ]),
          ],
          button: { customId: 'btn_err_retry', label: 'Thử lại', emoji: ROLE.REFRESH, style: 'Danger' },
        },
        sep(false),
        {
          type: 'section',
          texts: [
            fieldGroup(ROLE.TOOL, 'Hướng xử lý', [
              `**Cụm:** \`${service}\``,
              `**Mã truy vết:** \`${traceId}\``,
              `**Gợi ý:** ${solution}`,
            ]),
          ],
          button: { customId: 'btn_err_report', label: 'Báo lỗi', emoji: ROLE.REPORT, style: 'Secondary' },
        },
        sep(),
        footerBlock('System', 'Lưu log tự động'),
      ],
    };
  },

  success({
    title = 'Hoàn tất - Đã lưu cấu hình',
    detail = 'Thiết lập đã áp dụng thành công',
    moduleName = 'Bảo mật & AutoMod 7 lớp',
    changes = '4 tùy chọn mới',
    scope = 'Celes Community',
    breadcrumb = '`/config save` • Public',
    timestampUnix = unixNow(),
    accentMode = 'semantic',
  } = {}) {
    return {
      key: 'success',
      archetype: '3-Band Command',
      accentToken: 'success',
      accentMode,
      breadcrumb,
      blocks: [
        headerBlock(ROLE.SUCCESS_ANIM, title),
        sep(),
        {
          type: 'text',
          content: fields(
            fieldGroup(ROLE.CLIPBOARD_CHECK, 'Kết quả áp dụng', [
              `**Trạng thái:** ${detail}`,
              `**Hạng mục:** ${moduleName}`,
              `**Hiệu lực:** <t:${timestampUnix}:f>`,
            ]),
            fieldGroup(ROLE.SETTINGS, 'Thay đổi & phạm vi', [
              `**Đã lưu:** \`${changes}\``,
              `**Máy chủ:** ${scope}`,
            ])
          ),
        },
        sep(),
        footerBlock('Config', 'Đã áp dụng'),
      ],
    };
  },

  warning({
    title = 'Cảnh báo - Ghi đè cấu hình',
    impact = 'Thiết lập sẽ quay về mặc định',
    affected = '3 kênh log, 5 vai trò',
    note = 'Không thể tự hoàn tác sau khi chạy',
    breadcrumb = '`/config reset` • Only user',
    timestampUnix = unixNow(),
    accentMode = 'semantic',
  } = {}) {
    return {
      key: 'warning',
      archetype: 'Interactive Panel',
      accentToken: 'warning',
      accentMode,
      breadcrumb,
      blocks: [
        headerBlock(ROLE.WARNING_ANIM, title),
        sep(),
        {
          type: 'section',
          texts: [
            fieldGroup(ROLE.WARNING, 'Phạm vi ảnh hưởng', [
              `**Tác động:** ${impact}`,
              `**Liên quan:** \`${affected}\``,
            ]),
          ],
          button: { customId: 'btn_warn_confirm', label: 'Xác nhận', emoji: ROLE.CHECK_STATIC, style: 'Success' },
        },
        sep(false),
        {
          type: 'section',
          texts: [
            fieldGroup(ROLE.SHIELD, 'Lưu ý an toàn', [
              `**Ghi chú:** ${note}`,
              `**Khởi tạo:** <t:${timestampUnix}:R>`,
            ]),
          ],
          button: { customId: 'btn_warn_cancel', label: 'Hủy bỏ', emoji: ROLE.CLOSE, style: 'Secondary' },
        },
        sep(),
        footerBlock('Safety Guard', 'Cần xác nhận'),
      ],
    };
  },

  info({
    title = 'Hướng dẫn - Thiết lập nhanh',
    steps = [
      'Gọi `/settings` mở bảng cấu hình',
      'Chọn kênh thông báo và vai trò',
      'Kiểm tra lại qua `/settings view`',
    ],
    accentMode = 'semantic',
  } = {}) {
    return {
      key: 'info',
      archetype: 'Interactive Panel',
      accentToken: 'brand',
      accentMode,
      blocks: [
        headerBlock(ROLE.INFO, title),
        sep(),
        {
          type: 'section',
          texts: [
            fields(
              fieldGroup(
                ROLE.CLIPBOARD_LIST,
                'Các bước cơ bản',
                steps.map((s, i) => `\`0${i + 1}\` ${s}`)
              ),
              fieldGroup(ROLE.BOOK, 'Ghi chú', [
                '**Hỗ trợ:** Gọi `/help` khi cần tra cứu',
              ])
            ),
          ],
          button: { customId: 'btn_help_guide', label: 'Hướng dẫn', emoji: ROLE.BOOK, style: 'Secondary' },
        },
        sep(),
        footerBlock('Onboarding', 'Thiết lập nhanh'),
      ],
    };
  },

  loading({
    title = 'Chạy - Đồng bộ dữ liệu',
    current = 8,
    total = 10,
    queue = 'Vị trí #1',
    etaUnix = unixNow() + 18,
    accentMode = 'semantic',
  } = {}) {
    const pct = total > 0 ? Math.round((current / total) * 100) : 0;
    return {
      key: 'loading',
      archetype: 'Compact Notice',
      accentToken: 'brand',
      accentMode,
      blocks: [
        headerBlock(ROLE.LOADING, title),
        sep(),
        {
          type: 'text',
          content: fields(
            fieldGroup(ROLE.GAUGE, 'Tiến độ đồng bộ', [
              `\`${progressBar(current, total, 10)}\` **${pct}%** (${current}/${total})`,
              `**Hàng đợi:** \`${queue}\``,
              `**Dự kiến xong:** <t:${etaUnix}:R>`,
            ])
          ),
        },
        sep(),
        footerBlock('Queue Worker', 'Đang chạy nền'),
      ],
    };
  },

  maintenance({
    title = 'Bảo trì - Nâng cấp máy chủ',
    summary = 'Tạm dừng shop và bảng xếp hạng',
    startUnix = unixNow(),
    endUnix = unixNow() + 1800,
    statusUrl = 'https://status.example.com',
    accentMode = 'semantic',
  } = {}) {
    return {
      key: 'maintenance',
      archetype: 'Interactive Panel',
      accentToken: 'warning',
      accentMode,
      blocks: [
        headerBlock(ROLE.SETTINGS_ALT, title),
        sep(),
        {
          type: 'section',
          texts: [
            fields(
              fieldGroup(ROLE.TOOL, 'Thời gian', [
                `**Bắt đầu:** <t:${startUnix}:f>`,
                `**Mở lại:** <t:${endUnix}:R>`,
              ]),
              fieldGroup(ROLE.SHIELD, 'Phạm vi', [
                `**Tạm dừng:** ${summary}`,
                '**Bình thường:** Chat, ticket, AutoMod',
              ])
            ),
          ],
          button: { url: statusUrl, label: 'Trạng thái ↗', emoji: ROLE.GLOBE, style: 'Link' },
        },
        sep(),
        footerBlock('Maintenance', 'Đang nâng cấp'),
      ],
    };
  },

  cooldown({
    title = 'Giới hạn - Chờ lượt mới',
    command = '/daily',
    retryUnix = unixNow() + 42,
    breadcrumb = '`/daily` • Only user',
    accentMode = 'semantic',
  } = {}) {
    return {
      key: 'cooldown',
      archetype: 'Compact Notice',
      accentToken: 'danger',
      accentMode,
      breadcrumb,
      blocks: [
        headerBlock(ROLE.ALARM, title),
        sep(),
        {
          type: 'text',
          content: fields(
            fieldGroup(ROLE.STOPWATCH, 'Thời gian chờ', [
              `**Lệnh:** \`${command}\``,
              `**Thử lại:** <t:${retryUnix}:R> (<t:${retryUnix}:t>)`,
            ])
          ),
        },
        sep(),
        footerBlock('Rate Limit', 'Giới hạn cá nhân'),
      ],
    };
  },

  reminder({
    title = 'Nhắc hẹn - Lịch họp tuần',
    note = 'Họp tổng kết sự kiện tháng',
    channelId = '112233445566778899',
    dueUnix = unixNow() + 900,
    accentMode = 'semantic',
  } = {}) {
    return {
      key: 'reminder',
      archetype: 'Compact Notice',
      accentToken: 'success',
      accentMode,
      blocks: [
        headerBlock(ROLE.ALARM_PLUS, title),
        sep(),
        {
          type: 'section',
          texts: [
            fields(
              fieldGroup(ROLE.BELL_STATIC, 'Nội dung', [
                `**Chủ đề:** ${note}`,
                `**Kênh:** <#${channelId}>`,
                `**Thời gian:** <t:${dueUnix}:R> (<t:${dueUnix}:t>)`,
              ])
            ),
          ],
          button: { customId: 'btn_rem_snooze', label: 'Hoãn 10p', emoji: ROLE.BELL_OFF, style: 'Secondary' },
        },
        sep(),
        footerBlock('Reminder', 'Nhắc hẹn cá nhân'),
      ],
    };
  },

  // ---- 2. Quản trị & An ninh ----
  moderation({
    action = 'Ban',
    title = 'Kỷ luật - Xử lý thành viên',
    targetId = '123456789012345678',
    moderatorId = '987654321098765432',
    caseId = 'CASE-2048',
    reason = 'Gửi liên kết lừa đảo nhiều lần',
    duration = 'Vĩnh viễn',
    breadcrumb = '`/mod ban` • Public',
    timestampUnix = unixNow(),
    accentMode = 'semantic',
  } = {}) {
    const isBan = action.toLowerCase() === 'ban';
    return {
      key: 'moderation',
      archetype: '3-Band Command',
      accentToken: isBan ? 'danger' : 'warning',
      accentMode,
      breadcrumb,
      blocks: [
        headerBlock(isBan ? ROLE.BAN : ROLE.MOD, title),
        sep(),
        {
          type: 'section',
          texts: [
            fieldGroup(ROLE.USER, 'Thông tin xử lý', [
              `**Thành viên:** <@${targetId}>`,
              `**Người xử lý:** <@${moderatorId}>`,
              `**Hình thức:** \`${action}\``,
            ]),
          ],
          button: { customId: 'btn_mod_history', label: 'Lịch sử', emoji: ROLE.HISTORY, style: 'Secondary' },
        },
        sep(false),
        {
          type: 'section',
          texts: [
            fieldGroup(ROLE.FILE_ALERT, 'Biên bản vi phạm', [
              `**Mã hồ sơ:** \`${caseId}\``,
              `**Thời hạn:** ${duration}`,
              `**Lý do:** ${reason}`,
              `**Thời điểm:** <t:${timestampUnix}:R>`,
            ]),
          ],
          button: { customId: 'btn_mod_appeal', label: 'Kháng cáo', emoji: ROLE.SCALE, style: 'Secondary' },
        },
        sep(),
        footerBlock('Moderation', 'Đã lưu Audit'),
      ],
    };
  },

  lockdown({
    locked = true,
    channelId = '112233445566778899',
    moderatorId = '987654321098765432',
    reason = 'Lưu lượng tin nhắn tăng đột biến',
    timestampUnix = unixNow(),
    accentMode = 'semantic',
  } = {}) {
    return {
      key: 'lockdown',
      archetype: 'Interactive Panel',
      accentToken: 'purple',
      accentMode,
      blocks: [
        headerBlock(
          locked ? ROLE.LOCK : ROLE.UNLOCK,
          locked
            ? 'Khóa kênh - Tạm dừng chat'
            : 'Mở khóa - Hoạt động lại'
        ),
        sep(),
        {
          type: 'section',
          texts: [
            fields(
              fieldGroup(ROLE.SHIELD, 'Chi tiết', [
                `**Kênh:** <#${channelId}>`,
                `**Người làm:** <@${moderatorId}>`,
                `**Lý do:** ${reason}`,
                `**Cập nhật:** <t:${timestampUnix}:R>`,
              ])
            ),
          ],
          button: {
            customId: locked ? 'btn_unlock_ch' : 'btn_lock_ch',
            label: locked ? 'Mở khóa' : 'Khóa lại',
            emoji: locked ? ROLE.CHECK_STATIC : ROLE.LOCK_STATIC,
            style: locked ? 'Success' : 'Danger',
          },
        },
        sep(),
        footerBlock('Security Guard', 'Chống spam & raid'),
      ],
    };
  },

  slowmode({
    channelId = '112233445566778899',
    oldSeconds = 0,
    delaySeconds = 10,
    moderatorId = '987654321098765432',
    timestampUnix = unixNow(),
    accentMode = 'semantic',
  } = {}) {
    return {
      key: 'slowmode',
      archetype: '3-Band Command',
      accentToken: 'muted',
      accentMode,
      blocks: [
        headerBlock(ROLE.CLOCK, 'Chỉnh - Độ chậm'),
        sep(),
        {
          type: 'text',
          content: fields(
            fieldGroup(ROLE.GAUGE, 'Thông số thay đổi', [
              `**Kênh:** <#${channelId}>`,
              `**Trước đó:** \`${oldSeconds}s\` → **Mới:** \`${delaySeconds}s\``,
            ]),
            fieldGroup(ROLE.USER, 'Thực hiện', [
              `**Quản trị viên:** <@${moderatorId}>`,
              `**Cập nhật:** <t:${timestampUnix}:R>`,
            ])
          ),
        },
        sep(),
        footerBlock('Channel Log', 'Lịch sử kênh'),
      ],
    };
  },

  rulesPanel({
    serverName = 'Celes Store',
    accentMode = 'semantic',
  } = {}) {
    return {
      key: 'rulesPanel',
      archetype: '3-Band Command',
      accentToken: 'brand',
      accentMode,
      blocks: [
        headerBlock(ROLE.SHIELD, 'Nội quy - Quy tắc chung'),
        sep(),
        {
          type: 'text',
          content: fields(
            fieldGroup(ROLE.BOOK, 'Quy tắc giao tiếp & ứng xử', [
              '`01` **Tôn trọng** — Không xúc phạm',
              '`02` **Đúng kênh** — Theo đúng chủ đề',
              '`03` **Chống spam** — Cấm link độc hại',
            ]),
            fieldGroup(ROLE.FINGERPRINT, 'An toàn tài khoản & giao dịch', [
              '`04` **Discord ToS** — Tuân thủ đầy đủ',
              '`05` **Giao dịch** — Mua tại cửa hàng',
              '`06` **Khiếu nại** — Mở phiếu hỗ trợ',
            ]),
            fieldGroup(ROLE.SHIELD, 'Cơ chế giám sát tự động', [
              '**AutoMod:** Bảo vệ tự động 24/7',
              '**Kháng cáo:** Xem xét công bằng',
            ])
          ),
        },
        sep(),
        {
          type: 'buttons',
          items: [
            { customId: 'btn_rules_appeal', label: 'Khiếu nại', emoji: ROLE.SCALE, style: 'Secondary' },
            { customId: 'btn_rules_support', label: 'Hỗ trợ', emoji: ROLE.INBOX, style: 'Primary' },
          ],
        },
        sep(),
        footerBlock(serverName, 'Nội quy chung', ROLE.BOOK),
      ],
    };
  },

  // ---- 3. Cộng đồng, Panel & Sự kiện ----
  welcome({
    memberId = '123456789012345678',
    serverName = 'Celes Community',
    memberCount = 1280,
    avatarUrl = '',
    joinedUnix = unixNow(),
    createdUnix = unixNow() - 86400 * 120,
    accentMode = 'semantic',
  } = {}) {
    return {
      key: 'welcome',
      archetype: 'Hero Thumbnail',
      accentToken: 'success',
      accentMode,
      blocks: [
        headerBlock(ROLE.SPARKLES, 'Chào mừng - Thành viên mới'),
        sep(),
        {
          type: 'section',
          texts: [
            fields(
              fieldGroup(ROLE.HOME, 'Thành viên mới', [
                `**Tài khoản:** <@${memberId}> ${tag(ROLE.E_PARTY)}`,
                `**Thứ tự:** \`#${memberCount}\``,
                `**Gia nhập:** <t:${joinedUnix}:R>`,
                `**Tạo lúc:** <t:${createdUnix}:D>`,
              ])
            ),
          ],
          thumbnail: avatarUrl ? { url: avatarUrl, description: 'Ảnh đại diện' } : undefined,
        },
        sep(),
        {
          type: 'buttons',
          items: [
            { customId: 'btn_welcome_greet', label: 'Chào hỏi', emoji: 'i_message_heart', style: 'Primary' },
            { customId: 'btn_welcome_rules', label: 'Nội quy', emoji: ROLE.BOOK, style: 'Secondary' },
          ],
        },
        sep(),
        footerBlock(serverName, 'Thành viên mới', 'i_message_heart'),
      ],
    };
  },

  selfRoles({
    serverName = 'Celes Store',
    accentMode = 'semantic',
  } = {}) {
    const roles = [
      { label: 'Nam', desc: 'Hồ sơ giới tính nam', emoji: 'i_mars' },
      { label: 'Nữ', desc: 'Hồ sơ giới tính nữ', emoji: 'i_venus' },
      { label: 'Ẩn', desc: 'Ẩn giới tính hồ sơ', emoji: ROLE.LOCK_STATIC },
      { label: 'Game', desc: 'Giao lưu game, giải đấu', emoji: ROLE.GAMEPAD },
      { label: 'Art', desc: 'Thiết kế, đồ họa, art', emoji: 'i_brush' },
    ];
    return {
      key: 'selfRoles',
      archetype: 'Interactive Panel',
      accentToken: 'brand',
      accentMode,
      blocks: [
        headerBlock(ROLE.SPARKLES, 'Vai trò - Tự chọn hồ sơ'),
        sep(),
        {
          type: 'text',
          content: fields(
            fieldGroup(
              ROLE.USERS,
              'Danh sách vai trò cá nhân',
              roles.map((r, i) => `\`0${i + 1}\` **${r.label}** — ${r.desc}`)
            ),
            fieldGroup(ROLE.TOOL, 'Hướng dẫn nhanh', [
              '**Nhận vai trò:** Nhấn nút bên dưới',
              '**Gỡ vai trò:** Nhấn lại để tắt',
            ])
          ),
        },
        sep(),
        {
          type: 'buttons',
          items: roles.slice(0, 3).map((r, i) => ({
            customId: `btn_role_${i + 1}`,
            label: r.label,
            emoji: r.emoji,
            style: 'Secondary',
          })),
        },
        {
          type: 'buttons',
          items: [
            ...roles.slice(3).map((r, i) => ({
              customId: `btn_role_${i + 4}`,
              label: r.label,
              emoji: r.emoji,
              style: 'Secondary',
            })),
            { customId: 'btn_role_dev', label: 'Code', emoji: ROLE.TERMINAL_STATIC, style: 'Secondary' },
          ],
        },
        {
          type: 'buttons',
          items: [
            { customId: 'btn_role_evt', label: 'Quà', emoji: ROLE.GIFT_STATIC, style: 'Secondary' },
            { customId: 'btn_role_upd', label: 'Tin', emoji: ROLE.BELL_STATIC, style: 'Secondary' },
            { customId: 'btn_role_voice', label: 'Thoại', emoji: ROLE.MUSIC_STATIC, style: 'Secondary' },
          ],
        },
        sep(),
        footerBlock('Self-Role', 'Đồng bộ tức thì'),
      ],
    };
  },

  announce({
    title = 'Cập nhật - Phiên bản mới',
    summary = 'Tăng tốc và làm mới thẻ V2',
    highlights = [
      'Bố cục gọn cho mọi thẻ',
      'Tối ưu tốc độ đồng bộ',
      'Nút bấm gọn trên di động',
    ],
    authorId = '987654321098765432',
    bannerUrl = '',
    effectiveUnix = unixNow(),
    accentMode = 'semantic',
  } = {}) {
    return {
      key: 'announce',
      archetype: 'Media Showcase',
      accentToken: 'brand',
      accentMode,
      blocks: [
        headerBlock(ROLE.ANNOUNCE, title),
        sep(),
        ...(bannerUrl
          ? [
              { type: 'media', items: [{ url: bannerUrl, description: title }] },
              sep(false),
            ]
          : []),
        {
          type: 'section',
          texts: [
            fields(
              fieldGroup(ROLE.NEWS, 'Điểm mới đáng chú ý', [
                `**Tóm tắt chung:** ${summary}`,
                ...highlights,
              ]),
              fieldGroup(ROLE.CALENDAR, 'Thông tin phát hành', [
                `**Thời điểm áp dụng:** <t:${effectiveUnix}:f>`,
                `**Người đăng thông báo:** <@${authorId}>`,
              ])
            ),
          ],
          button: { customId: 'btn_ann_follow', label: 'Theo dõi', emoji: ROLE.BELL_STATIC, style: 'Secondary' },
        },
        sep(),
        footerBlock('Release Notes', 'Bản cập nhật mới'),
      ],
    };
  },

  giveaway({
    prize = 'Nitro Boost 1 tháng',
    winners = 1,
    entries = 24,
    hostId = '987654321098765432',
    requirement = 'Gia nhập trên 3 ngày',
    endUnix = unixNow() + 86400,
    accentMode = 'semantic',
  } = {}) {
    return {
      key: 'giveaway',
      archetype: 'Interactive Panel',
      accentToken: 'economy',
      accentMode,
      blocks: [
        headerBlock(ROLE.GIFT, 'Sự kiện - Bốc thăm quà'),
        sep(),
        {
          type: 'section',
          texts: [
            fieldGroup(ROLE.TROPHY_STATIC, 'Giải thưởng', [
              `**Quà:** ${prize} ${tag(ROLE.E_CONFETTI)}`,
              `**Số giải:** \`${winners}\` người`,
            ]),
          ],
          button: { customId: 'btn_ga_join', label: `Tham gia (${entries})`, emoji: ROLE.GIFT_STATIC, style: 'Success' },
        },
        sep(false),
        {
          type: 'section',
          texts: [
            fieldGroup(ROLE.CLIPBOARD_LIST, 'Thể lệ & thời hạn', [
              `**Điều kiện:** ${requirement}`,
              `**Tổ chức:** <@${hostId}>`,
              `**Đóng:** <t:${endUnix}:R> (<t:${endUnix}:t>)`,
            ]),
          ],
          button: { customId: 'btn_ga_list', label: 'Danh sách', emoji: ROLE.USERS, style: 'Secondary' },
        },
        sep(),
        footerBlock('Giveaway', 'Quay thưởng tự động'),
      ],
    };
  },

  poll({
    question = 'Khung giờ họp cộng đồng?',
    options = ['19:30 Thứ Bảy', '20:30 Thứ Bảy', '20:00 Chủ Nhật'],
    endUnix = unixNow() + 3600 * 6,
    accentMode = 'semantic',
  } = {}) {
    return {
      key: 'poll',
      archetype: 'Interactive Panel',
      accentToken: 'brand',
      accentMode,
      blocks: [
        headerBlock(ROLE.POLL, 'Khảo sát - Lịch họp tuần'),
        sep(),
        {
          type: 'section',
          texts: [fieldGroup(ROLE.CHART_BAR, 'Câu hỏi', [`**Nội dung:** ${question}`])],
          button: { customId: 'btn_poll_close', label: 'Đóng', emoji: ROLE.LOCK_STATIC, style: 'Danger' },
        },
        sep(false),
        {
          type: 'text',
          content: fieldGroup(
            ROLE.CHECKBOX,
            'Phương án',
            options.map((o, i) => `\`0${i + 1}\` ${o}`)
          ),
        },
        sep(),
        {
          type: 'buttons',
          items: options.slice(0, 4).map((_, i) => ({
            customId: `btn_poll_${i + 1}`,
            label: `Chọn ${i + 1}`,
            emoji: ROLE.CHECKBOX,
            style: 'Secondary',
          })),
        },
        sep(),
        footerBlock('Poll', `Đóng ` + `<t:${endUnix}:R>`),
      ],
    };
  },

  // ---- 4. Hỗ trợ & Xác thực ----
  ticketPanel({
    title = 'Hỗ trợ - Mở phiếu riêng',
    accentMode = 'semantic',
  } = {}) {
    return {
      key: 'ticketPanel',
      archetype: 'Interactive Panel',
      accentToken: 'brand',
      accentMode,
      blocks: [
        headerBlock(ROLE.TICKET, title),
        sep(),
        {
          type: 'section',
          texts: [
            fieldGroup(ROLE.INBOX, 'Hạng mục tiếp nhận', [
              '**Kỹ thuật:** Báo lỗi, phân quyền',
              '**Giao dịch:** Tư vấn, trung gian',
              '**Khiếu nại:** Xem xét án phạt',
            ]),
          ],
          button: { customId: 'btn_tkt_support', label: 'Mở phiếu', emoji: ROLE.INBOX, style: 'Primary' },
        },
        sep(false),
        {
          type: 'section',
          texts: [
            fieldGroup(ROLE.CLOCK, 'Phản hồi & bảo mật', [
              '**Phản hồi:** `15 – 30 phút`',
              '**Lưu trữ:** Tự động ghi lại',
            ]),
          ],
          button: { customId: 'btn_tkt_rules', label: 'Quy định', emoji: ROLE.BOOK, style: 'Secondary' },
        },
        sep(),
        {
          type: 'buttons',
          items: [
            { customId: 'btn_tkt_bug', label: 'Báo lỗi', emoji: 'i_bug', style: 'Secondary' },
            { customId: 'btn_tkt_order', label: 'Mua hàng', emoji: ROLE.SHOPPING_CART, style: 'Secondary' },
          ],
        },
        sep(),
        footerBlock('Support', 'Hỗ trợ riêng tư'),
      ],
    };
  },

  ticketRoom({
    ticketId = 'TKT-0142',
    requesterId = '123456789012345678',
    topic = 'Lỗi quyền vai trò sau xác minh',
    priority = 'Bình thường',
    createdUnix = unixNow(),
    accentMode = 'semantic',
  } = {}) {
    return {
      key: 'ticketRoom',
      archetype: '3-Band Command',
      accentToken: 'brand',
      accentMode,
      blocks: [
        headerBlock(ROLE.MAIL, `Phiếu #${ticketId} - Hỗ trợ riêng`),
        sep(),
        {
          type: 'section',
          texts: [
            fieldGroup(ROLE.CLIPBOARD_LIST, 'Thông tin phiếu', [
              `**Người mở:** <@${requesterId}>`,
              `**Chủ đề:** ${topic}`,
              `**Ưu tiên:** \`${priority}\``,
            ]),
          ],
          button: { customId: 'btn_ticket_close', label: 'Đóng phiếu', emoji: ROLE.LOCK_STATIC, style: 'Danger' },
        },
        sep(false),
        {
          type: 'section',
          texts: [
            fieldGroup(ROLE.CLOCK, 'Tiếp nhận', [
              '**Phụ trách:** Chờ nhân sự nhận',
              `**Mở lúc:** <t:${createdUnix}:R>`,
            ]),
          ],
          button: { customId: 'btn_ticket_claim', label: 'Nhận phiếu', emoji: ROLE.CHECK_STATIC, style: 'Success' },
        },
        sep(),
        footerBlock('Ticket Room', 'Kênh riêng tư'),
      ],
    };
  },

  feedback({
    authorId = '123456789012345678',
    category = 'Đề xuất tính năng',
    content = 'Thêm lọc biểu cảm theo màu',
    submittedUnix = unixNow(),
    accentMode = 'semantic',
  } = {}) {
    return {
      key: 'feedback',
      archetype: 'Interactive Panel',
      accentToken: 'brand',
      accentMode,
      blocks: [
        headerBlock(ROLE.FEEDBACK, 'Góp ý - Đề xuất mới'),
        sep(),
        {
          type: 'section',
          texts: [
            fieldGroup(ROLE.REPORT, 'Nội dung', [
              `**Phân loại:** \`${category}\``,
              `**Chi tiết:** ${content}`,
            ]),
          ],
          button: { customId: 'btn_fb_approve', label: 'Duyệt', emoji: ROLE.CHECK_STATIC, style: 'Success' },
        },
        sep(false),
        {
          type: 'section',
          texts: [
            fieldGroup(ROLE.USER, 'Người gửi', [
              `**Thành viên:** <@${authorId}>`,
              `**Gửi lúc:** <t:${submittedUnix}:R>`,
            ]),
          ],
          button: { customId: 'btn_fb_reject', label: 'Từ chối', emoji: ROLE.CLOSE, style: 'Danger' },
        },
        sep(),
        footerBlock('Feedback', 'Ý kiến cộng đồng'),
      ],
    };
  },

  verify({
    serverName = 'Celes Community',
    roleId = '555666777888999000',
    accentMode = 'semantic',
  } = {}) {
    return {
      key: 'verify',
      archetype: 'Interactive Panel',
      accentToken: 'success',
      accentMode,
      blocks: [
        headerBlock(ROLE.SHIELD_CHECK, 'Xác minh - Mở khóa kênh'),
        sep(),
        {
          type: 'section',
          texts: [
            fields(
              fieldGroup(ROLE.FINGERPRINT, 'Quyền nhận được', [
                `**Vai trò:** <@&${roleId}>`,
                `**Máy chủ:** ${serverName}`,
                '**Trạng thái:** Kích hoạt tức thì',
              ])
            ),
          ],
          button: { customId: 'btn_verify_now', label: 'Xác minh', emoji: ROLE.CHECK_STATIC, style: 'Success' },
        },
        sep(),
        footerBlock('Security', 'Bảo vệ máy chủ'),
      ],
    };
  },

  // ---- 5. Kinh tế, Cửa hàng, Vote & Nhạc ----
  payment({
    invoiceId = 'INV-9042',
    payerId = '123456789012345678',
    amount = '250.000đ',
    method = 'VietQR 24/7',
    item = 'Gói Celes Plus (30 ngày)',
    breadcrumb = '`/shop order` • Only user',
    paidUnix = unixNow(),
    accentMode = 'semantic',
  } = {}) {
    return {
      key: 'payment',
      archetype: '3-Band Command',
      accentToken: 'economy',
      accentMode,
      breadcrumb,
      blocks: [
        headerBlock(ROLE.PAYMENT, 'Hóa đơn - Đã thanh toán'),
        sep(),
        {
          type: 'section',
          texts: [
            fields(
              fieldGroup(ROLE.CREDIT_CARD, 'Giao dịch', [
                `**Mã đơn:** \`${invoiceId}\``,
                `**Số tiền:** \`${amount}\` ${tag('i_coin')}`,
                `**Phương thức:** ${method}`,
              ]),
              fieldGroup(ROLE.SHOPPING_BAG, 'Dịch vụ', [
                `**Khách hàng:** <@${payerId}>`,
                `**Gói mua:** ${item}`,
                `**Hoàn tất:** <t:${paidUnix}:f>`,
              ])
            ),
          ],
          button: { customId: 'btn_pay_receipt', label: 'Biên lai', emoji: ROLE.PAYMENT_STATIC, style: 'Secondary' },
        },
        sep(),
        footerBlock('Auto-Shop', 'Giao tự động'),
      ],
    };
  },

  economyWallet({
    name = 'Itsmee Celestial',
    total = '103,500',
    wallet = '28,500',
    gems = '120',
    bank = '40/50k',
    bankPct = 80,
    streak = 7,
    avatarUrl = '',
    breadcrumb = '`/eco balance` • Public',
    accentMode = 'semantic',
  } = {}) {
    return {
      key: 'economyWallet',
      archetype: 'Hero Thumbnail',
      accentToken: 'economy',
      accentMode,
      breadcrumb,
      blocks: [
        headerBlock(ROLE.WALLET, 'Ví cá nhân - Số dư ví'),
        sep(),
        {
          type: 'section',
          texts: [
            fields(
              fieldGroup(ROLE.COINS_STATIC, 'Số dư', [
                `**Chủ ví:** ${name}`,
                `**Tiền mặt:** \`${wallet} Xu\` ${tag('i_coin')}`,
                `**Đá quý:** \`${gems} Gems\` ${tag(ROLE.DIAMOND)}`,
                `**Tổng cộng:** \`${total} Xu\``,
              ]),
              fieldGroup(ROLE.CREDIT_CARD, 'Ngân hàng', [
                `\`${progressBar(bankPct, 100, 8)}\` **${bankPct}%** (${bank})`,
                `**Chuỗi:** \`${streak} ngày\``,
              ])
            ),
          ],
          thumbnail: avatarUrl ? { url: avatarUrl, description: name } : undefined,
        },
        sep(),
        footerBlock('Economy', 'Ví cá nhân'),
      ],
    };
  },

  shopPanel({
    serverName = 'Celes Store',
    accentMode = 'semantic',
  } = {}) {
    const items = [
      { id: 'vip_month', title: 'VIP Thành viên (30 ngày)', stock: 10, price: '49.000đ', icon: ROLE.CROWN },
      { id: 'nitro_basic', title: 'Nitro Basic (1 tháng)', stock: 5, price: '79.000đ', icon: ROLE.DIAMOND },
      { id: 'boost_x2', title: 'Server Boost ×2 (1 tháng)', stock: 5, price: '99.000đ', icon: 'i_rocket' },
      { id: 'decor_pack', title: 'Avatar Decoration Pack', stock: 5, price: '129.000đ', icon: 'i_sparkles' },
    ];
    return {
      key: 'shopPanel',
      archetype: 'Stacked Action List',
      accentToken: 'economy',
      accentMode,
      blocks: [
        headerBlock(ROLE.SHOPPING_CART, 'Cửa hàng - Gói VietQR'),
        sep(),
        {
          type: 'text',
          content: fieldGroup(ROLE.STAR_STATIC, 'Quyền lợi khi mua sắm tự động', [
            '**Thanh toán:** Quét VietQR 24/7',
            '**Giao hàng:** Tự động tức thì',
          ]),
        },
        sep(),
        ...items.map((it) => ({
          type: 'section',
          texts: [`${tag(it.icon)} **${it.title}**`],
          button: { customId: `btn_buy_${it.id}`, label: it.price, emoji: 'i_coin', style: 'Success' },
        })),
        sep(),
        {
          type: 'buttons',
          items: [
            { customId: 'btn_shop_prev', label: 'Trước', emoji: ROLE.PREV, style: 'Secondary' },
            { customId: 'btn_shop_page', label: '1 / 1', style: 'Secondary', disabled: true },
            { customId: 'btn_shop_next', label: 'Sau', emoji: ROLE.NEXT, style: 'Secondary' },
          ],
        },
        sep(),
        footerBlock('Auto-Shop', 'VietQR 24/7'),
      ],
    };
  },

  votePanel({
    accentMode = 'semantic',
  } = {}) {
    const sites = [
      { name: 'Top.gg', tagTxt: '2x cuối tuần', url: 'https://top.gg', icon: ROLE.TROPHY_STATIC },
      { name: 'DiscordBotList', tagTxt: 'Buff 12 giờ', url: 'https://discordbotlist.com', icon: ROLE.STAR_STATIC },
      { name: 'Discords.com', tagTxt: 'Buff 12 giờ', url: 'https://discords.com', icon: ROLE.STAR_STATIC },
      { name: 'Botlist.me', tagTxt: 'Buff 12 giờ', url: 'https://botlist.me', icon: ROLE.STAR_STATIC },
    ];
    return {
      key: 'votePanel',
      archetype: 'Stacked Action List',
      accentToken: 'economy',
      accentMode,
      blocks: [
        headerBlock(ROLE.TROPHY_ANIM, 'Bình chọn - Nhận thưởng'),
        sep(),
        {
          type: 'text',
          content: fieldGroup(ROLE.STAR_STATIC, 'Phần thưởng mỗi lượt bình chọn', [
            '**Hiệu ứng:** `+25% XP` / `+20% Xu` (12h)',
            `**Quà tặng kèm:** Xu thưởng và rương vote ${tag(ROLE.GIFT_STATIC)}`,
          ]),
        },
        sep(),
        ...sites.map((s) => ({
          type: 'section',
          texts: [`${tag(s.icon)} **${s.name}**`],
          button: { url: s.url, label: 'Bình chọn ↗', emoji: ROLE.GLOBE, style: 'Link' },
        })),
        sep(),
        {
          type: 'buttons',
          items: [
            { customId: 'btn_vote_remind', label: 'Nhắc', emoji: ROLE.BELL_STATIC, style: 'Secondary' },
            { customId: 'btn_vote_crate', label: 'Rương', emoji: ROLE.GIFT_STATIC, style: 'Success' },
            { customId: 'btn_vote_streak', label: 'Chuỗi', emoji: ROLE.TROPHY_STATIC, style: 'Secondary' },
          ],
        },
        sep(),
        footerBlock('Vote Hub', 'Thưởng mỗi 12 giờ'),
      ],
    };
  },

  musicPlayer({
    track = 'Midnight Lo-Fi Mix',
    artist = 'Celes Radio',
    elapsed = '1:24',
    duration = '3:33',
    volume = '80%',
    queue = 2,
    loop = 'queue',
    coverUrl = '',
    requesterId = '123456789012345678',
    accentMode = 'semantic',
  } = {}) {
    return {
      key: 'musicPlayer',
      archetype: 'Hero Thumbnail',
      accentToken: 'music',
      accentMode,
      blocks: [
        headerBlock(ROLE.MUSIC, 'Phát nhạc - Điều khiển'),
        sep(),
        {
          type: 'section',
          texts: [
            fields(
              fieldGroup(ROLE.PLAYLIST, 'Bản nhạc', [
                `**Bài hát:** ${track}`,
                `\`${progressBar(84, 213, 8)}\` \`${elapsed}/${duration}\``,
                `**Nghệ sĩ:** ${artist}`,
                `**Yêu cầu:** <@${requesterId}>`,
              ]),
              fieldGroup(ROLE.REPEAT, 'Phát & hàng đợi', [
                `**Hàng chờ:** \`${queue}\` bài`,
                `**Âm lượng:** \`${volume}\``,
                `**Lặp lại:** ${loop}`,
              ])
            ),
          ],
          thumbnail: coverUrl ? { url: coverUrl, description: track } : undefined,
        },
        sep(),
        {
          type: 'buttons',
          items: [
            { customId: 'btn_m_prev', label: 'Trước', emoji: ROLE.PREV, style: 'Secondary' },
            { customId: 'btn_m_next', label: 'Tiếp', emoji: ROLE.NEXT, style: 'Secondary' },
          ],
        },
        {
          type: 'buttons',
          items: [
            { customId: 'btn_m_pause', label: 'Tạm dừng', emoji: ROLE.PAUSE, style: 'Primary' },
            { customId: 'btn_m_stop', label: 'Dừng', emoji: ROLE.STOP, style: 'Danger' },
          ],
        },
        sep(),
        footerBlock('Music', 'Phát phòng thoại'),
      ],
    };
  },

  rankCard({
    name = 'Itsmee Celestial',
    memberId = '123456789012345678',
    level = 27,
    rank = 3,
    xpCurrent = 2945,
    xpNext = 5095,
    totalXp = '54,200 XP',
    balance = '12,450 Xu',
    streak = 7,
    avatarUrl = '',
    breadcrumb = '`/rank` • Public',
    accentMode = 'semantic',
  } = {}) {
    const pct = Math.round((xpCurrent / xpNext) * 100);
    return {
      key: 'rankCard',
      archetype: 'Hero Thumbnail',
      accentToken: 'purple',
      accentMode,
      breadcrumb,
      blocks: [
        headerBlock(ROLE.TROPHY, 'Xếp hạng - Cấp độ XP'),
        sep(),
        {
          type: 'section',
          texts: [
            fields(
              fieldGroup(ROLE.STAR_STATIC, 'Kinh nghiệm', [
                `**Thành viên:** ${name}`,
                `\`${progressBar(xpCurrent, xpNext, 8)}\` **${pct}%**`,
                `**Cấp:** ${level} (${xpCurrent}/${xpNext})`,
                `**Tổng XP:** \`${totalXp}\``,
              ]),
              fieldGroup(ROLE.WALLET_STATIC, 'Thứ hạng & ví', [
                `**Hạng:** \`#${rank}\``,
                `**Chuỗi:** \`${streak} ngày\``,
                `**Số dư:** \`${balance}\` ${tag('i_coin')}`,
              ])
            ),
          ],
          thumbnail: avatarUrl ? { url: avatarUrl, description: name } : undefined,
        },
        sep(),
        {
          type: 'buttons',
          items: [
            { customId: 'btn_rank_lb', label: 'Xếp hạng', emoji: ROLE.PODIUM, style: 'Primary' },
            { customId: 'btn_rank_wallet', label: 'Xem ví', emoji: ROLE.WALLET_STATIC, style: 'Secondary' },
          ],
        },
        sep(),
        footerBlock('Leveling', 'Cấp độ & XP'),
      ],
    };
  },

  userProfile({
    name = 'Itsmee Celestial',
    memberId = '123456789012345678',
    roleLabel = 'Thành viên xác minh',
    badges = 'Booster, Voter',
    joinedUnix = unixNow() - 86400 * 90,
    createdUnix = unixNow() - 86400 * 600,
    avatarUrl = '',
    breadcrumb = '`/profile` • Public',
    accentMode = 'semantic',
  } = {}) {
    return {
      key: 'userProfile',
      archetype: 'Hero Thumbnail',
      accentToken: 'brand',
      accentMode,
      breadcrumb,
      blocks: [
        headerBlock(ROLE.ID_BADGE, 'Hồ sơ - Thành viên'),
        sep(),
        {
          type: 'section',
          texts: [
            fields(
              fieldGroup(ROLE.USER, 'Định danh', [
                `**Tài khoản:** <@${memberId}>`,
                `**Vai trò:** ${roleLabel}`,
                `**Huy hiệu:** ${badges}`,
              ]),
              fieldGroup(ROLE.CALENDAR, 'Mốc thời gian', [
                `**Gia nhập:** <t:${joinedUnix}:D>`,
                `**Tạo nick:** <t:${createdUnix}:D>`,
              ])
            ),
          ],
          thumbnail: avatarUrl ? { url: avatarUrl, description: name } : undefined,
        },
        sep(),
        footerBlock('Profile', `ID: ${memberId}`),
      ],
    };
  },

  // ---- 6. Bảng điều khiển & Hạ tầng ----
  settingsDashboard({
    serverName = 'Project C',
    tier = 'Pro',
    enabled = '17/17',
    page = '2 / 5',
    accentMode = 'semantic',
  } = {}) {
    const modules = [
      { id: 'tickets', name: 'Tickets & Auto-Shop', desc: 'Thanh toán VietQR tự động và chăm sóc khách 24/7', icon: ROLE.INBOX },
      { id: 'economy', name: 'Economy & RPG', desc: 'Ngân hàng, bảng cổ phiếu và sự kiện săn boss', icon: ROLE.COINS_STATIC },
      { id: 'games', name: 'Minigames tương tác', desc: 'Minigame Wordle, Bầu cua và Trivia cuối tuần', icon: ROLE.GAMEPAD },
      { id: 'music', name: 'Music & Temp Voice', desc: 'Phát nhạc chất lượng cao và phòng thoại riêng', icon: ROLE.MUSIC_STATIC },
    ];
    return {
      key: 'settingsDashboard',
      archetype: 'Stacked Action List',
      accentToken: 'brand',
      accentMode,
      blocks: [
        headerBlock(ROLE.SETTINGS, 'Cài đặt - Module máy chủ'),
        sep(),
        {
          type: 'text',
          content: fieldGroup(ROLE.DASHBOARD, 'Tổng quan trạng thái cấu hình', [
            `**Gói hiện tại:** \`${tier}\``,
            `**Đang bật:** \`${enabled}\` module`,
          ]),
        },
        sep(),
        ...modules.map((m) => ({
          type: 'section',
          texts: [`${tag(m.icon)} **${m.name}**`],
          button: { customId: `btn_mod_${m.id}`, label: 'Đang bật', emoji: ROLE.CHECK_STATIC, style: 'Success' },
        })),
        sep(),
        {
          type: 'buttons',
          items: [
            { customId: 'btn_pg_prev', label: 'Trước', emoji: ROLE.PREV, style: 'Secondary' },
            { customId: 'btn_pg_cur', label: page, style: 'Secondary', disabled: true },
            { customId: 'btn_pg_next', label: 'Sau', emoji: ROLE.NEXT, style: 'Secondary' },
          ],
        },
        sep(),
        footerBlock('Settings', 'Cấu hình máy chủ'),
      ],
    };
  },

  serverStatus({
    cluster = 'Celes SG-01',
    pingMs = 28,
    uptimeUnix = unixNow() - 86400 * 6,
    guilds = 42,
    memory = '312 / 1.024 MB',
    cpu = '14%',
    iconUrl = '',
    breadcrumb = '`/ping` • Public',
    accentMode = 'semantic',
  } = {}) {
    return {
      key: 'serverStatus',
      archetype: 'Hero Thumbnail',
      accentToken: 'brand',
      accentMode,
      breadcrumb,
      blocks: [
        headerBlock(ROLE.SERVER, 'Hạ tầng - Trạng thái cụm'),
        sep(),
        {
          type: 'section',
          texts: [
            fieldGroup(ROLE.GAUGE, 'Kết nối', [
              `**Cụm:** \`${cluster}\``,
              `**Độ trễ:** \`${pingMs} ms\``,
              `**Máy chủ:** \`${guilds}\` guilds`,
              `**Uptime:** <t:${uptimeUnix}:R>`,
            ]),
          ],
          button: { customId: 'btn_srv_refresh', label: 'Làm mới', emoji: ROLE.REFRESH, style: 'Secondary' },
        },
        sep(false),
        {
          type: 'section',
          texts: [
            fieldGroup(ROLE.CPU, 'Tài nguyên', [
              `**RAM:** \`${memory}\``,
              `**CPU:** \`${cpu}\``,
            ]),
          ],
          button: { customId: 'btn_srv_stats', label: 'Chi tiết', emoji: ROLE.CHART_LINE, style: 'Secondary' },
        },
        sep(),
        {
          type: 'buttons',
          items: [
            { customId: 'btn_srv_logs', label: 'Nhật ký', emoji: ROLE.TERMINAL_STATIC, style: 'Secondary' },
            { customId: 'btn_srv_cluster', label: 'Đổi cụm', emoji: ROLE.GLOBE, style: 'Primary' },
          ],
        },
        sep(),
        footerBlock('Infrastructure', 'Giám sát 24/7'),
      ],
    };
  },

  helpDashboard({
    totalCommands = 48,
    accentMode = 'semantic',
  } = {}) {
    return {
      key: 'helpDashboard',
      archetype: 'Interactive Panel',
      accentToken: 'brand',
      accentMode,
      blocks: [
        headerBlock(ROLE.HELP, 'Trợ giúp - Danh mục lệnh'),
        sep(),
        {
          type: 'section',
          texts: [
            fieldGroup(ROLE.SETTINGS, 'Nhóm cốt lõi & cài đặt', [
              '`/help` `/config` `/setup` `/settings`',
            ]),
          ],
          button: { customId: 'btn_help_sys', label: 'Hệ thống', emoji: ROLE.SETTINGS, style: 'Secondary' },
        },
        sep(false),
        {
          type: 'section',
          texts: [
            fieldGroup(ROLE.SHIELD, 'Nhóm quản trị & an ninh', [
              '`/mod` `/warn` `/lock` `/verify`',
            ]),
          ],
          button: { customId: 'btn_help_mod', label: 'Quản trị', emoji: ROLE.SHIELD, style: 'Secondary' },
        },
        sep(false),
        {
          type: 'section',
          texts: [
            fieldGroup(ROLE.COINS_STATIC, 'Nhóm kinh tế & cửa hàng', [
              '`/eco` `/shop` `/vote` `/rank`',
            ]),
          ],
          button: { customId: 'btn_help_eco', label: 'Kinh tế', emoji: ROLE.COINS_STATIC, style: 'Secondary' },
        },
        sep(false),
        {
          type: 'section',
          texts: [
            fieldGroup(ROLE.MUSIC_STATIC, 'Nhóm giải trí & trợ lý', [
              '`/music` `/ai` `/game` `/profile`',
            ]),
          ],
          button: { customId: 'btn_help_fun', label: 'Giải trí', emoji: ROLE.MUSIC_STATIC, style: 'Secondary' },
        },
        sep(),
        {
          type: 'buttons',
          items: [
            { customId: 'btn_help_overview', label: 'Tổng quan', emoji: ROLE.DASHBOARD, style: 'Primary' },
            { customId: 'btn_help_setup', label: 'Cài đặt', emoji: ROLE.SETTINGS, style: 'Secondary' },
            { customId: 'btn_help_guide', label: 'Hướng dẫn', emoji: ROLE.BOOK, style: 'Secondary' },
          ],
        },
        sep(),
        footerBlock('OmniBot', `17 module • ${totalCommands} lệnh`),
      ],
    };
  },
};

function createMessage(name, opts = {}, djs) {
  const factory = SPECS[name];
  if (!factory) {
    throw new Error(`[discord-components-v2] Không tìm thấy template "${name}".`);
  }
  return buildPayload(factory(opts), djs);
}

function createCard(name, opts = {}, djs) {
  const msg = createMessage(name, opts, djs);
  return msg.components[msg.components.length - 1];
}

module.exports = {
  BRAND,
  ACCENT,
  ACCENT_HEX,
  SPECS,
  headerBlock,
  footerBlock,
  fieldGroup,
  fields,
  progressBar,
  buildPayload,
  toRawPayload,
  createMessage,
  createCard,
};
