# Semantic Emote Map — Ánh Xạ Ngữ Nghĩa Theo Miền Chức Năng

Mọi tên emote dưới đây **đã xác minh 100% có ID live trong `emoji-ids.json`**.

---

## 1. Hệ thống & Trạng thái

| Ngữ cảnh | Hero (`a_*`) | Tĩnh / Sub / Select (`i_*`) | Màu token | Status dot | Nút gợi ý |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Error | `a_alert_triangle` | `i_alert_triangle`, `i_file_alert` | `danger` `#f23f43` | `a_status_dnd` | `i_refresh` (Thử lại), `i_message_report` (Báo lỗi) |
| Critical | `a_alert_octagon` | `i_alert_octagon`, `i_bug` | `danger` `#f23f43` | `a_status_dnd` | `i_refresh` (Thử lại), `i_bug` (Gửi log) |
| Fail | `a_circle_x` | `i_x` | `danger` `#f23f43` | `a_status_dnd` | `i_x` (Đóng) |
| Success | `a_circle_check` | `i_check`, `i_clipboard_check` | `success` `#23a55a` | `a_status_online` | - |
| Warning | `a_alert_circle` | `i_alert_circle`, `i_shield` | `warning` `#f5a623` | `a_status_idle` | `i_check` (Xác nhận), `i_x` (Hủy bỏ) |
| Info / Guide | `a_info_circle` | `i_help`, `i_book`, `i_clipboard_list` | `brand` `#5865f2` | `a_status_info` | `i_book` (Hướng dẫn) |
| Help Hub | `a_help_circle` | `i_help`, `i_search`, `i_category` | `brand` `#5865f2` | `a_status_info` | `i_dashboard` (Tổng quan), `i_settings` (Cài đặt), `i_book` (Hướng dẫn) |
| Loading / Sync | `a_loader_2` / `a_loader_3` | `i_hourglass`, `i_refresh` | `neutral` `#dbdee1` | `a_status_idle` | — |
| Settings | `a_settings` | `i_settings`, `i_adjustments_horizontal` | `neutral` `#dbdee1` | `a_status_online` | `i_switch` (Bật / tắt) |
| Automation | `a_settings_automation` | `i_adjustments`, `i_api` | `neutral` `#dbdee1` | `a_status_online` | `i_switch` (Điều chỉnh) |
| Ping / Network | `a_wifi` | `i_gauge`, `i_activity` | `brand` `#5865f2` | `a_status_online` | `i_refresh` (Làm mới) |

## 2. Bảo trì & Thời gian

| Ngữ cảnh | Hero (`a_*`) | Tĩnh (`i_*`) | Màu token | Status dot | Nút gợi ý |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Maintenance | `a_settings_2` | `i_tool`, `i_calendar_event`, `i_clock` | `neutral` `#dbdee1` | `a_status_idle` | `i_gauge` (Trạng thái) |
| Cooldown | `a_alarm` | `i_stopwatch`, `i_hourglass` | `danger` `#f23f43` | `a_status_idle` | — |
| Reminder | `a_alarm_plus` | `i_clock`, `i_bell`, `i_calendar` | `success` `#23a55a` | `a_status_info` | `i_bell_off` (Tắt nhắc) |
| Schedule | `a_bell_ringing` | `i_calendar`, `i_calendar_check` | `neutral` `#dbdee1` | `a_status_info` | `i_calendar_plus` (Đặt lịch) |

## 3. Quản trị & An ninh

| Ngữ cảnh | Hero (`a_*`) | Tĩnh (`i_*`) | Màu token | Status dot | Nút gợi ý |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ban | `a_ban` | `i_ban`, `i_user`, `i_file_alert` | `danger` `#f23f43` | `a_status_dnd` | `i_history` (Lịch sử), `i_scale` (Kháng cáo) |
| Kick / Warn / Mod | `a_gavel` | `i_gavel`, `i_shield`, `i_clipboard_list` | `neutral` `#dbdee1` | `a_status_idle` | `i_history` (Lịch sử) |
| Timeout | `a_hand_stop` | `i_hourglass`, `i_user` | `yellow` `#fee75c` | `a_status_idle` | `i_history` (Lịch sử) |
| Lockdown | `a_lock` | `i_lock`, `i_shield` | `purple` `#c084fc` | `a_status_dnd` | `a_lock_open` (Mở khóa) |
| Unlock | `a_lock_open` | `i_shield`, `i_check` | `purple` `#c084fc` | `a_status_online` | `a_lock` (Khóa lại) |
| Security | `a_shield_lock` | `i_shield`, `i_password`, `i_key`, `i_fingerprint` | `purple` `#c084fc` | `a_status_online` | `i_fingerprint` (Kiểm tra) |
| Slowmode (Log) | `i_clock` *(tĩnh)* | `i_gauge`, `i_hash` | `neutral` `#dbdee1` | `a_status_info` | — |
| Purge / Clear | `a_trash` | `i_trash`, `i_hash` | `danger` `#f23f43` | `a_status_offline` | — |
| Admin | `a_hammer` | `i_hammer`, `i_key` | `purple` `#c084fc` | `a_status_online` | `i_settings` (Quản lý) |

## 4. Cộng đồng & Sự kiện

| Ngữ cảnh | Hero (`a_*`) | Tĩnh (`i_*`) | Màu token | `e_*` tuỳ chọn (0–1) | Nút gợi ý |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Welcome | `a_sparkles` | `i_users`, `i_home`, `i_calendar` | `gold` `#f0b232` | `e_party_popper`, `e_warm_smile` | `a_user_heart` (Gửi lời chào), `i_book` (Quy tắc) |
| Announce / Release | `a_speakerphone` | `i_news`, `i_pin`, `i_calendar_event` | `pink` `#eb459e` | — | `i_bell` (Theo dõi) |
| Giveaway | `a_gift` | `i_gift`, `i_trophy`, `i_clock` | `gold` `#f0b232` | `e_confetti_ball` | `a_gift` (Tham gia), `i_users` (Danh sách) |
| Poll | `a_target` | `i_chart_bar`, `i_checkbox`, `i_clock` | `apricot` `#fb923c` | `e_thinking_face` | `i_checkbox` (Lựa chọn 1–4), `i_lock` (Đóng) |
| Event / Party | `a_confetti` | `i_calendar_event`, `i_flag` | `gold` `#f0b232` | `e_partying_face` | `i_calendar_check` (Đăng ký) |
| Birthday | `a_cake` | `i_gift`, `i_heart` | `gold` `#f0b232` | `e_party_popper` | `i_message_heart` (Chúc mừng) |
| Goodbye | `i_door` *(tĩnh)* | `i_logout`, `i_calendar` | `apricot` `#fb923c` | — | — |

## 5. Hỗ trợ & Xác thực

| Ngữ cảnh | Hero (`a_*`) | Tĩnh (`i_*`) | Màu token | Status dot | Nút gợi ý |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Ticket Panel | `a_ticket` | `i_inbox`, `i_message_plus` | `brand` `#5865f2` | `a_status_online` | `i_inbox` (Mở phiếu), `i_book` (Quy định) |
| Support Room | `a_mail` | `i_user`, `i_clipboard_list`, `i_tag` | `brand` `#5865f2` | `a_status_idle` | `i_check` (Nhận phiếu), `i_lock` (Đóng phiếu) |
| Feedback | `a_message_dots` | `i_message_report`, `i_edit`, `i_star` | `brand` `#5865f2` | `a_status_info` | `i_check` (Duyệt), `i_x` (Từ chối) |
| Verify | `a_shield_check` | `i_fingerprint`, `i_shield`, `i_id` | `success` `#2dc770` | `a_status_online` | `i_check` (Xác minh) |
| Verified / Profile | `a_rosette_discount_check` / `a_id_badge` | `i_license`, `i_user`, `i_id` | `success` / `neutral` | `a_status_online` | `i_photo` (Ảnh đại diện) |

## 6. Kinh tế, Media & Cấp độ

| Ngữ cảnh | Hero (`a_*`) | Tĩnh (`i_*`) | Màu token | Status dot | Nút gợi ý |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Payment | `a_receipt` | `i_credit_card`, `i_currency_dollar`, `i_qrcode` | `gold` `#f0b232` | `a_status_online` | `i_receipt` (Xem biên lai) |
| Wallet | `a_wallet` | `i_coins`, `i_cash_banknote`, `i_pig_money` | `gold` `#f0b232` | `a_status_online` | `i_exchange` (Chuyển tiền), `i_history` (Sao kê) |
| Shop / Reward | `a_coins` | `i_moneybag`, `i_shopping_bag`, `i_shopping_cart` | `gold` `#f0b232` | `a_status_online` | `a_coin` (Nhận thưởng), `i_shopping_cart` (Cửa hàng) |
| Music Player | `a_music` | `i_playlist`, `i_volume`, `i_radio` | `pink` `#eb459e` | `a_status_live` | `i_arrow_left` (Trước), `i_circle_pause` (Tạm dừng), `i_arrow_right` (Tiếp), `i_circle_stop` (Dừng) |
| Vinyl / Radio | `a_disc` / `a_vinyl` | `i_headphones`, `i_microphone`, `i_repeat`, `i_arrows_shuffle` | `sky` `#38bdf8` | `a_status_live` | `i_repeat` (Lặp lại), `i_arrows_shuffle` (Trộn bài) |
| Rank & Level | `a_trophy` | `i_podium`, `i_chart_bar`, `i_star` | `gold` `#f0b232` | `a_status_online` | `i_podium` (Bảng xếp hạng), `i_wallet` (Hồ sơ ví) |
| Achievement | `a_crown` / `a_medal` | `i_badge`, `i_diamond`, `i_award`, `i_certificate` | `gold` `#f0b232` | `a_status_online` | `i_certificate` (Chứng nhận) |

## 7. Hạ tầng, Developer & Điều hướng

| Ngữ cảnh | Hero (`a_*`) | Tĩnh (`i_*`) | Màu token | Status dot | Nút gợi ý |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Server / Health | `a_server` | `i_cpu`, `i_dashboard`, `i_building`, `i_users` | `sky` `#38bdf8` | `a_status_online` | `a_refresh` (Làm mới), `i_chart_line` (Chi tiết) |
| Database | `a_database` | `i_database_cog`, `i_table`, `i_archive` | `teal` `#2dd4bf` | `a_status_online` | `a_database` (Đồng bộ) |
| Terminal / API | `a_terminal` | `i_code`, `i_api`, `i_webhook` | `teal` `#2dd4bf` | `a_status_info` | `i_clipboard` (Sao chép) |
| Deploy / Release | `a_rocket` | `i_versions`, `i_git_commit`, `i_package`, `i_news` | `apricot` `#fb923c` | `a_status_online` | `i_news` (Changelog) |
| Stats | `i_chart_line` *(tĩnh)* | `i_chart_bar`, `i_chart_pie`, `i_dashboard` | `success` `#23a55a` | `a_status_online` | `i_filter` (Lọc), `i_download` (Xuất) |
| Navigation | `a_arrow_left`/`right` | `i_chevrons_left`, `i_chevron_left`, `i_chevron_right`, `i_chevrons_right`, `i_download`, `i_upload`, `i_globe` | `lavender` `#949cf7` | — | Tối đa 1 nút `a_*` mỗi hàng |
