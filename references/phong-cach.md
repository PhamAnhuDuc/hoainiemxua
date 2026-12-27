# Phong cách hình của gói kiep

- **Nét:** viền nâu mực `#2b1a15`, dày 4–5 ở cỡ thường, nét phụ mảnh hơn một nửa. Không viền đen tuyền.
- **Người:** đầu to, thân gọn, mặt bẹt có má hồng, mắt nâu có chấm sáng; vải có dệt, có nếp, có miếng vá; viền sáng theo hướng nguồn sáng.
- **Màu:** đất, gỗ, chàm, nâu non; đỏ chỉ dùng cho vật quan trọng, dấu và khăn. Đêm xanh chàm + đèn vàng. Chiều cam tím. Hồi tưởng (`nho: 1`) phủ sương vàng nhạt.
- **Ánh sáng:** mỗi cảnh một nguồn chính (cửa sổ, đèn dầu, bếp, trăng). Trong nhà ban ngày có tia nắng qua cửa.
- **Bối cảnh:** ≥ 15 món đồ, ≥ 3 góc khác bố cục, có lớp gần – giữa – xa.
- **Đồ hoạ:** giấy dó, mực, dấu son; đặt trên mặt gỗ. Nền giấy trống ≤ 8% thời lượng.
- **Chữ:** phụ đề trắng viền tối, 1–2 dòng, sát đáy; năm và số viết bằng chữ số. Bong bóng thoại ≤ 8 chữ.
- **Nhịp:** trung bình 5–7 giây một cảnh (bản ngắn 4,5–6). Máy chỉ trôi chậm; rung chỉ khi có va chạm thật.
- **Chuyển cảnh theo nghĩa:** cắt thẳng là chính, `fade` cho trí nhớ, `dip` cho chương.
- **Tránh:** hiệu ứng chớp, lửa bay, chữ nhảy; hai người đứng yên nói; mặt cười ở đoạn buồn (`nguong` có nụ cười, dùng cho lúc bối rối vui).

---

## Lớp điện ảnh (`packs/kiep/dienanh.js`)
Bật sẵn cho mọi cảnh, gọi tự động trong `may.js` sau khi phủ sáng và trước khi tối viền.
- **Sương theo chiều sâu**: dải mờ trôi ở đường chân trời, tách lớp gần – xa.
- **Nở sáng**: chỉ nở ở vùng chói (đèn, mặt nước, tuyết), không làm bệt cả khung.
- **Bụi sáng**: hạt lơ lửng sáng lên khi gần nguồn sáng.
- **Màu phim**: bóng ngả lam, sáng ngả hổ phách; đổi theo giờ.
- Tắt hoặc chỉnh từng cảnh: `dienanh: 0` hoặc `dienanh: { suong, bui, no, mau, am }`.
- Gọi thêm trong cảnh: `luongSang()` (tia nắng xiên), `bienMay()` (biển mây — đặt trong `dong`, không đặt trong `dongXa` vì nền sàn vẽ sau sẽ che mất), `mepMo()` (mờ mép tiền cảnh).

## Lớp chuyển động (`packs/kiep/chuyendong.js`)
Để hoạt ảnh không khựng. Mọi đoạn chuyển đều phải có vào – ra chậm.
- `E.vaora` `E.muot2` `E.nay` `E.danhoi` `E.bat` `E.giat` — chọn bằng tên hoặc truyền thẳng hàm.
- `noiThe(a, b, k, t, es)` — tròn mượt hai tư thế; `themTheNoi(ten, a, b, {chuky, giu, es})` — đăng ký tư thế tự chạy A → B → A; `chuoiThe([[the, dài], …], t)` — chạy qua nhiều tư thế.
- `nhipTho()` `lacMem()` `troi()` `quanTinh()` `rungTat()` — dao động tự nhiên cho thở, tóc, vạt áo, tua vải.
- `troiMay()` `rungKhung()` `daMay()` — máy trôi rất chậm, rung chỉ khi va chạm thật, đẩy máy có easing.
- `veMo()` `vetCong()` — vệt mờ cho đòn đánh nhanh và cho đường vung vũ khí.
- Tư thế mẫu dùng lớp này: `rutkiemmuot` `chaplaymuot` `vungchuongmuot` `nguoclenmuot` `thodeu`.

## Lớp hiệu ứng võ công (`packs/kiep/vocong.js`)
Gọi được ở ba chỗ: trong cảnh `vat(g, 'hieuung', x, z, { loai, cao })`, trong tư thế qua `vatTren` / `vatSau`, trong thế đôi qua `giua` (phải là **hàm**, không phải object).
- **Kim Dung**: `kiemKhi` `kiemQuang` `chuongLuc` `hoThe` `diemHuyet` `vetKhinhCong` `vetToc` `truyenLuc` `hutKhi` `giangLong` `chiKhi` `hapTinh` `kiemTran` `amKhiBay` `vaCham` `nutDat` `tungBui` `vaiRach` `vetMau`.
- **Tây Du**: `haoQuang` `canDauVan` `luaTamMuoi` `bienHoa` `thanThong` `buaNo` `yeuKhi` `tiaSet`.
- **Quy tắc đọc được trên nền sáng**: thân hiệu ứng vẽ bằng **màu đặc có viền**, chỉ lớp quầng ngoài mới dùng chế độ hoà sáng. Vẽ cả hiệu ứng bằng `screen` sẽ trắng xoá trên nền giấy hoặc nền tuyết.
- **Liều lượng**: mỗi cảnh một hiệu ứng chính. Chớp sáng ≤ 0,2 giây. Không chồng ba lớp phát sáng lên cùng một chỗ.

## Lớp "chất điện ảnh": hai thứ chủ kênh đã bỏ
`packs/kiep/them.js` cuối file đặt `DIENANH.suong = 0` và `DIENANH.no = 0`. **Đừng bật lại.**
- `suong` vẽ một dải trắng vắt ngang khung ở đường chân trời, làm nhoè bia đá, mái nhà và cả hàng
  người đứng phía sau.
- `no` (nở sáng, bloom) làm mềm cả khung, nhìn như ảnh bị lấy nét hụt.
Giữ `mau` (màu phim) và `bui` (bụi sáng) vì chúng không gây mờ.

Cùng lý do đó, **chuyển cảnh `fade` gần như không dùng**. `fade` vẽ cảnh trước đè lên cảnh mới với
độ mờ giảm dần, nên trong lúc chuyển người thành trong suốt và cờ xuyên qua người. Dùng `dip` —
phủ đen rồi tan, sạch, không bóng ma. `fade` chỉ để được ở cảnh đầu tiên, nơi không có cảnh trước.
