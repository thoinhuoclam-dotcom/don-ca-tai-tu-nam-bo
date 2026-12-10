export type InstrumentVoice =
  | 'kim'
  | 'tranh'
  | 'bau'
  | 'guitar'
  | 'co'
  | 'songlang';

export interface ChapterMeta {
  id: string;
  indexLabel: string;
  shortTitle: string;
  fullTitle: string;
}

export interface InstrumentExhibit {
  id: InstrumentVoice;
  accession: string;
  name: string;
  otherName: string;
  category: string;
  role: string;
  material: string;
  technique: string;
  description: string;
  imagePath?: string;
  caption: string;
  sampleNoteHz: number;
}

export interface PentatonicNote {
  id: string;
  label: string;
  solfege: string;
  hz: number;
  meaning: string;
}

export type ClassicGroupId = 'all' | 'bac' | 'nam' | 'oan' | 'ha';

export interface ClassicPiece {
  order: number;
  title: string;
  group: Exclude<ClassicGroupId, 'all'>;
  groupLabel: string;
  character: string;
}

export interface QuizQuestion {
  id: number;
  topic: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export const HERO_IMAGE =
  '/src/assets/images/hero_don_ca_tai_tu_1796906140841.jpg';
export const DA_CO_IMAGE =
  '/src/assets/images/heritage_da_co_hoai_lang_1796906144394.jpg';

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'chuong-1',
    indexLabel: '01',
    shortTitle: 'Khởi nguồn',
    fullTitle: 'Chương 01 · Khởi Nguồn & Di Sản UNESCO',
  },
  {
    id: 'chuong-2',
    indexLabel: '02',
    shortTitle: 'Tinh thần',
    fullTitle: 'Chương 02 · Tinh Thần Tài Tử & Sông Nước',
  },
  {
    id: 'chuong-3',
    indexLabel: '03',
    shortTitle: 'Nhạc cụ',
    fullTitle: 'Chương 03 · Nhạc Cụ & Thanh Âm Ngũ Cung',
  },
  {
    id: 'chuong-4',
    indexLabel: '04',
    shortTitle: '20 Bản tổ',
    fullTitle: 'Chương 04 · 20 Bài Bản Tổ & Dạ Cổ Hoài Lang',
  },
  {
    id: 'chuong-5',
    indexLabel: '05',
    shortTitle: 'Minigame',
    fullTitle: 'Chương 05 · Chuyển Tiếp Sang Minigame',
  },
];

export const KEY_FACTS = [
  {
    metric: '05 / 12 / 2013',
    label: 'UNESCO ghi danh',
    detail: 'Di sản văn hóa phi vật thể đại diện của nhân loại tại Baku',
  },
  {
    metric: '21 Tỉnh thành',
    label: 'Không gian di sản',
    detail: 'Lan tỏa khắp vùng Đông và Tây Nam Bộ',
  },
  {
    metric: '20 Bài bản tổ',
    label: 'Hệ thống kinh điển',
    detail: 'Chia thành 4 hơi điệu: 6 Bắc, 3 Nam, 4 Oán, 7 Hạ',
  },
  {
    metric: '5 Chữ nhạc',
    label: 'Hệ thống ngũ cung',
    detail: 'Hò · Xự · Xang · Xê · Cống tạo nên hồn điệu phương Nam',
  },
];

export const TIMELINE_MILESTONES = [
  {
    period: 'Cuối thế kỷ XIX',
    title: 'Giao thoa cung đình và dân gian',
    body: 'Từ nhạc lễ Nam Bộ và nhã nhạc cung đình Huế theo chân các nghệ nhân như Nguyễn Quang Đại, Lê Tài Khí vào phương Nam, dần hình thành lối hòa tấu thính phòng dân gian.',
  },
  {
    period: 'Đầu thế kỷ XX',
    title: 'Định hình 20 bài bản tổ',
    body: 'Các ban đờn tài tử miệt vườn hệ thống hóa lòng bản, phát triển kỹ thuật nhấn nhá ngũ cung và cải tiến nhạc cụ để hòa thanh sâu sắc hơn.',
  },
  {
    period: 'Năm 1919',
    title: 'Dạ cổ hoài lang ra đời tại Bạc Liêu',
    body: 'Cố nhạc sĩ Cao Văn Lầu (Sáu Lầu) sáng tác bản Dạ cổ hoài lang nhịp 2 gồm 20 câu, đặt nền móng cho bài Vọng cổ và sân khấu Cải lương sau này.',
  },
  {
    period: '05 / 12 / 2013',
    title: 'Vinh danh Di sản Nhân loại',
    body: 'UNESCO chính thức ghi danh Nghệ thuật Đờn ca tài tử Nam Bộ vào Danh sách Di sản văn hóa phi vật thể đại diện của nhân loại.',
  },
];

export const SPIRIT_PILLARS = [
  {
    index: '01',
    title: 'Chữ "Tài tử" là tri âm, không phải mưu sinh',
    description:
      'Người chơi đờn, người ca đều là những nghệ sĩ có tài nghệ và am hiểu lòng bản, nhưng tìm đến nhau để giãi bày tâm tư, kết bạn tri kỷ sau giờ lao động chứ không coi đây là nghề bán vé thương mại.',
  },
  {
    index: '02',
    title: 'Không gian miệt vườn bình dị, gần gũi',
    description:
      'Không cần sân khấu rực rỡ ánh đèn. Một bộ ván gỗ bên hiên nhà, dưới bóng dừa mát rượi hay trên chiếc ghe xuôi dòng sông Hậu, bên ấm trà nóng là đủ thành chiếu đờn thâu đêm.',
  },
  {
    index: '03',
    title: 'Hòa tấu ngẫu hứng nhưng chặt chẽ lòng bản',
    description:
      'Mỗi cây đờn có thể biến tấu chữ đờn riêng ("chữ đờn hoa mỹ"), người ca tự do luyến láy, nhưng tất cả vẫn quyện chặt vào khung nhịp Song lang và hơi điệu thống nhất.',
  },
];

export const INSTRUMENTS: InstrumentExhibit[] = [
  {
    id: 'kim',
    accession: 'HV-01 · Tứ tuyệt',
    name: 'Đàn Kìm',
    otherName: 'Nguyệt cầm',
    category: 'Nhạc cụ dây gảy',
    role: 'Giữ sườn chính và dẫn dắt lòng bản trong ban nhạc tài tử',
    material: 'Gỗ mun hoặc gỗ trắc khảm xà cừ, 2 dây tơ hoặc nilon',
    technique: 'Gảy bằng miếng gảy (móng), nhấn phím sâu tạo độ ngân trầm ấm',
    description:
      'Với hộp đàn tròn như vầng trăng khuyết và cần đàn dài gắn phím cao, Đàn Kìm được ví như "linh hồn giữ khung" của dàn nhạc. Tiếng đàn đĩnh đạc, tròn trịa, vừa làm điểm tựa cho các nhạc cụ khác vừa phô diễn độ nhấn rung đặc trưng Nam Bộ.',
    imagePath: '/src/assets/images/instrument_dan_kim_1796906141417.jpg',
    caption: 'Hình 02 — Đàn Kìm gỗ mun khảm xà cừ, trụ cột giữ lòng bản.',
    sampleNoteHz: 293.66, // D4 (Hò)
  },
  {
    id: 'tranh',
    accession: 'HV-02 · Tứ tuyệt',
    name: 'Đàn Tranh',
    otherName: 'Đàn Thập lục',
    category: 'Nhạc cụ dây gảy',
    role: 'Tô điểm hoa mỹ, réo rắt như tiếng nước chảy',
    material: 'Gỗ ngô đồng, trắc hoặc cẩm lai; 16 đến 17 dây kim loại, nhạn đàn ngà/gỗ',
    technique: 'Tay phải gảy bằng móng giả, tay trái nhấn rung và vuốt dây bên trái nhạn',
    description:
      'Âm sắc Đàn Tranh trong trẻo, lảnh lót nhưng vẫn rất ngọt ngào nhờ kỹ thuật rung nhấn của tay trái. Trong cuộc chơi tài tử, tiếng đàn tranh thường dệt nên những chùm hoa âm lấp lánh quanh giai điệu chính.',
    imagePath: '/src/assets/images/instrument_dan_tranh_1796906140426.jpg',
    caption: 'Hình 03 — Đàn Tranh 16 dây với hàng nhạn đàn xếp bậc thang.',
    sampleNoteHz: 440.0, // A4 (Xê)
  },
  {
    id: 'bau',
    accession: 'HV-03 · Tứ tuyệt',
    name: 'Đàn Bầu',
    otherName: 'Độc huyền cầm',
    category: 'Nhạc cụ dây gảy một dây',
    role: 'Diễn tả cung bậc tình cảm sâu lắng, da diết nhất',
    material: 'Hộp cộng hưởng gỗ, cần đàn bằng tre hoặc sừng trâu uốn cong, bầu khô, 1 dây thép',
    technique: 'Chạm nhẹ tạo âm bội kết hợp uốn cần đàn để thay đổi cao độ mượt mà',
    description:
      'Chỉ với một dây đàn duy nhất nhưng Đàn Bầu có thể ngân vang đầy đủ mọi âm sắc như tiếng lòng tự sự. Đặc biệt ở các hơi Oán và Nam Ai, tiếng đàn bầu gợi nỗi niềm man mác của người dân sông nước.',
    imagePath: '/src/assets/images/instrument_dan_bau_1796906140718.jpg',
    caption: 'Hình 04 — Đàn Bầu (Độc huyền cầm) với cần tre và quả bầu cộng hưởng.',
    sampleNoteHz: 392.0, // G4 (Xang)
  },
  {
    id: 'guitar',
    accession: 'HV-04 · Cải tiến Nam Bộ',
    name: 'Ghi-ta phím lõm',
    otherName: 'Lục huyền cầm phím lõm',
    category: 'Nhạc cụ dây gảy cải tiến',
    role: 'Kết hợp hài hòa giữa âm lượng vang và khả năng luyến láy ngũ cung',
    material: 'Thùng đàn gỗ gụ/cẩm lai, cần đàn khoét lõm sâu giữa các phím kim loại',
    technique: 'Nhấn mạnh ngón tay vào hõm phím để tạo tiếng luyến (lái) chuẩn hơi điệu Việt',
    description:
      'Là sáng tạo thiên tài của nghệ nhân Nam Bộ đầu thế kỷ XX khi Việt hóa cây đàn Tây Ban Cầm. Nhờ khoét lõm mặt cần đàn, người chơi có thể nhấn dây sâu như Đàn Kìm, tạo ra thanh âm trầm hùng và giàu cảm xúc cho Đờn ca tài tử lẫn Cải lương.',
    imagePath:
      '/src/assets/images/instrument_guitar_phim_lom_1796906141084.jpg',
    caption: 'Hình 05 — Ghi-ta phím lõm với cần đàn khoét hõm đặc trưng.',
    sampleNoteHz: 329.63, // E4 (Xự)
  },
  {
    id: 'co',
    accession: 'HV-05 · Tứ tuyệt',
    name: 'Đàn Cò',
    otherName: 'Đàn Nhị',
    category: 'Nhạc cụ dây kéo (vĩ cầm dân tộc)',
    role: 'Nối liền mạch giai điệu ngân dài, nâng đỡ giọng ca',
    material: 'Bầu cộng hưởng gỗ bọc da trăn/da kỳ đà, cần gỗ thẳng, 2 dây, cung vĩ đuôi ngựa',
    technique: 'Kéo cung vĩ luồn giữa 2 dây kết hợp ngón vuốt, láy tạo âm thanh tựa giọng người',
    description:
      'Với hai dây đàn và chiếc vĩ kéo liên tục, Đàn Cò có khả năng giữ hơi ngân dài mà các nhạc cụ gảy không có được. Tiếng đàn vừa mềm mại, thiết tha, vừa hòa quyện chặt chẽ với giọng ca tài tử.',
    caption: 'Hình 06 — Ký họa bảo tàng Đàn Cò (Nhị) hai dây với bầu da cộng hưởng.',
    sampleNoteHz: 523.25, // C5 (Cống)
  },
  {
    id: 'songlang',
    accession: 'HV-06 · Bộ gõ giữ nhịp',
    name: 'Song Lang',
    otherName: 'Song loan',
    category: 'Nhạc cụ gõ tự thân vang',
    role: 'Cầm chầu, chốt phách và giữ nhịp chính xác cho toàn ban nhạc',
    material: 'Thân gỗ cứng (gỗ trắc/cẩm) khoét rỗng miệng, cần dẻo bằng sừng trâu gắn bi gỗ',
    technique: 'Đặt dưới sàn, dùng mũi chân dậm nhẹ cần gõ vào thân gỗ vào cuối mỗi nhịp',
    description:
      'Nhỏ bé nhưng giữ quyền uy tối thượng trong ban đờn. Một tiếng "cốc" gọn gàng của Song Lang báo hiệu dứt câu, chuyển nhịp hay vào vọng cổ, giúp mọi nhạc công và người ca đồng điệu tuyệt đối.',
    caption: 'Hình 07 — Ký họa bảo tàng Song Lang — chiếc mõ nhỏ giữ nhịp cả chiếu đờn.',
    sampleNoteHz: 1120,
  },
];

export const PENTATONIC_NOTES: PentatonicNote[] = [
  {
    id: 'ho',
    label: 'Hò',
    solfege: 'Rê (D4)',
    hz: 293.66,
    meaning: 'Âm chủ nền tảng, vững chãi như đất phù sa',
  },
  {
    id: 'xu',
    label: 'Xự',
    solfege: 'Mi (E4)',
    hz: 329.63,
    meaning: 'Âm chuyển êm ái, gợi nét mềm mại tự sự',
  },
  {
    id: 'xang',
    label: 'Xang',
    solfege: 'Son (G4)',
    hz: 392.0,
    meaning: 'Âm mở khoáng đạt, vang vọng trên sông nước',
  },
  {
    id: 'xe',
    label: 'Xê',
    solfege: 'La (A4)',
    hz: 440.0,
    meaning: 'Âm nhấn bay bổng, giàu sức biểu cảm',
  },
  {
    id: 'cong',
    label: 'Cống',
    solfege: 'Đô (C5)',
    hz: 523.25,
    meaning: 'Âm cao thanh thoát, tạo độ vút trước khi hồi về',
  },
  {
    id: 'liu',
    label: 'Líu',
    solfege: 'Rê cao (D5)',
    hz: 587.33,
    meaning: 'Quãng tám cao của Hò, làm sáng bừng câu rao',
  },
];

export const CLASSIC_GROUPS: {
  id: ClassicGroupId;
  label: string;
  count: number;
  summary: string;
}[] = [
  {
    id: 'all',
    label: 'Tất cả 20 bài',
    count: 20,
    summary: 'Toàn bộ 20 bài bản tổ — nền tảng kinh điển của Đờn ca tài tử Nam Bộ.',
  },
  {
    id: 'bac',
    label: '6 Bài Bắc',
    count: 6,
    summary: 'Âm điệu vui tươi, rộn rã, phóng khoáng, thường gợi sắc xuân tươi sáng.',
  },
  {
    id: 'nam',
    label: '3 Bài Nam',
    count: 3,
    summary: 'Âm điệu trang nghiêm, sâu lắng, man mác buồn nhẹ và tha thiết.',
  },
  {
    id: 'oan',
    label: '4 Bài Oán',
    count: 4,
    summary: 'Âm điệu ai oán, bi thương, khắc khoải, giàu tính tự sự nội tâm.',
  },
  {
    id: 'ha',
    label: '7 Bài Hạ / Lễ',
    count: 7,
    summary: 'Âm điệu trang trọng, uy nghi, có cội nguồn gắn bó với nhạc lễ cổ truyền.',
  },
];

export const TWENTY_CLASSICS: ClassicPiece[] = [
  { order: 1, title: 'Lưu Thủy Trường', group: 'bac', groupLabel: 'Điệu Bắc', character: 'Nhịp nhàng như dòng nước chảy êm ả' },
  { order: 2, title: 'Xuân Tình', group: 'bac', groupLabel: 'Điệu Bắc', character: 'Tươi vui, rộn ràng sắc xuân phương Nam' },
  { order: 3, title: 'Phú Lục', group: 'bac', groupLabel: 'Điệu Bắc', character: 'Trang nhã, lanh lợi và giàu tính đối đáp' },
  { order: 4, title: 'Bình Bán Chấn', group: 'bac', groupLabel: 'Điệu Bắc', character: 'Khoan thai, vững vàng, giàu sức sống' },
  { order: 5, title: 'Tây Thi', group: 'bac', groupLabel: 'Điệu Bắc', character: 'Uyển chuyển, thanh tú và duyên dáng' },
  { order: 6, title: 'Cổ Bản', group: 'bac', groupLabel: 'Điệu Bắc', character: 'Cổ kính nhưng vẫn sáng rõ chất Bắc' },

  { order: 7, title: 'Nam Xuân', group: 'nam', groupLabel: 'Điệu Nam', character: 'Êm đềm, thanh bình, chan chứa tình người' },
  { order: 8, title: 'Nam Ai', group: 'nam', groupLabel: 'Điệu Nam', character: 'Nỉ non, ngậm ngùi thương cảm sâu sắc' },
  { order: 9, title: 'Đảo Ngũ Cung', group: 'nam', groupLabel: 'Điệu Nam', character: 'Chuyển hệ ngũ cung biến hóa, réo rắt' },

  { order: 10, title: 'Tứ Đại Oán', group: 'oan', groupLabel: 'Điệu Oán', character: 'Bốn lớp sâu lắng, day dứt tâm can' },
  { order: 11, title: 'Giang Nam', group: 'oan', groupLabel: 'Điệu Oán', character: 'Sâu thẳm, hoài niệm bên bến sông xưa' },
  { order: 12, title: 'Phụng Cầu Hoàng', group: 'oan', groupLabel: 'Điệu Oán', character: 'Thiết tha, khắc khoải nỗi niềm tri âm' },
  { order: 13, title: 'Phụng Hoàng', group: 'oan', groupLabel: 'Điệu Oán', character: 'Hào sảng xen lẫn nỗi buồn man mác' },

  { order: 14, title: 'Xàng Xê', group: 'ha', groupLabel: 'Điệu Hạ / Lễ', character: 'Uy nghiêm, chuẩn mực bậc nhất trong lễ nhạc' },
  { order: 15, title: 'Ngũ Đối Thượng', group: 'ha', groupLabel: 'Điệu Hạ / Lễ', character: 'Cân đối, trang trọng, mở đầu nghi thức' },
  { order: 16, title: 'Ngũ Đối Hạ', group: 'ha', groupLabel: 'Điệu Hạ / Lễ', character: 'Trầm ổn, tiếp nối mạch trang nghiêm' },
  { order: 17, title: 'Long Đăng', group: 'ha', groupLabel: 'Điệu Hạ / Lễ', character: 'Hùng tráng như rồng bay, rực rỡ ánh đèn' },
  { order: 18, title: 'Long Ngâm', group: 'ha', groupLabel: 'Điệu Hạ / Lễ', character: 'Trầm mặc, ngân vang sâu thẳm' },
  { order: 19, title: 'Vạn Giá', group: 'ha', groupLabel: 'Điệu Hạ / Lễ', character: 'Khoan dung, rộng mở đầy khí phách' },
  { order: 20, title: 'Tiểu Khúc', group: 'ha', groupLabel: 'Điệu Hạ / Lễ', character: 'Gọn gàng, thanh thoát khép lại bộ bản tổ' },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    topic: 'Di sản UNESCO',
    question:
      'Nghệ thuật Đờn ca tài tử Nam Bộ chính thức được UNESCO ghi danh là Di sản văn hóa phi vật thể đại diện của nhân loại vào ngày nào?',
    options: [
      'Ngày 05 tháng 12 năm 2013',
      'Ngày 15 tháng 08 năm 2010',
      'Ngày 20 tháng 11 năm 2015',
      'Ngày 02 tháng 09 năm 2012',
    ],
    correctIndex: 0,
    explanation:
      'Vào ngày 05/12/2013 tại Baku (Azerbaijan), UNESCO đã chính thức vinh danh Nghệ thuật Đờn ca tài tử Nam Bộ của Việt Nam.',
  },
  {
    id: 2,
    topic: 'Ý nghĩa tên gọi',
    question:
      'Chữ "Tài tử" trong tên gọi Đờn ca tài tử mang ý nghĩa cốt lõi nào?',
    options: [
      'Chỉ những nghệ sĩ trẻ tuổi mới được phép tham gia biểu diễn',
      'Những người có tài nghệ, am hiểu âm nhạc và chơi vì niềm đam mê tri âm',
      'Hình thức biểu diễn bán vé chuyên nghiệp tại các nhà hát lớn',
      'Chỉ dành riêng cho giới quý tộc trong triều đình xưa',
    ],
    correctIndex: 1,
    explanation:
      '"Tài tử" không mang nghĩa nghiệp dư sơ sài, mà tôn vinh những người có tài và chơi đờn ca bằng tâm hồn thanh tao để kết bạn tri kỷ.',
  },
  {
    id: 3,
    topic: 'Nguồn gốc hình thành',
    question:
      'Đờn ca tài tử Nam Bộ được hình thành từ cuối thế kỷ XIX trên cơ sở kết hợp giữa những dòng nhạc nào?',
    options: [
      'Nhạc thính phòng châu Âu và dân ca miền núi phía Bắc',
      'Nhạc lễ, Nhã nhạc cung đình Huế hòa quyện cùng dân ca Nam Bộ',
      'Hát chèo đồng bằng Bắc Bộ và ca trù',
      'Nhạc kịch phương Tây và hò ví giặm miền Trung',
    ],
    correctIndex: 1,
    explanation:
      'Nghệ nhân miền Trung mang Nhạc lễ và Nhã nhạc cung đình Huế vào Nam, giao thoa với lời ăn tiếng nói và dân ca Nam Bộ để tạo nên Đờn ca tài tử.',
  },
  {
    id: 4,
    topic: 'Bộ nhạc cụ Tứ tuyệt',
    question:
      'Bộ nhạc cụ "Tứ tuyệt" truyền thống ban đầu trong Đờn ca tài tử gồm 4 loại nào?',
    options: [
      'Đàn kìm, Đàn cò, Đàn tranh, Đàn bầu',
      'Đàn bầu, Sáo trúc, Trống cơm, Đàn đá',
      'Ghi-ta, Violin, Kèn đồng, Đàn tranh',
      'Đàn tỳ bà, Chiêng đồng, Đàn T’rưng, Sáo mèo',
    ],
    correctIndex: 0,
    explanation:
      'Bộ Tứ tuyệt kinh điển gồm: Đàn kìm (giữ sườn), Đàn tranh (hoa mỹ), Đàn cò (ngân dài) và Đàn bầu (tự sự sâu lắng).',
  },
  {
    id: 5,
    topic: 'Nhạc cụ cải tiến',
    question:
      'Cây đàn phương Tây nào đã được nghệ nhân Nam Bộ khoét lõm cần phím để nhấn nhá chuẩn theo ngũ cung Việt Nam?',
    options: [
      'Đàn Piano',
      'Đàn Violin',
      'Đàn Ghi-ta (Tây Ban Cầm)',
      'Đàn Cello',
    ],
    correctIndex: 2,
    explanation:
      'Ghi-ta phím lõm là sáng tạo độc đáo của người Nam Bộ, giúp dây đàn nhấn sâu xuống hõm phím để tạo tiếng luyến đặc trưng.',
  },
  {
    id: 6,
    topic: 'Thang âm ngũ cung',
    question:
      '5 chữ nhạc cơ bản tạo nên thang âm ngũ cung của Đờn ca tài tử Nam Bộ là gì?',
    options: [
      'Đô – Rê – Mi – Pha – Son',
      'Hò – Xự – Xang – Xê – Cống',
      'Cung – Thương – Giốc – Chủy – Vũ',
      'Tình – Tang – Tính – Tịch – Tang',
    ],
    correctIndex: 1,
    explanation:
      'Hệ thống chữ nhạc "Hò – Xự – Xang – Xê – Cống" (cùng âm cao Líu) là bảng chữ cái thanh âm để các nghệ nhân truyền nghề và ứng tấu.',
  },
  {
    id: 7,
    topic: 'Nhạc cụ giữ nhịp',
    question:
      'Nhạc cụ gõ nhỏ bằng gỗ thường đặt dưới sàn để dùng chân dậm giữ nhịp cho cả ban nhạc gọi là gì?',
    options: [
      'Trống cái',
      'Thanh la',
      'Song lang (Song loan)',
      'Chũm chọe',
    ],
    correctIndex: 2,
    explanation:
      'Song lang có kích thước nhỏ gọn nhưng giữ vai trò "cầm chầu", gõ chốt nhịp giúp người đờn và người ca ăn khớp từng câu.',
  },
  {
    id: 8,
    topic: 'Hệ thống 20 bài bản tổ',
    question:
      'Hệ thống "20 bài bản tổ" kinh điển của Đờn ca tài tử được chia thành 4 nhóm hơi điệu nào?',
    options: [
      '5 Bắc, 5 Nam, 5 Oán, 5 Hạ',
      '6 Bắc, 3 Nam, 4 Oán, 7 Hạ (Lễ)',
      '8 Bắc, 4 Nam, 4 Oán, 4 Hạ',
      '4 Xuân, 4 Hạ, 6 Thu, 6 Đông',
    ],
    correctIndex: 1,
    explanation:
      '20 bài bản tổ gồm đúng 4 nhóm kinh điển: 6 bài Bắc, 3 bài Nam, 4 bài Oán và 7 bài Hạ (hay còn gọi là bài Lễ/Khách).',
  },
  {
    id: 9,
    topic: 'Sắc thái hơi điệu',
    question:
      'Trong 20 bài bản tổ, nhóm 6 bài điệu Bắc thường mang âm hưởng và cảm xúc như thế nào?',
    options: [
      'Buồn thương, ai oán, bi lụy',
      'Vui tươi, rộn rã, phóng khoáng',
      'Nghiêm trang, trầm mặc như nhạc tế lễ',
      'Kích động mạnh, dồn dập nhịp trống trận',
    ],
    correctIndex: 1,
    explanation:
      'Điệu Bắc (như Lưu Thủy, Xuân Tình, Bình Bán...) mang nét tươi sáng, rộn ràng, phản ánh tinh thần lạc quan của người dân phương Nam.',
  },
  {
    id: 10,
    topic: 'Kiệt tác tiền thân Vọng cổ',
    question:
      'Bản "Dạ cổ hoài lang" (ra đời năm 1919 tại Bạc Liêu) — tiền thân của bài Vọng cổ — là sáng tác của cố nhạc sĩ nào?',
    options: [
      'Nhạc sĩ Cao Văn Lầu (Sáu Lầu)',
      'Nhạc sĩ Trịnh Công Sơn',
      'Nhạc sĩ Văn Cao',
      'Nhạc sĩ Phạm Duy',
    ],
    correctIndex: 0,
    explanation:
      'Cố nhạc sĩ Cao Văn Lầu sáng tác bản Dạ cổ hoài lang gồm 20 câu nhịp đôi vào năm 1919, mở đường cho bài Vọng cổ trứ danh của sân khấu Cải lương.',
  },
];
