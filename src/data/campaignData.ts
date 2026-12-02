export interface FiveRStep {
  id: 'refuse' | 'reduce' | 'reuse' | 'recycle' | 'rot';
  number: string;
  label: string;
  title: string;
  summary: string;
  dailyActions: string[];
  impactNote: string;
  aiPrompt: string;
}

export interface DailyHabitSwap {
  id: string;
  label: string;
  detail: string;
  wasteSavedKgPerMonth: number;
  plasticItemsAvoidedPerMonth: number;
  co2SavedKgPerMonth: number;
  rupiahSavedPerMonth: number;
}

export interface SustainabilityBenefit {
  number: string;
  domain: string;
  headline: string;
  metric: string;
  metricContext: string;
  description: string;
}

export interface CommunityStory {
  id: string;
  name: string;
  role: string;
  location: string;
  timeframe: string;
  before: string;
  outcome: string;
  keyMetric: string;
}

export type UpcyclingCategory = 'semua' | 'kaca' | 'tekstil' | 'kayu';

export interface UpcyclingProject {
  id: string;
  title: string;
  category: Exclude<UpcyclingCategory, 'semua'>;
  categoryLabel: string;
  difficulty: 'Pemula' | 'Menengah';
  duration: string;
  sourceMaterial: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  diagramType?: 'tin-organizer' | 'cardboard-lamp' | 'tshirt-yarn';
  featured?: boolean;
  tools: string[];
  steps: string[];
  aiPrompt: string;
}

export type ProductCategory = 'semua' | 'dapur' | 'perawatan' | 'kompos';

export interface EcoProduct {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'semua'>;
  categoryLabel: string;
  material: string;
  lifespan: string;
  price: string;
  replaces: string;
  description: string;
  highlights: string[];
  image?: string;
  imageAlt?: string;
  illustrationType?: 'cotton-tote' | 'takakura-composter';
}

export const HERO_IMAGE = '/src/assets/images/hero_zero_waste_living_1796189148052.jpg';

export const HERO_METRICS = [
  {
    value: '0,7 kg',
    label: 'Rata-rata sampah harian per individu di kota besar Indonesia',
  },
  {
    value: '68%',
    label: 'Potensi pengurangan limbah rumah tangga lewat kebiasaan 5R',
  },
  {
    value: '42 hari',
    label: 'Siklus rata-rata kompos dapur hingga siap menyuburkan tanah',
  },
  {
    value: 'Rp 280 rb',
    label: 'Estimasi penghematan bulanan dari belanja isi ulang & masak minim sisa',
  },
];

export const FIVE_R_STEPS: FiveRStep[] = [
  {
    id: 'refuse',
    number: '01',
    label: 'Refuse',
    title: '01. Tolak Kemasan yang Tidak Dibutuhkan',
    summary:
      'Langkah paling efektif dimulai sebelum barang masuk ke rumah. Menolak kantong kresek, sendok plastik pesan-antar, dan brosur kertas langsung memutus sumber sampah sejak awal.',
    dailyActions: [
      'Pilih opsi "tanpa alat makan & sedotan" setiap memesan makanan daring.',
      'Tolak struk kertas di kasir atau ATM bila tersedia bukti transaksi digital.',
      'Bawa tas lipat kain di dalam tas harian agar siap menolak kantong plastik dadakan.',
    ],
    impactNote: 'Menghindari rata-rata 40–60 item plastik sekali pakai setiap bulan.',
    aiPrompt: 'Bagaimana cara sopan dan praktis menerapkan prinsip Refuse saat belanja di warung atau memesan makanan online?',
  },
  {
    id: 'reduce',
    number: '02',
    label: 'Reduce',
    title: '02. Kurangi Pembelian Berlebih & Sisa Pangan',
    summary:
      'Lebih dari separuh timbulan sampah di Indonesia berasal dari sisa makanan. Menyusun daftar belanja mingguan dan membeli dalam porsi terukur menjaga anggaran sekaligus mencegah makanan terbuang.',
    dailyActions: [
      'Buat rencana menu 5 hari dan cek isi kulkas sebelum pergi ke pasar.',
      'Beralih ke bumbu, sabun, dan bahan pokok kemasan besar atau toko curah (bulk store).',
      'Terapkan jeda 48 jam sebelum membeli barang non-esensial agar terhindar dari belanja impulsif.',
    ],
    impactNote: 'Memangkas sisa makanan rumah tangga hingga 45% dalam satu bulan pertama.',
    aiPrompt: 'Buatkan strategi meal prep sederhana 5 hari untuk rumah tangga Indonesia agar sayur dan lauk tidak mudah terbuang.',
  },
  {
    id: 'reuse',
    number: '03',
    label: 'Reuse',
    title: '03. Perpanjang Usia Pakai Barang Harian',
    summary:
      'Ganti produk sekali pakai dengan benda kokoh yang tahan bertahun-tahun. Semakin lama sebuah barang digunakan kembali, semakin kecil energi produksi dan emisi yang tercipta.',
    dailyActions: [
      'Gunakan wadah kaca bekas selai atau madu untuk menyimpan bumbu dapur dan kacang-kacangan.',
      'Bawa botol minum stainless dan wadah makan lipat saat membeli jajanan atau kopi.',
      'Rawat dan perbaiki pakaian atau alas kaki yang robek sebelum membeli yang baru.',
    ],
    impactNote: 'Satu botol minum pakai ulang menggantikan lebih dari 150 botol plastik per tahun.',
    aiPrompt: 'Apa saja barang pengganti sekali pakai (reusable swaps) paling hemat biaya yang sebaiknya dibeli pertama kali oleh pemula?',
  },
  {
    id: 'recycle',
    number: '04',
    label: 'Recycle',
    title: '04. Pilah Bersih untuk Daur Ulang & Upcycling',
    summary:
      'Daur ulang hanya bekerja bila material dalam kondisi bersih, kering, dan terpilah. Untuk material berkualitas seperti kaca, kayu, dan denim, upcycling memberi nilai guna yang lebih tinggi.',
    dailyActions: [
      'Bilas dan keringkan botol plastik, kardus, serta kaleng sebelum diserahkan ke bank sampah.',
      'Pisahkan limbah kertas dari sisa minyak agar seratnya masih bisa diolah kembali.',
      'Ubah barang bekas layak pakai menjadi dekorasi, wadah penyimpanan, atau kerajinan fungsional.',
    ],
    impactNote: 'Meningkatkan tingkat penyerapan material daur ulang di bank sampah lokal hingga 3x lipat.',
    aiPrompt: 'Bagaimana cara memilah sampah anorganik di rumah sempit agar rapi, tidak bau, dan diterima bank sampah?',
  },
  {
    id: 'rot',
    number: '05',
    label: 'Rot',
    title: '05. Kembalikan Sampah Organik ke Tanah',
    summary:
      'Sampah organik yang ditumpuk di TPA menghasilkan gas metana yang memicu pemanasan global. Mengompos sisa sayur, kulit buah, dan ampas kopi mengubah limbah menjadi pupuk kaya nutrisi.',
    dailyActions: [
      'Gunakan keranjang komposter Takakura di balkon atau dapur untuk rumah tanpa halaman.',
      'Olah kulit jeruk, nanas, dan sisa buah segar menjadi cairan pembersih serbaguna Eco-Enzyme.',
      'Manfaatkan ampas kopi dan teh sebagai campuran media tanam pot di rumah.',
    ],
    impactNote: 'Mengurangi volume kantong sampah rumah tangga harian lebih dari 50% secara instan.',
    aiPrompt: 'Pandu saya langkah demi langkah membuat komposter dapur atau eco-enzyme yang tidak berbau untuk rumah tanpa halaman.',
  },
];

export const DAILY_HABIT_SWAPS: DailyHabitSwap[] = [
  {
    id: 'tumbler',
    label: 'Bawa botol minum & gelas kopi pakai ulang',
    detail: 'Menggantikan air kemasan dan gelas plastik minuman harian.',
    wasteSavedKgPerMonth: 0.9,
    plasticItemsAvoidedPerMonth: 28,
    co2SavedKgPerMonth: 2.8,
    rupiahSavedPerMonth: 85000,
  },
  {
    id: 'totebag',
    label: 'Belanja dengan tas kain & wadah sendiri',
    detail: 'Menolak kantong kresek dan wadah styrofoam di pasar atau minimarket.',
    wasteSavedKgPerMonth: 0.6,
    plasticItemsAvoidedPerMonth: 35,
    co2SavedKgPerMonth: 1.9,
    rupiahSavedPerMonth: 30000,
  },
  {
    id: 'compost',
    label: 'Kompos sisa sayur, buah, dan ampas kopi',
    detail: 'Mengolah limbah organik dapur menjadi kompos padat atau eco-enzyme.',
    wasteSavedKgPerMonth: 9.5,
    plasticItemsAvoidedPerMonth: 12,
    co2SavedKgPerMonth: 14.2,
    rupiahSavedPerMonth: 45000,
  },
  {
    id: 'refill-soap',
    label: 'Beralih ke sabun batang & pembersih isi ulang',
    detail: 'Mengurangi botol sampo, sabun cair, dan deterjen plastik sekali pakai.',
    wasteSavedKgPerMonth: 0.5,
    plasticItemsAvoidedPerMonth: 6,
    co2SavedKgPerMonth: 2.1,
    rupiahSavedPerMonth: 55000,
  },
  {
    id: 'meal-plan',
    label: 'Rencanakan belanja & habiskan stok kulkas',
    detail: 'Mencegah bahan makanan layu dan basi sebelum dimasak.',
    wasteSavedKgPerMonth: 4.2,
    plasticItemsAvoidedPerMonth: 10,
    co2SavedKgPerMonth: 9.6,
    rupiahSavedPerMonth: 165000,
  },
];

export const SUSTAINABILITY_BENEFITS: SustainabilityBenefit[] = [
  {
    number: '01',
    domain: 'Ekologi & Iklim',
    headline: 'Menekan Emisi Metana & Polusi Mikroplastik',
    metric: '-340 kg CO₂e',
    metricContext: 'rata-rata pengurangan emisi tahunan per rumah tangga aktif',
    description:
      'Memilah sampah organik untuk dikompos dan memotong konsumsi plastik sekali pakai langsung mencegah pencemaran air tanah, sungai perkotaan, serta emisi gas rumah kaca dari TPA.',
  },
  {
    number: '02',
    domain: 'Ekonomi Rumah Tangga',
    headline: 'Pengeluaran Bulanan Lebih Efisien & Terukur',
    metric: 'Rp 3,3 jt',
    metricContext: 'potensi penghematan per tahun dari konsumsi sadar & isi ulang',
    description:
      'Membeli bahan pangan tanpa kemasan berlebih, memasak sesuai rencana, dan memperpanjang umur pakai barang membuat anggaran keluarga mengalir pada kualitas, bukan kemasan yang berakhir di tong sampah.',
  },
  {
    number: '03',
    domain: 'Kesehatan & Ruang Hidup',
    headline: 'Rumah Lebih Rapi dengan Paparan Kimia Lebih Rendah',
    metric: '80% lebih sedikit',
    metricContext: 'kontak wadah plastik sekali pakai pada makanan & minuman panas',
    description:
      'Beralih ke wadah kaca, stainless steel, sabun nabati, dan bahan alami mengurangi migrasi mikroplastik serta senyawa sintetis dalam rutinitas makan dan perawatan tubuh sehari-hari.',
  },
];

export const COMMUNITY_STORIES: CommunityStory[] = [
  {
    id: 'nadia-bandung',
    name: 'Nadia Pramesti',
    role: 'Ibu Rumah Tangga & Penggerak Bank Sampah RW 04',
    location: 'Bandung, Jawa Barat',
    timeframe: '8 bulan penerapan',
    before:
      'Sebelumnya rumah tangga kami mengeluarkan 2 kantong plastik sampah penuh setiap hari, sebagian besar sisa potongan sayur dan bungkus belanja daring.',
    outcome:
      'Setelah memasang dua keranjang komposter Takakura di teras belakang dan rutin berbelanja dengan wadah kaca di pasar tradisional, sampah residu menyusut menjadi hanya satu kantong kecil per minggu.',
    keyMetric: '-78% volume sampah residu mingguan',
  },
  {
    id: 'dimas-yogyakarta',
    name: 'Dimas Ardiansyah',
    role: 'Desainer Produk & Pendiri Bengkel Upcycle Warga',
    location: 'Sleman, DI Yogyakarta',
    timeframe: '14 bulan kolaborasi komunitas',
    before:
      'Ratusan peti kayu pengiriman buah dan botol kaca kafe di sekitar lingkungan kami biasanya menumpuk di bak sampah akhir pekan tanpa nilai tambah.',
    outcome:
      'Bersama 12 warga sekitar, kami mengolah peti kayu palet menjadi rak tanaman herbal dan botol kaca menjadi lampu meja fungsional yang kini terjual rutin di pasar kreatif akhir pekan.',
    keyMetric: '420+ kg material bekas terselamatkan',
  },
];

export const UPCYCLING_PROJECTS: UpcyclingProject[] = [
  {
    id: 'botol-lampu',
    title: 'Lampu Meja Minimalis dari Botol Kaca & Tali Rami',
    category: 'kaca',
    categoryLabel: 'Kaca & Kaleng',
    difficulty: 'Menengah',
    duration: '60 menit',
    sourceMaterial: 'Botol kaca sirup/minyak zaitun bekas',
    summary:
      'Ubah botol kaca berwarna gelap yang kokoh menjadi lampu baca hangat dengan balutan tali rami alami dan kap kain linen.',
    image: '/src/assets/images/upcycle_glass_lamp_1796189148810.jpg',
    imageAlt: 'Lampu meja hasil upcycling botol kaca hijau dibalut tali rami dengan kap linen alami',
    featured: true,
    tools: [
      '1 botol kaca bersih berleher kokoh (750 ml)',
      'Tali rami alami diameter 3 mm (sekitar 8 meter)',
      'Kit fitting lampu meja E27 dengan kabel & sakelar',
      'Lem tembak / lem kayu bening ramah lingkungan',
      'Bohlam LED warm white hemat daya (4–5 watt)',
    ],
    steps: [
      'Rendam botol dalam air hangat bersabun selama 20 menit untuk melepaskan label dan sisa perekat, lalu keringkan sepenuhnya.',
      'Pasang adaptor karet fitting lampu pada mulut botol kaca hingga terpasang erat dan stabil.',
      'Lilitkan tali rami secara rapat dari bagian bawah badan botol naik hingga dua pertiga tinggi botol, rekatkan titik awal dan akhir dengan sedikit lem.',
      'Tambahkan lilitan tali rami tipis di bagian leher botol untuk menutupi sambungan fitting.',
      'Pasang bohlam LED hemat energi dan kap lampu kain linen, lalu uji nyala di meja kerja atau nakas.',
    ],
    aiPrompt: 'Saya punya beberapa botol kaca bekas sirup dan kecap di rumah. Berikan 3 variasi proyek upcycling selain lampu meja yang aman untuk pemula.',
  },
  {
    id: 'denim-tote',
    title: 'Tas Belanja Patchwork Sashiko dari Denim Bekas',
    category: 'tekstil',
    categoryLabel: 'Tekstil & Pakaian',
    difficulty: 'Menengah',
    duration: '90 menit',
    sourceMaterial: 'Celana atau jaket denim usang',
    summary:
      'Manfaatkan bagian kaki celana jeans yang sudah tidak terpakai menjadi tas belanja super kuat dengan jahitan sashiko dekoratif.',
    image: '/src/assets/images/upcycle_denim_tote_1796189151063.jpg',
    imageAlt: 'Tas belanja patchwork biru dari kain denim bekas dengan jahitan tangan sashiko',
    tools: [
      '1–2 potong celana denim bekas berbagai gradasi biru',
      'Gunting kain tajam & jarum jahit ukuran sedang',
      'Benang katun tebal warna krem/putih untuk aksen sashiko',
      'Kain perca katun untuk lapisan dalam (opsional)',
      'Penggaris kain dan kapur jahit',
    ],
    steps: [
      'Cuci bersih denim bekas, lalu potong panel kain ukuran 15 x 15 cm dari bagian kaki celana yang masih kuat.',
      'Susun komposisi warna terang dan gelap menjadi dua panel utama berukuran 38 x 40 cm.',
      'Jahit sambungan panel dan tambahkan jahitan jelujur sashiko untuk memperkuat serat kain sekaligus memberi tekstur visual.',
      'Bentuk tali pegangan dari jahitan samping (outseam) celana denim sepanjang 55 cm agar kokoh menopang beban belanjaan.',
      'Satukan sisi kiri, kanan, dan dasar tas dengan jahitan ganda, lalu pasang tali pegangan di bagian bibir tas.',
    ],
    aiPrompt: 'Saya punya banyak kaos katun dan celana jeans bekas yang sudah kekecilan. Apa ide upcycling tekstil tanpa mesin jahit?',
  },
  {
    id: 'palet-herbal',
    title: 'Rak Kebun Herbal Vertikal dari Peti Kayu Palet',
    category: 'kayu',
    categoryLabel: 'Kayu & Karton',
    difficulty: 'Pemula',
    duration: '75 menit',
    sourceMaterial: 'Peti kayu buah atau palet pengiriman bekas',
    summary:
      'Sulap kayu peti bekas menjadi rak dinding tiga tingkat untuk menanam kemangi, mint, rosemary, dan daun bawang segar di dekat jendela dapur.',
    image: '/src/assets/images/upcycle_pallet_planter_1796189151681.jpg',
    imageAlt: 'Rak dinding tiga tingkat dari kayu peti bekas berisi pot tanah liat tanaman herbal hijau',
    tools: [
      '1 peti kayu buah atau potongan papan palet bertanda HT (Heat Treated)',
      'Amplas kasar (grit 80) dan amplas halus (grit 240)',
      'Minyak linseed atau beeswax alami sebagai pelapis kayu',
      'Palu, sekrup kayu, dan braket gantung dinding',
      'Pot tanah liat kecil diameter 10–12 cm',
    ],
    steps: [
      'Pastikan kayu bebas paku menonjol dan gunakan hanya kayu palet berstempel HT (bebas pengawet kimia beracun).',
      'Amplas seluruh permukaan kayu mengikuti arah serat hingga halus dan aman dari serpihan.',
      'Susun 3 bilah ambalan dengan jarak vertikal 22 cm agar sinar matahari menjangkau seluruh pot herbal.',
      'Oleskan tipis minyak kayu alami atau beeswax untuk melindungi kayu dari cipratan air siraman.',
      'Pasang rak di dinding dapur yang mendapat cahaya pagi 3–4 jam sehari, lalu tata pot herbal segar.',
    ],
    aiPrompt: 'Bagaimana cara memilih kayu palet bekas yang aman untuk tanaman pangan di dalam rumah, serta tanaman dapur apa yang paling mudah tumbuh?',
  },
  {
    id: 'kaleng-organizer',
    title: 'Organizer Meja Kerja dari Kaleng Makanan Bekas',
    category: 'kaca',
    categoryLabel: 'Kaca & Kaleng',
    difficulty: 'Pemula',
    duration: '30 menit',
    sourceMaterial: '3–4 kaleng susu/buah bekas berbagai tinggi',
    summary:
      'Gabungkan kaleng bekas dengan balutan kain goni atau kertas kraft daur ulang menjadi tempat alat tulis dan peralatan kerajinan yang rapi.',
    diagramType: 'tin-organizer',
    tools: [
      '3 kaleng bekas bersih tanpa tepi tajam',
      'Pembuka kaleng pengaman tepi & amplas halus',
      'Kain goni tipis atau kertas kraft bekas kemasan',
      'Lem putih PVAc ramah lingkungan',
    ],
    steps: [
      'Bersihkan kaleng dan haluskan bibir bagian dalam kaleng dengan amplas agar aman disentuh.',
      'Ukur keliling dan tinggi masing-masing kaleng, lalu potong kain goni atau kertas kraft dengan kelebihan lipatan 1 cm di tepi atas.',
      'Balut kaleng secara rapi dan lipat tepi atas kain ke bagian dalam mulut kaleng agar tampak mulus.',
      'Susun tiga kaleng secara bertingkat di atas tatakan kayu bekas untuk mengelompokkan pulpen, gunting, dan kuas.',
    ],
    aiPrompt: 'Berikan ide kreatif lain memanfaatkan kaleng biskuit dan kaleng susu bekas untuk penyimpanan dapur atau kebun mini.',
  },
  {
    id: 'kardus-tray',
    title: 'Baki Penyimpanan Modular dari Kardus Paket Tebal',
    category: 'kayu',
    categoryLabel: 'Kayu & Karton',
    difficulty: 'Pemula',
    duration: '40 menit',
    sourceMaterial: 'Kardus paket pengiriman gelombang ganda',
    summary:
      'Potong dan lapis kardus paket daring menjadi sekat laci dan baki penyimpanan kokoh yang estetis untuk ruang kerja maupun lemari pakaian.',
    diagramType: 'cardboard-lamp',
    tools: [
      'Kardus pengiriman tebal (double wall) yang masih kering',
      'Penggaris besi & pisau cutter tajam',
      'Selotip kertas (kraft paper tape)',
      'Kain katun sisa atau cat berbahan dasar air',
    ],
    steps: [
      'Ukur dimensi dalam laci atau rak agar baki modular pas tanpa menyisakan ruang kosong.',
      'Potong alas dan empat dinding kardus secara presisi, gunakan dua lapis kardus untuk sisi luar agar super kokoh.',
      'Rekatkan setiap sudut dengan selotip kertas yang mudah menyatu dengan cat atau pelapis kain.',
      'Lapisi permukaan luar dan dalam dengan kain katun bekas menggunakan lem pati atau lem putih.',
    ],
    aiPrompt: 'Apa saja ide upcycling kardus paket belanja online agar kuat, tahan lama, dan terlihat estetik di ruang belajar?',
  },
  {
    id: 'kaos-tatakan',
    title: 'Tatakan Gelas & Keranjang Anyaman dari Benang Kaos Bekas',
    category: 'tekstil',
    categoryLabel: 'Tekstil & Pakaian',
    difficulty: 'Pemula',
    duration: '45 menit',
    sourceMaterial: 'Kaos katun usang yang tidak layak pakai',
    summary:
      'Ubah kaos katun lama menjadi gulungan benang tebal (t-shirt yarn) tanpa alat khusus, lalu anyam menjadi tatakan panci atau keranjang kunci.',
    diagramType: 'tshirt-yarn',
    tools: [
      '2 potong kaos katun tanpa jahitan samping (tubular)',
      'Gunting kain tajam',
      'Hakpen rajut ukuran 8–10 mm atau teknik anyam jari (finger knitting)',
    ],
    steps: [
      'Potong bagian bawah keliman dan bagian ketiak ke atas sehingga tersisa silinder kain tubuh kaos.',
      'Gunting melingkar selebar 2,5 cm secara kontinu (spiral) untuk menghasilkan satu utas benang kaos panjang tanpa putus.',
      'Tarik perlahan sepanjang potongan kain agar tepinya menggulung rapi menyerupai tali elastis.',
      'Anyam melingkar dari pusat ke luar hingga diameter 12 cm untuk tatakan gelas, atau lanjutkan naik membentuk dinding keranjang kecil.',
    ],
    aiPrompt: 'Ajarkan teknik memotong kaos bekas menjadi benang t-shirt yarn yang rapi dan cara menganyamnya dengan jari tanpa jarum rajut.',
  },
];

export const ECO_PRODUCTS: EcoProduct[] = [
  {
    id: 'paket-dapur-kaca',
    name: 'Set Dapur Minim Sampah & Wadah Isi Ulang',
    category: 'dapur',
    categoryLabel: 'Dapur & Belanja',
    material: 'Kaca borosilikat · Bambu · Stainless 304 · Katun organik',
    lifespan: 'Pakai ulang 5+ tahun',
    price: 'Rp 285.000',
    replaces: 'Menggantikan 400+ kemasan plastik makanan & gelas sekali pakai',
    description:
      'Paket starter terkurasi berisi 4 toples kaca kedap udara bertutup bambu, 1 tumbler stainless matte 500 ml, sedotan besi, dan 4 kantong jaring katun organik untuk belanja curah.',
    highlights: [
      'Aman untuk bahan pangan kering, rempah, dan minuman panas/dingin',
      'Bebas BPA, tahan perubahan suhu, dan mudah dibersihkan tanpa bau',
      'Dikirim menggunakan kardus daur ulang bebas bubble wrap plastik',
    ],
    image: '/src/assets/images/product_glass_pantry_set_1796189153761.jpg',
    imageAlt: 'Set dapur ramah lingkungan terdiri dari toples kaca tutup bambu, tumbler hijau matte, dan kantong jaring katun organik',
  },
  {
    id: 'paket-perawatan-bambu',
    name: 'Set Perawatan Tubuh Nabati & Sikat Bambu',
    category: 'perawatan',
    categoryLabel: 'Perawatan Diri',
    material: 'Minyak nabati murni · Bambu Moso · Loofah alami · Batu travertine',
    lifespan: '100% terurai secara alami',
    price: 'Rp 145.000',
    replaces: 'Menggantikan 8–10 botol plastik sabun cair dan sikat gigi nilon',
    description:
      'Rangkaian perawatan kamar mandi tanpa botol plastik: 2 sabun batang cold-process (Sage & Oat), sikat gigi gagang bambu, spons loofah alami, dan tatakan sabun batu berdrainase.',
    highlights: [
      'Formulasi lembut tanpa SLS, paraben, dan pewarna sintetis',
      'Gagang sikat bambu dan loofah dapat dikompos setelah masa pakai berakhir',
      'Diproduksi oleh perajin sabun lokal skala mikro di Jawa Barat',
    ],
    image: '/src/assets/images/product_bamboo_care_kit_1796189153158.jpg',
    imageAlt: 'Paket perawatan tubuh tanpa plastik berisi sabun batang botani, sikat gigi bambu, loofah alami, dan tatakan batu',
  },
  {
    id: 'tas-belanja-kanvas',
    name: 'Tas Belanja Pasar Kanvas Organik 6 Kompartemen',
    category: 'dapur',
    categoryLabel: 'Dapur & Belanja',
    material: 'Kanvas katun unbleached 14 oz · Jahitan penguat ganda',
    lifespan: 'Tahan beban hingga 18 kg',
    price: 'Rp 95.000',
    replaces: 'Menggantikan 500+ kantong plastik belanja pasar & minimarket',
    description:
      'Dirancang khusus untuk belanja pasar tradisional dan toko curah, dilengkapi 6 kantong dalam vertikal untuk menahan botol kaca, sayur berdaun, dan telur tanpa saling bertabrakan.',
    highlights: [
      'Bisa dicuci mesin dan cepat kering di iklim tropis',
      'Dapat dilipat ringkas masuk ke jok motor atau tas kerja',
      'Tanpa pemutih klorin dan tanpa sablon tinta plastisol',
    ],
    illustrationType: 'cotton-tote',
  },
  {
    id: 'komposter-takakura-mini',
    name: 'Keranjang Komposter Dapur Takakura 18 Liter',
    category: 'kompos',
    categoryLabel: 'Kompos Rumah',
    material: 'Keranjang berpori sirkulasi udara · Bantalan sekam · Bibit mikroba',
    lifespan: 'Mengolah hingga 1,5 kg sisa dapur/hari',
    price: 'Rp 195.000',
    replaces: 'Mengurangi hingga 60% sampah organik basah menuju TPA',
    description:
      'Sistem kompos aerobik kompak tanpa bau dan tanpa belatung yang cocok ditempatkan di balkon apartemen, teras kos, atau sudut dapur keluarga.',
    highlights: [
      'Sudah termasuk starter kompos aktif, bantalan sekam, dan buku panduan bergambar',
      'Aroma tanah segar saat diaduk rutin, aman untuk lingkungan hunian padat',
      'Kompos matang dapat dipanen setiap 4–6 minggu untuk tanaman pot',
    ],
    illustrationType: 'takakura-composter',
  },
];

export const AI_QUICK_PROMPTS = [
  {
    title: 'Kompos di Lahan Sempit',
    question: 'Bagaimana cara memulai kompos sisa dapur di apartemen atau rumah kos tanpa menimbulkan bau dan lalat?',
  },
  {
    title: 'Ide Upcycling Botol & Kardus',
    question: 'Saya punya banyak botol kaca bekas sirup dan kardus paket di rumah. Berikan 3 ide upcycling fungsional untuk pemula.',
  },
  {
    title: 'Rencana 7 Hari Minim Sampah',
    question: 'Susunkan jadwal tantangan 7 hari hidup minim sampah yang realistis dan hemat biaya untuk pekerja kantoran di Indonesia.',
  },
  {
    title: 'Substitusi Kamar Mandi',
    question: 'Rekomendasikan langkah bertahap mengganti produk kamar mandi berbotol plastik ke alternatif ramah lingkungan yang mudah ditemukan.',
  },
];
