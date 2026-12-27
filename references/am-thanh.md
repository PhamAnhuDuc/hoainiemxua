# Âm thanh của gói kiep

Tất cả tự tạo bằng code (`packs/kiep/audio.py`, chạy qua `python audio/build_audio.py`), không bản quyền. `tools/mix.py` trộn: voice khoảng −16 LUFS, tổng −14 LUFS, đỉnh dưới −1 dBTP.

## Nhạc (`nhac` trong 03-HINH, đổi ở đầu đoạn voice)
`kpke` kể, tò mò · `kpam` ấm · `kpbuon` buồn · `kpcang` căng · `kplang` gần như lặng · `kpket` gỡ ra, kết · `none` tắt. Đàn tranh, sáo, bầu, nhẹ. Đổi mỗi 30–90 giây, theo ý chuyện. **Câu lật: `none`** kèm `nghi` 1–2 giây.

## Nền âm (tự theo bối cảnh, bảng `nen` trong `packs/kiep/am.json`)
`deomua deodem runggia rungtre bensong biendem langngay langdem ruongdem nghiadia mieuhoang chua lua suoi muadem demtinh hangda trongnha trongnhadem cung choque pho chayloan lahien`. Đổi cho một cảnh: `"am": "muadem"` (trong nhà mà ngoài trời mưa thì dùng cách này, **không** đặt `tiet: mua` cho cảnh trong nhà), tắt: `"am": "none"`.

## Tiếng động (`kp_*`, tự theo tư thế, cận tay, cận vật, đồ hoạ)
Bước chân, vải, giấy, tre, đá, nước, cửa, lửa, chuông, trống, mõ, thú, tim đập, thở. Đặt tay ở `sfx` cho tiếng quan trọng: vật xuyên phim, tiếng doạ, cú rơi. Mức: việc nhỏ −14…−18, việc chính −8…−12, cú lớn −5…−7. Mỗi cảnh tối đa 2 tiếng nghe rõ cùng lúc.
Xem đủ tên: `ls audio/sfx | grep kp_`. Thiếu tiếng: thêm hàm vào `packs/kiep/audio.py`, chạy lại `python audio/build_audio.py`.

## Chỉnh trong `config.json`
`music.gainDb` −12 · `music.duck` 3 (nhạc tự hạ khi có lời) · `sfx.capDb` 3 (tiếng động không to hơn voice quá 3 dB) · `amb.gainDb` −5 so với nhạc.

## Kiểm
Nghe 5 chỗ: 15 giây đầu, lúc giao kèo, trước và sau câu lật, câu cụt lần cuối, 10 giây cuối. Lời luôn rõ hơn mọi thứ.
