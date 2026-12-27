// tuongnhantran.js — 12 nhan vat CO TEN cua cuoc khang chien chong Nguyen - Mong.
// Moi nguoi mot khuon mat, bo rau, vóc dang, mau giap rieng de nhan ra ngay qua cac canh.
// Hai phe tach bach: Tran = xanh reu / nau dat / do son, mu da tron hoac mu tru chop ngan.
//                    Nguyen = xanh thep lanh / do sam, mu tru chop nhon co che gay, ria mep.
// Nguon: references/tu-lieu-vietsu.md. Dien mao la DUNG (su khong ta mat mui), chi giu dung
// tuoi tac, chuc vu, phe va loai giap.
import { themVai } from './vai.js';
import { themMu } from './mu.js';
import { kh, net, curve, R, ell, toi, INK } from './but.js';

// ---- mu rieng cho tuong soai ----
themMu('musoaitran', { truoc(g, v) { const c = v.muC || '#3a3a42';          // mu soai: chop tron, vanh rong, chom long do
  kh(g, curve([[-50, -42, 1], [-47, -68], [0, -84, 1], [47, -68], [50, -42, 1]]), c,
    (q) => { net(q, [[-36, -60], [36, -60]], 3, toi(c, 0.3), 0.7); }, 3.2, INK);
  kh(g, curve([[-66, -40, 1], [0, -56], [66, -40, 1], [0, -22]]), toi(c, 0.18), null, 3, INK);   // vanh rong
  kh(g, ell(0, -80, 9, 8), '#d8b24a', null, 2.4, INK);
  for (const u of [-1, 1]) kh(g, curve([[u * 14, -82, 1], [u * 30, -96], [u * 40, -88], [u * 20, -78, 1]]), '#a8352c', null, 2.2, INK); } });

themMu('mutrunguyen', { truoc(g, v) { const c = v.muC || '#8a9298';         // mu tru Nguyen: chop nhon cao, hai canh che gay
  kh(g, curve([[-42, -34, 1], [-40, -62], [0, -96, 1], [40, -62], [42, -34, 1]]), c,
    (q) => { net(q, [[0, -90], [0, -38]], 3, toi(c, 0.3), 0.7); net(q, [[-28, -56], [28, -56]], 2.8, toi(c, 0.26), 0.6); }, 3.2, INK);
  kh(g, R(-46, -38, 92, 12, 3), toi(c, 0.26), null, 2.6, INK);
  net(g, [[0, -96], [0, -120]], 4.4, '#a8352c'); kh(g, ell(0, -124, 6, 8), '#a8352c', null, 2, INK);
  for (const u of [-1, 1]) kh(g, curve([[u * 42, -32, 1], [u * 58, 10], [u * 50, 48], [u * 30, 36, 1]]), toi(c, 0.14),
    (q) => { for (let j = 0; j < 4; j++) net(q, [[u * 33, -14 + j * 15], [u * 54, -8 + j * 15]], 2.2, toi(c, 0.3), 0.6); }, 2.8, INK); } });

themMu('mukimkhoi', { truoc(g, v) { const c = v.muC || '#c8a24a';
  kh(g, curve([[-46, -38, 1], [-44, -66], [0, -86, 1], [44, -66], [46, -38, 1]]), c,
    (q) => { net(q, [[-32, -58], [32, -58]], 3, '#8a6a22', 0.7); }, 3.2, INK);
  kh(g, curve([[-58, -36, 1], [0, -48], [58, -36, 1], [0, -22]]), '#8a6a22', null, 3, INK);
  net(g, [[0, -86], [0, -108]], 4, '#2f4f6a'); kh(g, ell(0, -112, 6, 7), '#2f4f6a', null, 2, INK); } });

// ---- bo do dung chung ----
const giapTran = (mau, giap, choang) => ({ ao: { k: 'giao', tay: 'hep', mau, lot: '#ddd3bc' },
  duoi: { k: 'quan', mau: toi(mau, 0.3) }, chan: { k: 'ung', mau: '#3a2c22' },
  phu: [{ k: 'giaplamel', mau: giap }, ...(choang ? [{ k: 'choang', mau: choang }] : [])] });
const giapNguyen = (mau, giap, choang) => ({ ao: { k: 'giao', tay: 'hep', mau, lot: '#cfd6dc' },
  duoi: { k: 'quan', mau: toi(mau, 0.3) }, chan: { k: 'ung', mau: '#2b2630' },
  phu: [{ k: 'giaplamel', mau: giap }, ...(choang ? [{ k: 'choang', mau: choang }] : [])] });
const aoThuong = (mau, lot) => ({ ao: { k: 'giao', tay: 'thuong', mau, lot: lot || '#e4dcc6' },
  duoi: { k: 'quan', mau: toi(mau, 0.26) }, chan: { k: 'hai', mau: '#4a3524' }, phu: [{ k: 'that', mau: '#6b4a30' }] });
const TOCG = { sau: 'buigay', truoc: 'chainguoc' };

// =========================== PHE TRAN ===========================
// 1. Tran Quoc Tuan — Hung Dao Dai Vuong, tong chi huy ca ba lan.
//    Dang cao, mat dai xuong quai ham ro, rau dai, may ram: ve tram tinh cua nguoi cam quan.
themVai('tranquoctuan', { nhom: 'vietco', nhan: 'Trần Quốc Tuấn', nuoc: 'Đại Việt', tuoi: 58, da: 3,
  mat: 'dailoi', kmat: 'sau', kmay: 'ram', mui: 'khoam', kmieng: 'rong', rau: 'dai', dang: 'cao',
  tocC: '#55504c', toc: TOCG, tuthe: 'camvanthuong',
  bo: { tran: { ...giapTran('#4a5a4e', '#6a4a2a', '#8a2f28'), dau: { mu: 'musoaitran', muC: '#3a3a42' } },
    le: { ao: { k: 'giao', tay: 'thung', mau: '#2f4f6a', lot: '#e4dcc6', van: 'may', vanC: '#8fb0cc' },
      duoi: { k: 'quan', mau: '#28384a' }, chan: { k: 'hai', mau: '#3a2c22' },
      phu: [{ k: 'daidai', mau: '#6a2a2a' }], dau: { mu: 'mudauhotran' } },
    thuong: { ...aoThuong('#5a6356'), dau: { mu: 'khanxeptran' } } } });

// 2. Tran Quang Khai — Thuong tuong Thai su, chu tuong tran Chuong Duong 1285.
//    Em vua, van vo song toan: mat vuong, rau cam chi gon, dang vua.
themVai('tranquangkhai', { nhom: 'vietco', nhan: 'Trần Quang Khải', nuoc: 'Đại Việt', tuoi: 44, da: 2,
  mat: 'vuongco', kmat: 'dai', kmay: 'thang', mui: 'tron', kmieng: 'day', rau: 'camchi', dang: 'vua',
  tocC: '#3e3832', toc: TOCG, tuthe: 'camguomlac',
  bo: { tran: { ...giapTran('#3f5a6a', '#5a6a72', '#2f4f6a'), dau: { mu: 'mutrutran', muC: '#9aa3aa' } },
    le: { ao: { k: 'vien', tay: 'thung', mau: '#2f5a4a', lot: '#eee6d2', van: 'may', vanC: '#8fc4a8', dai: 140, thung: 40 },
      duoi: { k: 'quan', mau: '#28463a' }, chan: { k: 'hia', mau: '#2b2532' },
      phu: [{ k: 'daidai', mau: '#7a5a2a' }], dau: { mu: 'phocdau' } },
    thuong: { ...aoThuong('#4a6358'), dau: { mu: 'khanxeptran' } } } });

// 3. Tran Nhat Duat — Chieu Van Vuong, chu tuong tran Ham Tu 1285. Gioi tieng cac dan toc.
//    Tre hon, mat thanh, rau ria mep, dang cao gay: ve mot nguoi hoc rong.
themVai('trannhatduat', { nhom: 'vietco', nhan: 'Trần Nhật Duật', nuoc: 'Đại Việt', tuoi: 32, da: 1,
  mat: 'nhon', kmat: 'dai', kmay: 'thang', mui: 'nhon', kmieng: 'nho', rau: 'ria', dang: 'cao',
  tocC: '#2e2a28', toc: TOCG, tuthe: 'chithang',
  bo: { tran: { ...giapTran('#4a6a5a', '#7a6a3a', '#3f6a52'), dau: { mu: 'mutrutran', muC: '#a8b0b6' } },
    le: { ao: { k: 'vien', tay: 'thung', mau: '#4a7a6a', lot: '#f0e8d4', dai: 138, thung: 38 },
      duoi: { k: 'quan', mau: '#3a5f52' }, chan: { k: 'hia', mau: '#2b2532' },
      phu: [{ k: 'daidai', mau: '#6a5a2a' }], dau: { mu: 'khanvan' } },
    thuong: { ...aoThuong('#5f7a68'), dau: { mu: 'khanxeptran' } } } });

// 4. Tran Khanh Du — Phó tuong Van Don, danh tan doan thuyen luong Truong Van Ho 1288.
//    Tung bi giang chuc, lam nghe ban than: mat go, da sam, rau quai ham, dang dam.
themVai('trankhanhdu', { nhom: 'vietco', nhan: 'Trần Khánh Dư', nuoc: 'Đại Việt', tuoi: 46, da: 4,
  mat: 'gocao', kmat: 'xech', kmay: 'ram', mui: 'cao', kmieng: 'rong', rau: 'quaiham', dang: 'dam',
  tocC: '#33302c', toc: { sau: 'buito', truoc: 'relech' }, tuthe: 'chongnanh',
  bo: { tran: { ...giapTran('#5a4a3a', '#6a5a3a', '#8a4a22'), dau: { mu: 'mutrutran', muC: '#8d969c' } },
    thuy: { ao: { k: 'giao', tay: 'hep', mau: '#4a5a62', lot: '#d8cfba' }, duoi: { k: 'kho', mau: '#3a4046' },
      chan: { k: 'dat' }, phu: [{ k: 'that', mau: '#7a4a2a' }], dau: { mu: 'nonbatam' } },
    thuong: { ...aoThuong('#6a5a46'), dau: { mu: 'khanxeptran' } } } });

// 5. Pham Ngu Lao — tuong tre tu hang dan, danh Tay Ket, truy kich Thoat Hoan.
//    Tich dan gian: ngoi dan sot bi giao dam vao dui ma khong hay. Dang dam, mat tron, tre.
themVai('phamngulao', { nhom: 'vietco', nhan: 'Phạm Ngũ Lão', nuoc: 'Đại Việt', tuoi: 28, da: 3,
  mat: 'banh', kmat: 'to', kmay: 'cum', mui: 'cao', kmieng: 'day', rau: 'lunphun', dang: 'dam',
  tocC: '#2b2724', toc: { sau: 'buigay', truoc: 'ngan' }, tuthe: 'camgiao',
  bo: { tran: { ...giapTran('#55614e', '#7a5a2a', '#a8352c'), dau: { mu: 'mutrutran', muC: '#8d969c' } },
    thuong: { ao: { k: 'giao', tay: 'hep', mau: '#6a6252', lot: '#ddd3bc' }, duoi: { k: 'quan', mau: '#4a463c' },
      chan: { k: 'dat' }, phu: [{ k: 'that', mau: '#6b4a30' }], dau: { mu: 'khanxeptran' } } } });

// 6. Tran Quoc Toan — Hoai Van Hau, 16 tuoi, bop nat qua cam vi khong duoc du hoi ban.
//    Co riêng sau chu "Pha cuong dich, bao hoang an". Mat tre, chua co rau.
themVai('tranquoctoan', { nhom: 'vietco', nhan: 'Trần Quốc Toản', nuoc: 'Đại Việt', tuoi: 16, da: 1,
  mat: 'tron', kmat: 'to', kmay: 'thang', mui: 'be', kmieng: 'nho', dang: 'vua',
  tocC: '#262220', toc: { sau: 'buigay', truoc: 'regiua' }, tuthe: 'camgiao',
  bo: { tran: { ...giapTran('#6a5a46', '#c8a24a', '#a8352c'), dau: { mu: 'mukimkhoi' } },
    thuong: { ...aoThuong('#7a6a52'), dau: { mu: 'khanxeptran' } } } });

// 7. Yet Kieu — gia no cua Tran Hung Dao, tai loi nuoc, duc thuyen giac.
//    Dan chai: da den, toc bui, coi tran khi xuong nuoc.
themVai('yetkieu', { nhom: 'vietco', nhan: 'Yết Kiêu', nuoc: 'Đại Việt', tuoi: 30, da: 5,
  mat: 'moc', kmat: 'to', kmay: 'ram', mui: 'cao', kmieng: 'rong', rau: 'lunphun', dang: 'dam',
  tocC: '#1f1c1a', toc: { sau: 'buito', truoc: 'roi' }, tuthe: 'lan',
  bo: { thuy: { ao: { k: 'doi', tay: 'tran', mau: '#4a5a52', lot: '#cfd6cc' }, duoi: { k: 'kho', mau: '#3a4a44' },
      chan: { k: 'dat' }, phu: [{ k: 'that', mau: '#6b4a30' }] },
    thuong: { ao: { k: 'giao', tay: 'hep', mau: '#5f6a5a', lot: '#ddd3bc' }, duoi: { k: 'quan', mau: '#45503f' },
      chan: { k: 'dat' }, phu: [{ k: 'that', mau: '#6b4a30' }], dau: { mu: 'khanxeptran' } } } });

// 8. Da Tuong — gia no thu hai, suc khoe, theo Hung Dao den cuoi.
themVai('datuong', { nhom: 'vietco', nhan: 'Dã Tượng', nuoc: 'Đại Việt', tuoi: 34, da: 4,
  mat: 'vuongco', kmat: 'sup', kmay: 'ram', mui: 'cao', kmieng: 'day', rau: 'bachom', dang: 'dam',
  tocC: '#231f1d', toc: { sau: 'buito', truoc: 'ngan' }, tuthe: 'vacco',
  bo: { tran: { ...giapTran('#4f5a46', '#6a5a3a'), dau: { mu: 'mudauhotran', muC: '#2f2f36' } },
    thuong: { ...aoThuong('#5a6150'), dau: { mu: 'khanxeptran' } } } });

// 9. Vua Tran Nhan Tong — vua thu ba nha Tran, cung Thuong hoang chu tri hai lan khang chien sau.
themVai('trannhantong', { nhom: 'vietco', nhan: 'Vua Trần Nhân Tông', nuoc: 'Đại Việt', tuoi: 30, da: 1,
  mat: 'dien', kmat: 'dai', kmay: 'thang', mui: 'nhon', kmieng: 'rong', rau: 'camchi', dang: 'cao',
  tocC: '#2e2a26', toc: TOCG, tuthe: 'chapbung',
  bo: { le: { ao: { k: 'vien', tay: 'thung', mau: '#b5382e', lot: '#f4ead2', van: 'may', vanC: '#e8c46a', dai: 148, thung: 48 },
      duoi: { k: 'quan', mau: '#8c2a24' }, chan: { k: 'hia', mau: '#2b2532' },
      phu: [{ k: 'daidai', mau: '#d8b24a' }], dau: { mu: 'cuulong' } },
    tran: { ...giapTran('#7a3a2e', '#c8a24a', '#b5382e'), dau: { mu: 'mukimkhoi' } },
    thuong: { ...aoThuong('#8a6a4a'), dau: { mu: 'khandong', muC: '#8c2a24' } } } });

// =========================== PHE NGUYEN ===========================
// 10. Thoat Hoan — Tran Nam Vuong, con Hot Tat Liet, chi huy hai lan sau.
//     Dan gian ke chui ong dong chay ve. Mat vuong, ria mep, dang dam, giap xanh thep.
themVai('thoathoan', { nhom: 'nuockhac', nhan: 'Thoát Hoan', nuoc: 'Nguyên', tuoi: 36, da: 1,
  mat: 'hamban', kmat: 'xech', kmay: 'ram', mui: 'khoam', kmieng: 'rong', rau: 'vuongria', dang: 'dam',
  tocC: '#2b2622', toc: { sau: 'tet', truoc: 'relech' }, tuthe: 'chongnanh',
  bo: { tran: { ...giapNguyen('#4f5f73', '#8a9298', '#8c2f26'), dau: { mu: 'mutrunguyen', muC: '#9aa3aa' } },
    le: { ao: { k: 'vien', tay: 'thung', mau: '#3a4a62', lot: '#e0e4ea', van: 'may', vanC: '#9ab4cc', dai: 142, thung: 40 },
      duoi: { k: 'quan', mau: '#2f3c50' }, chan: { k: 'ung', mau: '#2b2630' },
      phu: [{ k: 'daidai', mau: '#8c2f26' }], dau: { mu: 'mulong' } },
    chay: { ...giapNguyen('#45536a', '#6a7279'), dau: { mu: 'khanran', muC: '#3f4a5c' } } } });

// 11. O Ma Nhi — tuong thuy quan Nguyen, bi bat song o Bach Dang 1288.
//     Gia hon, rau de nhon, mat go, giap xanh tham co vien do.
themVai('omanhi', { nhom: 'nuockhac', nhan: 'Ô Mã Nhi', nuoc: 'Nguyên', tuoi: 50, da: 2,
  mat: 'gocao', kmat: 'sau', kmay: 'ram', mui: 'cao', kmieng: 'day', rau: 'de', dang: 'dam',
  tocC: '#403a34', toc: { sau: 'tet', truoc: 'relech' }, tuthe: 'camguomlac',
  bo: { tran: { ...giapNguyen('#3f4a5c', '#7a828a', '#6a2a24'), dau: { mu: 'mutrunguyen', muC: '#7a828a' } },
    thuy: { ao: { k: 'giao', tay: 'hep', mau: '#45536a', lot: '#cfd6dc' }, duoi: { k: 'quan', mau: '#333f52' },
      chan: { k: 'ung', mau: '#2b2630' }, phu: [{ k: 'giaplamel', mau: '#6a7279' }], dau: { mu: 'mutru' } } } });

// 12. Toa Do — tuong Nguyen danh len tu Chiem Thanh, tu tran o Tay Ket 1285.
themVai('toado', { nhom: 'nuockhac', nhan: 'Toa Đô', nuoc: 'Nguyên', tuoi: 45, da: 3,
  mat: 'det', kmat: 'xech', kmay: 'cum', mui: 'khoam', kmieng: 'rong', rau: 'bachom', dang: 'vua',
  tocC: '#38322c', toc: { sau: 'tet', truoc: 'relech' }, tuthe: 'camgiaolac',
  bo: { tran: { ...giapNguyen('#56485c', '#8a8290', '#8c2f26'), dau: { mu: 'mutrunguyen', muC: '#8a8290' } },
    thuong: { ao: { k: 'giao', tay: 'hep', mau: '#4a4452', lot: '#ddd8e0' }, duoi: { k: 'quan', mau: '#393442' },
      chan: { k: 'ung', mau: '#2b2630' }, phu: [{ k: 'that', mau: '#6a4a30' }], dau: { mu: 'khanran', muC: '#4a4452' } } } });

// 13. Truong Van Ho — tuong coi doan thuyen luong, bi Tran Khanh Du danh tan o Van Don.
themVai('truongvanho', { nhom: 'nuockhac', nhan: 'Trương Văn Hổ', nuoc: 'Nguyên', tuoi: 42, da: 3,
  mat: 'phinh', kmat: 'sup', kmay: 'thang', mui: 'cao', kmieng: 'day', rau: 'ria', dang: 'bau',
  tocC: '#35302a', toc: { sau: 'tet', truoc: 'relech' }, tuthe: 'chapbung',
  bo: { thuy: { ao: { k: 'giao', tay: 'hep', mau: '#5a5248', lot: '#ddd6c6' }, duoi: { k: 'quan', mau: '#443e36' },
      chan: { k: 'ung', mau: '#2b2630' }, phu: [{ k: 'giaplamel', mau: '#7a7268' }], dau: { mu: 'mutru' } },
    chay: { ao: { k: 'giao', tay: 'hep', mau: '#4e4740', lot: '#cfc8ba' }, duoi: { k: 'quan', mau: '#3a352f' },
      chan: { k: 'dat' }, phu: [{ k: 'that', mau: '#6a4a30' }] } } });
