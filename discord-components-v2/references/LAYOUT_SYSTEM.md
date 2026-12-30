# Layout System - Celestial Components V2

Đặc tả layout chính thức của bộ skill `discord-components-v2` - gọn gàng, tối giản, hiện đại và đã kiểm chứng trực tiếp trên Discord Desktop.

---

## 1. Cấu trúc chuẩn 1 thẻ

```markdown
-# `/mod ban` • Public                                  <-- Breadcrumb ngoài Container (chỉ reply lệnh, không icon)

┌─ Container (accent_color: 0xf23f43) ────────────────┐
│ ### {a_ban} Kỷ luật {i_chevron_right} Xử lý thành viên │  <-- 1 dòng ### + icon + i_chevron_right (KHÔNG có -# dưới!)
│ ─────────────────────────────────────────────────── │  <-- Separator(divider: true, spacing: Small)
│ {i_user} **Thông tin xử lý**            [ Lịch sử ] │  <-- Section: Field 1 + nút gắn đúng nghĩa bên phải
│ - **Thành viên:** <@123456>                         │  <-- Bullet `- ` (1 item/dòng, ≤ 44 ký tự, không icon đầu)
│ - **Người xử lý:** <@987654>                        │
│ - **Hình thức:** `Ban`                              │
│                                                     │  <-- Separator(divider: false, spacing: Small) giữa các Section
│ {i_file_alert} **Biên bản vi phạm**   [ Kháng cáo ] │  <-- Section: Field 2 + nút gắn đúng nghĩa bên phải
│ - **Mã hồ sơ:** `CASE-2048`                         │
│ - **Thời hạn:** Vĩnh viễn                           │
│ - **Lý do:** Gửi liên kết lừa đảo nhiều lần         │
│ - **Thời điểm:** <t:1798284952:R>                   │
│ ─────────────────────────────────────────────────── │  <-- Separator(divider: true, spacing: Small)
│ -# {i_scale} Moderation • Đã lưu Audit              │  <-- Footer: 1 icon tĩnh i_* + tagline 2–4 từ (≤ 26 ký tự)
└─────────────────────────────────────────────────────┘
```

- **Panel cố định** (`#luật`, `#chọn-role`, `#cửa-hàng`, `#vote`, `#ticket`, `#lệnh-bot`): **bỏ** breadcrumb ngoài Container.
- **Reply slash command** (`/status`, `/mod`, `/rank`, `/eco`, `/shop`, `/ping`, `/profile`): **giữ** breadcrumb ``-# `/lệnh` • Public`` (hoặc `• Only user`).

---

## 2. Quy chuẩn bố cục & Typography

| Yếu tố | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Header `###`** | **Luôn ngắn gọn `### {icon} {Loại} {i_chevron_right} {2–4 từ}` (`≤ 325` px):** `headerBlock()` tự đổi `' - '` thành `i_chevron_right` tĩnh (**không** `—`, **không** viết dài lê thê). Ví dụ `Cài đặt > Module máy chủ`, `Hỗ trợ > Mở phiếu riêng`, `Cửa hàng > Gói VietQR`, `Lỗi > Mất kết nối dữ liệu`. Không bao giờ có `-#` dưới `###`, nối thẳng tới `Separator`. |
| **Chiều ngang** | **Tự co sát nội dung:** title `≤ 325` px (`48–112%` `compW`), field line `≤ 44` ký tự hiển thị, hàng nút không rộng hơn field quá `40px`. |
| **Văn phong** | Tiếng Việt tự nhiên, ngắn gọn, đi thẳng vào thông tin chính. Không nhồi vế phụ hay câu giải thích thừa. |
| **Độ dài thẻ** | Thông báo/lệnh nhanh giữ 1–2 field ngắn. Panel/dashboard giữ đủ hạng mục nhưng từng dòng cô đọng (`≤ 44` ký tự hiển thị). |
| **Phối chữ** | `**bold**` (tên field, nhãn, %), `` `code` `` (mã lỗi, ID, tiền, lệnh, progress bar `▓`/`░`), `-#` (breadcrumb & footer), `<t:unix:...>` (mọi mốc thời gian). **Không dùng in nghiêng.** |
| **Chữ in hoa** | **Không bao giờ viết hoa full** ở bất kỳ text hiển thị nào. Chỉ giữ in hoa cho mã/từ viết tắt (`ID`, `XP`, `RAM`, `CPU`, `URL`, `VIP`, `SLA`, `ERR_DB_TIMEOUT`, `CASE-2048`). |
| **Gộp dòng** | **Không bao giờ** nối 2 cặp `**Nhãn:** giá trị` bằng ` • ` trên cùng dòng body. Chỉ dùng ` • ` trong `-#` breadcrumb / footer. |

---

## 3. Quy tắc đặt Emote có chọn lọc

| Vị trí | Quy tắc |
| :--- | :--- |
| Tiêu đề `###` | **Có** - 1 icon chủ đề (`i_*` hoặc `a_*`) + `i_chevron_right` tĩnh ngăn giữa `{Loại}` và `{Mô tả}`. |
| Đầu mỗi **tên field** | **Có** - 1 icon tĩnh `i_*` khớp nghĩa field (`i_user`, `i_file_alert`, `i_coins`, `i_credit_card`, `i_shield`, `i_tool`, `i_gauge`, `i_cpu`…). |
| Mục **Stacked Action List** | **Có** - `{i_icon} **Tên mục**` (không ghi dòng `-#` mô tả lặp lại bên dưới). |
| Trong mô tả / giá trị field | **Chỉ khi hợp lý & đặt đằng sau giá trị** - `` `28,500 Xu` `` `{i_coin}`, `` `120 Gems` `` `{i_diamond}`, `Nitro` `{e_confetti_ball}`, `<@user>` `{e_party_popper}`. |
| Footer `-#` | **Có - 1 icon tĩnh `i_*`** khớp module (`footerBlock()` tự ánh xạ qua `FOOTER_ICONS`) + tagline đơn giản `2–4` từ (`≤ 26` ký tự). |
| Nút bấm | **Có - dùng `i_*` tĩnh** khớp nghĩa hành động. Bỏ qua nút đếm trang bị khóa (`1 / 1`, `2 / 5`). |
| Breadcrumb `-#` | **Không.** |
| Đầu từng dòng `- ` | **Không** (giữ alignment sắc nét). |
| `StringSelectMenu` | **Hạn chế tối đa** vì Discord Desktop luôn ép dropdown rộng full (`~435–450 px`), không thể thu hẹp. Ưu tiên nút `Button` gọn (`1–2 từ`) để `Container` co sát nội dung. Chỉ dùng khi thật sự có `> 8` mục cần lọc. |
| Emoji Unicode | **Không bao giờ** trộn với tile custom. |

---

## 4. Bảng màu `accent_color` ngữ nghĩa (`BRAND`)

| Token | Hex | Integer | Dùng cho |
| :--- | :--- | :--- | :--- |
| `brand` *(mặc định)* | `#5865f2` | `0x5865f2` | Hệ thống, hướng dẫn, cài đặt, nội quy, vai trò, help, ticket, feedback |
| `success` | `#2dc770` | `0x2dc770` | Thành công, xác minh, welcome, nhắc hẹn |
| `purple` | `#9b6dff` | `0x9b6dff` | Rank/Level, lock/unlock, bảo mật |
| `warning` | `#f5a623` | `0xf5a623` | Cảnh báo, chờ xác nhận, bảo trì |
| `economy` | `#f0b232` | `0xf0b232` | Ví tiền, hóa đơn, cửa hàng VietQR, vote, giveaway |
| `danger` | `#f23f43` | `0xf23f43` | Lỗi, ban, cooldown |
| `music` | `#1ed760` | `0x1ed760` | Trình phát nhạc, phòng thoại |
| `live` | `#ff0000` | `0xff0000` | Livestream / thông báo phát sóng |
| `muted` | `#383a40` | `0x383a40` | Slowmode, log tĩnh, ngoại tuyến |

*(Hỗ trợ tùy chọn `accentMode: 'clean'` khi muốn `accent_color: null`.)*

---

## 5. `Separator`, `Section`, `ActionRow` & `ButtonStyle`

- **Mọi `SeparatorBuilder`:** `spacing: Small` (`1`); `divider: true` giữa các băng, `divider: false` giữa các `Section` field+button liền kề hoặc trước media. Không bao giờ để separator liền nhau hoặc ở đáy container.
- **Phối nút cạnh field (`Section(fieldGroup + Button)`):** ưu tiên gắn nút làm `accessory` bên phải field liên quan (`error`, `warning`, `moderation`, `giveaway`, `poll`, `ticketPanel`, `ticketRoom`, `feedback`, `serverStatus`, `helpDashboard`).
- **Stacked Action List (`shopPanel`, `votePanel`, `settingsDashboard`):** mỗi dòng chỉ để `{i_icon} **Tên mục**` + nút hành động bên phải (**không** ghi `-#` mô tả bên dưới; **không** thêm dropdown ép rộng).
- **Hero `Section(Text + Thumbnail)`:** dùng cho `welcome`, `economyWallet`, `musicPlayer`, `rankCard`, `userProfile`.
- **Cân đối hàng nút đáy:** không để 1 hàng nút rộng hơn field quá `40px` - đưa bớt nút lên cạnh field (`serverStatus`) hoặc tách thành 2–3 hàng gọn (`musicPlayer`: 2×2, `selfRoles`: 3×3).
- **Hàng phân trang:** `Trước` (`Secondary`) · `2 / 5` (`Secondary`, `disabled: true`) · `Sau` (`Secondary`).
- **Nhãn nút:** **bắt buộc 1–2 từ** Title/Sentence case (`Thử lại`, `Nhận phiếu`, `Đóng phiếu`, `Tổng quan`, `Cài đặt`, `Hướng dẫn`, `Nhắc`, `Rương`, `Chuỗi`, `Bình chọn ↗`).
- **`ButtonStyle`:** `Secondary` (mặc định/phụ) · `Success` (xác nhận, mua, bật, duyệt, mở khóa, nhận phiếu, tham gia) · `Primary` (CTA chính, tạm dừng, xếp hạng) · `Link` (luôn kèm hậu tố `↗`) · `Danger` (thử lại lỗi, đóng, từ chối, dừng, khóa lại).

---

## 6. Checklist kiểm tra trước khi gửi

- [ ] Gửi kèm `flags: MessageFlags.IsComponentsV2` và `allowed_mentions: { parse: [] }`
- [ ] Không truyền `content`, `embeds`, `stickers`, `poll`
- [ ] Tổng component ≤ **40**, tổng ký tự `TextDisplay` ≤ **4.000**
- [ ] Header đúng 1 dòng `### {icon} {Loại} {i_chevron_right} {2–4 từ}`, `≤ 325` px, không `—`, không `-#` ngay dưới
- [ ] 0 chữ viết hoa full, 0 in nghiêng, 0 Unicode emoji, 0 blockquote `> `
- [ ] Mỗi dòng bullet `- ` ≤ **44** ký tự hiển thị, không ghép 2 `**Nhãn:**` bằng ` • `
- [ ] Stacked Action List chỉ để `{i_icon} **Tên mục**` + nút (không dòng `-#` des)
- [ ] Mọi nút bấm 1–2 từ + icon tĩnh `i_*` (trừ counter khóa), `btnRowW - maxBodyW ≤ 40` px
- [ ] Footer đúng dạng `-# {i_icon} Module • Tagline` với icon tĩnh `i_*` và tagline `≤ 26` ký tự
- [ ] Không dùng `StringSelectMenu` trên thẻ gọn; không separator thừa ở đáy
- [ ] Mọi mốc thời gian dùng `<t:unix:R/t/D/f>`
