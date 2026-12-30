# Emote System — Celes Bot 2,000 Live Emoji Tokens

Đặc tả kỹ thuật được trích xuất trực tiếp từ pixel gốc (`128×128`) của toàn bộ ảnh trong `emote/assets/emojis/` và đối chiếu với `emoji-ids.json`.

---

## 1. Kiểm kê thực tế & Cảnh báo 200 / 200

| Nguồn | Tổng | `i_*` (tĩnh) | `a_*` (icon động) | `e_*` (biểu cảm động) |
| :--- | ---: | ---: | ---: | ---: |
| `emoji-ids.json` (**Live trên Discord**) | **2.000** | 1.600 | **200** | **200** |
| `manifest.json` & file local | **2.000** | 1.600 | **400** | **0** |

1. **Đã chạm trần 2.000 Application Emojis của Discord.** `200 e_*` (biểu cảm động, tim, phản ứng) đang live trên Discord nhưng không có file ảnh local.
2. **200 file `animated/a_*.gif` trên đĩa không có ID trên Discord** (VD: `a_clock`, `a_calendar`, `a_hourglass`, `a_search`, `a_user`, `a_users`, `a_home`, `a_edit`, `a_filter`, `a_send`). Toàn bộ **200/200** đều có bản tĩnh `i_*` trùng tên đã có ID live — `resources/emotes.js` tự fallback `a_*` → `i_*`.
3. **52 icon `a_*`-only** (không có bản tĩnh `i_*`) đều **live 100% (52/52)** — bao gồm cả 6 `a_status_*`, `a_circle_check`, `a_circle_x`, `a_square_check`, `a_square_x`, `a_info_circle`, `a_help_circle`, `a_shield_check`, `a_shield_lock`, `a_lock_open`, `a_loader_2`, `a_loader_3`, `a_loader_quarter`, `a_user_check`, `a_user_heart`, `a_rosette_discount_check`, `a_id_badge`, `a_map_pin`, `a_world`.

---

## 2. Giải phẫu Icon Tile (`i_*` & `a_*`)

| Thuộc tính | Giá trị | Độ nhất quán |
| :--- | :--- | :--- |
| Kích thước | `128 × 128 px` | 100% (góc bo trong suốt) |
| Nền tile | `#1e1f22` | 1.940 / 2.000 file |
| Viền tile | `#3a3c42` | 1.995 / 2.000 file |
| Icon stroke | Tabler Icons v3.62.0 | Tối giản, dễ đọc cả ở `22 px` |
| Kích thước file | `i_*.png` ≤ 5 KB · `a_*.gif` ≤ 256 KB | GIF có thể lệch ±2 RGB do nén palette 256 màu |

---

## 3. Bảng 16+2 Màu Ngữ Nghĩa (Semantic Tokens)

| Token | Hex | `i_*` | `a_*` | Danh mục gốc | Vai trò Bento V2 / Accent |
| :--- | :--- | ---: | ---: | :--- | :--- |
| `neutral` | `#dbdee1` | 256 | 61 | System, Symbols, Text, Shapes | Mặc định, cài đặt, cấu trúc, log trung tính |
| `danger` | `#f23f43` | 123 | 27 | Health + override | Error, critical, ban, trash, `*_x`, `*_minus`, `*_flame`, `a_status_dnd` |
| `live` | `#ff3b5c` | 0 | 1 | `a_status_live` | Đang phát sóng, live stream, ghi âm |
| `success` | `#23a55a` | 89 | 33 | Charts + override | Success, verify, approve, `*_check`, `*_plus`, `a_status_online` |
| `nature` | `#4ade80` | 57 | 10 | Animals, Nature | Sinh thái, thú cưng, thân thiện |
| `gold` | `#f0b232` | 197 | 38 | E-commerce, Currencies + override | Tiền tệ, thưởng, sự kiện, VIP, sao, `*_star`, `*_bolt`, `a_status_idle` |
| `yellow` | `#fee75c` | 61 | 15 | Mood, Gestures | Cảm xúc, tương tác tay |
| `orange` | `#f47b20` | 94 | 19 | Games, Sport, Badges | Game, thể thao, huy hiệu |
| `food` | `#f97316` | 25 | — | Food | Đồ ăn, vật phẩm tiêu hao |
| `apricot` | `#fb923c` | 75 | 19 | Buildings, Map, Vehicles | Địa điểm, home, rocket, flag, bản đồ |
| `info` | `#00a8fc` | 85 | 17 | Communication + override | Thông tin, trợ giúp, tin nhắn, mail, `*_question`, `a_status_info` |
| `sky` | `#38bdf8` | 97 | 23 | Devices, Computers | Hạ tầng phần cứng, mạng, wifi, server, CPU |
| `ice` | `#67e8f9` | 30 | 14 | Weather | Thời tiết, mặt trời, mặt trăng, mây |
| `teal` | `#2dd4bf` | 93 | 16 | Development, Database, Version control | Developer, API, webhook, database, terminal, git |
| `indigo` | `#7b8cff` | 65 | 18 | Document | Tài liệu, sách, giấy phép, hóa đơn, file |
| `lavender` | `#949cf7` | 77 | 43 | Arrows | Điều hướng, mũi tên, đồng bộ, refresh, upload/download |
| `purple` | `#c084fc` | 87 | 20 | Design, Photography + **Security** | Bảo mật (`lock`, `shield`, `key`, `password`, `fingerprint`), chỉnh sửa, búa (`hammer`) |
| `pink` | `#eb459e` | 89 | 25 | Media + `*_heart` | Nhạc, audio, video, announce, `*_heart` |
| `offline` | `#80848e` | 0 | 1 | `a_status_offline` | Ngoại tuyến, tắt, đóng, hết hạn |

### Tự động ghi đè màu theo hậu tố Tabler
- **`_check`, `_plus`** → `#23a55a` (xanh lá)
- **`_x`, `_minus`, `_flame`, `error`, `ban`, `trash`** → `#f23f43` (đỏ)
- **`_key`, `_lock`, `_shield`, `password`, `fingerprint`** → `#c084fc` (tím bảo mật)
- **`_question`** → `#00a8fc` (xanh dương)
- **`_star`, `_bolt`** → `#f0b232` (vàng)
- **`_heart`** → `#eb459e` (hồng)

*(Hậu tố phổ biến khác: `_off` ×128, `_up`/`_down`/`_left`/`_right`, `_ai` ×20, `_dollar` ×19, `_cog` ×17, `_pin` ×17, `_code` ×16, `_pause` ×16, `_search` ×16, `_cancel` ×16, `_exclamation` ×16, `_share` ×15, `_spark` ×11.)*

---

## 4. Từ điển 6 kiểu Animation (`a_*` live = 200)

| Kiểu | SL | Cảm giác | Dùng khi |
| :--- | ---: | :--- | :--- |
| `status` | 6 | Chấm presence | `a_status_online`, `a_status_idle`, `a_status_dnd`, `a_status_live`, `a_status_info`, `a_status_offline` |
| `shake` | 30 | Rung gây chú ý | Error, Ban, Alert, Lock, Alarm, Bell, Mail, Announce |
| `spin` | 30 | Xoay đều | Loading, Sync, Refresh, Settings, Automation, Disc/Vinyl |
| `glow` | 40 | Phát sáng dịu | Success, Verify, Security, Info, Help, Wifi/Server/DB/Terminal |
| `pulse` | 54 | Phồng nhịp nhàng | Welcome, Gift, Trophy, Crown, Coin/Wallet/Receipt, Ticket, Music |
| `bounce` | 40 | Nảy hướng | Rocket, Pin, Upload/Download, Arrow/Chevron, Click |

---

## 5. Quy tắc sử dụng thực tế (`a_` / `i_` / `e_`)

| Vị trí | Nhóm ưu tiên | Ghi chú |
| :--- | :--- | :--- |
| Tiêu đề `###` | `a_*` hoặc `i_*` | Đúng **1 icon** ở đầu dòng `###` (`a_*` cho cảnh báo/điểm nhấn, `i_*` cho log/bảng tĩnh) |
| Tiêu đề field | `i_*` tĩnh | Đúng **1 icon** khớp nghĩa field (`i_user`, `i_coins`, `i_shield`, `i_file_alert`, `i_gauge`…) |
| Giá trị / mô tả field | `i_*` / `e_*` | Chỉ gắn khi thực sự hợp lý và **đặt đằng sau giá trị** (`i_coin`, `i_diamond`, `i_gift`, `e_party_popper`, `e_confetti_ball`) |
| Nút bấm & Select option | `i_*` tĩnh | Đúng **1 icon tĩnh** khớp nghĩa hành động/mục chọn; bỏ qua nút đếm trang bị khóa (`2 / 5`) |
| Breadcrumb / đầu `- ` / footer | Không gắn | Giữ UI thoáng, sạch, tránh lặp icon gây rối mắt |
| Kênh log dày đặc | `i_*` tĩnh | Hạn chế chuyển động liên tục |
