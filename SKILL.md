---
name: lam-video-kiep
description: Dựng video YouTube tiếng Việt ngách "Nếu bạn sinh ra là..." 100% bằng code, chỉ cần CPU, không ảnh AI trong video (chỉ thumbnail) - hoạt hình 2D viền nâu, người đầu to có chất vải và ánh sáng, một nhân vật lớn lên qua nhiều tuổi; gần 70 vai đúng triều đại, gần 80 bối cảnh nhiều góc máy (nhà trạm, đèo biển, cung Huế, làng Bắc Kỳ, chợ, đồn điền), 68 tư thế, 15 thế đôi ôm, cõng, dắt, 14 cận bàn tay, 24 cận đồ vật ba trạng thái, bản đồ, gia phả, sách sử, vách đếm; phụ đề, tự đặt SFX, nền âm, nhạc đàn dân tộc -14 LUFS; tự kiểm lỗi hình trước khi xuất. Dùng khi gọi /lam-video-kiep, nói "dựng video kiếp", "làm bản xem trước", "dựng bản cuối", "sửa cảnh s0xx", "chỉ trộn lại âm", "làm thumbnail kiếp".
---

# Dựng video "Nếu bạn sinh ra là…" (gói ngách kiep)

Nói chuyện bằng **tiếng Việt**, ngắn gọn, không dùng thuật ngữ lập trình.

**Tài nguyên**
- `kit/`: bộ dựng (`render.mjs`, `engine/`, `packs/kiep/`, `tools/`, `audio/`, `projects/kiep-mau/`).
- `references/KHO-HINH.md` + `references/kho-hinh/*.jpg`: **kho hình** có ảnh nhỏ (bối cảnh, vai, tư thế, thế đôi, biểu cảm, cận tay, cận vật, đồ vật, con vật) để người dùng chọn.
- `references/KHO-MO-RONG.md`: hình đã vẽ thêm qua các dự án trước. **Tìm ở đây trước khi vẽ mới.**
- `references/nhan-dang-nhan-vat.md`: **đọc trước khi lên cảnh** — cách tra nhân vật có tên trong truyện tranh và phim, chắt nét đặc thù, dựng thành vai riêng để khán giả nhận ra (Luật vàng 4).
- `references/mau-canh.md` (**đọc trước khi lên cảnh**), `phong-cach.md`, `am-thanh.md`, `kiem-tra.md`, `cai-dat.md`, `dung-bang-card.md`.
- `references/tu-lieu-hinh.md`, `tu-lieu-canh-1.md`, `tu-lieu-canh-2.md`: nguồn của từng bộ đồ, từng bối cảnh, chỗ nào phỏng đoán.
- `references/tu-lieu-vohiep.md`, `tu-lieu-taydu.md`: hai bộ cổ trang Trung Quốc thêm sau — **võ hiệp kiểu Kim Dung** (14 bối cảnh, 11 vai, binh khí, chiêu thức) và **Tây Du Ký** (8 bối cảnh, 10 vai, thần thông). Tạo hình Tây Du bám bản phim 1986; Đường Tăng dùng chung cấu trúc với vai `nhasu` có sẵn. Tên trong bộ Kim Dung đặt theo loại, không dùng tên riêng trong tác phẩm.
- `references/tu-lieu-vietsu.md`: ba bộ **sử Việt theo thời đại** — An Dương Vương / Âu Lạc, thời Trần (Bạch Đằng, Diên Hồng, quân Nguyên), thời Lê / Lam Sơn và quân Minh. Mỗi bộ 5 bối cảnh nhiều góc, 6–8 vai, cờ hiệu, đội hình, hiệu ứng trận. Tài liệu ghi rõ cái gì có căn cứ khảo cổ, cái gì là dựng.
- `references/tu-lieu-quandoi.md`: bộ **quân đội dùng chung** mọi thời đại — binh khí, voi chiến, ngựa chiến, 17 tư thế, 5 thế đôi, 11 hiệu ứng trận, khối đám đông. Triều đại quyết định bởi mũ, giáp, cờ chồng lên trên.
- `references/tu-lieu-cotich.md`: bộ **cổ tích Việt** — Thạch Sanh, Mai An Tiêm, Tấm Cám, Sơn Tinh – Thuỷ Tinh, cây tre trăm đốt.
- **Khuôn mặt**: 20 dáng mặt (6 dáng nét cổ thêm sau), mỗi vai một tổ hợp riêng, không vai nào trùng. Xem mục 12 của `KHO-HINH.md`.
- Ba lớp dùng chung cho mọi cảnh, cách gọi ghi ở cuối `phong-cach.md`: `dienanh.js` (sương sâu, nở sáng, màu phim), `chuyendong.js` (easing, nối mượt hai tư thế, nhịp thở, máy trôi, vệt mờ), `vocong.js` (26 hiệu ứng khí công và thần thông).
- Công cụ của pack: `packs/kiep/len_canh.py` (kế hoạch → cảnh + âm), `packs/kiep/kiem.mjs` (tự kiểm), `packs/kiep/kho.mjs` (cập nhật kho sau khi vẽ thêm).

## Luật vàng
1. **Giữ nguyên lời đọc.** Hình bám từng câu.
2. **Thiếu thì vẽ thêm, không thay bằng thứ gần giống, không để nền trơn.** Bối cảnh chưa có → ghép từ kho đồ vật thành bối cảnh mới (≥ 3 góc, ≥ 15 món) trong `packs/kiep/them.js`; vai, đồ vật, tư thế cũng vậy (cách khai ở đầu file đó). Tra nguồn trước khi vẽ, ghi vào `tu-lieu-hinh.md`, chạy `node packs/kiep/kho.mjs`, rồi **báo người dùng** đã vẽ thêm gì. Vẽ xong **bắt buộc lưu vào kho của skill** (mục "Mở rộng kho hình").
3. **Đúng sử:** trang phục, nhà, đồ vật đúng triều đại và vùng. Không lẫn đồ Minh, Thanh, Nhật vào cảnh Việt.
4. **Nhân vật có tên thì phải nhận ra được.** Mỗi người được gọi tên trong lời đọc — nhân vật
   truyện, nhân vật phim, người có thật trong sử — đều phải dựng riêng, **không dùng vai chung**
   (`quan`, `chuongmon`, `detu`, `nongdan`…) rồi đổi mỗi cái tên trên nhãn. Trình tự bắt buộc, làm
   ở **Bước 4 trước khi lên cảnh**, chi tiết ở `references/nhan-dang-nhan-vat.md`:
   **tra** người đó trong truyện tranh, phim điện ảnh, phim truyền hình, tranh minh hoạ, tượng,
   tranh thờ — tìm cái khán giả nhớ về họ → **chắt** ra 3–5 nét đặc thù (màu áo, kiểu tóc, binh
   khí, vật luôn cầm, tật, tư thế quen) → **vẽ** thành một vai riêng trong `packs/kiep/them.js`,
   bằng nét của kênh, rồi lưu vào kho. Khán giả phải nhìn hình là biết đang xem ai, không cần đọc
   nhãn tên. Chép nét đặc trưng thì được; chép nguyên một khung tranh, một khuôn mặt diễn viên,
   hay tạo hình riêng của một hãng thì không.
5. **Không giảm chi tiết để dựng nhanh hơn.**
6. **Vẽ nháp, nhìn bằng mắt, sửa, tự kiểm, rồi mới xuất.**
7. **3 điểm dừng hỏi:** lựa chọn ban đầu · ảnh tổng hợp · bản xem trước 60 giây. Người dùng vắng thì dùng mặc định, ghi giả định rồi làm tiếp.
8. Không tả máu me, tra tấn, tình dục trên hình. Không đưa hình, tiếng của kênh khác vào video.

## Bước 1: Nhận đầu vào (hỏi một lần)
- **Kịch bản:** `03-HINH-<slug>.json`, `02-VOICE-<slug>.txt` (hoặc bản TRON), `04`, `05`. Chỉ có kịch bản chữ thì tự viết `03-HINH` theo `mau-canh.md`.
- **Voice:** thư mục voice (mỗi đoạn 1 file, tên theo số) hoặc 1 file gộp.
- **Tốc độ đọc — KHÔNG hỏi, KHÔNG làm chậm.** Chủ kênh đã chốt: giọng đọc phải **nhanh, gọn**; kiểu đọc chậm rãi làm người xem bỏ đi. Tự sinh giọng bằng VieNeu-TTS thì hậu kỳ bằng `ffmpeg -af atempo=1.08`. **Giọng chính của kênh là `Thanh Bình`** (nam, chất Bắc, phong cách kể chuyện) — dùng giọng này, không hỏi lại, trừ khi chủ kênh nêu tên giọng khác. Thanh Bình đọc nhanh hơn Đức Trí khoảng 40%, ra khoảng **270 chữ mỗi phút** sau khi tăng tốc; Đức Trí ra khoảng 195 chữ mỗi phút. Nhớ số này khi ước thời lượng: 5.500 chữ với Thanh Bình là khoảng 20 phút. Đừng dùng `atempo` dưới 1.0 dù nhịp ghi trong kịch bản có nói gì đi nữa — tập 04 đọc ở `0.88` và chủ kênh bắt làm lại cả tập. Giữ **file gốc chưa đổi tốc độ** ở `voice/goc/` để đổi nhịp sau mà không phải đọc lại.
- **Nơi dựng bản cuối (luôn hỏi):** **máy của bạn** (khuyên dùng, bấm đúp 1 file `.bat`) hoặc **cloud**. Xem `references/dung-bang-card.md`.
- **Phụ đề:** bật (mặc định) hoặc tắt. **Độ phân giải:** 1080p (mặc định) hoặc 720p.

## Bước 2: Cài hoặc kiểm tra studio
Theo `references/cai-dat.md`: chép `kit/` thành `h2-2d-studio/` (đã có thì chép đè `engine/ packs/ tools/ audio/ render.mjs player.html package.json`, **không** đè `projects/` và `packs/kiep/them.js`); `npm install`; `python tools/doctor.py`; `python audio/build_audio.py`; tự thử: `node render.mjs --project projects/kiep-mau --sheet --scale 0.4`.

## Bước 3: Dự án và voice
Chạy trong `h2-2d-studio/` (`python3` nếu `python` không phải Python 3):
```bash
python tools/new_project.py --name <slug> --title "<tiêu đề>" --pack kiep --style kiep --lang vi
# mỗi đoạn 1 file voice:
python tools/prep_voice.py --project projects/<slug> --voice-dir "<thư mục voice>" --lines "<02-VOICE-<slug>.txt>"
# hoặc 1 file gộp:
python tools/prep_voice.py --project projects/<slug> --single "<voice.mp3>" --script "<02-VOICE-TRON-<slug>.txt>" [--whisper small --lang vi]
```
Mở `timeline/transcript.txt` kiểm đủ đoạn, đúng chữ.

## Bước 4: Lên cảnh
0. **Dựng dàn nhân vật trước (Luật 4).** Quét `02-VOICE` lấy mọi người có tên, tra từng người
   trong truyện tranh và phim, chắt nét đặc thù, vẽ thành vai riêng, thu ảnh xuống 320 px xem còn
   phân biệt được không. Cả quy trình ở `references/nhan-dang-nhan-vat.md`. Làm xong bước này mới
   viết cảnh — viết cảnh trước rồi mới nghĩ đến nhân vật thì cuối cùng toàn vai chung.
1. Đọc `mau-canh.md` + `phong-cach.md` + `03-HINH`. Vẽ thêm mục `canVe` trước (Luật 2).
2. Biến kế hoạch thành cảnh:
   ```bash
   python packs/kiep/len_canh.py --project projects/<slug> --hinh "<03-HINH-<slug>.json>" --md "<03-HINH-<slug>.md>"
   ```
   Lệnh này bắt tên sai, cụm chữ không khớp voice, cảnh dài / ngắn, góc lặp, phút thiếu cận; tự đặt nền âm, SFX, nhạc, khoảng lặng, chữ số trên phụ đề, cấu hình dự án. Sửa **03-HINH** rồi chạy lại, không sửa tay `shots.json`.
   Không có 03-HINH thì `python tools/draft_shots.py --project projects/<slug> --min 3.5 --max 9` để có khung thời gian, rồi vẫn viết 03-HINH.
3. **Rải chuyển động (BẮT BUỘC, chạy trước bộ rà soát):**
   ```bash
   python packs/kiep/them_dong.py --hinh "<03-HINH-<slug>.json>" --voice "<02-VOICE-<slug>.txt>"
   ```
   **Mọi cảnh phải có chuyển động máy** và cảnh nào có người đứng yên thì người phải đổi tư thế
   giữa cảnh. Bốn luật: không cảnh nào để `yen`; không hai cảnh liền cùng kiểu máy (mối cắt sẽ
   giật); kiểu máy hợp nghĩa câu đọc (tiến công `day`, rút lui `lui`, quét đám đông `trai`/`phai`,
   suy ngẫm `lui`, thành quách `len`); người đứng yên phải có `khi`. Chuyển cảnh mờ chỉ khi nhảy
   sang họ bối cảnh khác và cách lần mờ trước ≥ 4 cảnh — rải dày xem rất ì.
4. **Rà soát khớp lời–hình (BẮT BUỘC, chạy ngay sau `them_dong.py`):**
   ```bash
   python packs/kiep/soat_hinh.py --hinh "<03-HINH-<slug>.json>" --voice "<02-VOICE-<slug>.txt>"
   ```
   Phải ra `Khop het` mới được đi tiếp. Luật gốc: **câu đọc nhắc đến cái gì thì hình phải cho thấy
   đúng cái đó**; cận đồ vật và cận tay là lựa chọn yếu nhất, chỉ dùng cho câu không nêu người, nơi
   chốn hay sự kiện. Bối cảnh của nước / thời khác chưa khai trong bảng `HO` thì **thêm vào bảng**,
   đừng tắt luật. Chạy bộ này TRƯỚC `kiem.mjs`, không bao giờ để sau lúc render.

   **Tám luật logic hình ↔ nội dung** bộ này bắt (thêm sau tập 04 và 05, do người xem chỉ ra):
   - **Nhãn tên phải khai `nguoi`.** Cảnh từ hai người trở lên mà `{'k':'nhan'}` không nói chỉ ai
     thì bong bóng tên rơi vào người đầu danh sách — đã từng gắn tên "Song Nhi" lên Vi Tiểu Bảo.
   - **Lời có hành động thì hình phải có hành động.** Câu "chém một nhát", "lao vào", "quỳ rạp",
     "ôm lấy" mà minh hoạ bằng `cantay` / `canvat` đứng yên là sai. Cận bàn tay cầm dao **không**
     thay được cảnh đâm.
   - **Cận đồ vật chỉ dùng khi lời thật sự nhắc tới vật đó** (vật xuyên phim được miễn). Đừng cắt
     cận cái ấn cho câu nói về việc đem quân đi đánh.
   - **Câu kể về người thì cảnh phải có người.** Không để khung trống khi lời đang nói "tôi", "họ",
     "cả bọn", "quân lính".
   - **Mỗi vai một tổ hợp khuôn mặt riêng.** Vai nào không khai `mat` / `kmat` / `kmay` sẽ dùng
     mặc định và trùng mặt với mọi vai khác cũng bỏ trống — hai nhân vật chính từng giống hệt nhau.
   - **Nhìn tận mắt là bắt buộc.** Máy không thấy được người bị cột, bậc thang hay cánh buồm che,
     cũng không thấy hai người chồng khít thành một khối. Soi bảng ảnh rồi mới render.
   - **Lời gọi đúng tên một đồ vật thì hình phải cho thấy chính đồ vật đó.** Câu "chính tấm bảo y
     này là thứ cậu quý hơn mọi chức tước" mà minh hoạ bằng một bàn tay nắm lại là sai: bàn tay
     không thay được cái áo, cái ấn không thay được cuốn kinh, con dao không thay được tấm bản đồ.
     Bảng `VAT_RO` trong `soat_hinh.py` giữ các cụm từ gọi đúng tên đồ vật; thiếu món nào thì thêm
     vào đó. Vật xuyên phim được miễn — nhớ khai `"vatXuyen"` trong 03-HINH, không thì miễn trừ
     không chạy.
   - **Không quá 15% số cảnh ở ban đêm.** Nội thất gỗ sẫm (cung Thanh, nhà quan) ban đêm tối gần
     như đen, người xem không nhìn ra gì. Tập 05 lúc đầu có 112/325 cảnh đêm (34%) và bị phàn nàn
     ngay. Chỉ để ban đêm những đoạn truyện THẬT SỰ xảy ra ban đêm (họp kín, đêm tân hôn, đọc dưới
     ánh nến, lặng lẽ bỏ đi); còn lại dùng `sáng` hoặc `chiều`, và cả một đoạn nên giữ chung một
     thứ ánh sáng chứ đừng nhảy sáng–tối từng cảnh.
5. **Ảnh tổng hợp:** `node render.mjs --project projects/<slug> --sheet --scale 0.4 --at 0.62`, mở **từng** ảnh trong `build/sheets/`, sửa. Xem lại vài cảnh: thêm `--ids s012,s030 --at 0.85`.
6. **Tự kiểm (bắt buộc trước mọi lần xuất):** `node packs/kiep/kiem.mjs --project projects/<slug>` phải ra `OK`. Ý nghĩa từng lỗi: `kiem-tra.md`.
7. Gửi ảnh tổng hợp cho người dùng duyệt.

### Giọng đọc nghe như bị giật ở chữ đầu câu
Máy đọc vào tiếng đột ngột ngay ở biên độ lớn, không có đà. Cắt thẳng từ im lặng sang chỗ đó thành
một tiếng "tách", nghe như chữ đầu câu bị dắt đi. `tools/common.py` → `trim()` đã vuốt mềm hai mép
(vào 22 ms, ra 50 ms) và giữ nhiều khoảng lặng đầu hơn; `len_canh.py` cắt hình **sớm hơn 0,22 giây**
so với lúc chữ đầu câu vang lên, để mối cắt nằm gọn trong khoảng nghỉ 0,30 giây giữa hai câu.
Đã thử cho máy đọc thêm một **từ mồi** ở đầu rồi cắt bỏ — **không ăn thua**, đừng mất công thử lại.

## Bước 5: Âm thanh
`len_canh.py` đã đặt sẵn. Nghe thử không cần vẽ hình: `python tools/mix.py --project projects/<slug> --no-video`. Chỉnh theo `am-thanh.md`: câu lật phải tắt nhạc, tiếng của vật xuyên phim phải nghe rõ ở móc và ở kết.

## Bước 6: Xem trước, bản cuối, giao
1. **Xem trước 60 giây:** `node render.mjs --project projects/<slug> --from 0 --to 60 --scale 0.5` → `build/preview.mp4`. Thêm một đoạn lật: đổi `--from/--to`.
2. **Bản cuối trên cloud (MỘT lệnh nền, không ngồi chờ):**
   ```bash
   mkdir -p projects/<slug>/build && nohup node render.mjs --project projects/<slug> --mix > projects/<slug>/build/render.log 2>&1 &
   ```
   Chạy xong lệnh thì **kết thúc lượt**, báo đường dẫn `render.log`. Không `sleep`, không `wait`, không đọc log liên tục. Hỏi tiến độ thì đọc dòng cuối `build/progress.jsonl` một lần. `LOI RENDER` thì sửa cảnh, chạy lại, được giảm `--workers 2`; không tự tăng `--workers`. **`--moi-sau` để 400, không bao giờ 99999**: chạy hết 1500 khung trên một trang thì cuối khúc bắt đầu vẽ hụt ra khung trống.
3. **Kiểm bản cuối (HAI bước, không bỏ bước nào):**
   ```bash
   node packs/kiep/kiem.mjs --project projects/<slug> --video "projects/<slug>/out/<tên>.mp4"
   python packs/kiep/soat_khung.py --video "projects/<slug>/out/<tên>.mp4" --anh
   ```
   `kiem.mjs` bắt khung chớp và độ to −14 LUFS. `soat_khung.py` bắt **khung trống** — mảng màu
   phẳng do trình duyệt vẽ hụt, không đen nên `blackdetect` và mọi phép đo độ sáng đều cho qua.
   Tập 03 từng lọt 17 giây như vậy.
   **Cả hai bộ đều báo giả, đừng chờ ra `Khong co khung trong`:** `soat_khung.py` kêu ở mọi mối
   chuyển cảnh phủ đen (một tập 27 phút thường bị 8–10 mối), còn `kiem.mjs` kêu "khung chớp" khi
   máy lia ngang nhanh. Cách đo để tách báo giả với lỗi thật ghi ở `kiem-tra.md`, mục "Hai báo
   động giả hay gặp ở bản cuối". Chỉ dựng lại khi đo xong và chắc là lỗi thật.
   Có khung trống thì dựng lại riêng đoạn đó bằng `--from/--to`: ra hình đúng nghĩa là lỗi render,
   hạ `--moi-sau` xuống 400 rồi dựng lại cả tập.
4. **Thumbnail:** chép ảnh AI (theo `04-ANH-AI`) vào `projects/<slug>/anh/T01.png`, viết `scenes/shots/thumb.js`:
   ```js
   import { thumb } from '/packs/kiep/thumb.js';
   thumb({ anh: 'T01', dong: ['BA TIẾNG CHUÔNG', 'CHO AI?'], do: [1], phu: 'nui' });
   ```
   Chưa có ảnh AI: thay `anh` bằng `vai: { moc: 'tram', tuoi: 22 }, bc: 'soc'`. Chạy `node render.mjs --project projects/<slug> --thumb` → `out/thumbnail.png`, thu nhỏ 320 px xem còn đọc được chữ.
5. Gửi MP4, thumbnail, file `05`, và số đo thật: thời lượng, thời gian dựng, LUFS.

## Dựng bản cuối bằng máy người dùng
Đọc `references/dung-bang-card.md`: `python tools/goi_may.py --project projects/<slug> --out <thư mục>/<slug>-may`, chép vào thư mục dự án trên máy người dùng, bảo bấm đúp `DUNG-VIDEO-<SLUG>.bat`. Ngách này là 2D, máy nhiều nhân quan trọng hơn card đồ hoạ.

## Mở rộng kho hình (bắt buộc ở mỗi dự án có hình vẽ thêm)
Mỗi hình vẽ thêm cho một tập phải vào kho của skill để các tập sau dùng lại. Chạy trong `h2-2d-studio/`:
1. **Đầu tập mới:** `node tools/luu_kho.mjs --lay` lấy các hình skill đã tích luỹ về studio. Tra `KHO-MO-RONG.md`, có sẵn thì dùng lại.
2. **Khi vẽ:** viết vào `packs/kiep/them.js`, tên ngắn, không dấu, **không trùng tên cũ**. Vẽ để dùng lại được: màu, trạng thái, món bên trong là tham số, không gắn cứng tên nhân vật của tập.
3. **Khai trong `canVe` của 03-HINH:** `{ "loai", "ten", "ta", "thamso", "thoi", "nguon", "phongdoan" }`. `loai`: `canh, canvat, vat, vai, moc, the, doi, can, con, cay, mu, toc, van, phu, hoang, dohoa`. Không có nguồn thì ghi rõ "không có, dựng cho truyện".
4. **Nhìn bằng mắt** hình mới, đạt rồi mới lưu: `node tools/luu_kho.mjs --hinh "<03-HINH-<slug>.json>"`. Lệnh kiểm khai báo và lỗi vẽ, chép `them.js`, `kho.json` vào skill, tạo ảnh nhỏ, ghi `KHO-MO-RONG.md`. Bản trước giữ ở `them.js.truoc`.
5. Sửa một hình đã lưu: sửa trong studio rồi chạy lại lệnh ở mục 4. Lệnh báo studio thiếu hình của skill thì gộp hai bản, **không xoá hình của tập khác**.
6. Báo người dùng: hình nào mới vào kho, chỗ nào phỏng đoán.
7. **Tham số riêng của hình** (số nút, món bên trong, người cưỡi…) phải nằm trong `"o": {…}` của cảnh hoặc của phần tử `nguoi`, ví dụ `{ "tpl":"canvat", "vat":"daynut", "o":{"n":24} }`. Để ngoài `o` thì hình bỏ qua mà không báo lỗi.
8. **Bối cảnh mới:** thêm tên vào `"nen"` của `packs/kiep/am.json` (cả studio và `kit/`) để có nền âm. Vật cao hơn người: khai `VAT.<tên>.hop = [trái, trên, phải, dưới]`, không thì bị cắt đỉnh. Cảnh cố ý đặt ở nước khác trong tập sử Việt: thêm `"nuocKhac": 1`.
9. **Xem nhanh hình đang vẽ:** `node tools/xem.mjs <danh sách.json> <ảnh.jpg> [số cột]`. **Chưa có voice vẫn xem được cả tập:** tạo voice giả đúng độ dài từng đoạn trong một dự án nháp rồi chạy `--sheet` và `kiem.mjs`.

**Cập nhật plugin H2:** cài đè sẽ mất phần mở rộng. Trước khi cài, sao lưu `kit/packs/kiep/{them.js,mat.js,am.json,mau.js,kiem.mjs}`, `kit/tools/xem.mjs`, `kit/tools/luu_kho.mjs`, `references/KHO-MO-RONG.md`, `references/kho-mo-rong.json`, các ảnh `references/kho-hinh/mo-rong-*.jpg` và mục này; cài xong chép lại.

## Sửa theo góp ý
- **"sửa cảnh s045: …"**: tìm cảnh thứ 45 trong `canh` của 03-HINH (hoặc tra cột Cảnh trong bản `.md`), sửa, chạy lại `len_canh.py`, xem `--sheet --ids s045`, rồi xuất lại. Thêm / bớt cảnh thì mã cảnh sau đó dịch đi: báo người dùng mã mới.
- **"chỉ trộn lại âm":** `python tools/mix.py --project projects/<slug>` (cần `build/video_silent.mp4`), không vẽ lại hình.
- **"làm thumbnail":** Bước 6 mục 4.
- Lỗi hình chung của pack: sửa trong `packs/kiep/them.js` và báo H2 cập nhật plugin.
