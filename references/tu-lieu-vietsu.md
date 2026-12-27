# Tư liệu bộ sử Việt trong kho hình

Ba bộ thời đại Việt Nam và một bộ cổ tích, dựng bằng code trong `kit/packs/kiep/`.
Mỗi bộ ghi rõ: cái gì có căn cứ khảo cổ / thư tịch, cái gì là **dựng** cho dễ đọc trên màn hình.

> Lưu ý khi viết mô tả video: đây là **hoạt hình minh hoạ**, không phải phục dựng khảo cổ.
> Nói rõ trong mô tả: "hình ảnh mang tính minh hoạ, trang phục và bối cảnh được dựng lại theo tư liệu phổ thông".

---

## 1. Thời An Dương Vương – Âu Lạc (TK III–II TCN)
File: `vietsu-aulac.js`

### Có căn cứ
| Thứ | Căn cứ |
|---|---|
| Trống đồng Đông Sơn, hoa văn vòng tròn tiếp tuyến, hình chim Lạc | Trống Ngọc Lũ, Hoàng Hạ |
| Mũi tên đồng ba cạnh | Hàng vạn mũi tên đồng đào ở Cầu Vực, Cổ Loa |
| Khuôn đúc mũi tên bằng đá / đất nung | Khuôn đúc tìm trong lòng đất Cổ Loa |
| Thành Cổ Loa đắp đất, ba vòng xoáy ốc, có hào | Di tích Cổ Loa, Đông Anh |
| Nhà sàn mái cong hình thuyền | Hoa văn nhà trên trống đồng |
| Rìu xéo, lưỡi cày đồng, dao găm đồng | Hiện vật Đông Sơn |
| Mũ lông chim, khố, mình trần, chân đất | Hình người trên trống đồng |

### Là dựng
- **Nỏ Liên Châu**: sách chỉ chép "nỏ thần bắn một phát nhiều mũi". Hình dáng cánh nỏ, lẫy, hộp tên trong kho là **phác theo nỏ gỗ truyền thống**, không có hiện vật nguyên vẹn.
- **Vương miện đồng** của An Dương Vương: không có hiện vật. Dựng từ hoa văn trống đồng.
- **Rùa thần, lông ngỗng**: chi tiết truyền thuyết, vẽ theo tranh truyện.
- Màu áo: Đông Sơn không để lại vải. Dùng tông nâu đất, chàm, đỏ thổ hoàng.

### Bối cảnh (5 × góc máy)
`coloa` · `dienaulac` · `xuongduc` · `biencungduong` · `langaulac`

### Vai
`anduongvuong` `mychau` `trongthuy` `caolo` `linhaulac` `thoducdong`

---

## 2. Thời Trần – thế kỷ XIII
File: `vietsu-tran.js`

### Có căn cứ
| Thứ | Căn cứ |
|---|---|
| Cọc gỗ bịt sắt Bạch Đằng | Bãi cọc Yên Giang, Đồng Vạn Muối, Cao Quỳ |
| Thuyền chiến mũi cong, chèo tay, một buồm | Hình thuyền trên gốm Trần, mô tả trong *An Nam chí lược* |
| Giáp lá (lamellar) ghép bản nhỏ bằng dây | Tượng võ sĩ, phù điêu thời Trần |
| Mũ đâu mâu có cánh chuồn xuôi | Tượng quan hầu chùa Thái Lạc, lăng Trần |
| Khăn xếp, áo giao lĩnh vạt chéo | Tranh tượng Phật giáo Trần |
| Thích chữ 殺韃 (Sát Thát) lên cánh tay | *Đại Việt sử ký toàn thư* |
| Thẻ bài Diên Hồng, hội nghị bô lão | *Toàn thư*, 1284 |
| Hịch tướng sĩ | Nguyên văn còn truyền |

### Là dựng
- **Cờ hiệu chữ 陳**: thời Trần chưa có quy chuẩn cờ ghi chép lại. Cờ soái vuông viền răng cưa, năm tua ngũ sắc là **dựng** theo lệ cờ trận Á Đông, để người xem nhận ra phe.
- **Đội hình**: hàng giáo, tường khiên, hàng cung dựng theo lẽ thường của bộ binh, không theo một sơ đồ sử chép.
- **Màu**: Trần chuộng nâu sồng, chàm, đỏ son. Quân Nguyên để lam và xám sắt cho tách phe.
- **Không dùng**: áo giáp vảy cá kiểu Minh, mũ chóp nhọn kiểu Thanh, cờ đuôi nheo dài kiểu phim Hoa ngữ.

### Bối cảnh (5 × góc máy)
`bachdang` (toan trung can song thap coc) · `dienhong` · `doanhtran` · `bocamcoc` · `yentu`

### Vai
`vuatran` `tuongtran` `linhtran` `bolaodienhong` `thuyquantran` `linhnguyen` `tuongnguyen` `thiendugia`

### Cờ hiệu & đội hình
`cosoaitran` `colenh` `hanggiao` `hangkhientran` `doicung` `doithuyen`

### Hiệu ứng trận sông
`khoiThuyen` `luaThuyen` `songDanh` `tenRoiNuoc` — hoặc gọi chung qua `vat(g,'tranSong',…,{loai})`.
`matSong(g, t, w, h, {c1, c2})` vẽ mặt sông động.

---

## 3. Thời Lê – Lam Sơn và quân Minh (1418–1428)
File: `vietsu-le.js`

### Có căn cứ
| Thứ | Căn cứ |
|---|---|
| Bình Ngô đại cáo, Nguyễn Trãi soạn | Nguyên văn |
| Ải Chi Lăng, núi đá vôi dựng đứng | Địa hình Lạng Sơn |
| Hoả pháo, súng thần cơ quân Minh | *Minh sử*, hiện vật |
| Thuyền nan, thuyền độc mộc | Dân dụng Bắc Bộ |
| Mũ xung thiên, áo bào vua Lê | Tượng, tranh thờ Lam Kinh |
| Nón chóp lá nghĩa quân | Nón dân gian |
| Bia Vĩnh Lăng Lam Kinh | Hiện vật |
| Rùa vàng trả gươm hồ Lục Thuỷ | Truyền thuyết, *Lam Sơn thực lục* |

### Là dựng
- **Gươm Thuận Thiên**: không có hiện vật. Dựng dáng kiếm thẳng một lưỡi, chuôi quấn dây, hào quang vàng khi hiện phép.
- **Cờ 黎 vàng / 明 lam**: chọn màu để tách phe, không phải quy chế cờ sử chép.
- **Tháp Rùa** trong cảnh `hoguom` là mốc nhận ra hồ cho người xem; tháp thực xây 1886, **sau** thời Lê. Chỉ dùng ở cảnh mang tính biểu tượng, không dùng ở cảnh kể chuyện năm 1428.
- Giáp quân Minh để lam xám có yếm vuông; **không** dùng mũ chóp lông kiểu Thanh.

### Bối cảnh (5 × góc máy)
`lamson` · `chilang` · `dongquan` · `hoguom` · `lamkinh`

### Vai
`leloi` `nguyentrai` `nghiaquan` `nunghiaquan` `tuongminh` `linhminh` `quanvanle` `danphu`

### Đồ hoạ
`bandochilang` `binhngodaicao`

---

## 4. Cổ tích Việt
File: `cotich.js`

Không có căn cứ sử — đây là **truyện dân gian**, hình vẽ bám theo tranh truyện cổ tích Việt Nam quen thuộc
(áo cánh nâu, búi tóc có đuôi, tóc trái đào, khăn mỏ quạ, khăn buộc trán).

### Bối cảnh (5 × góc máy)
`rungcotich` · `leugocda` · `daohoang` · `aolang` · `nuitanvien`

### Vai
`thachsanh` `lythong` `maiantiem` `vantiem` `betraidao` `cotam` `cocam` `sontinh` `thuytinh` `tieuphugia`

### Đồ vật nhận diện
`riu` `gocay` `duahau` (tròn / bổ / miếng) `ganhcui` `dontre` `caytretramdot` `hainguoi` `yemdao` `hudat` `xuongca` `thuyenmui` `nuicao` `nuocdang`

### Con vật
`quakhoang` (con quạ) · `cabong` · `chimvang`

### Tư thế riêng
`vacriu` `bonriu` `canmieng` `omdua` `gieohat` `chomsay` `vongcay` `ganhdon` `chithang` `danbau`

### Thế đôi
`duhen` (Lý Thông dụ Thạch Sanh) · `chiadua` · `chongnuoc` (Sơn Tinh – Thuỷ Tinh)

---

## 5. Quy ước chung cho cả bốn bộ
- **Không dùng tên riêng trong tác phẩm** làm khoá: vai đặt theo chức phận (`tuongtran`, `nghiaquan`), trừ nhân vật lịch sử có thật và nhân vật cổ tích đã thuộc về dân gian.
- **Đất và đá** dùng `datDap()` / `daTang()` (trong `vietsu-aulac.js`), **không** dùng `tuongDat` / `tuongDa` vì hai cái đó vẽ ra mạch gạch.
- **Mặt nước**: `matSong()` cho sông chảy, `matNuoc()` cho ao hồ tĩnh, `nuocdang` cho nước dâng.
- **Hiệu ứng** phải vẽ thân bằng màu đặc, chỉ hào quang ngoài mới dùng `screen` — nếu không sẽ biến mất trên nền sáng.
- **Biển mây / lớp trôi** đặt trong `dong`, không đặt trong `dongXa`.

## Bốn bối cảnh thời Trần dựng riêng (thay bản mang dáng thời Nguyễn)

Kho vốn có `congthanh`, `kecho`, `thuongcang`, `langvua` — đều là kiến trúc Việt nhưng theo dáng
thời Nguyễn (`congthanh` chính là Ngọ Môn Huế, dựng năm 1833). Dùng cho tập nhà Trần thì sai niên đại
sáu thế kỷ. Bốn bối cảnh dưới đây dựng riêng cho thế kỷ XIII; bốn cái cũ giữ nguyên cho các thời sau.

| Mới | Thay cho | Nơi có thật |
|---|---|---|
| `congthanhtran` | `congthanh` | Cửa Đại Hưng, La Thành – Thăng Long |
| `kechotran` | `kecho` | Phường phố Kẻ Chợ, ven sông Tô Lịch |
| `bencangtran` | `thuongcang` | Trang Vân Đồn, vịnh Bái Tử Long |
| `langtran` | `langvua` | Khu lăng mộ nhà Trần ở An Sinh, Đông Triều |

**Có căn cứ**

| Chi tiết | Căn cứ |
|---|---|
| Lá đề trên bờ nóc, trong lòng chạm vân cuốn | Ngói và vật liệu trang trí Lý – Trần khai quật ở Hoàng thành Thăng Long |
| Chân tảng đá chạm cánh sen đỡ cột | Chân tảng Lý – Trần, Hoàng thành Thăng Long |
| Ngói mũi hài, mái thấp, đầu đao hất nhẹ | Khác hẳn ngói ống men vàng và đao cong gắt thời Nguyễn |
| Tường thành lõi đất đắp, mặt ngoài bọc gạch mộc | La Thành Thăng Long |
| Cửa Đại Hưng (大興) là cửa nam kinh thành | *Đại Việt sử ký toàn thư* |
| Vân Đồn lập năm 1149, thời Trần là cảng ngoại thương lớn nhất | *Đại Việt sử ký toàn thư* |
| Gốm hoa nâu Thiên Trường là hàng gốm đặc trưng thời Trần | Gốm Trần trong các sưu tập bảo tàng |
| Tượng thú đá (trâu, chó, ngựa) đặt dọc đường thần đạo | Tượng đá còn lại ở khu lăng An Sinh, Đông Triều |

**Là dựng** — bố cục cụ thể từng cảnh, số gian nhà phường, vị trí kho hàng trên cọc ở Vân Đồn,
hình dáng thuyền mành buồm nan, cách xếp tượng thú ba đôi. Dựng theo tinh thần tư liệu, không phải
phục dựng khảo cổ. Mô tả video nên nói rõ hình ảnh chỉ mang tính minh hoạ.

**Cố ý không dùng**: cột sơn son thiếp vàng, ngói men vàng hoặc xanh, lưỡng long chầu nguyệt gắn sứ
trên bờ nóc, bình phong cuốn thư, bi đình che bia, cổng tam quan sơn đỏ — đều là nét thời Nguyễn.
