export interface EducationEntry {
  id: string;
  index: string;
  institution: string;
  level: string;
  location: string;
  period: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  imageStageClass: string;
  techStack: string[];
  status: string;
  isPrivate?: boolean;
  liveUrl?: string;
}

export type SkillCategory =
  | 'Semua'
  | 'Bahasa'
  | 'Web & Framework'
  | 'Database'
  | 'NFC & Jaringan'
  | 'Tools & Git';

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategory, 'Semua'>;
  description: string;
  iconKey:
    | 'code'
    | 'braces'
    | 'fileCode'
    | 'terminal'
    | 'layers'
    | 'palette'
    | 'server'
    | 'globe'
    | 'database'
    | 'hardDrive'
    | 'flame'
    | 'nfc'
    | 'network'
    | 'cpu'
    | 'gitBranch'
    | 'container'
    | 'figma'
    | 'shield';
}

export const PORTFOLIO_PROFILE = {
  brandPrefix: 'ilham',
  brandSuffix: '.dev',
  monogram: 'IF',
  name: 'Ilham Fazril',
  role: 'Web Developer · Software Engineer',
  eyebrow: 'Selamat Datang di Portofolio',
  headlinePrefix: 'Ilham Fazril',
  headlineAccent: 'Web Developer.',
  bio: 'Ilham Fazril adalah Web Developer dan Software Engineer asal Cimahi, Jawa Barat. Berfokus pada pengembangan aplikasi web modern, arsitektur kode yang terstruktur, manajemen basis data, serta integrasi teknologi NFC dan jaringan.',
  location: 'Cimahi, Jawa Barat, Indonesia',
  photoSrc: '/assets/aistudio/IMG_20261227_105705_d5bfe704.jpg',
  photoAlt: 'Foto Ilham Fazril — Web Developer & Software Engineer',
  coreTags: [
    'HTML5',
    'CSS3',
    'JavaScript',
    'TypeScript',
    'React',
    'Next.js',
    'Tailwind',
    'PHP',
    'Laravel',
    'MySQL',
    'PostgreSQL',
    'Web NFC',
    'Git & GitHub',
  ],
};

export const PORTFOLIO_CONTACTS = {
  whatsapp: {
    label: 'WhatsApp',
    display: '0896-0242-1065',
    caption: 'Diskusi Proyek & Kolaborasi Langsung',
    href: 'https://wa.me/6289602421065?text=Halo%20Ilham%20Fazril%2C%20saya%20melihat%20portofolio%20Anda%20dan%20ingin%20berdiskusi.',
  },
  instagram: {
    label: 'Instagram',
    display: '@itzz.hamzzz',
    caption: 'Karya Visual & Aktivitas Terbaru',
    href: 'https://www.instagram.com/itzz.hamzzz?knvt=MWZqYzUwYng4ODUyMg==',
  },
  tiktok: {
    label: 'TikTok',
    display: '@ilham.dev',
    caption: 'Konten Edukasi & Pengembangan Web',
    href: 'https://www.tiktok.com/@ilham.dev',
  },
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  'Semua',
  'Bahasa',
  'Web & Framework',
  'Database',
  'NFC & Jaringan',
  'Tools & Git',
];

export const SKILLS_LIST: SkillItem[] = [
  // Bahasa Pemrograman
  {
    id: 'skill-html-css',
    name: 'HTML5 & CSS3',
    category: 'Bahasa',
    description: 'Struktur halaman web semantik, Flexbox, Grid, dan desain responsif.',
    iconKey: 'code',
  },
  {
    id: 'skill-js',
    name: 'JavaScript (ES6+)',
    category: 'Bahasa',
    description: 'Interaksi sisi klien, pemrograman asinkron, dan manipulasi DOM modern.',
    iconKey: 'braces',
  },
  {
    id: 'skill-ts',
    name: 'TypeScript',
    category: 'Bahasa',
    description: 'Pengembangan aplikasi web berskala besar yang type-safe dan terstruktur.',
    iconKey: 'fileCode',
  },
  {
    id: 'skill-php',
    name: 'PHP',
    category: 'Bahasa',
    description: 'Backend web dinamis, pemrosesan form, dan arsitektur berbasis MVC.',
    iconKey: 'server',
  },
  {
    id: 'skill-python',
    name: 'Python',
    category: 'Bahasa',
    description: 'Otomasi skrip, pemrosesan data, dan pengembangan layanan backend.',
    iconKey: 'terminal',
  },
  {
    id: 'skill-cpp',
    name: 'C / C++',
    category: 'Bahasa',
    description: 'Dasar algoritma, struktur data, dan pemrograman sistem terstruktur.',
    iconKey: 'cpu',
  },

  // Web & Framework
  {
    id: 'skill-react',
    name: 'React',
    category: 'Web & Framework',
    description: 'Pembangunan antarmuka berbasis komponen interaktif dan state management.',
    iconKey: 'layers',
  },
  {
    id: 'skill-nextjs',
    name: 'Next.js',
    category: 'Web & Framework',
    description: 'Full-stack React framework dengan App Router, SSR, dan API Routes.',
    iconKey: 'globe',
  },
  {
    id: 'skill-tailwind',
    name: 'Tailwind CSS',
    category: 'Web & Framework',
    description: 'Styling utilitas modern dengan dukungan mode terang dan gelap yang presisi.',
    iconKey: 'palette',
  },
  {
    id: 'skill-nodejs',
    name: 'Node.js & Express',
    category: 'Web & Framework',
    description: 'Runtime server-side, perancangan REST API, dan integrasi layanan web.',
    iconKey: 'server',
  },
  {
    id: 'skill-laravel',
    name: 'Laravel',
    category: 'Web & Framework',
    description: 'Framework PHP modern untuk sistem informasi dan aplikasi web terpadu.',
    iconKey: 'layers',
  },

  // Database
  {
    id: 'skill-mysql',
    name: 'MySQL / MariaDB',
    category: 'Database',
    description: 'Perancangan skema tabel relasional, relasi data, dan optimasi query SQL.',
    iconKey: 'database',
  },
  {
    id: 'skill-postgresql',
    name: 'PostgreSQL',
    category: 'Database',
    description: 'Basis data relasional tingkat lanjut dengan integritas data yang kuat.',
    iconKey: 'hardDrive',
  },
  {
    id: 'skill-firebase',
    name: 'Firebase & Firestore',
    category: 'Database',
    description: 'Database NoSQL real-time, autentikasi cloud, dan sinkronisasi data cepat.',
    iconKey: 'flame',
  },
  {
    id: 'skill-rest-sql',
    name: 'SQLite & REST API',
    category: 'Database',
    description: 'Pertukaran data JSON terstruktur serta penyimpanan lokal yang efisien.',
    iconKey: 'shield',
  },

  // NFC & Jaringan
  {
    id: 'skill-nfc',
    name: 'Web NFC & Smart Card',
    category: 'NFC & Jaringan',
    description: 'Implementasi baca/tulis chip NFC 13.56 MHz, NDEF, dan ISO-14443A.',
    iconKey: 'nfc',
  },
  {
    id: 'skill-network',
    name: 'Jaringan & MikroTik',
    category: 'NFC & Jaringan',
    description: 'Konfigurasi jaringan LAN/WAN, routing dasar, dan pemeliharaan infrastruktur.',
    iconKey: 'network',
  },
  {
    id: 'skill-linux',
    name: 'Linux & Command Line',
    category: 'NFC & Jaringan',
    description: 'Lingkungan pengembangan server, manajemen paket, dan terminal CLI.',
    iconKey: 'terminal',
  },

  // Tools & Git
  {
    id: 'skill-git',
    name: 'Git & GitHub',
    category: 'Tools & Git',
    description: 'Version control, manajemen branch, pull request, dan kolaborasi kode.',
    iconKey: 'gitBranch',
  },
  {
    id: 'skill-deploy',
    name: 'Docker & Vercel',
    category: 'Tools & Git',
    description: 'Containerization, pipeline deployment, dan publikasi aplikasi produksi.',
    iconKey: 'container',
  },
  {
    id: 'skill-design-tools',
    name: 'VS Code & Figma',
    category: 'Tools & Git',
    description: 'Lingkungan kode utama serta translasi desain UI/UX ke dalam antarmuka web.',
    iconKey: 'figma',
  },
];

// Berurutan kronologis dari PAUD (01) sampai PKL (06)
export const EDUCATION_HISTORY: EducationEntry[] = [
  {
    id: 'edu-1',
    index: '01',
    institution: 'PAUD Nusa Indah 19',
    level: 'Pendidikan Anak Usia Dini',
    location: 'Cimahi, Jawa Barat',
    period: 'Fondasi Awal',
    description:
      'Tahap awal eksplorasi lingkungan belajar, stimulasi motorik dan sensorik, serta pembentukan rasa percaya diri dan kemampuan bersosialisasi.',
  },
  {
    id: 'edu-2',
    index: '02',
    institution: 'TK RA Nurul Huda',
    level: 'Taman Kanak-Kanak / Raudhatul Athfal',
    location: 'Cimahi, Jawa Barat',
    period: 'Pendidikan Karakter',
    description:
      'Penanaman nilai akhlak mulia, pengenalan huruf dan angka, kedisiplinan dasar, serta pengembangan kreativitas awal.',
  },
  {
    id: 'edu-3',
    index: '03',
    institution: 'SDN Cigugur Tengah Mandiri 1',
    level: 'Sekolah Dasar Negeri',
    location: 'Cigugur Tengah, Cimahi',
    period: 'Pendidikan Dasar',
    description:
      'Membangun dasar literasi, penalaran berhitung, kedisiplinan belajar, serta keaktifan dalam kegiatan akademik dan pengembangan diri di tingkat dasar.',
  },
  {
    id: 'edu-4',
    index: '04',
    institution: 'SMPN 16 Cimahi',
    level: 'Sekolah Menengah Pertama Negeri',
    location: 'Cimahi, Jawa Barat',
    period: 'Pendidikan Menengah',
    description:
      'Memperkuat kemampuan logika matematika, pemahaman sains terapan, komunikasi organisasi, serta kebiasaan berpikir terstruktur dalam menyelesaikan masalah.',
  },
  {
    id: 'edu-5',
    index: '05',
    institution: 'SMK Pusdikhubad Cimahi',
    level: 'Sekolah Menengah Kejuruan · Rekayasa Perangkat Lunak (RPL)',
    location: 'Cimahi, Jawa Barat',
    period: 'Pendidikan Kejuruan',
    description:
      'Mendalami rekayasa perangkat lunak, pemrograman web, basis data relasional, algoritma dan struktur data, desain antarmuka, serta pembentukan karakter disiplin di lingkungan Pusat Pendidikan Perhubungan TNI AD.',
  },
  {
    id: 'edu-6',
    index: '06',
    institution: 'Dinas Sosial Provinsi Jawa Barat (Dayasos)',
    level: 'Praktik Kerja Lapangan (PKL)',
    location: 'Jawa Barat',
    period: 'Pengalaman Industri',
    description:
      'Mendukung operasional administrasi bidang Pemberdayaan Sosial (Dayasos) melalui penyusunan notulensi rapat, pengorganisasian dan digitalisasi arsip (konversi dokumen fisik ke digital serta perapihan berkas PDF, Excel, dan dokumen perkantoran), penyortiran laporan instansi, serta merancang dan membangun project Website PSKS.',
  },
];

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'project-psks',
    index: '01',
    title: 'Website PSKS Jabar',
    category: 'Web Internal · Dayasos',
    description:
      'Sistem informasi berbasis web yang dibangun saat PKL untuk Bidang Pemberdayaan Sosial Dinas Sosial Provinsi Jawa Barat. Mengelola ribuan data PSKS lintas kabupaten/kota lengkap dengan format interaktif, grafik statistik, ekspor laporan, serta hak akses multi-peran.',
    imageSrc: '/assets/aistudio/1793173721461_1d3e6a4f.jpg',
    imageAlt: 'Logo PSKS — Potensi dan Sumber Kesejahteraan Sosial Jawa Barat',
    imageStageClass: 'bg-white p-4 sm:p-5',
    techStack: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Supabase',
      'Firebase',
    ],
    status: 'Internal Instansi (Privat)',
    isPrivate: true,
  },
  {
    id: 'project-ilhamgpt',
    index: '02',
    title: 'IlhamGPT',
    category: 'AI Web Application',
    description:
      'Aplikasi web asisten percakapan berbasis kecerdasan buatan dengan antarmuka responsif yang dirancang untuk membantu tanya jawab, penulisan kode, serta produktivitas harian secara real-time.',
    imageSrc: '/assets/aistudio/1796366778054_9c006186.jpg',
    imageAlt: 'IlhamGPT — AI Assistant Web Application',
    imageStageClass: 'bg-[#070b14] p-2 sm:p-3',
    techStack: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'PostgreSQL',
      'Firebase Auth',
      'Gemini API',
      'Vercel',
      'PWA',
    ],
    status: 'Live Production',
    isPrivate: false,
    liveUrl: 'https://ilham-gpt.vercel.app/',
  },
  {
    id: 'project-ilhamboost',
    index: '03',
    title: 'IlhamBoost',
    category: 'SEO & Profile Visibility',
    description:
      'Portal resmi pendaftaran profil terkurasi agar identitas, karya, dan profesi tampil di pencarian Google melalui IlhamDirectory dan terhubung ke IlhamGPT, lengkap dengan sistem kunci akses serta panel moderasi admin.',
    imageSrc: '/assets/aistudio/1796656077220_7adf46d0.jpg',
    imageAlt: 'IlhamBoost — Profile Visibility & Search Indexing',
    imageStageClass: 'bg-white p-2 sm:p-3',
    techStack: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'SEO & Schema.org',
      'Vercel',
    ],
    status: 'Live Production',
    isPrivate: false,
    liveUrl: 'https://ilhamboost.vercel.app',
  },
  {
    id: 'project-ilhamdirectory',
    index: '04',
    title: 'IlhamDirectory',
    category: 'Data Indexing & Directory',
    description:
      'Direktori profil publik terkurasi untuk menemukan profil profesional, kreator, dan talenta digital, dan lainnya di Indonesia. Dirancang dengan arsitektur baca-saja yang ramah mesin pencari siap diindeks google serta menyediakan REST API publik terhubung secara real-time ke platform IlhamGPT.',
    imageSrc: '/assets/aistudio/1796615836880_a8d2a5f6.jpg',
    imageAlt: 'IlhamDirectory — Pusat Penyimpanan & Indeks Data',
    imageStageClass: 'bg-white p-2 sm:p-3',
    techStack: [
      'React & Vite',
      'TypeScript',
      'Tailwind CSS',
      'Neon PostgreSQL',
      'Firebase Auth',
      'Vercel',
      'SEO & Schema.org',
    ],
    status: 'Live Production',
    isPrivate: false,
    liveUrl: 'https://ilhamdirectory.my.id',
  },
  {
    id: 'project-ilhamgames',
    index: '05',
    title: 'IlhamGames',
    category: 'Platform Game Instan',
    description:
      'Portal game instan berbasis web dengan 55.000+ koleksi game lintas perangkat yang dapat dimainkan langsung dari browser tanpa instalasi. Mendukung filter perangkat & kategori, mode Mabar Online/Offline, layar penuh, sinkronisasi progres via Google, serta instalasi PWA.',
    imageSrc: '/assets/aistudio/1797343550734_1849e8a9.jpg',
    imageAlt: 'IlhamGames — Platform Game Instan',
    imageStageClass: 'bg-[#0c0d0f] p-2 sm:p-3',
    techStack: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Firebase',
      'REST API',
      'PWA',
    ],
    status: 'Live Production',
    isPrivate: false,
    liveUrl: 'https://ilhamgames.vercel.app',
  },
  {
    id: 'project-ilhamnasa',
    index: '06',
    title: 'IlhamNASA',
    category: 'Space & Exploration',
    description:
      'Observatorium digital interaktif dengan simulasi Tata Surya 3D waktu nyata, Radar Asteroid NEO, arsip foto/video misi resmi NASA, dan mesin waktu Foto Kosmos harian. Mendukung mode dwibahasa dengan terjemahan otomatis serta instalasi PWA.',
    imageSrc: '/assets/aistudio/1797603748519_27a6fe6b.jpg',
    imageAlt: 'IlhamNASA — Space & Exploration',
    imageStageClass: 'bg-black p-2 sm:p-3',
    techStack: [
      'React',
      'TypeScript',
      'Three.js',
      'Tailwind CSS',
      'NASA Open API',
      'PWA',
    ],
    status: 'Live Production',
    isPrivate: false,
    liveUrl: 'https://ilhamnasa.vercel.app',
  },
  {
    id: 'project-ilhammovie',
    index: '07',
    title: 'IlhamMovie',
    category: 'Cinema & Streaming',
    description:
      'Platform katalog film, serial TV, dan trailer resmi berbasis TMDB dengan tab Nonton berisi 12.000+ judul legal YouTube, fitur pencarian cepat, filter genre, serta sinkronisasi Watchlist, favorit, dan riwayat tontonan lintas perangkat sebagai PWA.',
    imageSrc: '/assets/aistudio/1797661950488_9907ae8a.jpg',
    imageAlt: 'IlhamMovie — Cinema & Streaming',
    imageStageClass: 'bg-[#0c0d11] p-2 sm:p-3',
    techStack: [
      'Search & Filter & Responsive UI',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'REST API',
      'Firebase',
      'PWA',
    ],
    status: 'Live Production',
    isPrivate: false,
    liveUrl: 'https://ilhammovie.vercel.app',
  },
  {
    id: 'project-ilhambooks',
    index: '08',
    title: 'IlhamBooks',
    category: 'Perpustakaan Buku',
    description:
      'Platform perpustakaan digital gratis yang menghimpun 88.000+ buku Indonesia & dunia dari berbagai arsip legal. Dilengkapi pengalaman baca bergaya buku fisik, fitur suara bacaan, baca offline, fitur unduh, sinkronisasi akun cloud, serta dukungan instalasi aplikasi (PWA).',
    imageSrc: '/assets/aistudio/1797864162790_53f0fd2d.jpg',
    imageAlt: 'IlhamBooks — Perpustakaan Buku',
    imageStageClass: 'bg-black p-2 sm:p-3',
    techStack: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Firebase',
      'PWA',
      'Offline Reading',
      'REST API',
    ],
    status: 'Live Production',
    isPrivate: false,
    liveUrl: 'https://ilhambooks.vercel.app',
  },
  {
    id: 'project-ilhamresep',
    index: '09',
    title: 'IlhamResep',
    category: 'Katalog & Resep Masakan',
    description:
      'Platform resep modern untuk menjelajahi 10.000+ masakan Nusantara dan dunia, lengkap dengan Mode Masak bertimer, kalkulator porsi, asisten dapur AI, serta dukungan PWA dan autentikasi Google.',
    imageSrc: '/assets/aistudio/1798039850828_2c3c36cc.jpg',
    imageAlt: 'IlhamResep — Katalog & Resep Masakan',
    imageStageClass: 'bg-[#f9f6f1] p-2 sm:p-3',
    techStack: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Firebase',
      'REST API',
      'PWA',
      'AI Assistant',
    ],
    status: 'Live Production',
    isPrivate: false,
    liveUrl: 'https://ilhamresep.vercel.app',
  },
  {
    id: 'project-ilhammuseum',
    index: '10',
    title: 'IlhamMuseum',
    category: 'Museum & Arsip Digital',
    description:
      'Galeri museum digital interaktif untuk menjelajahi ratusan ribu karya seni, artefak Nusantara, dan sejarah dunia secara kuratorial. Dilengkapi linimasa era, fitur deep zoom, panduan suara Bahasa Indonesia, unduhan resolusi tinggi, serta dukungan aplikasi PWA dengan dua tema galeri.',
    imageSrc: '/assets/aistudio/1798437474942_74ab0c43.jpg',
    imageAlt: 'IlhamMuseum — Museum & Arsip Digital',
    imageStageClass: 'bg-[#131310] p-2 sm:p-3',
    techStack: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Framer Motion',
      'Open Access API',
      'PWA',
    ],
    status: 'Live Production',
    isPrivate: false,
    liveUrl: 'https://ilhammuseum.vercel.app',
  },
];
