export type AccentVariant = "violet" | "lime" | "magenta" | "surface";

export interface NavItem {
  label: string;
  href: string;
}

export interface HighlightItem {
  icon:
    | "verified"
    | "groups"
    | "schedule";
  accent: "violet" | "lime" | "magenta";
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  icon:
    | "sports_soccer"
    | "sports_basketball"
    | "pool"
    | "sports_tennis"
    | "school"
    | "emoji_events"
    | "verified"
    | "groups"
    | "schedule";
  iconShape: "circle" | "tilt-right" | "tilt-left";
  accent: "violet" | "lime" | "magenta";
  subtitleColor: "primary" | "secondary" | "tertiary";
  title: string;
  subtitle: string;
  description: string;
}

export interface NewsItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  thumbnailPath: string;
  imageAlt: string;
  dateLabel: string;
  dateColor: "primary" | "secondary" | "tertiary";
  status: "published" | "draft";
  createdAt: string;
}

export const siteConfig = {
  name: "IDN Sports Center",
  subtitle: "IDN Boarding School",
  tagline: "Energi Juara IDN Boarding School",
  field: "Sports Center",
  description:
    "Pusat olahraga modern berstandar nasional di IDN Boarding School, Jonggol. Tersedia lapangan futsal sintetis, arena basket indoor, kolam renang semi-olimpiade, dan GOR bulu tangkis.",
  logoPath: "/images/logo-idn.jpg",
  locationLabel: "Jonggol, Kabupaten Bogor",
  address: "Jl. Raya Dayeuh, Sukanegara, Jonggol, Kab. Bogor",
  addressShort: "Area Kampus IDN Boarding School, Bogor",
  phone: "+62 812-8840-2026",
  whatsappNumber: "6281288402026",
  email: "halo@idnsportscenter.id",
  openingHours: "Setiap Hari, 06.00 – 22.00 WIB",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=IDN+Boarding+School+Jonggol+Bogor&t=&z=15&ie=UTF8&iwloc=&output=embed",
  googleMapsLink:
    "https://maps.google.com/?q=IDN+Boarding+School+Jonggol+Bogor",
  copyright:
    "© 2026 IDN Sports Center. Bagian dari IDN Boarding School. Seluruh hak cipta dilindungi.",
  navItems: [
    { label: "Beranda", href: "/#beranda" },
    { label: "Tentang", href: "/#tentang" },
    { label: "Layanan", href: "/#layanan" },
    { label: "Berita", href: "/#berita" },
    { label: "Kontak", href: "/#kontak" },
  ] satisfies NavItem[],
  socialLinks: [
    { label: "Instagram IDN Sports Center", icon: "photo_camera" as const, href: "#kontak" },
    { label: "YouTube IDN Sports Center", icon: "play_circle" as const, href: "#kontak" },
    { label: "WhatsApp IDN Sports Center", icon: "chat" as const, href: "https://wa.me/6281288402026" },
  ],
};

export const heroContent = {
  badgeDesktop: "Fasilitas Olahraga IDN Boarding School",
  badgeMobile: "IDN Boarding School",
  title: "Energi Juara di Jantung IDN Boarding School",
  subtitle:
    "Pusat olahraga modern berstandar nasional untuk mencetak generasi sehat, tangguh, dan berprestasi—terbuka bagi santri maupun masyarakat umum di Jonggol.",
  primaryCta: {
    label: "Booking Lapangan",
    href: "#kontak",
  },
  secondaryCta: {
    label: "Lihat Fasilitas",
    href: "#layanan",
  },
  imagePath: "/images/hero-arena.jpg",
  imageAlt:
    "Arena olahraga indoor modern IDN Sports Center dengan lapangan futsal dan basket",
};

export const aboutContent = {
  badge: "Tentang Kami",
  title: "Memadukan Pendidikan Karakter dan Prestasi Olahraga",
  description:
    "Lahir dari ekosistem IDN Boarding School, IDN Sports Center hadir sebagai pusat kebugaran dan pembinaan atlet muda yang menggabungkan disiplin, sportivitas, dan fasilitas berstandar kompetisi.",
  imagePath: "/images/about-coaching.jpg",
  imageAlt:
    "Santri dan pelatih IDN Sports Center berdiskusi di lapangan basket",
  highlights: [
    {
      icon: "verified",
      accent: "violet",
      title: "Fasilitas Berstandar Nasional",
      description:
        "Setiap lapangan, kolam renang, dan arena dirawat berkala untuk menjamin keamanan serta kenyamanan bertanding.",
    },
    {
      icon: "groups",
      accent: "lime",
      title: "Pelatih Bersertifikat & Ramah Pemula",
      description:
        "Program latihan terstruktur untuk santri, pelajar, maupun komunitas umum dengan pendampingan pelatih berpengalaman.",
    },
    {
      icon: "schedule",
      accent: "magenta",
      title: "Reservasi Fleksibel Pagi hingga Malam",
      description:
        "Pemesanan lapangan cepat melalui WhatsApp atau portal anggota dengan jadwal operasional setiap hari.",
    },
  ] satisfies HighlightItem[],
};

export const servicesContent = {
  badge: "Layanan & Fasilitas",
  title: "Pilihan Arena & Program Olahraga Terbaik",
  description:
    "Nikmati beragam fasilitas olahraga indoor dan outdoor yang siap mendukung latihan rutin, kelas akademi, hingga turnamen resmi.",
  items: [
    {
      id: "futsal",
      icon: "sports_soccer",
      iconShape: "circle",
      accent: "lime",
      subtitleColor: "primary",
      title: "Lapangan Futsal Sintetis",
      subtitle: "FIFA Quality Turf",
      description:
        "Rumput sintetis empuk dengan pencahayaan LED merata, ruang ganti bersih, dan tribun penonton nyaman.",
    },
    {
      id: "basket",
      icon: "sports_basketball",
      iconShape: "tilt-right",
      accent: "magenta",
      subtitleColor: "tertiary",
      title: "Arena Basket Indoor",
      subtitle: "Lantai Parket Maple",
      description:
        "Lapangan basket indoor berstandar FIBA dengan ring hidrolik dan papan skor digital untuk laga penuh aksi.",
    },
    {
      id: "renang",
      icon: "pool",
      iconShape: "circle",
      accent: "violet",
      subtitleColor: "primary",
      title: "Kolam Renang Semi-Olimpiade",
      subtitle: "6 Lintasan Terstandar",
      description:
        "Air jernih dengan sistem filtrasi modern, lengkap dengan jadwal khusus putra, putri, serta kelas privat.",
    },
    {
      id: "badminton",
      icon: "sports_tennis",
      iconShape: "tilt-left",
      accent: "lime",
      subtitleColor: "secondary",
      title: "GOR Bulu Tangkis",
      subtitle: "4 Lapangan Karpet Vinyl",
      description:
        "Matras anti-slip peredam benturan dengan plafon tinggi dan pencahayaan bebas silau di setiap sudut lapangan.",
    },
    {
      id: "akademi",
      icon: "school",
      iconShape: "circle",
      accent: "magenta",
      subtitleColor: "tertiary",
      title: "Akademi & Kelas Pelatihan",
      subtitle: "Usia 10–18 Tahun",
      description:
        "Pembinaan teknik dasar hingga taktik pertandingan bersama pelatih berlisensi nasional setiap akhir pekan.",
    },
    {
      id: "turnamen",
      icon: "emoji_events",
      iconShape: "tilt-right",
      accent: "violet",
      subtitleColor: "primary",
      title: "Penyelenggaraan Turnamen",
      subtitle: "Paket Event Lengkap",
      description:
        "Sewa arena terpadu untuk kejuaraan antarsekolah, liga komunitas, dan gathering perusahaan beserta dukungan tim teknis.",
    },
  ] satisfies ServiceItem[],
};

export const newsSectionContent = {
  badge: "Berita & Agenda",
  title: "Kabar Terbaru dari Arena Kami",
  ctaLabel: "Lihat Semua Berita",
  ctaHref: "/berita",
};

export const newsSeedData: NewsItem[] = [
  {
    id: "news-1",
    slug: "turnamen-futsal-pelajar-se-jawa-barat-resmi-dibuka",
    title: "Turnamen Futsal Pelajar Se-Jawa Barat Resmi Dibuka",
    excerpt:
      "Sebanyak 32 tim SMA dan SMK bertanding memperebutkan Piala Bergilir IDN Boarding School selama tiga hari penuh.",
    content:
      "IDN Sports Center resmi membuka Turnamen Futsal Pelajar Se-Jawa Barat yang diikuti oleh 32 tim tingkat SMA dan SMK. Pertandingan berlangsung selama tiga hari penuh di lapangan futsal sintetis berstandar FIFA Quality Turf dengan dukungan wasit berlisensi serta siaran skor langsung.\n\nSelain menjadi ajang kompetisi sehat antarpelajar, turnamen ini juga bertujuan mempererat silaturahmi serta mencari bibit atlet muda berbakat dari wilayah Bogor dan sekitarnya.",
    thumbnailPath: "/images/news-futsal.jpg",
    imageAlt: "Pertandingan turnamen futsal pelajar di IDN Sports Center",
    dateLabel: "12 NOV 2026",
    dateColor: "primary",
    status: "published",
    createdAt: "2026-11-12T08:00:00.000Z",
  },
  {
    id: "news-2",
    slug: "pendaftaran-kelas-renang-intensif-periode-desember",
    title: "Pendaftaran Kelas Renang Intensif Periode Desember",
    excerpt:
      "Kuota terbatas untuk program latihan renang dasar dan gaya bebas bersama instruktur akuatik bersertifikat PRSI.",
    content:
      "Program Kelas Renang Intensif periode Desember kini dibuka untuk pelajar dan peserta umum usia 8 hingga 18 tahun. Peserta akan dilatih langsung oleh instruktur akuatik bersertifikat PRSI di kolam renang semi-olimpiade 6 lintasan.\n\nJadwal latihan tersedia dengan sesi terpisah untuk putra dan putri agar seluruh peserta dapat berlatih dengan aman, nyaman, dan fokus meningkatkan teknik pernapasan serta kecepatan.",
    thumbnailPath: "/images/news-swimming.jpg",
    imageAlt: "Kolam renang semi-olimpiade IDN Sports Center",
    dateLabel: "04 NOV 2026",
    dateColor: "tertiary",
    status: "published",
    createdAt: "2026-11-04T08:00:00.000Z",
  },
  {
    id: "news-3",
    slug: "idn-badminton-open-ajang-silaturahmi-komunitas-bogor",
    title: "IDN Badminton Open: Ajang Silaturahmi Komunitas Bogor",
    excerpt:
      "Lebih dari 120 pasangan ganda putra memeriahkan kejuaraan komunitas akhir pekan di GOR Bulu Tangkis IDN.",
    content:
      "GOR Bulu Tangkis IDN Sports Center dipadati antusiasme komunitas olahraga Kabupaten Bogor dalam gelaran IDN Badminton Open akhir pekan lalu. Lebih dari 120 pasangan ganda putra tampil di empat lapangan karpet vinyl berstandar kompetisi.\n\nKejuaraan komunitas ini akan menjadi agenda rutin triwulanan bagi warga Jonggol, Bogor Timur, dan mitra sekolah.",
    thumbnailPath: "/images/news-badminton.jpg",
    imageAlt: "Pertandingan bulu tangkis di GOR IDN Sports Center",
    dateLabel: "28 OKT 2026",
    dateColor: "secondary",
    status: "published",
    createdAt: "2026-10-28T08:00:00.000Z",
  },
];

export const contactContent = {
  badge: "Hubungi Kami",
  title: "Siap Bermain? Pesan Lapangan atau Tanyakan Jadwal",
  mapTitle: "IDN Sports Center Jonggol",
  mapSubtitle: "Area Kampus IDN Boarding School, Bogor",
};
