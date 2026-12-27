# Mẫu cảnh và cách viết 03-HINH

## 1. Khung file
```json
{ "title": "Nếu Bạn Sinh Ra Là ...", "kiep": 1, "nam": 1888, "nuoc": "viet",
  "vai": { "ban": { "moc": "tram", "tuoi": 22 }, "me": { "tu": "nongphu", "tuoi": 34 }, "ong": { "tu": "dichthua", "tuoi": 54 } },
  "hien": { "một ngàn tám trăm tám mươi": "1880" },
  "nghi": { "57": 1.2 },
  "nhac": [ { "d": 1, "bed": "kpcang" }, { "d": 8, "bed": "kpke" }, { "d": 58, "bed": "none" } ],
  "canh": [ { "d": 1, "tpl": "canh", "canh": "deobien", "goc": "toan", "gio": "dem", "nguoi": [ ... ], "y": "Một chấm người chạy vào khung" } ] }
```
- `nam`: năm **muộn nhất** trong truyện, bộ kiểm dùng để bắt đồ sai thời. `nuoc`: `viet` hoặc `khac`.
- `vai`: tên gọi trong tập → vai trong kho. `moc` = người lớn lên qua các tuổi (`tram`, `linh`…), `tu` = một vai. Đổi được `tuoi, da, mat (xoan|tron|vuong|dai|gay), kmat, kmay, rau, tocC, boMac` (bộ đồ), `tt` (`va`, `bun`, `uot`…).
- Trong cảnh gọi `"vai": "me"` hoặc `{ "goi": "ban", "tuoi": 14, "boMac": "mua" }`.
- `d` = số đoạn voice. `cau` = cụm chữ trong đoạn mà cảnh bắt đầu (bỏ trống = đầu đoạn). Cảnh kéo tới cảnh kế tiếp.
- `at`, `het`, `diTu`, `kAt`, `tuLuc`, `denLuc` đều nhận **số giây trong cảnh** hoặc **cụm chữ** của lời đọc.
- `in`: `fade` (nhớ lại, qua nhiều năm), `dip` (sang chương), bỏ trống = cắt thẳng.
- `sfx`: `[["lucba", "Một Hai Ba", -6]]` = tên (bỏ `kp_`), lúc, độ to. `am`: đổi nền âm. `imtieng: 1`: không tự đặt tiếng.

## 2. `canh`: cảnh có người trong bối cảnh
`canh, goc, gio (sang|trua|chieu|dem), tiet (suong|mua|bao|tuyet), cu: 1 (nhiều năm sau, đổ nát), nho: 1 (màu hồi tưởng), may (yen|day|lui|trai|phai|len hoặc {"zoom":[1,1.2]}), theo: 0 (máy theo người thứ 0), rung`
`nguoi` là danh sách, mỗi phần tử một trong các dạng:
| Dạng | Ví dụ |
|---|---|
| Người đứng / làm việc | `{ "vai": "ban", "x": -120, "z": 430, "the": "quet", "bc": "met", "xoay": 0.5 }` |
| Người đi | `{ "vai": "ban", "tu": [-600, 430], "den": [200, 430], "kieu": "chay" }` (`diben` đi thường, `dicong` còng, `ganh`, `bungmam`, `xachnuoc`) |
| Cầm đuốc đi đêm | `"duoc": 1` thêm vào người: có bó đuốc trên tay, ánh sáng đi theo người. Cảnh đêm ngoài trời nên có đuốc hoặc đèn để thấy mặt |
| Đổi giữa cảnh | `"khi": [ { "at": "bạn dừng lại", "the": "camvat", "bc": "buon" } ]` |
| Thế đôi | `{ "doi": "om", "vai": "me", "voi": "ban", "x": 0, "z": 400, "k": [0,1], "kAt": 0.5, "bcB": "khocnen" }`; `cong, dattay, loidi` có thêm `tu, den` |
| Đám đông | `{ "dam": { "vai": ["nongdan","nongphu"], "n": 10, "x": [-700,700], "z": [600,900], "the": ["dung","chi"], "nhin": 0 } }` |
| Con vật / đồ vật | `{ "con": "ngua", "x": 300, "z": 700 }`, `{ "vat": "ruong", "x": -200, "z": 500 }` |

Toạ độ: `x` ngang (0 giữa, trái âm), `z` sâu (nhỏ = gần máy; người thường ở 380–520, xa 600–900), `y` cao (nằm trên phản: `y: 82`). `xoay` −1…1 quay mặt trái / phải. Người lớn cao 300. Tên chỗ đứng có sẵn ghi ở KHO-HINH (`"cho": "hien"`).
**Góc `trung`, `can`, `duong`, `cua` đặt máy lệch:** người phải đứng quanh `x` của góc đó. Bộ kiểm báo "mặt bị cắt mép" thì dịch `x`.

`chu` (chữ trên hình, tối đa 2 loại một cảnh):
`thoai` bong bóng `{ "k":"thoai","s":"Chậm thôi.","nguoi":1,"at":"Chậm thôi" }` (thế đôi: người thứ hai là `"0b"`) · `nhan` nhãn tên · `nam` dải mốc năm `{ "s":"1880","phu":"Tự Đức năm thứ 33" }` · `dem` bộ đếm `{ "tu":0,"den":1000,"s":"chuyến" }` · `dau` con dấu đỏ · `lon` chữ lớn.

## 3. `canmat`: cận mặt
`{ "tpl":"canmat", "vai":"me", "canh":"nhagian", "gio":"dem", "bc":"thuong_yeu", "khi":[{"at":"...", "bc":"khocnen"}], "chu":[...] }`. Hai người đối mặt: `"nguoi": [ {"vai":"ong","bc":"buon"}, {"vai":"ban","bc":"gian"} ]`. Miệng tự nhép khi người đó có bong bóng thoại.

## 4. `cantay`, `canvat`: cận bàn tay, cận đồ vật
`{ "tpl":"cantay", "can":"huong", "vai":"ong", "canh":"deobien" }`
`{ "tpl":"canvat", "vat":"luclac", "tt":"moi|cu|vo", "matban":"dat", "may":{"zoom":[1,1.2]} }`. Tham số riêng của vật để trong `"o"`: `"o":{"n":24}`. Đổi trạng thái giữa cảnh: `"khi":[{"at":"...","tt":"vo"}]`.

## 5. `dohoa`: đồ hoạ
| `kieu` | Tham số |
|---|---|
| `kiep` | `so, ten, nam, vai` (thẻ mở kiếp) |
| `bando` | `tam:[kinh,vĩ], rong (số độ), noi:[{ten, at, to}], duong:[...], tuyen:{vai}`. Bản đồ cả nước luôn có Hoàng Sa, Trường Sa |
| `sach` | `ten, phu, chu` (bìa sách sử + câu tóm ý; chỉ đặt trong ngoặc kép khi là nguyên văn) |
| `truc` | `muc:[{nam, chu, at, do}]` |
| `giapha` | `nguoi:[{vai, ten, phu, x, y, mat, at}], noi:[[0,1]]` |
| `vach` | `tu, den, chu` (vạch than trên vách) |
| `thu` | `chu, ky, trien` |
| `thatdung` | `that:[...], dung:[...], at:[...], nguon` |
| `hoi` | `hoi, a, b, atA, atB` |
Chữ phủ thêm trên đồ hoạ để ở `lop` (cùng dạng với `chu`).

## 6. Viết cảnh cho hay
- Mỗi cảnh trả lời: **ai đang làm gì với cái gì**. Đứng nói chuyện quá 2 cảnh liền thì cho làm việc.
- Trong cảnh 2–3 giây phải có một thay đổi. Cảnh 6 giây: đi vào → dừng → đổi mặt.
- Câu lật: cảnh trước là cận mặt người nói, câu lật là **vật hoặc nơi chốn, không người, không chữ, không nhạc**.
- Cảnh cuối lặp đúng `canh` + `goc` + `gio` của cảnh đầu.
- Vật xuyên phim ở cảnh cận trước, rồi ở toàn cảnh sau (và ngược lại) để nối thời.
