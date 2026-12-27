# Kho hình của gói kiep

**129 bối cảnh · 129 vai · 4 người lớn lên qua nhiều tuổi · 165 tư thế · 41 thế đôi · 37 biểu cảm · 34 cận tay · 58 cận vật · 514 đồ vật · 40 con vật · 24 đồ hoạ.**

Gồm **kho Việt** (gốc) và hai bộ cổ trang Trung Quốc thêm sau: **võ hiệp kiểu Kim Dung** và **Tây Du Ký** — xem mục 6 và 7 ở cuối trang, tư liệu ở [tu-lieu-vohiep.md](tu-lieu-vohiep.md) và [tu-lieu-taydu.md](tu-lieu-taydu.md).

Kho chia làm bốn nhánh:
| Nhánh | Gồm | Tư liệu |
|---|---|---|
| **Kho Việt gốc** | nhà trạm, đèo biển, cung Huế, làng Bắc Kỳ, chợ, đồn điền… | [tu-lieu-hinh.md](tu-lieu-hinh.md) |
| **Cổ trang Trung Quốc** | võ hiệp kiểu Kim Dung (mục 6) · Tây Du Ký (mục 7) | [tu-lieu-vohiep.md](tu-lieu-vohiep.md) · [tu-lieu-taydu.md](tu-lieu-taydu.md) |
| **Sử Việt theo thời đại** | Âu Lạc · Trần · Lê – Lam Sơn (mục 9) | [tu-lieu-vietsu.md](tu-lieu-vietsu.md) |
| **Quân đội & cổ tích** | bộ quân đội dùng chung (mục 10) · cổ tích Việt (mục 11) | [tu-lieu-quandoi.md](tu-lieu-quandoi.md) · [tu-lieu-cotich.md](tu-lieu-cotich.md) |
Bản máy đọc: `packs/kiep/kho.json` (chạy lại `node packs/kiep/kho.mjs` sau khi vẽ thêm). Người dùng muốn chọn thì gửi họ các tờ ảnh trong `kho-hinh/`.

## 1. Bối cảnh ([tờ 1](kho-hinh/boi-canh-1.jpg) · [tờ 2](kho-hinh/boi-canh-2.jpg) · [tờ 3](kho-hinh/boi-canh-3.jpg) · [tờ 4](kho-hinh/boi-canh-4.jpg))
Cột góc: tên dùng ở `goc`. Cột chỗ đứng: tên dùng ở `cho`. Giờ ghi là giờ mặc định, đổi được bằng `gio`; `cu: 1` là bản nhiều năm sau; `nho: 1` là màu hồi tưởng.

### Cung đình
| Tên | Là | Ngoài trời | Giờ | Góc máy | Chỗ đứng [x, z] |
|---|---|---|---|---|---|
| `bepvua` | Bếp vua |  | dem | toan trung can cua san | giua [0,60] · bep [250,520] · cua [-560,380] · trai [-300,100] · phai [330,100] |
| `sandien` | Sân điện sớm mai | có | sang | toan trung can thap | giua [0,250] · trai [-420,420] · phai [420,420] · them [0,1560] · quantrai [-420,1000] · quanphai [420,1000] |
| `trongdien` | Trong điện thiết triều |  | sang | toan trung can ben ra | giua [0,200] · quy [0,420] · trai [-200,480] · phai [200,480] · ngai [0,1010] · quantrai [-560,420] · quanphai [560,420] |
| `congthanh` | Cổng thành Ngọ Môn | có | sang | toan trung can thap | giua [0,420] · cong [0,1950] · trai [-300,700] · phai [300,700] |
| `hanhlang` | Hành lang cung |  | sang | toan trung ngang can | giua [0,300] · xa [0,1100] · trai [-120,200] · phai [110,250] |
| `phongcungnu` | Phòng cung nữ ở chung |  | dem | toan trung can ben | giua [0,300] · trai [-420,300] · phai [420,300] · ban [0,700] |
| `phongphi` | Phòng phi tần |  | sang | toan trung can ben | giua [0,200] · giuong [-430,480] · sap [400,460] · phai [260,160] |
| `vuonngu` | Vườn ngự có hồ sen | có | sang | toan trung cau can | giua [0,300] · trai [-300,280] · phai [330,280] · bo [0,540] |
| `khoao` | Kho áo |  | sang | toan trung can ben | giua [0,260] · trai [-330,330] · phai [330,300] |
| `thaiy` | Phòng thái y |  | trua | toan trung can ben | giua [0,200] · bat [-300,330] · thuoc [560,330] · phai [260,260] |
| `nhahat` | Nhà hát cung đình |  | dem | toan trung can xem | giua [0,640] · san [0,720] · trai [-260,640] · phai [260,640] · xem [0,120] |
| `langvua` | Lăng vua có hàng tượng đá | có | sang | toan trung can thap | giua [0,300] · trai [-220,380] · phai [220,380] · xa [0,1000] |
| `nhanguc` | Nhà ngục |  | dem | toan trung can ben | giua [0,260] · tu [260,420] · linh [-60,560] · phai [420,300] |
| `cungdem` | Cung đêm đèn lồng | có | dem | toan trung can them | giua [0,300] · trai [-300,420] · phai [300,420] · them [0,1480] |

### Làng quê Việt
| Tên | Là | Ngoài trời | Giờ | Góc máy | Chỗ đứng [x, z] |
|---|---|---|---|---|---|
| `conglang` | Cổng làng cây đa | có | chieu | toan trung can thap | giua [0,300] · trai [-300,360] · phai [300,330] · cong [0,1250] · quan [420,700] |
| `dinhlang` | Đình làng | có | sang | toan trung can cheo | giua [0,320] · trai [-300,400] · phai [300,400] · them [0,1400] |
| `sannha` | Sân nhà ba gian | có | sang | toan trung can hien | giua [0,250] · trai [-240,330] · phai [330,300] · hien [0,960] |
| `nhagian` | Trong nhà ba gian có bàn thờ |  | sang | toan trung can ben | giua [0,260] · tho [0,360] · trai [-330,330] · phai [300,280] |
| `beprom` | Bếp rơm |  | chieu | toan trung can cua | giua [-30,260] · bep [60,370] · trai [-260,260] · phai [320,260] |
| `ruonglua` | Ruộng lúa | có | sang | toan trung can thap | giua [0,260] · bo [0,460] · trai [-260,330] · phai [260,330] · ruong [500,780] |
| `gienglang` | Giếng làng | có | sang | toan trung can thap | giua [0,260] · gieng [-230,560] · phai [300,420] · trai [-300,300] |
| `choque` | Chợ quê | có | sang | toan trung can day | giua [0,320] · trai [-420,560] · phai [330,540] · hang [-420,860] |
| `bendo` | Bến đò | có | chieu | toan trung can thap | giua [0,300] · ben [60,640] · trai [-260,330] · phai [330,330] |
| `lopdo` | Lớp thầy đồ |  | sang | toan trung can ben | thay [0,700] · giua [0,230] · trai [-300,330] · phai [300,330] |
| `chualang` | Chùa làng | có | sang | toan trung can cheo | giua [0,300] · trai [-280,420] · phai [260,420] · them [0,1240] |
| `nghiadia` | Nghĩa địa giữa đồng | có | chieu | toan trung can thap | giua [0,250] · mo [160,440] · trai [-260,330] · phai [420,330] |

### Phố, chợ, trường thi
| Tên | Là | Ngoài trời | Giờ | Góc máy | Chỗ đứng [x, z] |
|---|---|---|---|---|---|
| `kecho` | Phố Kẻ Chợ | có | sang | toan trung can tiem | giua [0,200] · trai [-230,330] · phai [220,330] · tiem [-240,700] |
| `hoian` | Phố Hội An | có | chieu | toan trung can cau | giua [0,220] · trai [-200,330] · phai [190,330] · cau [0,2100] |
| `thuongcang` | Thương cảng | có | sang | toan trung can nuoc | giua [0,260] · trai [-330,300] · phai [330,330] · ban [-560,640] |
| `xuonggom` | Xưởng gốm | có | chieu | toan trung can lo | giua [60,300] · xoay [-430,900] · trai [-300,330] · lo [240,1000] |
| `loren` | Lò rèn | có | chieu | toan trung can trong | giua [0,260] · de [210,640] · be [-300,900] · phai [330,420] |
| `xuongdet` | Xưởng dệt |  | sang | toan trung can ben | giua [0,260] · det [-460,520] · keo [300,470] · quay [-120,560] |
| `hieuthuoc` | Hiệu thuốc |  | sang | toan trung can ben | giua [0,220] · thay [0,640] · khach [-140,300] · phai [260,260] |
| `catru` | Nhà hát ca trù |  | dem | toan trung can ben | dao [0,400] · kep [210,380] · khach [-300,420] · giua [0,240] |
| `quantro` | Quán trọ ven đường | có | dem | toan trung can ngua | giua [0,260] · phan [-300,760] · ban [350,560] · trai [-330,330] |
| `truongthi` | Trường thi lều chõng | có | sang | toan trung can thap | giua [0,260] · leu [-520,720] · trai [-260,330] · phai [230,360] |

### Núi rừng
| Tên | Là | Ngoài trời | Giờ | Góc máy | Chỗ đứng [x, z] |
|---|---|---|---|---|---|
| `nhasan` | Bản nhà sàn | có | chieu | toan trung can thap | giua [60,280] · thang [80,940] · trai [-300,360] · phai [320,380] |
| `bacthang` | Ruộng bậc thang | có | sang | toan trung can cao | giua [80,260] · trai [-240,340] · phai [280,340] |
| `runggia` | Rừng già | có | sang | toan trung can suoi | giua [0,240] · trai [-300,330] · phai [260,330] · cay [-60,640] |
| `hangda` | Hang đá |  | sang | toan trung can cua | giua [0,240] · tho [-330,760] · chieu [230,560] · trai [-300,330] |
| `chophien` | Chợ phiên vùng cao | có | sang | toan trung can lan | giua [0,260] · trai [-260,420] · phai [230,420] · noi [120,980] |
| `deobien` | Đèo ven biển | có | sang | toan trung can thap cao bien doc | giua [0,330] · da [150,620] · trai [-420,420] · phai [520,420] · xa [-1100,700] · bui [-560,1180] · bien [820,420] · doc [-760,420] |

### Sông biển
| Tên | Là | Ngoài trời | Giờ | Góc máy | Chỗ đứng [x, z] |
|---|---|---|---|---|---|
| `langchai` | Làng chài | có | sang | toan trung can nha | giua [0,260] · trai [-300,330] · phai [280,330] |
| `thuyenbao` | Thuyền giữa bão | có | dem | toan trung can thap | giua [40,560] · mui [-300,580] · lai [480,580] |
| `daoxa` | Đảo xa | có | trua | toan trung can tau | giua [0,260] · coc [80,860] · trai [-300,380] · phai [300,380] |

### Nam Kỳ
| Tên | Là | Ngoài trời | Giờ | Góc máy | Chỗ đứng [x, z] |
|---|---|---|---|---|---|
| `venrach` | Nhà lá ven rạch | có | chieu | toan trung can rach | giua [-60,280] · trai [-330,380] · cau [330,600] · cua [-560,920] |
| `chonoi` | Chợ nổi | có | sang | toan trung can song | giua [0,470] · trai [-200,480] · phai [160,480] |

### Lính, trạm, loạn lạc
| Tên | Là | Ngoài trời | Giờ | Góc máy | Chỗ đứng [x, z] |
|---|---|---|---|---|---|
| `trailinh` | Trại lính trong thành | có | chieu | toan trung can day | giua [0,300] · bep [-200,560] · phai [330,420] · hang [120,860] |
| `thanhvay` | Trong thành bị vây | có | chieu | toan trung can thap | giua [0,300] · bep [180,680] · trai [-300,420] · phai [380,420] · cong [0,1900] |
| `chientruong` | Bãi chiến trường sau trận | có | sang | toan trung can thap | giua [0,300] · co [180,860] · trai [-300,420] · phai [420,380] |
| `chayloan` | Đường chạy loạn ban đêm | có | dem | toan trung can thap | giua [0,320] · thang [20,940] · trai [-130,380] · phai [140,340] |
| `tramngua` | Nhà trạm đường cái quan | có | sang | toan trung can duong cua cao | giua [0,320] · cua [40,960] · hien [60,1050] · ngua [540,760] · trai [-320,480] |
| `baixu` | Bãi cỏ ngoài thành | có | trua | toan trung can saulung | giua [0,320] · coc [0,900] · trai [-300,420] · phai [420,420] |
| `trongtram` | Trong nhà trạm dịch |  | sang | toan ban phan vach can | giua [0,280] · ban [-240,420] · phan [330,400] · phai [250,300] · trai [-330,330] |

### Thời Pháp
| Tên | Là | Ngoài trời | Giờ | Góc máy | Chỗ đứng [x, z] |
|---|---|---|---|---|---|
| `phohanoi` | Phố Hà Nội thời Pháp | có | sang | toan trung can goc | giua [0,220] · voi [-250,440] · phai [260,330] · xa [0,1200] |
| `nhaga` | Nhà ga xe lửa | có | sang | toan trung can toa | giua [0,150] · mep [60,540] · trai [-300,200] · phai [360,180] |
| `caosu` | Đồn điền cao su | có | sang | toan trung can xuong | giua [0,280] · cay [-250,420] · phai [270,420] · xa [0,1000] |
| `mothan` | Mỏ than lộ thiên | có | trua | toan trung can thap | giua [0,280] · day [90,700] · trai [-230,360] · phai [230,360] |
| `congduong` | Công đường |  | sang | toan trung can ben | giua [0,260] · quan [0,730] · dan [0,330] · linh [-330,420] · phai [300,330] |
| `nhathuong` | Nhà thương |  | sang | toan trung can ben | giua [0,240] · giuong [-230,420] · phai [220,640] · cua [0,1250] |

### Nước khác
| Tên | Là | Ngoài trời | Giờ | Góc máy | Chỗ đứng [x, z] |
|---|---|---|---|---|---|
| `sancungminh` | Sân cung nhà Minh | có | sang | toan trung can thap | giua [0,260] · trai [-330,420] · phai [330,420] · them [0,1500] |
| `phongminh` | Phòng cung nữ nhà Minh |  | dem | toan trung can ben | giua [0,230] · guong [-400,400] · theu [360,330] · phai [240,260] |
| `ngominh` | Ngõ phố nhà Minh | có | chieu | toan trung can cong | giua [0,200] · quay [180,520] · trai [-220,330] · xa [0,1200] |
| `phogeisha` | Phố geisha | có | dem | toan trung can xe | giua [0,200] · trai [-220,340] · phai [230,340] · xa [0,1200] |
| `phongchieu` | Phòng chiếu Nhật |  | sang | toan trung can ben | giua [0,240] · guong [-520,560] · lua [-60,380] · phai [300,340] |
| `phongtiec` | Phòng tiệc Nhật |  | dem | toan trung can ben | giua [0,300] · mua [0,620] · khach [-330,330] · phai [380,320] |
| `denthan` | Đền Nhật dưới tán cây | có | sang | toan trung can thap | giua [0,280] · cong [0,1080] · rua [560,600] · trai [-330,420] |
| `cungtrieu` | Cung Triều Tiên | có | sang | toan trung can thap | giua [0,260] · ao [380,640] · trai [-330,420] · them [0,1500] |
| `hanok` | Nhà hanok | có | chieu | toan trung can bep | giua [0,300] · hien [0,1080] · phan [-120,560] · phai [330,420] |
| `langtrieu` | Làng Triều Tiên | có | sang | toan trung can sau | giua [0,300] · gieng [330,660] · trai [-320,420] · phai [400,380] |
| `nhataytang` | Nhà đá Tây Tạng | có | sang | toan trung can thap | giua [0,300] · ban [-240,640] · trai [-330,420] · phai [360,400] |
| `trongnhada` | Trong nhà đá Tây Tạng |  | sang | toan trung can ben | giua [0,260] · bep [-330,440] · phai [310,330] · ngoi [-20,600] |
| `dongco` | Đồng cỏ Mông Cổ | có | sang | toan trung can thap | giua [0,300] · ngua [-170,1500] · trai [-300,420] · phai [330,420] |
| `trongleu` | Trong lều tròn Mông Cổ |  | sang | toan trung can ngua | giua [-150,0] · bep [150,60] · trai [-260,120] · phai [280,20] |
| `sanbengal` | Sân nhà cổ Ấn Độ | có | sang | toan trung can ben | giua [0,300] · giuong [-430,440] · bep [330,330] · trai [-240,330] |
| `ghat` | Bậc đá bờ sông Hằng | có | sang | toan trung can thap | giua [0,300] · nuoc [-190,520] · bac [240,700] · xa [60,1100] |
| `bennile` | Bến sông Nile | có | sang | toan trung can thap | giua [0,300] · ben [180,720] · trai [-260,330] · phai [330,260] |
| `photrungco` | Phố lát đá trung cổ | có | chieu | toan trung can thap | giua [0,200] · sap [-150,480] · phai [190,380] · xa [0,1100] |
| `sanhlaudai` | Sảnh lâu đài trung cổ |  | chieu | toan trung can ben | giua [0,300] · lua [-210,640] · buc [0,1300] · phai [300,380] |

## 2. Vai ([tờ 1](kho-hinh/vai-1.jpg) · [tờ 2](kho-hinh/vai-2.jpg) · [tờ 3](kho-hinh/vai-3.jpg))
`bo` là bộ đồ, dùng ở `boMac`.

| Tên | Là | Nhóm | Tuổi gốc | Bộ đồ |
|---|---|---|---|---|
| `vuatre` | Vua trẻ | cungdinh | 19 | thuong le tang |
| `vuagia` | Vua già | cungdinh | 66 | thuong nha tang |
| `hoanghau` | Hoàng hậu | cungdinh | 29 | le trieu thuong |
| `thaihau` | Thái hậu | cungdinh | 70 | le thuong |
| `phitan` | Phi tần | cungdinh | 23 | le tamgiai thuong |
| `congchua` | Công chúa | cungdinh | 16 | le thuong |
| `hoangtu` | Hoàng tử nhỏ | cungdinh | 7 | thuong le |
| `cungnu` | Cung nữ | cungdinh | 18 | thuong le tang |
| `badoibep` | Bà đội bếp | cungdinh | 58 | laodong thuong |
| `thaigiamtre` | Thái giám trẻ | cungdinh | 20 | thuong le |
| `thaigiamgia` | Thái giám già | cungdinh | 68 | thuong le |
| `quanvan` | Quan văn | cungdinh | 46 | le trieu thuong |
| `quanvo` | Quan võ | cungdinh | 42 | trieu le |
| `linhcamve` | Lính cấm vệ | cungdinh | 25 | thuong doitruong |
| `thaiy` | Thái y | cungdinh | 60 | thuong le |
| `vunu` | Vũ nữ | cungdinh | 20 | mua hoadang thuong |
| `nongdan` | Nông dân | danthuong | 34 | laodong thuong le |
| `nongphu` | Nông phụ | danthuong | 30 | laodong thuong |
| `onglao` | Ông lão | danthuong | 74 | thuong le |
| `balao` | Bà lão | danthuong | 76 | thuong le |
| `betrai` | Bé trai để chỏm | danthuong | 7 | thuong he le |
| `begai` | Bé gái | danthuong | 8 | thuong le |
| `embe` | Em bé | danthuong | 1 | thuong ret |
| `codau` | Cô dâu | danthuong | 18 | le quaithao |
| `chure` | Chú rể | danthuong | 20 | le thuong |
| `bamoi` | Bà mối | danthuong | 47 | thuong le |
| `thaydo` | Thầy đồ | danthuong | 56 | thuong le xua |
| `situ` | Sĩ tử đi thi | danthuong | 22 | thuong mua vinhquy |
| `laido` | Lái đò | danthuong | 45 | laodong khan |
| `ngudan` | Ngư dân | danthuong | 38 | laodong thuong |
| `hangrong` | Cô bán hàng rong | danthuong | 24 | laodong non |
| `thogom` | Thợ gốm | danthuong | 40 | laodong thuong |
| `thoren` | Thợ rèn | danthuong | 36 | laodong thuong |
| `thodet` | Thợ dệt | danthuong | 27 | laodong le |
| `thaylang` | Thầy lang | danthuong | 62 | thuong nha |
| `nhasu` | Nhà sư | danthuong | 52 | thuong le |
| `lytruong` | Lý trưởng | thanphan | 48 | thuong le |
| `diachu` | Địa chủ | thanphan | 55 | thuong ret |
| `baca` | Bà cả | thanphan | 50 | thuong nha |
| `odo` | Người ở đợ | thanphan | 15 | laodong nam |
| `adao` | Ả đào | thanphan | 23 | thuong nau |
| `kepdan` | Kép đàn | thanphan | 44 | thuong nau |
| `linhthu` | Lính thú | thanphan | 24 | thuong huyen xua |
| `tuong` | Tướng | thanphan | 53 | thuong nha |
| `chayloan` | Người chạy loạn | thanphan | 39 | laodong nu |
| `namvungcao` | Đàn ông vùng cao | thanphan | 32 | hmong tay |
| `nuvungcao` | Phụ nữ vùng cao | thanphan | 26 | hmong tay |
| `phumo` | Phu mỏ | thanphan | 31 | laodong khan |
| `cungnuminh` | Cung nữ nhà Minh | nuockhac | 19 | thuong vatcheo |
| `thaigiamminh` | Thái giám nhà Minh | nuockhac | 44 | thuong luc |
| `quanminh` | Quan nhà Minh | nuockhac | 52 | le thuong |
| `geisha` | Geisha | nuockhac | 27 | le thuong |
| `maiko` | Geisha tập sự | nuockhac | 16 | le hoc |
| `bachunha` | Bà chủ nhà geisha | nuockhac | 57 | thuong haori |
| `vosi` | Võ sĩ | nuockhac | 35 | le thuong |
| `phitanhan` | Phi tần Triều Tiên | nuockhac | 24 | le thuong |
| `quanhan` | Quan Triều Tiên | nuockhac | 46 | thuong le |
| `nongdanhan` | Nông dân Triều Tiên | nuockhac | 37 | laodong nu |
| `nutay` | Phụ nữ Tây Tạng | nuockhac | 30 | thuong dong |
| `namtay` | Đàn ông Tây Tạng | nuockhac | 38 | thuong he |
| `nuan` | Phụ nữ Ấn Độ | nuockhac | 25 | thuong cam |
| `naman` | Đàn ông Ấn Độ | nuockhac | 41 | thuong jama |
| `thulaiai` | Thư lại Ai Cập | nuockhac | 33 | thuong le ngheo |
| `nongno` | Nông nô châu Âu | nuockhac | 32 | laodong ret |
| `nutu` | Nữ tu trung cổ | nuockhac | 40 | thuong tapsinh |
| `phutram` | Phu trạm | thanphan | 22 | thuong nha mua |
| `dichthua` | Dịch thừa coi trạm | thanphan | 54 | thuong nha |

### Người lớn lên (`moc`)
- `cungnu` Cô gái vào cung: có hình ở tuổi 6, 13, 18, 30, 50, 72; tuổi ở giữa lấy mốc gần nhất bên dưới.
- `hoctro` Anh học trò: có hình ở tuổi 6, 13, 18, 30, 50, 73; tuổi ở giữa lấy mốc gần nhất bên dưới.
- `linh` Người lính làng chài: có hình ở tuổi 7, 13, 18, 30, 50, 74; tuổi ở giữa lấy mốc gần nhất bên dưới.
- `tram` Người phu trạm: có hình ở tuổi 5, 10, 14, 22, 40, 64; tuổi ở giữa lấy mốc gần nhất bên dưới.

## 3. Tư thế một người ([tờ 1](kho-hinh/the-1.jpg) · [tờ 2](kho-hinh/the-2.jpg))
`dung` `di` `diben` `dicong` `chay` `ngoi` `ngoiben` `quy` `quythang` `lay` `ngoighe` `ngoigheben` `coro` `ngoixom` `nam` `ngu` `omgiuong` `bungmam` `ganh` `cuoc` `cay` `gat` `giagao` `giat` `nhombep` `quat` `quatdung` `khau` `det` `viet` `doc` `chaitoc` `soiguong` `an` `uong` `rottra` `gocua` `thaphuong` `omvat` `camvat` `chonggay` `bungvat` `leuchong` `gophach` `gaydan` `vietgiay` `gayshami` `chapbung` `camhot` `omtrap` `muaquat` `camgiao` `chemat` `chematngoi` `nga` `cheothuyen` `quet` `xachnuoc` `chongnanh` `khoanhtay` `chi` `vay` `vai` `cuichao` `chapsau` `thut` `nhinxa` `mai`

Đi được giữa hai điểm (`tu` → `den`): `di` `diben` `bungmam` `ganh` `chay` `dicong` `xachnuoc` `dattay` `loidi` `cong`

## 4. Thế đôi ([tờ 1](kho-hinh/cap-1.jpg))
`om` `dattay` `doday` `cong` `be` `chaitoc` `xoadau` `duavat` `giangvat` `loidi` `tuavai` `namtayom` `andoidien` `quytruoc` `choangvai`

## 5. Biểu cảm ([tờ 1](kho-hinh/bieu-cam-1.jpg))
`thuong` `vui` `cuoiguong` `buon` `khocnen` `khocoa` `gian` `so` `soc` `nguong` `met` `om` `nghingo` `lanhlung` `thuong_yeu` `canrang` `binhthan` `quyet`

`nguong` có nụ cười ngượng: không dùng cho đoạn buồn.

## 6. Cận bàn tay ([tờ 1](kho-hinh/can-tay-1.jpg))
`luoc` `khau` `dua` `nangbat` `but` `huong` `namtay` `siet` `xoetay` `traothu` `rottra` `tranghat` `bethonam` `chamma`

## 7. Cận đồ vật, ba trạng thái moi / cu / vo ([tờ 1](kho-hinh/can-vat-1.jpg))
`batsu` Bát sứ men lam · `luocgo` Lược gỗ · `dendaugom` Đèn dầu · `nonla` Nón lá · `trongcon` Trống con · `tienxau` Xâu tiền đồng · `vongbac` Vòng bạc · `tramcai` Trâm cài tóc · `anchuong` Ấn đồng · `thutrien` Thư có triện · `thebai` Thẻ bài gỗ · `dongho` Diều giấy · `tohe` Tò he · `saotruc` Sáo trúc · `guongdong` Gương đồng · `butnghien` Bút lông và nghiên · `hugao` Hũ gạo · `giaycoi` Dép cói · `aova` Áo vá · `chuongnho` Chuông đồng · `luclac` Lục lạc đồng · `ongtre` Ống tre công văn · `sotram` Sổ trạm · `dongda` Đống đá ven đường

## 8. Con vật ([tờ 1](kho-hinh/con-vat-1.jpg))
`trau` `bo` `ngua` `voi` `cho` `meo` `lon` `cuu` `de` `lacda` `yak` `ho` `ga` `gacon` `vit` `co` `chim` `buom` `chuonchuon` `domdom` `doi` `chuot` `khi` `cachep` `rua` `hac` `lua`

## 9. Đồ vật ([tờ 1](kho-hinh/do-vat-1.jpg) · [tờ 2](kho-hinh/do-vat-2.jpg) · [tờ 3](kho-hinh/do-vat-3.jpg) · [tờ 4](kho-hinh/do-vat-4.jpg) · [tờ 5](kho-hinh/do-vat-5.jpg))
Đặt vào cảnh: `{ "vat": "<tên>", "x": …, "z": …, "s": 1 }`. Vài món cần tham số riêng, xem cách bối cảnh gọi trong `canh-*.js`.

`bat` `dua` `chen` `am` `mam` `quat` `cuoc` `liem` `luabo` `ma` `chay` `coi` `chau` `onglua` `bepkieng` `lua` `vaikhau` `sach` `giaybut` `luoc` `guong` `huong` `khoi` `mai` `donganh` `gio` `xo` `goi` `dongnai` `ghe` `banthap` `bathuong` `cua` `khungcui` `thuyen` `long` `gay` `thu` `giuong` `mamgo` `hot` `giao` `guom` `trap` `gachoi` `binhgom` `bua` `quatgiay` `coitrau` `dieu` `nom` `leuchong` `roi` `thoi` `tichtruong` `cuonso` `oden` `choi` `phach` `duiphach` `danday` `khen` `no` `xeng` `soithan` `shamisen` `phattran` `odu` `luahat` `binhnuoc` `papyrus` `chum` `ro` `nia` `cuidong` `noi` `chodo` `gao` `thot` `daytoi` `dayot` `muoitreo` `longban` `baogao` `mamcom` `giovong` `bepba` `khaytra` `voi_nuoc` `dendau` `dengan` `caynen` `longcung` `duoc` `lutram` `sap` `an` `ruong` `giuongcot` `goivuong` `goimay` `binhphong` `ke` `tuthuoc` `ghedau` `donsu` `ngai` `tanvai` `themrong` `hoanhphi` `caudoi` `manh` `choesanho` `guongbat` `longvang` `coduoi` `giagiao` `trong` `chuong` `chieng` `dongho_nuoc` `thongca` `nonbo` `chausu` `beda` `tuongquan` `tuongngua` `tuongvoi` `vacdong` `thuvang` `sungdong` `trudong` `chongsach` `nghienbut` `thuyentan` `daocau` `coichay` `cantieuly` `sieuthuoc` `aotreo` `giaao` `suclua` `hopmu` `khungtheu` `banla` `hoptrau` `ongnho` `guongdat` `hai` `dep` `dantranh` `dannguyet` `longchim` `giokim` `chaurua` `cum` `gong` `xich` `rom` `thang` `mo` `chieurach` `vongcang` `coigia` `coixay` `caygo` `buaruong` `gausong` `binhvoi` `kieu` `hacrua` `mieu` `chuongga` `thapmo` `biarua` `non` `quangganh` `bothoc` `chong` `cayrom` `khanh` `moca` `tuongphat` `banthobich` `leucho` `xecutkit` `modat` `tieusanh` `phuon` `thanhgieng` `thuyennan` `thuyenbuom` `cauao` `saophoi` `hangrao` `giaydo` `quannuoc` `ca_phoi` `luoiphoi` `cuonvai` `chongtre` `lopcanh` `giaogay` `coguc` `khien` `ruottuong` `mogo` `daibac` `dan` `sotdat` `ongcongvan` `ongroi` `quantai` `bienten` `gachvun` `tuongvo` `caychay` `hangiao` `damdong` `xekeo` `cotdien` `voinuoc` `thungton` `xedap` `duongray` `daumay` `toatau` `dongho` `dongholac` `ghebang` `valimay` `denbao` `thapnuoc` `chenmu` `tamcaosu` `goong` `dongthan` `cuocchim` `maydanh` `hoso` `giuongsat` `manchong` `ghetua` `gianon` `tukinh` `cang` `thanhgia` `mucoi` `may_can` `logom` `banxoay` `vanphoi` `dongvo` `beho` `lothan` `dethap` `gianongcu` `xaquay` `noiken` `neken` `soitreo` `huthuoc` `bienhieu` `cangvong` `xautien` `aoquan` `kienhang` `galey` `neogo` `leuthi` `ghecao` `choicanh` `bangde` `banthoto` `trongchau` `mangngua` `sapphan` `thangsan` `cotthoc` `ongtrenuoc` `giandieu` `nhudong` `dahoc` `duocnua` `dayleo` `duongxi` `thancay` `ngoitho` `goivai` `chaothangco` `yenngua` `nhachai` `giocua` `voca` `ghecau` `buomcanh` `gheden` `xuongba` `lunuoc` `caukhi` `caran` `sanho` `manhtau` `ocu` `cocmoc` `nhala` `longde` `dinhdong` `chumdong` `lancanda` `sutuda` `dontron` `coruou` `longhap` `tranhcuon` `andon` `shokudai` `kakeandon` `noren` `hibachi` `byobu` `khayzen` `ambinhruou` `ogiay` `torii` `shimenawa` `toro` `komainu` `beruatay` `homcongduc` `ema` `guongtrang` `goitay` `futon` `onggi` `soban` `deungjan` `bandaji` `nongjang` `bephanok` `ongkhoihanok` `tuongdahan` `guochan` `denbo` `ongtra` `phanyak` `thangka` `ruongson` `noidong` `ganhcanh` `dayco` `thanggo` `tuiairag` `danmorin` `shagai` `xegomongol` `kiengmong` `ger` `charpai` `giachum` `chulha` `banhphan` `tulsi` `diya` `odua` `ghatthuyen` `thuyensay` `giahu1` `giahu` `shaduf` `gachphoi` `thunggo` `bienhinh` `sapgap` `xeday` `bantiec` `ghetan` `thamtreo` `cohuyhieu` `locuisan` `ducda` `cuichat` `hemlatreo` `dongda` `matcop` `sotram` `luclac` `vachthan`

## 10. Khác
- Đồ hoạ (`dohoa.kieu`): `sach` `truc` `giapha` `bando` `vach` `thatdung` `kiep` `hoi` `thu`
- Máy (`may`): `yen` `day` `lui` `trai` `phai` `len`
- Địa danh có sẵn trên bản đồ (`noi`): Thừa Phước, Nam Chân, Hà Nội, Huế, Đà Nẵng, Hải Vân, Hội An, Quảng Nam, Quảng Trị, Quảng Bình, Nghệ An, Thanh Hoá, Nam Định, Quảng Ngãi, Bình Định, Gia Định, Hà Tiên, Cửa Thuận An, Thăng Long, Lạng Sơn, Cao Bằng, Hoàng Sa, Trường Sa, Lý Sơn, Phan Thiết, Tân Sở, Cần Thơ, Châu Đốc. Nơi khác ghi `{"ten":"…","x":[106.7,10.8]}` (kinh độ, vĩ độ).

---

## 6. Bộ võ hiệp kiểu Kim Dung
Tư liệu và quy ước màu: [tu-lieu-vohiep.md](tu-lieu-vohiep.md). Tên đặt theo loại, không dùng tên riêng trong tác phẩm.

**14 bối cảnh** (mỗi cảnh 5 góc máy)
| Nhóm | Tên | Là |
|---|---|---|
| Giang hồ | `khachdiem` `tuulau` `rungtruc` `sonmon` `caday` | khách điếm · tửu lâu Giang Nam · rừng trúc · cổng sơn môn · cầu dây qua vực |
| Môn phái | `daiden` `sanluyenvo` `luankiem` `dinhgiaophai` `hoatu` `danphong` | đại điện chùa núi · sân luyện võ · đỉnh luận kiếm · cung trên đỉnh núi · hang đá có người ở · đan phòng |
| Nơi chốn | `daohoa` `tuyettinhcoc` `quanai` | đảo hoa đào giữa biển · thung lũng kín · quan ải biên tái |

**11 vai** `hiepkhach` `nuhiep` `daosi` `chuongmon` `detu` `nudetu` `satthu` `tieunhi` `caibang` `magiao` `laotienboi` — mỗi vai 2–3 bộ đồ.

**Tư thế** `xuatkiem` `vungkiem` `thukiem` `phongchuong` `vancong` `ngoithien` `khinhcong` `phattayao` `uongho` `diemhuyet` `chonggaycai` · **chiêu thức** `giangLongChuong` `lucmach` `haptinh` `kiemtranthe` `phongamkhi` `xuatkiemkhi` `phatchuong` `vanconghao`.
**Thế đôi** `daukiem` `dodon` `truyennoiluc` `dochen` `dochuong` `truyennoiluc2`.
**Biểu cảm** `quyet_sat` `ngaonghe` `noithuong` `cuongong`.
**Cận tay** `namchuoi` `batquyet` `camchen` `rutamkhi` · **cận vật** `kiemtua` `ngocboi` `bikip` `holoruou`.
**Đồ vật** kiếm, kiếm có tua, đao, đao đơn, giá kiếm, vò rượu, chén rượu, hồ lô rượu, bia đá, cờ phướn, bao hành lý, bàn tính, ngọc bội, bí kíp, ám khí, gậy đánh chó, mộc nhân, lư hương, đan lò, giường đá, quạt lông, roi mềm, trủy thủ, phi tiêu, ngân châm, thiết phiến, trường thương, song côn, mặt nạ sắt.
**Mũ** `nonrong` `daoquan` `khanbit` · **con vật** `ung` `ran`.
**Đồ hoạ** `bandogiangho` (bản đồ giang hồ, đường đi hiện dần) · `phohe` (phổ hệ môn phái) · `bikip` (trang bí kíp có huyệt đạo) · `chienthu` (thư chiến ước có dấu son).

## 7. Bộ Tây Du Ký
Tư liệu tạo hình: [tu-lieu-taydu.md](tu-lieu-taydu.md) — bám bản 1986 và tranh minh hoạ tiểu thuyết.

**8 bối cảnh** `thuyliem` `hoaquason` `longcung` `thiendinh` `nguhanhson` `loiamtu` `hoadiemson` `dongyeu` (mỗi cảnh 5 góc máy).

**10 vai** `ngokhong` `batgioi` `satang` `duongtang` `quanam` `ngochoang` `laoquan` `thienbinh` `yeunu` `longvuong`.
Đường Tăng dùng chung cấu trúc với vai `nhasu` có sẵn, chỉ đổi sang cà sa gấm đỏ và mũ Thất Phật mạ vàng.

**Tư thế** `muagay` `candauvan` `nhinxatay` `vacdinhba` `niemchu` `bitroi` `bayluon` `haoquangthan` `thanthongsang` `phunlua`.
**Thế đôi** `baisu` `apgiai` `giaochien`. **Biểu cảm** `tinhquai` `thamlam` `tubi` `kinhhoang`.
**Cận tay** `namgay` `batan` `lantrang` · **cận vật** `thietbang` `vongkimco` `kinhthu` `batvang`.
**Đồ vật** thiết bảng, đinh ba, bảo trượng, vòng kim cô, bát vàng, hồ lô tím, quạt ba tiêu, cuộn kinh, tràng hạt, đào tiên, đám mây, lò bát quái, bùa chú, chuông tiên, cột đá.
**Mũ** `kimco` (mặt khỉ + vòng kim cô) · `longtri` (mũ lông trĩ) · `tailon` (đầu lợn) · `tyluc` · `binhthien` · `mungoc`.
**Phụ** `chuoiso` (chuỗi chín sọ) · `daho` (quần da hổ) · `cakhasa`.
**Con vật** `khi` `rong` `hotrang`.
**Đồ hoạ** `duongthinhkinh` (bản đồ đường đi, chạy dần qua các chặng) · `trangkinh` (trang kinh chữ dọc) · `labua` (lá bùa, nét son viết dần).

## 8. Lớp điện ảnh, chuyển động, hiệu ứng
Ba file dùng chung cho cả kho Việt lẫn hai bộ mới — chi tiết cách gọi ở [phong-cach.md](phong-cach.md).
- `dienanh.js` — sương theo chiều sâu, bụi sáng, nở sáng ở vùng chói, màu phim, tia nắng, biển mây, mờ mép.
- `chuyendong.js` — easing, nối mượt hai tư thế, nhịp thở, lắc mềm cho tóc và vạt áo, máy trôi, rung khi va chạm, vệt mờ chuyển động.
- `vocong.js` — 26 hiệu ứng khí công và thần thông, gọi được trong cảnh (`vat(g,'hieuung',…)`), trong tư thế (`vatTren`) và trong thế đôi (`giua`).


---

## 9. Bộ sử Việt theo thời đại
Chi tiết, nguồn và chỗ nào là dựng: [tu-lieu-vietsu.md](tu-lieu-vietsu.md).

### 9a. An Dương Vương – Âu Lạc (`vietsu-aulac.js`)
- **Bối cảnh (5)**: `coloa` `dienaulac` `xuongduc` `biencungduong` `langaulac`
- **Vai (6)**: `anduongvuong` `mychau` `trongthuy` `caolo` `linhaulac` `thoducdong`
- **Đồ vật**: `nothan` `muitendong` `khuonduc` `longngong` `giengngoc` `thapdong` `riuxeo` `luoicaydong` `daudong` `cocnhaSan`
- **Con vật**: `ngong` `ruathan` — **Đồ hoạ**: `sodoculoa` `truyennothan`
- **Tư thế**: `bannothan` `dangno` `railongngong` `ducdong` `xaykhuon` `dongtrong` `chemcon` `nguatroi`
- **Thế đôi**: `traono` `tienbiet` `cuucon` — **Biểu cảm**: `oan` `hoihan` `quyetgiu`
- Hai hàm dùng chung: `datDap()` đất đắp, `daTang()` đá tảng — thay cho `tuongDat`/`tuongDa` vốn vẽ ra mạch gạch.

### 9b. Thời Trần – thế kỷ XIII (`vietsu-tran.js`)
- **Bối cảnh (5)**: `bachdang` (góc `toan trung can song thap coc`) · `dienhong` · `doanhtran` · `bocamcoc` · `yentu`
- **Vai (8)**: `vuatran` `tuongtran` `linhtran` `bolaodienhong` `thuyquantran` `linhnguyen` `tuongnguyen` `thiendugia`
- **Đồ vật**: `coctran` `thuyenchientran` `gayvanthuong` `khiendamay` `batsat` `hichtuongsi` `tambaidienhong` `chamchuhai` `ducngua` `loimoc`
- **Cờ hiệu & đội hình**: `cosoaitran` `colenh` `hanggiao` `hangkhientran` `doicung` `doithuyen`
- **Hiệu ứng trận sông**: `vat(g,'tranSong',…,{loai:'khoi'|'lua'|'song'|'ten'})`; hàm riêng `khoiThuyen` `luaThuyen` `songDanh` `tenRoiNuoc`; mặt sông động `matSong()`
- **Tư thế**: `camvanthuong` `damcoc` `cheokhien` `cheothuyen` `hohich` `dongthanh` `quygoi` `vietchu` `phonglao` `trungtennga` `nhayxuongnuoc` `giuongkhien` `vacco` `phatlenh`
- **Thế đôi**: `hoinghi` `chandanh` `batsong` — **Biểu cảm**: `cam_phan` `khangkhai` `trangnghiem`
- **Cận**: `camvanthuong` `damcocsong` `chamsatthat`; cận vật `hichtuongsi` `coctran` `tambaidienhong` `gayvanthuong` `batsat` `cosoaitran`
- **Đồ hoạ**: `bandobachdang` `hichchu`

### 9c. Thời Lê – Lam Sơn và quân Minh (`vietsu-le.js`)
- **Bối cảnh (5)**: `lamson` `chilang` `dongquan` `hoguom` `lamkinh`
- **Vai (8)**: `leloi` `nguyentrai` `nghiaquan` `nunghiaquan` `tuongminh` `linhminh` `quanvanle` `danphu`
- **Đồ vật**: `guomthuanthien` `anbac` `binhngocuon` `bialamson` `hoaphao` `thuyennan` `conghia` `comminh` `voiga` `damoc`
- **Con vật**: `ruavang` — **Đội hình**: `doinghiaquan` `doiminh`
- **Tư thế**: `rutguom` `giuongguom` `traguom` `phuckich` `vietbinhngo` `banphao` `vacgao` `keoxe`
- **Thế đôi**: `traoguom` `bathang` `bansacho` — **Biểu cảm**: `uatuc` `hanhoan`
- **Đồ hoạ**: `bandochilang` `binhngodaicao`

---

## 10. Bộ quân đội dùng chung (`quandoi.js`)
Không gắn triều đại — mũ, giáp, cờ chồng lên trên mới quyết định thời. Chi tiết: [tu-lieu-quandoi.md](tu-lieu-quandoi.md).
- **Đồ nghề**: `giaotran` `khientran` `cung` `no` `bauten` `cotran` `trongtran` `tuva` `chongngua` `raonhon` `tandu` `banhvoi` `cotamgiac` `muitendong`
- **Con vật**: `voichien` (voi + bành) · `nguachien` (ngựa + yên + bàn đạp)
- **Vai**: `nutuong` `tuongquan` `kybinh` `linhgiao` — **Mũ**: `mutuong` `mutru` — **Phủ**: `choang`
- **Tư thế (17)** gồm `ghimgiao` `xungphong` `damgiao` `chekhien` `chemxuong` `bancung` `giuongno` `nemlao` `tungho` `danhtrong` `thoituva` `trungdon` `gucnga` `quyhang` `cuoingua` `cuoivoi` `cuoinguagiao`
- **Thế đôi (5)**: `daugiao` `chemkhien` `vatnhau` `hatnga` `giaochien`
- **Hiệu ứng trận trên bộ**: `vat(g,'tranBo',…,{loai:'ten'|'khoi'|'bui'|'giao'|'khien'|'co'|'bong'|'lua'|'mau'})`, hoặc gọi thẳng `muaten` `khoilua` `buitran`
- **Khối đám đông**: `doiquan` `hangkhien` `xungtran` `tran`

---

## 11. Cổ tích Việt (`cotich.js`)
Tạo hình bám tranh truyện cổ tích, không bám khảo cổ. Chi tiết: [tu-lieu-cotich.md](tu-lieu-cotich.md).
- **Bối cảnh (5)**: `rungcotich` `leugocda` `daohoang` `aolang` `nuitanvien`
- **Vai (10)**: `thachsanh` `lythong` `maiantiem` `vantiem` `betraidao` `cotam` `cocam` `sontinh` `thuytinh` `tieuphugia`
- **Đồ vật**: `riu` `gocay` `duahau` (`tron`/`bo`/`mieng`) `ganhcui` `dontre` `caytretramdot` `hainguoi` `yemdao` `hudat` `xuongca` `thuyenmui` `nuicao` `nuocdang`
- **Con vật**: `quakhoang` `cabong` `chimvang`
- **Tư thế**: `vacriu` `bonriu` `canmieng` `omdua` `gieohat` `chomsay` `vongcay` `ganhdon` `chithang` `danbau`
- **Thế đôi**: `duhen` `chiadua` `chongnuoc` — **Biểu cảm**: `ngaynghe` `tinhranh` `tuituy`
- **Tóc / mũ / phủ**: `buiduoi` (búi có đuôi) · `khanmoqua` · `khanbuoc` · `khoacvai` · `aokhongtay`
- **Đồ hoạ**: `dodaocotich` `ketruyen`

---

## 12. Khuôn mặt
`DANGMAT` có **20 dáng**: `tron xoan vuong dai gay bau nhon banh hop phinh dien tamgiac moc det` và 6 dáng nét cổ thêm sau: `gocao` (gò má cao) · `tranvat` (trán vát) · `hamban` (hàm bạnh) · `dailoi` (dài, cằm lồi) · `tronco` · `vuongco`.
Thêm `taiDai: 1` cho tai dài (vai cao tuổi, nhà tu). Râu thêm `bachom` `bachomdai` `camchi` `quaiham`. Dấu mặt thêm `seochem` `xamtran` `xamcam`.
**Mỗi vai trong kho có một tổ hợp (dáng mặt, mắt, mày, mũi, miệng) riêng** — không vai nào trùng vai nào.

### Bốn bối cảnh thời Trần (thay bản dáng Nguyễn)

| Tên | Nhãn | Góc máy |
|---|---|---|
| `congthanhtran` | Cổng thành Thăng Long | toan · trung · can · thap · cong |
| `kechotran` | Kẻ Chợ Thăng Long | toan · trung · can · thap · sap |
| `bencangtran` | Thương cảng Vân Đồn | toan · trung · can · thap · ben · bien |
| `langtran` | Lăng Trần ở An Sinh | toan · trung · can · thap · bia |

Dùng bốn cái này cho mọi tập thời Lý – Trần. `congthanh`, `kecho`, `thuongcang`, `langvua` vẫn còn,
dành cho thời Lê trung hưng về sau. Xem `tu-lieu-vietsu.md` để biết chi tiết nào có căn cứ.
