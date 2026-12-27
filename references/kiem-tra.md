# Tự kiểm và xuất

## Lệnh tự kiểm
```bash
node packs/kiep/kiem.mjs --project projects/<slug>                                   # trước khi xuất, dưới 1 phút
node packs/kiep/kiem.mjs --project projects/<slug> --video "projects/<slug>/out/<tên>.mp4"   # sau khi xuất
```
`LOI` phải sửa hết. `nhac` thì mở cảnh đó ra nhìn rồi quyết định.

| Báo | Sửa |
|---|---|
| chữ đè mặt / đè vật chính | đổi `ben: "trai"|"phai"`, `at`, hoặc rút chữ |
| chữ đè lên chữ | cho `het` ở chữ trước, hoặc lệch giờ hiện |
| người chồng nhau | tách `x` ≥ 180, hoặc lệch `z` |
| mặt bị cắt mép | dịch `x` theo tâm góc máy, hoặc đổi góc |
| chân trượt | bỏ `diHet` ép giờ, để người đi tự tính tốc độ |
| tay rời vật | đổi tư thế, hoặc chỉnh `o: {x, y}` của vật gần người hơn |
| mưa trong nhà | bỏ `tiet`, dùng `"am": "muadem"` |
| sai thời / sai vùng | đổi vật hoặc bối cảnh; bảng năm ở đầu `kiem.mjs` |
| khung chớp | xem `in` của cảnh, `rung`, đèn |
Bộ kiểm **không** nhìn được: đẹp hay xấu, biểu cảm hợp câu hay không, trang phục đúng vai hay không. Phải mở ảnh tổng hợp ra xem.

## Danh sách nhìn bằng mắt
- [ ] Hình khớp câu đọc; mặt đúng cảm xúc; vật xuyên phim đúng trạng thái (mới, cũ, vỡ).
- [ ] "Bạn" nhận ra được ở mọi tuổi (nốt ruồi, khăn).
- [ ] Các chi tiết cài nhìn thấy được, không bị phụ đề che.
- [ ] Cảnh đêm vẫn thấy mặt. Đêm ngoài trời thì cho người đi thêm `"duoc": 1`.
- [ ] Trẻ em luôn mặc áo quần, màu vải khác hẳn màu da (kiểm cả dưới ánh lửa).
- [ ] Chữ tiếng Việt đủ dấu, số viết bằng chữ số.
- [ ] Bản đồ có Hoàng Sa, Trường Sa khi thấy Biển Đông rộng.

## Xuất
- Ảnh tổng hợp `--sheet --scale 0.4 --at 0.62 [--ids s010,s011]` · khung lẻ `--stills 12.5,40` · xem trước `--from 0 --to 60 --scale 0.5`.
- Bản cuối, một lệnh nền:
  ```bash
  mkdir -p projects/<slug>/build && nohup node render.mjs --project projects/<slug> --mix > projects/<slug>/build/render.log 2>&1 &
  ```
  Khung treo tự làm lại tối đa 3 lần; hỏng hẳn thì cuối log có `LOI RENDER`. Được giảm `--workers 2` hoặc `1` khi xuất lại; trong Studio không tự tăng `--workers`.
- Chỉ trộn lại âm: `python tools/mix.py --project projects/<slug>`.
- Tốc độ đo thật: xem README.

## Lỗi thường gặp
- `LOI: khong thay "..."`: cụm `cau` không khớp chữ trong file voice. Chép đúng chữ, bỏ dấu câu.
- `khong co file am`: chưa chạy `python audio/build_audio.py`.
- Chữ mất dấu: chạy lại `npm install`.
- Voice đổi: chạy lại `prep_voice.py` rồi `len_canh.py`.

## Hai báo động giả hay gặp ở bản cuối

Cả hai đều khiến người ta dựng lại cả tập vô ích. Đo trước, sửa sau.

### `soat_khung.py` báo mọi mối chuyển cảnh phủ đen

Bộ này lấy mẫu mỗi giây và bắt khung phẳng (biên = 0). Đỉnh của một mối `dip` là màu đen tuyệt đối,
cũng phẳng, nên nó không phân biệt được với khung trình duyệt vẽ hụt. Một tập 27 phút có khoảng 34
mối `dip` thì thường **8–10 mối bị báo**, và mỗi lần dựng lại nó báo những mối khác nhau tuỳ chỗ
lấy mẫu rơi vào đâu. Vì vậy **đừng chờ ra `Khong co khung trong`** — hãy đọc danh sách rồi đo.

Đo độ sáng từng khung, 1,6 giây trước đến 1,6 giây sau chỗ bị báo:
```bash
ffmpeg -v error -ss <T-1.6> -i "<video>" -t 3.2 \
  -vf "scale=64:36,signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=-" -f null -
```
- **Chuyển cảnh thật** — 7–12 khung tối (0,23–0,40 giây), độ sáng nhỏ nhất xuống **gần 0**
  (0,22–0,27) rồi sáng lại. Đối chiếu `story/shots.json`: giây đó trùng một cảnh có `in` là `dip`.
  Bỏ qua.
- **Khung thủng thật** — phẳng lì ở một mức xám **khoảng 6,6**, kéo dài **0,6 giây trở lên**, và
  **không** trùng mối chuyển cảnh nào. Dựng lại riêng khúc chứa nó bằng `--from/--to`.

Muốn nhìn tận mắt thì trích một dải khung rồi vén sáng lên:
```bash
ffmpeg -v error -y -ss <T-1.4> -i "<video>" -t 3.2 \
  -vf "fps=5,eq=brightness=0.35,scale=420:-1,tile=4x4" -update 1 soi.png
```
Khung thủng hiện ra là một mảng xám phẳng tuyệt đối giữa các khung có hình.

### `kiem.mjs --video` báo "khung chớp" khi máy lia nhanh

Bộ này so hai khung liền nhau ở cỡ 32×18. Máy lia ngang nhanh thì cả khung đổi, nên nó kêu dù
không có chớp nào. Trích tám khung quanh giây bị báo xem tận mắt trước khi sửa:
```bash
ffmpeg -v error -y -i "<video>" -ss <T-0.13> -frames:v 8 -vf "scale=640:-1,tile=4x2" -update 1 soi.png
```
Khung nào cũng vẽ đủ, không có khung trắng hay khung đen xen vào thì bỏ qua.

**Tua phải chính xác.** `-ss` đặt **trước** `-i` là tua nhanh tới khung khoá gần nhất, lệch vài giây.
Muốn đúng khung thì đặt `-ss` **sau** `-i`; chậm hơn (khoảng 40 giây cho một file 27 phút) nhưng đúng.
