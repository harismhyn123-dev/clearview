/**
 * ClearView Kaca Film - Enterprise Configuration & Whitelabel Data Source
 * Digunakan secara konsisten oleh Frontend React dan Backend Express
 */

export const APP_CONFIG = {
  brandName: "ClearView Kaca Film",
  businessType: "jasa pemasangan kaca film, sandblast, stiker, cutting sticker, dan berbagai layanan dekorasi kaca",
  tagline: "Solusi Kaca Film, Sandblast & Sticker Profesional",
  description: "Melayani pemasangan kaca film, sandblast, sticker & digital printing dan berbagai kebutuhan dekorasi kaca dengan hasil rapi, berkualitas, dan profesional.",
  experienceYears: "10+",
  completedProjects: "1,500+",
  satisfactionRate: "99.4%",
  warrantyYears: "Hingga 5 Tahun",
  themeColor: {
    primary: "#1A1615",  // Dark Executive Accent
    accent: "#D4AF37",   // Gold Luxury Accent
    accentHover: "#B8972E",
    accentLight: "#F5E9BE",
    bgLight: "#FAF8F5",  // Warm Neutral Ivory
    bgDark: "#120F0E",
    surfaceCard: "#FFFFFF",
    textPrimary: "#1A1615",
    textMuted: "#66615C"
  },
  contact: {
    whatsapp: "082125918011",
    whatsappInt: "6282125918011",
    phoneDisplay: "+62 821-2591-8011",
    email: "clearviewtintsolutions@gmail.com",
    address: "Jl Pondok Timur Indah No. 141, Mustika Jaya Kota Bekasi",
    workingHours: "Senin - Sabtu: 08:00 - 18:00 WIB | Minggu: Janji Temu / Survei",
    coverageArea: "Bekasi, Jakarta, Depok, Tangerang, Cikarang, Karawang & Sekitarnya (Jabodetabek)",
    googleMapsUrl: "https://maps.google.com/?q=Jl+Pondok+Timur+Indah+No+141+Mustika+Jaya+Kota+Bekasi"
  },
  heroImage: "/assets/aistudio/IMG-20261211-WA0057_50be6d76.jpg",
  heroFallbackImage: "/assets/aistudio/IMG-20261211-WA0051_53f938c4.jpg",
  products: [
    {
      id: "kaca-film-tolak-panas",
      name: "Kaca Film Tolak Panas (Solar Control Gedung & Hunian)",
      category: "Kaca Film Arsitektur & Fasad Gedung",
      badge: "Best Seller Tolak Panas",
      shortDesc: "Mereduksi radiasi panas UV hingga 99% dan IR hingga 85% untuk kenyamanan ruangan dan hemat daya AC.",
      fullDesc: "Spesialisasi pemasangan kaca film tolak panas gedung bertingkat, ruko, pabrik, apartemen, dan perumahan. Tersedia tipe Blue Reflective Solar Control (menolak panas ekstrem pada fasad kaca bertingkat), Riben Hitam Pekat (40%, 60%, 80% untuk keteduhan maksimal), dan Oneway Cermin Privasi. Mengurangi silau matahari secara drastis serta menjaga interior tetap dingin dan awet.",
      features: [
        "Tolak Sinar UV 99% & Tolak Inframerah (IR) hingga 85%",
        "Menurunkan suhu ruangan 5°C - 8°C & hemat beban AC",
        "Pilihan varian: Blue Reflective, Riben Hitam 40-80%, Nano Ceramic & Oneway Cermin",
        "Pemasangan rapi pada bidang kaca luas, bertingkat, maupun fasad kanopi"
      ],
      serviceStatus: "Survei & Sampel Fisik Gratis",
      image: "/assets/aistudio/IMG-20261211-WA0051_53f938c4.jpg",
      fallbackImage: "/assets/aistudio/IMG-20261211-WA0057_50be6d76.jpg"
    },
    {
      id: "sandblast-kaca-es",
      name: "Stiker Sandblast Partisi Kantor (Frosted Glass Film)",
      category: "Dekorasi Partisi & Privasi Ruang Kerja",
      badge: "Paling Populer Kantor",
      shortDesc: "Efek kaca es elegan semi-transparan untuk partisi ruang rapat, koridor kerja, dan pintu kaca kantor.",
      fullDesc: "Solusi privasi arsitektur modern untuk perkantoran dan ruang rapat komersial (seperti proyek kami di Devtech Office). Memberikan privasi visual optimal tanpa menggelapkan ruangan, menjaga pencahayaan alami tetap tersebar lembut. Tersedia pilihan sandblast polos buram, motif strip garis minimalis, gradasi dot matrix modern, hingga kombinasi logo perusahaan.",
      features: [
        "Privasi optik elegan tanpa membuat ruangan terasa sempit atau gelap",
        "Tersedia tipe: Sandblast Polos, Strip Garis Minimalis, Dot Matrix & Custom Motif",
        "Material tahan air, mudah dibersihkan dari sidik jari dan debu",
        "Aplikasi bubble-free presisi tinggi pada pintu dorong, pintu sliding & partisi"
      ],
      serviceStatus: "Survei & Sampel Fisik Gratis",
      image: "/assets/aistudio/IMG-20261211-WA0045_2468a0db.jpg",
      fallbackImage: "/assets/aistudio/IMG-20261211-WA0061_fce2c63f.jpg"
    },
    {
      id: "cutting-sticker-logo",
      name: "Custom Sticker Printing Sandblast & Signage Pintu Kaca",
      category: "Branding Identitas & Pintu Masuk",
      badge: "Sandblast Printing HD",
      shortDesc: "Cetak custom sticker printing sandblast beresolusi tinggi untuk logo perusahaan, signage pintu kaca, dan branding lobby yang elegan.",
      fullDesc: "Layanan cetak custom sticker printing sandblast beresolusi tinggi dengan detail warna tajam di atas permukaan kaca es (frosted). Diaplikasikan langsung pada pintu masuk lobby kantor (seperti portofolio logo PT Bintang Toedjoe), pintu smoking room kafe, petunjuk arah, jam operasional, dan kaca resepsionis. Memberikan perpaduan privasi buram elegan, daya rekat kuat, tahan gores, serta tidak menyisakan bekas lem.",
      features: [
        "Cetak resolusi tinggi langsung di atas stiker sandblast (frosted) bertekstur elegan",
        "Menghasilkan warna logo tajam dan detail presisi dengan efek privasi buram pada kaca",
        "Tahan air, tahan gores, mudah dibersihkan, dan warna tidak pudar hingga bertahun-tahun",
        "Aplikasi rapi untuk pintu masuk lobby kantor, ruang rapat, resepsionis & signage"
      ],
      serviceStatus: "Desain Mockup & Survei Gratis",
      image: "/assets/aistudio/IMG-20261211-WA0059_3ee2eb14.jpg",
      fallbackImage: "/assets/aistudio/IMG-20261211-WA0079_c7a61342.jpg"
    },
    {
      id: "digital-printing-vinyl",
      name: "Digital Printing Vinyl & Large Format Wall Wrap",
      category: "Promosi Visual & Branding Dinding/Kaca",
      badge: "Cetak Tajam Tinta UV",
      shortDesc: "Stiker vinil cetak resolusi tinggi untuk dinding ruang gym, pilar kantor, dan backdrop korporat.",
      fullDesc: "Layanan cetak stiker vinil format besar dan instalasi profesional di lapangan. Telah dipercaya untuk proyek branding sarana olahraga Kyzn Sports Club, pembungkusan pilar kantor HUT ke-130 Bank BRI, dan dinding edukasi anak Rising Champions Academy. Hasil cetak beresolusi tajam, warna solid pekat, dan dilapisi laminasi pelindung glossy atau doff anti-gores.",
      features: [
        "Cetak resolusi ultra high-definition dengan tinta UV ramah lingkungan",
        "Aplikasi pada dinding plesteran halus, pilar silinder/kotak, dan partisi kaca",
        "Laminasi pelindung doff atau glossy tahan gesekan dan mudah dibersihkan",
        "Pemasangan rapi oleh teknisi berpengalaman menggunakan scaffolding khusus"
      ],
      serviceStatus: "Survei & Sampel Fisik Gratis",
      image: "/assets/aistudio/IMG-20261211-WA0081_1a9fe611.jpg",
      fallbackImage: "/assets/aistudio/IMG-20261211-WA0082_bc5156bc.jpg"
    },
    {
      id: "kaca-film-oneway-mirror",
      name: "Kaca Film Oneway Cermin & Safety Security Film",
      category: "Privasi Siang Hari & Perlindungan Kaca",
      badge: "Efek Cermin Mewah",
      shortDesc: "Kaca film efek cermin dari luar untuk privasi siang hari superior dan lapisan pelindung anti-pecah.",
      fullDesc: "Kaca film Oneway Silver/Mirror memberikan pantulan cermin mengkilap dari sisi luar yang terang sehingga orang di luar tidak dapat melihat ke dalam, sementara orang di dalam tetap leluasa memandang ke luar. Sangat cocok untuk kaca jendela ruko, rooftop gedung, perumahan, dan ruang rapat. Dilengkapi kemampuan menahan serpihan kaca agar tidak berhamburan jika terjadi benturan keras.",
      features: [
        "Efek Oneway Cermin: Privasi 100% dari luar saat siang hari",
        "Tolak panas matahari hingga 80% dengan pantulan optik tinggi",
        "Menahan serpihan kaca saat terkena benturan atau bencana",
        "Tampilan eksterior gedung tampak modern, mewah, dan reflektif"
      ],
      serviceStatus: "Survei & Uji Ketebalan Gratis",
      image: "/assets/aistudio/IMG-20261211-WA0078_9ce33b42.jpg",
      fallbackImage: "/assets/aistudio/IMG-20261211-WA0057_50be6d76.jpg"
    },
    {
      id: "dekorasi-kaca-artistik",
      name: "Dekorasi Kaca Artistik Motif Nusantara & Geometris",
      category: "Desain Interior & Arsitektur Mewah",
      badge: "Karya Seni Eksklusif",
      shortDesc: "Stiker sandblast motif Batik Parang, siluet Wayang Nusantara, ornamen ukir klasik, dan tralis modern.",
      fullDesc: "Karya dekorasi kaca prestisius yang menggabungkan nilai seni tinggi dengan fungsi partisi kaca. Portofolio unggulan kami mencakup pintu masuk auditorium motif Batik Parang & Siluet Wayang Kulit Nusantara, partisi sudut ruang pimpinan Indonesian SIPF, sandblast motif daun tropis, dan tralis geometris pintu ganda. Menjadikan ruangan berwibawa, mewah, dan memiliki karakter unik yang tak tertandingi.",
      features: [
        "Pilihan motif Nusantara: Batik Parang, Kawung, Wayang Kulit, Monas & Ornamen Klasik",
        "Pilihan modern kontemporer: Geometris 3D Maze, Hexagon, Kotak Tralis Oriental & Daun Tropis",
        "Desain custom dapat disesuaikan dengan konsep interior dan logo instansi Anda",
        "Pengerjaan detail mikro sangat rapi pada kaca tempered maupun laminated"
      ],
      serviceStatus: "Katalog Motif & Survei Gratis",
      image: "/assets/aistudio/IMG-20261211-WA0074_c0867f8c.jpg",
      fallbackImage: "/assets/aistudio/IMG-20261211-WA0052_97d7a8b0.jpg"
    }
  ],
  gallery: [
    {
      id: "gal-1",
      title: "Sandblast Partisi Kaca & Pintu Devtech Office",
      category: "Partisi Kantor & Komersial",
      location: "Kawasan Komersial Bekasi Barat",
      image: "/assets/aistudio/IMG-20261211-WA0045_2468a0db.jpg",
      localImage: "/assets/aistudio/IMG-20261211-WA0045_2468a0db.jpg"
    },
    {
      id: "gal-2",
      title: "Kaca Film Blue Reflective Tolak Panas Fasad Gedung",
      category: "Kaca Film Gedung Bertingkat",
      location: "Kawasan Industri Jabodetabek",
      image: "/assets/aistudio/IMG-20261211-WA0051_53f938c4.jpg",
      localImage: "/assets/aistudio/IMG-20261211-WA0051_53f938c4.jpg"
    },
    {
      id: "gal-3",
      title: "Sandblast Printing Logo PT Bintang Toedjoe & Pintu Lobby",
      category: "Branding Pintu Lobby",
      location: "Kawasan Industri Pulogadung Jakarta",
      image: "/assets/aistudio/IMG-20261211-WA0059_3ee2eb14.jpg",
      localImage: "/assets/aistudio/IMG-20261211-WA0059_3ee2eb14.jpg"
    },
    {
      id: "gal-4",
      title: "Sandblast Artistik Motif Batik Parang & Siluet Wayang Nusantara",
      category: "Dekorasi Auditorium & Budaya",
      location: "Lobby Gedung Pertemuan Jakarta",
      image: "/assets/aistudio/IMG-20261211-WA0074_c0867f8c.jpg",
      localImage: "/assets/aistudio/IMG-20261211-WA0074_c0867f8c.jpg"
    },
    {
      id: "gal-5",
      title: "Partisi Sudut Sandblast Ukiran & Logo Indonesia SIPF",
      category: "Korporat & Lembaga Keuangan",
      location: "SCBD Sudirman Jakarta",
      image: "/assets/aistudio/IMG-20261211-WA0085_1465f41e.jpg",
      localImage: "/assets/aistudio/IMG-20261211-WA0085_1465f41e.jpg"
    },
    {
      id: "gal-6",
      title: "Kaca Film Fasad Arsitektur Mewah & Tolak Panas Ekstrem",
      category: "Arsitektur & Fasad Gedung",
      location: "Kawasan Bisnis Cikarang",
      image: "/assets/aistudio/IMG-20261211-WA0057_50be6d76.jpg",
      localImage: "/assets/aistudio/IMG-20261211-WA0057_50be6d76.jpg"
    },
    {
      id: "gal-7",
      title: "Instalasi Digital Printing Wall Graphic Kyzn Sports Club",
      category: "Digital Printing & Wall Wrap",
      location: "BSD City Tangerang Selatan",
      image: "/assets/aistudio/IMG-20261211-WA0081_1a9fe611.jpg",
      localImage: "/assets/aistudio/IMG-20261211-WA0081_1a9fe611.jpg"
    },
    {
      id: "gal-8",
      title: "Cutting Sticker Doodle Kafe & Signage Pintu Smoking Room",
      category: "Kafe & Resto Komersial",
      location: "Harapan Indah Bekasi",
      image: "/assets/aistudio/IMG-20261211-WA0079_c7a61342.jpg",
      localImage: "/assets/aistudio/IMG-20261211-WA0079_c7a61342.jpg"
    },
    {
      id: "gal-9",
      title: "Kaca Film Oneway Cermin Privasi & Tolak Panas Rooftop",
      category: "Kaca Film Oneway Cermin",
      location: "Rooftop Gedung Komersial",
      image: "/assets/aistudio/IMG-20261211-WA0078_9ce33b42.jpg",
      localImage: "/assets/aistudio/IMG-20261211-WA0078_9ce33b42.jpg"
    }
  ],
  testimonials: [
    {
      id: "testi-bintang-toedjoe",
      name: "Rian Pratama, S.T.",
      role: "General Affairs & Facility Lead",
      company: "PT Bintang Toedjoe (A Kalbe Company)",
      location: "Kawasan Industri Pulogadung, Jakarta",
      projectType: "Sandblast Printing Logo PT Bintang Toedjoe & Pintu Utama",
      content: "Pemasangan custom sticker printing sandblast logo Bintang Toedjoe pada pintu kaca utama lobby dan partisi dikerjakan sangat rapi dan presisi. Hasil cetaknya tajam di atas tekstur buram elegan, tidak ada gelembung udara sama sekali, dan materialnya awet tahan lama. Teknisi ClearView sangat tertib K3 dan profesional.",
      rating: 5,
      projectPhoto: "/assets/aistudio/IMG-20261211-WA0059_3ee2eb14.jpg",
      category: "corporate",
      categoryLabel: "Korporat & Brand",
      verifiedBadge: "Hasil Pemasangan Terverifikasi",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop"
    },
    {
      id: "testi-devtech",
      name: "Agus Wiraatmadja",
      role: "Operations Director",
      company: "Devtech Indonesia Office",
      location: "Kawasan Komersial Bekasi Barat",
      projectType: "Partisi Sandblast Buram & Pintu Kaca Devtech Office",
      content: "Ruang rapat kami sekarang jauh lebih privat dan tenang tanpa mengorbankan pencahayaan alami. Sambungan blok sandblast dan cutting teks 'DEVTECH OFFICE' di pintu terpasang lurus simetris sempurna. Layanan survei dan sampel fisiknya sangat mempermudah keputusan kami.",
      rating: 5,
      projectPhoto: "/assets/aistudio/IMG-20261211-WA0045_2468a0db.jpg",
      category: "sandblast",
      categoryLabel: "Sandblast Partisi",
      verifiedBadge: "Hasil Pemasangan Terverifikasi",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop"
    },
    {
      id: "testi-auditorium-wayang",
      name: "Bambang Triatmojo, S.Sos.",
      role: "Building & Protocol Manager",
      company: "Auditorium & Convention Hall Jakarta",
      location: "Lobby Gedung Pertemuan Jakarta",
      projectType: "Sandblast Artistik Motif Batik Parang & Siluet Wayang Nusantara",
      content: "Karya sandblast motif batik parang dan siluet wayang kulit pada pintu masuk utama auditorium kami menuai banyak sekali pujian dari para tamu undangan dan pejabat. Detail ukirannya luar biasa presisi, elegan, dan menonjolkan kekayaan budaya Nusantara. Pemasangannya sempurna!",
      rating: 5,
      projectPhoto: "/assets/aistudio/IMG-20261211-WA0074_c0867f8c.jpg",
      category: "sandblast",
      categoryLabel: "Dekorasi Budaya & Artistik",
      verifiedBadge: "Hasil Pemasangan Terverifikasi",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=300&auto=format&fit=crop"
    },
    {
      id: "testi-indonesian-sipf",
      name: "Dewi Sekarwati, S.E.",
      role: "Corporate Secretary & Asset Lead",
      company: "Indonesian SIPF Head Office",
      location: "SCBD Sudirman, Jakarta",
      projectType: "Partisi Kaca Sudut Sandblast Ukiran & Logo Indonesia SIPF",
      content: "Motif ornamen custom pada partisi kaca sudut ruang pimpinan dikerjakan dengan detail yang luar biasa. Logo Indonesia SIPF terpasang tegas dan kontras di samping quote Warren Buffet. Sangat mewah, rapi, dan memberikan sentuhan eksklusif berkelas dunia.",
      rating: 5,
      projectPhoto: "/assets/aistudio/IMG-20261211-WA0085_1465f41e.jpg",
      category: "corporate",
      categoryLabel: "Korporat & Lembaga Keuangan",
      verifiedBadge: "Hasil Pemasangan Terverifikasi",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&auto=format&fit=crop"
    },
    {
      id: "testi-cikarang-tower",
      name: "Ir. Hendro Gunawan",
      role: "Building & Facility Manager",
      company: "Gedung Perkantoran Fasad Komersial",
      location: "Kawasan Industri MM2100 Cikarang",
      projectType: "Kaca Film Blue Reflective Tolak Panas Fasad Gedung",
      content: "Sebelum dipasang kaca film, ruangan lantai 2 sangat silau dan panas menyengat saat terik siang. Setelah pemasangan kaca film blue reflective tolak panas dari ClearView, suhu ruangan turun drastis dan beban listrik pendingin AC berkurang signifikan. Fasad luar gedung tampak megah.",
      rating: 5,
      projectPhoto: "/assets/aistudio/IMG-20261211-WA0051_53f938c4.jpg",
      category: "solar",
      categoryLabel: "Kaca Film Gedung",
      verifiedBadge: "Hasil Pemasangan Terverifikasi",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=300&auto=format&fit=crop"
    },
    {
      id: "testi-kyzn-clubhouse",
      name: "Michael Handoko",
      role: "Brand & Infrastructure Lead",
      company: "Kyzn Sports & Wellness Club",
      location: "BSD City, Tangerang Selatan",
      projectType: "Digital Printing & Custom Vinyl Graphic Signage Kyzn",
      content: "Pemasangan stiker grafis dinding dan branding kaca berskala besar selesai tepat jadwal. Hasil cetak warnanya pekat, detailnya tajam, dan daya rekatnya sangat kokoh di area public traffic yang padat. Teknisi bekerja rapi menggunakan scaffolding profesional.",
      rating: 5,
      projectPhoto: "/assets/aistudio/IMG-20261211-WA0081_1a9fe611.jpg",
      category: "branding",
      categoryLabel: "Branding & Signage",
      verifiedBadge: "Hasil Pemasangan Terverifikasi",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop"
    },
    {
      id: "testi-bank-bri",
      name: "Siti Rahmawati",
      role: "Event & Corporate Communications PIC",
      company: "Bank BRI Regional Office",
      location: "Pusat Bisnis Bekasi",
      projectType: "Branding Vinyl Wall Wrap & Backdrop Acara HUT ke-130 Bank BRI",
      content: "Respon super cepat dan instalasi stiker pilar serta backdrop acara bank kami diselesaikan tepat waktu sebelum gladi resik. Warna tajam dan lem stiker tidak meninggalkan residu saat dibersihkan. Sangat profesional untuk kebutuhan korporat perbankan!",
      rating: 5,
      projectPhoto: "/assets/aistudio/IMG-20261211-WA0082_bc5156bc.jpg",
      category: "corporate",
      categoryLabel: "Korporat & BUMN",
      verifiedBadge: "Hasil Pemasangan Terverifikasi",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=300&auto=format&fit=crop"
    },
    {
      id: "testi-cafe-lounge",
      name: "Farhan Maulana",
      role: "Store Manager",
      company: "Artisan Coffee & Eatery",
      location: "Harapan Indah Bekasi",
      projectType: "Cutting Sticker Doodle Kafe & Signage Pintu Smoking Room",
      content: "Cutting sticker kaca untuk ruangan smoking outdoor kami dipasang sangat rapi dan estetik. Ilustrasi doodle kopinya disukai para pengunjung dan tulisan tipografinya sangat tegas, tidak mudah terkelupas walau pintu sering dibuka-tutup ratusan kali setiap hari.",
      rating: 5,
      projectPhoto: "/assets/aistudio/IMG-20261211-WA0079_c7a61342.jpg",
      category: "branding",
      categoryLabel: "Komersial & Kafe",
      verifiedBadge: "Hasil Pemasangan Terverifikasi",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop"
    },
    {
      id: "testi-executive-titanium",
      name: "Ir. Bambang Santoso",
      role: "Managing Partner",
      company: "Santoso & Associates Law Office",
      location: "Kuningan, Jakarta Selatan",
      projectType: "Stiker Sandblast Full Frosted Kaca Es Partisi Eksekutif",
      content: "Kami membutuhkan privasi mutlak untuk ruang konsultasi hukum kami. Pemasangan stiker sandblast full frosted dari ClearView sangat rata tanpa ada bintik debu maupun gelembung udara. Menghasilkan kesan arsitektur titanium mewah yang kedap pandang.",
      rating: 5,
      projectPhoto: "/assets/aistudio/IMG-20261211-WA0083_639d7dce.jpg",
      category: "sandblast",
      categoryLabel: "Kantor Hukum & Eksekutif",
      verifiedBadge: "Hasil Pemasangan Terverifikasi",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=300&auto=format&fit=crop"
    }
  ],
  // Seluruh 21 dokumentasi foto riil hasil pemasangan lapangan dari user yang 100% akurat
  installationProofPhotos: [
    {
      id: "proof-1",
      title: "Sandblast Printing Logo PT Bintang Toedjoe & Pintu Utama",
      client: "PT Bintang Toedjoe (A Kalbe Company)",
      location: "Kawasan Industri Pulogadung, Jakarta",
      image: "/assets/aistudio/IMG-20261211-WA0059_3ee2eb14.jpg",
      tag: "Sandblast Printing Logo & Pintu",
      category: "corporate"
    },
    {
      id: "proof-2",
      title: "Partisi Sandblast Buram & Pintu Kaca Devtech Office",
      client: "Devtech Indonesia Office",
      location: "Kawasan Komersial Bekasi Barat",
      image: "/assets/aistudio/IMG-20261211-WA0045_2468a0db.jpg",
      tag: "Sandblast Ruang Meeting",
      category: "sandblast"
    },
    {
      id: "proof-3",
      title: "Sandblast Artistik Motif Batik Parang & Siluet Wayang Nusantara",
      client: "Auditorium & Convention Hall",
      location: "Lobby Gedung Pertemuan Jakarta",
      image: "/assets/aistudio/IMG-20261211-WA0074_c0867f8c.jpg",
      tag: "Sandblast Budaya Nusantara",
      category: "sandblast"
    },
    {
      id: "proof-4",
      title: "Partisi Kaca Sudut Sandblast Ukiran & Logo Indonesia SIPF",
      client: "Indonesian SIPF (Securities Investor Protection)",
      location: "SCBD Sudirman Jakarta",
      image: "/assets/aistudio/IMG-20261211-WA0085_1465f41e.jpg",
      tag: "Sandblast Sudut & Logo Resmi",
      category: "corporate"
    },
    {
      id: "proof-5",
      title: "Kaca Film Blue Reflective Tolak Panas Fasad Gedung Bertingkat",
      client: "Gedung Perkantoran Komersial",
      location: "Jakarta Timur",
      image: "/assets/aistudio/IMG-20261211-WA0051_53f938c4.jpg",
      tag: "Kaca Film Blue Solar Control",
      category: "solar"
    },
    {
      id: "proof-6",
      title: "Kaca Film Fasad Arsitektur Gedung Mewah & Tolak Panas Ekstrem",
      client: "Fasad Gedung Komersial Cikarang",
      location: "Kawasan Industri MM2100 Cikarang",
      image: "/assets/aistudio/IMG-20261211-WA0057_50be6d76.jpg",
      tag: "Kaca Film Fasad Mewah",
      category: "solar"
    },
    {
      id: "proof-7",
      title: "Instalasi Digital Printing Wall & Glass Graphic Kyzn Sports Club",
      client: "Kyzn Sports & Wellness Club",
      location: "BSD City Tangerang Selatan",
      image: "/assets/aistudio/IMG-20261211-WA0081_1a9fe611.jpg",
      tag: "Digital Printing & Wall Wrap",
      category: "branding"
    },
    {
      id: "proof-8",
      title: "Branding Vinyl Wall Wrap & Backdrop Acara HUT ke-130 Bank BRI",
      client: "Bank BRI Regional Office",
      location: "Pusat Kota Bekasi",
      image: "/assets/aistudio/IMG-20261211-WA0082_bc5156bc.jpg",
      tag: "Wall Wrap & Event BRI",
      category: "corporate"
    },
    {
      id: "proof-9",
      title: "Cutting Sticker Doodle Ilustrasi Kaca & Pintu Smoking Room",
      client: "Artisan Coffee House",
      location: "Harapan Indah Bekasi",
      image: "/assets/aistudio/IMG-20261211-WA0079_c7a61342.jpg",
      tag: "Cutting Sticker Kafe & Signage",
      category: "branding"
    },
    {
      id: "proof-10",
      title: "Kaca Film Oneway Cermin Privasi & Tolak Panas Rooftop",
      client: "Rooftop Gedung Komersial",
      location: "Bekasi",
      image: "/assets/aistudio/IMG-20261211-WA0078_9ce33b42.jpg",
      tag: "Kaca Film Oneway Cermin",
      category: "solar"
    },
    {
      id: "proof-11",
      title: "Stiker Kaca Motif Tralis Geometris Oriental Pintu Ganda",
      client: "Residensial Mewah Bekasi",
      location: "Grand Wisata Bekasi",
      image: "/assets/aistudio/IMG-20261211-WA0088_ab0d20da.jpg",
      tag: "Stiker Kaca Tralis Oriental",
      category: "sandblast"
    },
    {
      id: "proof-12",
      title: "Sandblast Motif Geometris 3D Maze Kusen Hitam Industrial",
      client: "Creative Hub & Coworking",
      location: "Kuningan Jakarta Selatan",
      image: "/assets/aistudio/IMG-20261211-WA0075_5440f90f.jpg",
      tag: "Sandblast Geometris Kusen Hitam",
      category: "sandblast"
    },
    {
      id: "proof-13",
      title: "Sandblast Gradasi Dot Matrix Ruang Rapat Eksekutif",
      client: "Studio Garis Arsitektur",
      location: "Sudirman Jakarta Pusat",
      image: "/assets/aistudio/IMG-20261211-WA0061_fce2c63f.jpg",
      tag: "Sandblast Dot Matrix Meeting",
      category: "sandblast"
    },
    {
      id: "proof-14",
      title: "Stiker Sandblast Motif Ornamen Batik Damask Ruang Rapat",
      client: "Gedung Perkantoran Kuningan",
      location: "Jakarta Selatan",
      image: "/assets/aistudio/IMG-20261211-WA0052_97d7a8b0.jpg",
      tag: "Sandblast Batik Damask Mewah",
      category: "sandblast"
    },
    {
      id: "proof-15",
      title: "Pintu Kaca Masuk Sandblast Motif Daun Tropis & Garis",
      client: "Boutique & Salon",
      location: "Kemang Jakarta Selatan",
      image: "/assets/aistudio/IMG-20261211-WA0048_153944d0.jpg",
      tag: "Sandblast Daun & Pintu Masuk",
      category: "sandblast"
    },
    {
      id: "proof-16",
      title: "Stiker Kaca Grafis Geometris Pastel 'POP UP' Creative Studio",
      client: "Creative Studio & Gallery",
      location: "Tebet Jakarta Selatan",
      image: "/assets/aistudio/IMG-20261211-WA0087_c2fd262f.jpg",
      tag: "Stiker Kaca POP UP Grafis",
      category: "branding"
    },
    {
      id: "proof-17",
      title: "Stiker Vinyl Wrapping Pilar Gedung Kantor Geometris",
      client: "Menara Kantor Jakarta",
      location: "Pusat Bisnis Jakarta",
      image: "/assets/aistudio/IMG-20261211-WA0084_2af338ba.jpg",
      tag: "Vinyl Wrap Pilar Kantor",
      category: "branding"
    },
    {
      id: "proof-18",
      title: "Digital Printing Wall Sticker Rising Champions Academy",
      client: "Rising Champions Academy",
      location: "Pusat Edukasi Anak",
      image: "/assets/aistudio/IMG-20261211-WA0049_7618e487.jpg",
      tag: "Digital Printing Wall Stiker",
      category: "branding"
    },
    {
      id: "proof-19",
      title: "Branding Stiker Kaca Panel Studio Podcast Semi-Outdoor",
      client: "Studio Podcast & Content Space",
      location: "Jakarta Barat",
      image: "/assets/aistudio/IMG-20261211-WA0050_bf31283a.jpg",
      tag: "Signage & Panel Studio",
      category: "branding"
    },
    {
      id: "proof-20",
      title: "Sandblast Full Frosted Kaca Es Partisi Titanium Mewah",
      client: "Kantor Direksi & Law Firm",
      location: "Kuningan Jakarta",
      image: "/assets/aistudio/IMG-20261211-WA0083_639d7dce.jpg",
      tag: "Sandblast Polos Full Frosted",
      category: "sandblast"
    },
    {
      id: "proof-21",
      title: "Sandblast Geometris Hexagon Pintu Lipat Kaca Kantor",
      client: "Ruang Kolaborasi Kantor",
      location: "Grand Galaxy Bekasi",
      image: "/assets/aistudio/IMG-20261211-WA0077_28346297.jpg",
      tag: "Sandblast Geometris Hexagon",
      category: "sandblast"
    }
  ],
  faq: [
    {
      question: "Berapa lama proses pemasangan kaca film atau stiker sandblast?",
      answer: "Untuk ruangan kantor standar atau rumah tinggal (volume 10 - 30 m²), proses pemasangan umumnya selesai dalam 1 hari kerja (sekitar 3 - 6 jam). Untuk proyek gedung perkantoran berskala besar, estimasi jadwal pengerjaan akan kami susun secara terperinci saat survei lokasi tanpa mengganggu operasional harian kantor Anda."
    },
    {
      question: "Apakah ClearView menyediakan survei lokasi dan pengukuran gratis?",
      answer: "Ya! Kami menyediakan layanan konsultasi, pembawaan katalog sampel material fisik (kaca film & sandblast), serta survei pengukuran ke lokasi Anda untuk seluruh wilayah Bekasi, Cikarang, Jakarta, dan sekitarnya (Jabodetabek) tanpa dikenakan biaya survei."
    },
    {
      question: "Berapa lama garansi yang diberikan dan apa saja yang dijamin?",
      answer: "Produk kaca film tolak panas kami bergaransi resmi 3 hingga 5 tahun (tergantung merk yang dipilih). Garansi mencakup perlindungan terhadap pengelupasan (peeling), perubahan warna (berubah ungu/pudar), gelembung udara, serta penurunan fungsi tolak panas."
    },
    {
      question: "Bagaimana cara memesan cutting sticker atau sandblast custom dengan logo kantor?",
      answer: "Sangat mudah! Anda cukup mengirimkan file logo perusahaan Anda (format PDF, AI, CDR, atau PNG resolusi tinggi) melalui WhatsApp kami. Tim kami akan membuatkan simulasi visual (mockup digital) dan penawaran penyesuaian. Setelah disetujui, stiker akan dipotong dan dipasang oleh teknisi berpengalaman."
    },
    {
      question: "Apa perbedaan kaca film riben, one way (cermin), dan sandblast?",
      answer: "Kaca film Riben berwarna hitam gelap (memberikan keteduhan dan privasi standar). Kaca film One Way memiliki pantulan efek cermin dari sisi luar yang lebih terang (privasi tinggi di siang hari dengan tolak panas superior). Sedangkan Sandblast adalah stiker kaca buram/kabut (frosted) yang memberikan privasi tanpa membuat ruangan gelap, sangat ideal untuk partisi kaca interior kantor."
    }
  ],
  advantages: [
    {
      title: "Teknisi Berpengalaman & Bersertifikat",
      desc: "Dikerjakan oleh aplikator terlatih dengan jam terbang tinggi, menjamin hasil mulus, presisi, dan bebas gelembung."
    },
    {
      title: "Material 100% Original & Bergaransi",
      desc: "Hanya menggunakan produk resmi berkualitas internasional (3M, Solar Gard, V-Kool, Oracal) bergaransi resmi."
    },
    {
      title: "Konsultasi & Survei Fleksibel",
      desc: "Layanan survei lokasi gratis dan konsultasi sampel material langsung ke tempat Anda di wilayah Jabodetabek."
    },
    {
      title: "Penawaran Khusus & Bebas Survei",
      desc: "Penawaran terbaik disesuaikan dengan volume riil, kebutuhan estetika, dan spesifikasi arsitektur kaca Anda."
    }
  ]
};
