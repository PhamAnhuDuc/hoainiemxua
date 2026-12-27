# lam-video-kiep

Skill cho Claude Code: dựng trọn gói video YouTube tiếng Việt ngách **"Nếu bạn sinh ra là…"**
bằng code, chạy trên CPU, không dùng ảnh AI trong video (chỉ thumbnail).

Hoạt hình 2D viền nâu, người đầu to có chất vải và ánh sáng. Từ một kịch bản chữ và một file
giọng đọc, skill tự lên cảnh, rải chuyển động máy, rà soát khớp lời–hình, dựng, trộn âm
−14 LUFS, rồi tự kiểm trước khi xuất.

## Có sẵn những gì

- **Gần 70 vai** đúng triều đại, **gần 80 bối cảnh** nhiều góc máy, **68 tư thế**, 15 thế đôi,
  14 cận bàn tay, 24 cận đồ vật ba trạng thái, bản đồ, gia phả, sách sử.
- Bốn bộ cổ trang: **võ hiệp kiểu Kim Dung**, **Tây Du Ký**, **sử Việt** (Âu Lạc, Trần, Lê),
  **cổ tích Việt**; cộng một bộ quân đội dùng chung mọi thời đại.
- Kho hình mở rộng tích luỹ qua từng tập, có ảnh nhỏ để chọn: `references/KHO-MO-RONG.md`.
- Ba bộ tự kiểm chạy trước khi xuất: khớp lời–hình, lỗi hình, khung trống.

## Cài

Chép cả thư mục này vào dự án của bạn:

```
<dự án>/.claude/skills/lam-video-kiep/
```

Rồi làm theo `references/cai-dat.md`: chép `kit/` thành `h2-2d-studio/`, chạy `npm install`,
`python tools/doctor.py`, `python audio/build_audio.py`.

Gọi bằng `/lam-video-kiep` trong Claude Code.

## Đọc gì trước

| File | Khi nào |
|---|---|
| `SKILL.md` | quy trình đầy đủ, 8 luật vàng |
| `references/mau-canh.md` | trước khi lên cảnh |
| `references/nhan-dang-nhan-vat.md` | trước khi lên cảnh, nếu truyện có nhân vật có tên |
| `references/phong-cach.md` | trước khi vẽ thêm hình |
| `references/kiem-tra.md` | khi bộ tự kiểm báo lỗi |
| `references/tu-lieu-*.md` | nguồn của từng bộ đồ, từng bối cảnh, chỗ nào là phỏng đoán |

## Giấy tờ

Hình trong kho đều vẽ bằng code trong repo này. Phần nào có căn cứ khảo cổ, thư tịch hay nguyên
tác thì ghi nguồn; phần nào là dựng thì ghi rõ "dựng cho truyện" — xem các file `tu-lieu-*.md`.
