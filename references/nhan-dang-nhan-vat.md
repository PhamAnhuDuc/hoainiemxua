# Dựng nhân vật để khán giả nhận ra

Người xem bấm vào một tập về Lệnh Hồ Xung thì phải **nhìn hình là biết đang xem Lệnh Hồ Xung**.
Nếu cả tập chỉ là những người vô danh giống nhau, đổi mỗi cái tên trên nhãn, thì không khác gì
một tập bất kỳ — xem được vài phút là bỏ.

Luật vàng số 4. Làm ở **Bước 4, trước khi lên cảnh**, không làm sau khi đã dựng.

## Bước 1 — Lập danh sách người có tên

Quét `02-VOICE` lấy mọi cái tên riêng chỉ người. Chia hai loại:

- **Vai chính và vai có mặt nhiều lần** (thường 6–14 người một tập): bắt buộc dựng riêng.
- **Người chỉ nhắc một câu rồi thôi**: dùng vai chung cũng được, nhưng nếu họ có một nét ai cũng
  biết (ông vua mù, gã hề một mắt) thì vẫn nên thêm nét đó.

Đừng quên người **không** xuất hiện bằng hình nhưng được gọi tên nhiều lần — nếu lời đọc nhắc họ
tới ba lần trở lên thì khán giả chờ được thấy mặt.

## Bước 2 — Tra xem khán giả nhớ gì về người đó

Tra thật, đừng dựng từ trí nhớ. Nguồn, theo thứ tự nên tìm:

| Loại nhân vật | Tra ở đâu |
|---|---|
| Nhân vật truyện kiếm hiệp, tiên hiệp | truyện tranh chuyển thể, phim truyền hình nhiều bản, bìa sách các lần tái bản, tranh của hoạ sĩ minh hoạ gắn với bộ đó |
| Nhân vật phim | ảnh tạo hình chính thức, poster, mô tả trang phục trong bài báo về phim |
| Người có thật trong sử Việt | tranh thờ, tượng trong đền, tranh dân gian, mô tả trong chính sử, hiện vật khảo cổ cùng thời |
| Nhân vật cổ tích | tranh minh hoạ sách giáo khoa và sách thiếu nhi, tranh Đông Hồ, phim hoạt hình Việt |

Câu hỏi phải trả lời được: **nếu vẽ bóng đen của người này, cái gì làm người xem đoán ra?**

## Bước 3 — Chắt ra 3–5 nét đặc thù

Chọn nét **nhìn thấy được ở cỡ nhỏ**, vì trên điện thoại nhân vật chỉ cao vài trăm điểm ảnh.
Mỗi nhân vật nên có ít nhất một nét thuộc nhóm "thấy ngay từ xa".

- **Thấy ngay từ xa:** màu áo riêng, dáng áo, vật luôn mang theo (hồ lô rượu, cây đàn, cây phất
  trần), binh khí riêng, dáng người (lùn mập, cao gầy, gù).
- **Thấy ở cỡ vừa:** kiểu tóc và mũ, râu, tư thế quen (chắp tay sau lưng, khoanh tay, ngồi xổm).
- **Thấy khi cận mặt:** sẹo, nốt ruồi, mù một mắt, lông mày, nét mặt thường trực (cười nhạo,
  lạnh lùng, hiền).

Ba điều cấm:
1. **Không chép nguyên một khung tranh, một khuôn mặt diễn viên, hay tạo hình riêng của một hãng.**
   Lấy nét đặc trưng đã thành quy ước chung (Quan Vũ mặt đỏ râu dài, Tôn Ngộ Không mặc giáp vàng
   cầm gậy) thì được; vẽ lại đúng tạo hình độc quyền của một bản phim hay một bộ truyện tranh thì
   không.
2. **Không để hai nhân vật trùng tổ hợp khuôn mặt.** Mỗi vai phải khai `mat` + `kmat` + `kmay`
   khác nhau. Xem mục 12 của `KHO-HINH.md`.
3. **Không gán nét mà nguồn không có** chỉ vì cho đẹp. Thiếu nguồn thì ghi "dựng cho truyện".

## Bước 4 — Vẽ thành vai riêng

Khai bằng `themVai` trong `packs/kiep/them.js`, tên ngắn không dấu, đặt theo nhân vật chứ không
theo chức danh. Tối thiểu hai bộ đồ (`thuong` và một bộ cho cảnh trang trọng hoặc cảnh chiến).

```js
themVai('xung', { nhom: 'vohiep', nhan: 'Lệnh Hồ Xung', nuoc: 'Trung Quốc, giang hồ', tuoi: 23,
  mat: 'dai', kmat: 'xech', kmay: 'thang', mui: 'thang', kmieng: 'rong',   // to hop rieng
  toc: { sau: 'buidinh', truoc: 'chainguoc' }, tuthe: 'uongho',            // tu the quen
  bo: { thuong: { ao: { … }, … }, … } });
```

Vật riêng của nhân vật (cây đàn, hồ lô, cái quạt) vẽ bằng `themVat` rồi cho họ cầm, hoặc đặt
`tuthe` mặc định là tư thế cầm vật đó.

Nhân vật đổi hẳn hình dạng giữa tập (trẻ → già, lành lặn → mù, người thường → sau khi luyện công)
thì khai thêm bộ hoặc thêm vai thứ hai, đừng cố nhét vào một vai.

## Bước 5 — Kiểm trước khi lên cảnh

- Vẽ cả dàn nhân vật cạnh nhau: `node tools/xem.mjs <ds.json> <ra.jpg> 4`, mỗi người một ô.
- **Thu ảnh xuống bề ngang 320 điểm ảnh.** Ở cỡ đó còn phân biệt được ai với ai thì đạt. Không
  phân biệt được nghĩa là nét đặc thù chưa đủ mạnh — thường vì ai cũng áo nâu áo xám.
- Khai hết vào `canVe` của `03-HINH`, ghi rõ `nguon` và `phongdoan` cho từng nhân vật.
- Lưu vào kho: `node tools/luu_kho.mjs --hinh "<03-HINH>.json"`.
- Báo người dùng: dựng riêng những ai, mỗi người lấy nét gì từ đâu, chỗ nào là phỏng đoán.

## Ghi vào tư liệu

Mỗi nhân vật dựng riêng phải có một dòng trong `tu-lieu-hinh.md`: tên, 3–5 nét đã lấy, nguồn của
từng nét, và phần nào là dựng cho truyện. Tập sau gặp lại nhân vật đó thì dùng lại, không vẽ mới.
