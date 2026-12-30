# Learned Patterns — Empirical Analysis of 275 Real Messages

Báo cáo tổng hợp trực tiếp từ dữ liệu thực tế thu thập qua Discord REST API tại:
- Guild **`Project C`** (`1578783849004146739`) — quét 55 kênh text/news/forum
- Channel **`#🛡️・xác-minh`** (`1582044756144562296`) — 163 tin nhắn V2

Tổng cộng thu **374** bản ghi thô → loại trùng còn **275 tin nhắn Components V2 duy nhất** (author: `Celestial Store`).

---

## 1. Phân bố theo kênh

| Kênh | Số tin V2 | Vai trò |
| :--- | ---: | :--- |
| `#🛡️・xác-minh` | 163 | Test suite đủ loại slash command (`/shop`, `/ticket`, `/eco`, `/rpg`, `/setup`, `/vouch`, AFK…) |
| `#a` | 96 | Test alerts, OmniBot AI, Rank, Economy, Help, RPG, Music, Wordle, Settings |
| `#do-not-type-bot-trap` & `#vault-admin-backups` | 4 | Honeypot & Anti-Nuke canary panels |
| 12 kênh panel cố định | 12 | `cài-đặt-bot`, `cổng-vào`, `chọn-role`, `luật`, `về-celes-store`, `nơi-nhận-đơn`, `cửa-hàng-vietqr`, `đừng-chat-ở-đây`, `giới-thiệu-bản-thân`, `lệnh-bot`, `vote-nhận-quà`, `đếm-số` |

---

## 2. Đặc trưng cấu trúc (Top Signatures)

| SL | Signature | Ý nghĩa thiết kế |
| ---: | :--- | :--- |
| **73** | `Text \| Container[Text, Sep, Text, Sep, Text]` | **Mẫu #1:** Breadcrumb `-# /cmd • Public` + Card 3 tầng (Header / Body / Footer `-#`) |
| **34** | `Container[Text]` | Thẻ xác nhận tối giản 1 block |
| **27** | `Container[Text, Sep, Text]` | Thẻ panel / thông báo 2 tầng chuẩn |
| **13** | `Text \| Container[Sec(1–2T+Thumb), Sep, Text, Sep, Text]` | Thẻ entity có avatar/cover (AFK, Rank, Economy, Music, RPG) |
| **18** | `Text \| Container[Text, Sep, Text, Row(Btn×1–3), Sep, Text]` | Thẻ command có hàng nút hành động + footer |
| **7** | `Container[Text, Sep(d=False), Text]` | Thẻ cảnh báo khẩn phân cách thoáng |
| **2+** | `Container[Sec+Btn, Sep, Sec(1T+Btn)×4–6, Row(Select)?, Row(Pager)?]` | Bảng điều khiển Settings, Shop VietQR, Vote, Preset bảo mật |

- **Breadcrumb `-#` phía trên `Container`:** xuất hiện ở **147/275 (`53.5%`)** tin nhắn (chủ yếu reply slash command: ``-# {hash} `/ticket sla` • Public`` hoặc `• Only user`).

---

## 3. Số liệu Typography, Màu, Separator & Nút

| Yếu tố | Số liệu thực tế |
| :--- | :--- |
| **Header markdown** | `###`: **273 (`99.3%`)** · `-#`: 2 (`0.7%`) |
| **Emoji đầu tiêu đề** | Static custom: **193 (`70.2%`)** · Animated custom: **82 (`29.8%`)** · Unicode: **0** |
| **Độ dài tiêu đề hiển thị** | `min=6` · `p25=18` · **`median=24`** · `p75=29` · `p95=39` · `max=57` |
| **Casing tiêu đề** | Title Case: **168 (`61.1%`)** · Sentence/Mixed: **102 (`37.1%`)** · ALL-CAPS: 5 (`1.8%`) |
| **Separator sau header** | `true`: **237 (`86.2%`)** · `false`: 38 (`13.8%`) |
| **Cấu hình mọi `Separator`** | `divider=true, spacing=1`: **397 (`96.1%`)** · `divider=false, spacing=1`: 16 (`3.9%`) · `spacing=2 (Large)`: **0 (`0%`)** |
| **`accent_color`** | `#5865f2` (139), `#2dc770` (51), `#9b6dff` (29), `#f5a623` (21), `#f0b232` (16), `#f23f43` (9), `#ff0000` (3), `#1ed760` (3), `#383a40` (2), `#ef4444` (1), `#991b1b` (1) — **`null`: 0 (`0%`)** |
| **Dấu phân cách inline** | `•` (`519×`), ` — ` (`134×`), ` / ` (`37×`), ` → ` (`14×`), ` · ` (`4×`) |
| **Blockquote thật (`^> `)** | Chỉ **21 / 1.749 dòng (`1.2%`)** (chủ yếu cảnh báo honeypot!) |
| **Kiểu nút bấm** | Secondary: **124 (`42%`)** · Success: **81 (`27%`)** · Primary: **49 (`17%`)** · Link: **23 (`8%`)** · Danger: **21 (`7%`)** |
| **Emoji trên nút** | Static custom: **244 (`82%`)** · Animated: **21 (`7%`)** · None: **33 (`11%`)** · Unicode: **0** |
| **Casing nhãn nút** | Title/Sentence: **279 (`94.3%`)** · lower: 9 (`3%`) · ALL-CAPS: 8 (`2.7%`) |

---

## 4. Điểm khác biệt rút ra & Chuẩn hóa cuối cùng vào Skill

1. **Dùng `accent_color` ngữ nghĩa mặc định** (100% tin nhắn thực tế của `Project C` dùng bảng màu brand `#5865f2` / `#2dc770` / `#9b6dff` / `#f5a623` / `#f0b232` / `#f23f43` / `#1ed760` / `#ff0000`; giữ `accentMode: 'clean'` làm tùy chọn `null`).
2. **Tinh gọn sang Field-Group & Inline-Action Cards:** nhóm nội dung thành `{i_icon} **Tên field**` + bullet `- ` (`≤ 44` ký tự hiển thị, 1 item/dòng), đặt nút hành động gắn nghĩa field ngay bên phải (`Section`), emote giá trị (`i_coin`, `i_diamond`, `e_*`) đặt **đằng sau** giá trị.
3. **Top-Level Command Breadcrumb (không icon)** cho reply lệnh (``-# `/cmd` • Public``) và **Footer gọn có icon tĩnh `i_*`** (`-# {i_icon} Module • Tagline`, `≤ 26` ký tự).
4. **Stacked Action List tối giản** cho `shopPanel`, `votePanel`, `settingsDashboard`: mỗi dòng chỉ `{i_icon} **Tên mục**` + nút hành động (không dòng `-#` mô tả lặp lại, bỏ dropdown ép rộng `435–450 px`, giữ Pager gọn `Trước` / `2 / 5` / `Sau`).
5. **Các luật cứng bắt buộc:**
   - **Title luôn ngắn gọn `### {icon} {Loại} {i_chevron_right} {2–4 từ}`** (tự chuyển từ `' - '` trong `headerBlock()`, không `—`, `≤ 325` px), nối thẳng `Separator(divider: true, spacing: Small)`, không `-#` dưới title.
   - **Không bao giờ viết hoa full**, **không dùng chữ in nghiêng**, **không trộn Unicode emoji**.
   - **Nút bấm 1–2 từ + icon tĩnh `i_*`**, không để hàng nút rộng hơn field quá `40 px`.
