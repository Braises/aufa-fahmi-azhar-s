/**
 * main.js — Portofolio Aufa Fahmi Azhar S
 * Vanilla JS, no dependencies.
 * Features:
 *  - Theme toggle (dark/light) with localStorage
 *  - Language toggle (ID/EN) with localStorage
 *  - Hamburger / mobile menu
 *  - Smooth-scroll active nav link tracking
 *  - Scroll reveal (IntersectionObserver)
 *  - Typing effect for hero roles
 *  - Hero canvas particles
 *  - Mouse-follow glow (disabled on touch devices)
 *  - PCA cluster canvas illustration
 *  - Back-to-top button
 *  - Footer year auto-update
 */

/* ============================================================
   TRANSLATIONS
   Add or edit strings here to update both ID and EN content.
   ============================================================ */
const i18n = {
  id: {
    /* Nav */
    'nav.skip':       'Langsung ke konten',
    'nav.about':      'Tentang',
    'nav.skills':     'Keahlian',
    'nav.experience': 'Pengalaman',
    'nav.projects':   'Proyek',
    'nav.certs':      'Sertifikasi',
    'nav.contact':    'Kontak',
    /* Hero */
    'hero.greeting':    '👋 Halo, saya',
    'hero.rolePrefix':  'Seorang ',
    'hero.tagline':     'Mengubah data menjadi keputusan yang lebih cerdas melalui analisis yang terukur dan solusi yang relevan.',
    'hero.cta1':        'Lihat Proyek',
    'hero.cta2':        'Unduh CV',
    /* About */
    'about.title':      'Tentang Saya',
    'about.status':     'Terbuka untuk Peluang Baru',
    'about.sub':        'Fresh Graduate Sistem Informasi\u00a0•\u00a0Cum Laude\u00a0•\u00a0IPK 3,91/4,00',
    'about.bio1':       'Saya lulusan S1 Sistem Informasi Universitas Buana Perjuangan Karawang. Minat saya ada pada analisis data, pengelolaan database, dan dukungan teknologi informasi. Lewat tugas akhir, saya mengelompokkan 2.795 rumah sakit di Indonesia dengan K-Means dan Python untuk melihat ketimpangan kapasitas pelayanan.',
    'about.bio2':       'Pengalaman magang IT dan dua tahun di industri manufaktur membuat saya terbiasa bekerja sesuai prosedur, teliti, dan solid dalam tim. Saat ini saya terbuka untuk peluang kerja dan magang di bidang data, IT support, dan sistem informasi.',
    'about.chip1':      'Portofolio Pribadi',
    'about.chip2':      'Pengalaman Magang',
    'about.chip3':      'Fresh Graduate S1',
    'about.btnCV':      'Unduh CV',
    'about.btnContact': 'Hubungi Saya',
    'about.strengths.title':   'Pendekatan \u0026 Nilai Tambah',
    'about.strengths.s1.title':'Berorientasi pada Data',
    'about.strengths.s1.desc': 'Terbiasa membersihkan, mengolah, dan memvisualisasikan data dengan Python dan Excel (PivotTable, dashboard, VBA) untuk menemukan pola yang berguna.',
    'about.strengths.s2.title':'Teliti \u0026 Disiplin Prosedur',
    'about.strengths.s2.desc': 'Pengalaman di lingkungan manufaktur membentuk ketelitian dan kebiasaan bekerja sesuai standar kualitas.',
    'about.strengths.s3.title':'Cepat Belajar',
    'about.strengths.s3.desc': 'Terus menambah kompetensi lewat pelatihan, seperti Odoo ERP dan bootcamp Excel Expert.',
    /* Skills */
    'skills.badge':       'Keahlian',
    'skills.title':       'Bidang Kompetensi',
    'skills.desc':        'Teknologi dan keterampilan yang saya kuasai',
    'skills.data.title':  'Analisis Data & Pelaporan',
    'skills.db.title':    'Database & ERP',
    'skills.office.title':'Microsoft Office',
    'skills.dev.title':   'Pengembangan & Desain',
    'skills.soft.title':  'Soft Skills',
    /* Skill item labels — ID */
    'skills.item.datacleaning':  'Data Cleaning',
    'skills.item.feateng':       'Feature Engineering',
    'skills.item.kmeans':        'K-Means Clustering',
    'skills.item.pca':           'PCA',
    'skills.item.dashboard':     'Dashboard',
    'skills.item.sysanalysis':   'System Analysis',
    'skills.item.docs':          'Dokumentasi',
    'skills.item.mysql':         'MySQL',
    'skills.item.sql':           'SQL',
    'skills.item.odoo':          'Odoo ERP',
    'skills.item.excel':         'Excel',
    'skills.item.pivottable':    'PivotTable',
    'skills.item.vlookup':       'VLOOKUP',
    'skills.item.indexmatch':    'INDEX-MATCH',
    'skills.item.vba':           'VBA Macro',
    'skills.item.word':          'Word',
    'skills.item.powerpoint':    'PowerPoint',
    'skills.item.python':        'Python',
    'skills.item.php':           'PHP',
    'skills.item.js':            'JavaScript',
    'skills.item.html':          'HTML',
    'skills.item.css':           'CSS',
    'skills.item.webdev':        'Web Development',
    'skills.item.figma':         'Figma',
    'skills.item.itsupport':     'IT Support',
    'skills.item.problemsolving':'Problem Solving',
    'skills.item.communication': 'Communication',
    'skills.item.teamwork':      'Teamwork',
    'skills.item.timemanagement':'Time Management',
    'skills.item.adaptability':  'Adaptability',
    'skills.item.attention':     'Attention to Detail',
    /* Experience */
    'exp.badge':          'Pengalaman',
    'exp.title':          'Riwayat Kerja',
    'exp.desc':           'Perjalanan profesional yang membentuk keahlian saya',
    'exp.hint':           'Arahkan kursor / ketuk untuk detail',
    'exp.hint.touch':     'Ketuk untuk detail',
    'exp.hint.open':      'Ketuk untuk menutup',
    /* Projects */
    'proj.badge':     'Proyek',
    'proj.title':     'Proyek Pilihan',
    'proj.desc':      'Karya riset terapan sebagai Tugas Akhir',
    'proj.type':      'Tugas Akhir · 2026',
    'proj.name':      'Implementasi K-Means untuk Mengelompokkan Rumah Sakit di Indonesia Berdasarkan Kapasitas Pelayanan',
    'proj.desc2':     'Penelitian ini mengklasifikasikan 2.795 rumah sakit di Indonesia (dari 3.155 data awal setelah pembersihan outlier) ke dalam tiga klaster kapasitas layanan menggunakan algoritma K-Means dengan validasi Elbow Method (k=3) dan Silhouette Coefficient 0,5367.',
    'proj.stat1':     'Data Awal',
    'proj.stat2':     'Data Bersih',
    'proj.stat3':     'Silhouette Score',
    'proj.stat4':     'Klaster Optimal',
    'proj.cluster1':  'Klaster Rendah',
    'proj.cluster2':  'Klaster Sedang',
    'proj.cluster3':  'Klaster Tinggi',
    'proj.btn1':      'Repositori',
    'proj.btn2':      'Laporan',
    'proj.canvasNote':'',
    /* Certifications — header */
    'cert.badge':            'Sertifikasi',
    'cert.title':            'Sertifikasi Pilihan',
    'cert.desc':             'Pelatihan, sertifikasi bahasa, kepanitiaan, dan hak kekayaan intelektual yang saya miliki.',
    /* Certifications — CTA & lightbox */
    'cert.cta':              'Lihat Sertifikat',
    'cert.lightbox.drive':   'Buka di Google Drive ↗',
    'cert.lightbox.empty':   'Gambar sertifikat belum tersedia.',
    /* Certifications — Karirnex */
    'cert.karirnex.cat':     'SERTIFIKAT PELATIHAN',
    'cert.karirnex.period':  'Oktober 2026',
    'cert.karirnex.title':   'Bootcamp Microsoft Office Excel, Word &amp; PowerPoint Specialist (Expert)',
    'cert.karirnex.desc':    'Bootcamp 25 jam dari Karirnex by PT Ebiz Karisma Internasional dengan predikat Expert, termasuk proyek kecil. Materi mencakup PivotTable, VLOOKUP, INDEX-MATCH, validasi data, dashboard interaktif, dan VBA macro.',
    /* Certifications — British Council */
    'cert.bc.cat':           'SERTIFIKAT BAHASA',
    'cert.bc.period':        'Maret 2026',
    'cert.bc.title':         'English Score, British Council',
    'cert.bc.desc':          'Sertifikat kemampuan bahasa Inggris dari British Council dengan hasil CEFR B1, berlaku Maret 2026 \u2013 Maret 2027.',
    /* Certifications — Odoo ERP */
    'cert.odoo.cat':         'SERTIFIKAT WORKSHOP',
    'cert.odoo.period':      'Juni 2025',
    'cert.odoo.title':       'Workshop Transformasi Digital Industri 4.0 bersama Odoo ERP',
    'cert.odoo.desc':        'Peserta workshop bertema efisiensi, inovasi, dan keunggulan kompetitif melalui Odoo ERP, diselenggarakan di Universitas Buana Perjuangan Karawang pada 21 Juni 2025.',
    /* Certifications — HKI */
    'cert.hki.cat':          'SERTIFIKAT HKI (HAK KEKAYAAN INTELEKTUAL)',
    'cert.hki.period':       '2025',
    'cert.hki.title':        'Pencatatan Ciptaan: Edukasi Pencegahan Scam bagi Warga Desa Pasirmukti',
    'cert.hki.desc':         'Tercatat sebagai salah satu pencipta karya tulis tentang pencegahan scam sebagai upaya literasi digital bagi warga Desa Pasirmukti. Surat pencatatan diterbitkan oleh Direktorat Jenderal Kekayaan Intelektual, Kementerian Hukum Republik Indonesia.',
    /* Certifications — HIMASI Upgrading */
    'cert.himasi-upgrading.cat':    'SERTIFIKAT KEPANITIAAN',
    'cert.himasi-upgrading.period': 'Juni 2024',
    'cert.himasi-upgrading.title':  'Panitia Upgrading HIMASI 2024',
    'cert.himasi-upgrading.desc':   'Berpartisipasi sebagai panitia (bagian logistik) dalam kegiatan Upgrading HIMASI bertema \u201cMembangun Prestasi Akademik Serta Pengembangan Organisasi Mahasiswa Sistem Informasi\u201d, diselenggarakan di Karawang pada 29 Juni 2024.',
    /* Certifications — SIBootcamp UI/UX */
    'cert.sibootcamp-uiux.cat':    'SERTIFIKAT PELATIHAN',
    'cert.sibootcamp-uiux.period': 'April \u2013 Juni 2024',
    'cert.sibootcamp-uiux.title':  'SIBootcamp: Desain UI/UX',
    'cert.sibootcamp-uiux.desc':   'Peserta program SIBOOTCAMP bidang Desain UI/UX bertema \u201cMembangun Keahlian Praktis dalam Era Transformasi Digital\u201d, 26 April \u2013 8 Juni 2024, total 12 jam pelatihan, diselenggarakan oleh HIMASI dan Fakultas Ilmu Komputer Universitas Buana Perjuangan Karawang.',
    /* Navigation */
    'nav.lang':      'Bahasa',
    /* Languages */
    'lang.badge':    'Bahasa',
    'lang.title':    'Kemampuan Bahasa',
    'lang.desc':     'Bahasa yang saya gunakan untuk berkomunikasi.',
    'lang.id.name':  'Bahasa Indonesia',
    'lang.id.sub':   'Bahasa utama',
    'lang.id.badge': 'Fasih',
    'lang.en.name':  'Bahasa Inggris',
    'lang.en.sub':   'Tersertifikasi British Council',
    'lang.en.badge': 'Menengah',
    'lang.en.note':  'English Score, British Council (Maret 2026 – Maret 2027)',
    'lang.jp.name':  'Bahasa Jepang',
    'lang.jp.sub':   'Tahap dasar',
    'lang.jp.badge': 'Dasar',
    /* Contact */
    'contact.badge':  'Kontak',
    'contact.title':  'Mari Terhubung',
    'contact.sub1':   'Fresh Graduate S1 Sistem Informasi \u2022 Karawang, Indonesia',
    'contact.sub2':   'Data Analysis \u2022 IT Support \u2022 Web Development',
    'contact.cta':    'Terbuka untuk peluang kerja dan magang.',
    /* Footer */
    'footer.copy': '\u00a9 2026 Aufa Fahmi Azhar S. Seluruh hak cipta dilindungi.',
  },

  en: {
    /* Nav */
    'nav.skip':       'Skip to content',
    'nav.about':      'About',
    'nav.skills':     'Skills',
    'nav.experience': 'Experience',
    'nav.projects':   'Projects',
    'nav.certs':      'Certifications',
    'nav.contact':    'Contact',
    /* Hero */
    'hero.greeting':    '👋 Hi, I\'m',
    'hero.rolePrefix':  'A ',
    'hero.tagline':     'Turning data into smarter decisions through thoughtful analysis and relevant solutions.',
    'hero.cta1':        'View Projects',
    'hero.cta2':        'Download CV',
    /* About */
    'about.title':      'About Me',
    'about.status':     'Open to New Opportunities',
    'about.sub':        'Information Systems Fresh Graduate\u00a0•\u00a0Cum Laude\u00a0•\u00a0GPA 3.91/4.00',
    'about.bio1':       'I am an Information Systems graduate from Universitas Buana Perjuangan Karawang. My interests are data analysis, database management, and IT support. For my thesis, I clustered 2,795 hospitals in Indonesia using K-Means and Python to reveal gaps in service capacity.',
    'about.bio2':       'An IT internship and two years in manufacturing taught me to follow procedures, stay precise, and work well in a team. I am open to jobs and internships in data, IT support, and information systems.',
    'about.chip1':      'Personal Portfolio',
    'about.chip2':      'Internship Experience',
    'about.chip3':      "Fresh Graduate (Bachelor's)",
    'about.btnCV':      'Download CV',
    'about.btnContact': 'Contact Me',
    'about.strengths.title':   'Approach \u0026 Strengths',
    'about.strengths.s1.title':'Data-Driven',
    'about.strengths.s1.desc': 'Experienced in cleaning, processing, and visualizing data with Python and Excel (PivotTables, dashboards, VBA) to uncover useful patterns.',
    'about.strengths.s2.title':'Precise \u0026 Process-Disciplined',
    'about.strengths.s2.desc': 'Experience in manufacturing built precision and the habit of working to quality standards.',
    'about.strengths.s3.title':'Fast Learner',
    'about.strengths.s3.desc': 'Keeps building skills through training, such as Odoo ERP and an Excel Expert bootcamp.',
    /* Skills */
    'skills.badge':       'Skills',
    'skills.title':       'Areas of Expertise',
    'skills.desc':        'Technologies and competencies I bring to the table',
    'skills.data.title':  'Data Analysis & Reporting',
    'skills.db.title':    'Database & ERP',
    'skills.office.title':'Microsoft Office',
    'skills.dev.title':   'Development & Design',
    'skills.soft.title':  'Soft Skills',
    /* Skill item labels — EN */
    'skills.item.datacleaning':  'Data Cleaning',
    'skills.item.feateng':       'Feature Engineering',
    'skills.item.kmeans':        'K-Means Clustering',
    'skills.item.pca':           'PCA',
    'skills.item.dashboard':     'Dashboard',
    'skills.item.sysanalysis':   'System Analysis',
    'skills.item.docs':          'Documentation',
    'skills.item.mysql':         'MySQL',
    'skills.item.sql':           'SQL',
    'skills.item.odoo':          'Odoo ERP',
    'skills.item.excel':         'Excel',
    'skills.item.pivottable':    'PivotTable',
    'skills.item.vlookup':       'VLOOKUP',
    'skills.item.indexmatch':    'INDEX-MATCH',
    'skills.item.vba':           'VBA Macro',
    'skills.item.word':          'Word',
    'skills.item.powerpoint':    'PowerPoint',
    'skills.item.python':        'Python',
    'skills.item.php':           'PHP',
    'skills.item.js':            'JavaScript',
    'skills.item.html':          'HTML',
    'skills.item.css':           'CSS',
    'skills.item.webdev':        'Web Development',
    'skills.item.figma':         'Figma',
    'skills.item.itsupport':     'IT Support',
    'skills.item.problemsolving':'Problem Solving',
    'skills.item.communication': 'Communication',
    'skills.item.teamwork':      'Teamwork',
    'skills.item.timemanagement':'Time Management',
    'skills.item.adaptability':  'Adaptability',
    'skills.item.attention':     'Attention to Detail',
    /* Experience */
    'exp.badge':          'Experience',
    'exp.title':          'Work History',
    'exp.desc':           'The professional journey that shaped my expertise',
    'exp.hint':           'Hover / tap for details',
    'exp.hint.touch':     'Tap for details',
    'exp.hint.open':      'Tap to close',
    /* Projects */
    'proj.badge':     'Projects',
    'proj.title':     'Featured Project',
    'proj.desc':      'Applied research as a final-year thesis',
    'proj.type':      'Final Thesis · 2026',
    'proj.name':      'K-Means Implementation for Clustering Indonesian Hospitals Based on Service Capacity',
    'proj.desc2':     'This study classified 2,795 hospitals in Indonesia (from 3,155 initial records after outlier removal) into three service-capacity clusters using the K-Means algorithm, validated by the Elbow Method (k=3) and a Silhouette Coefficient of 0.5367.',
    'proj.stat1':     'Initial Records',
    'proj.stat2':     'Clean Records',
    'proj.stat3':     'Silhouette Score',
    'proj.stat4':     'Optimal Clusters',
    'proj.cluster1':  'Low Cluster',
    'proj.cluster2':  'Medium Cluster',
    'proj.cluster3':  'High Cluster',
    'proj.btn1':      'Repository',
    'proj.btn2':      'Report',
    'proj.canvasNote':'⚠️ Decorative illustration — not actual research data',
    /* Certifications — header */
    'cert.badge':            'Certifications',
    'cert.title':            'Selected Certifications',
    'cert.desc':             'Trainings, language certification, committee work, and intellectual property that I hold.',
    /* Certifications — CTA & lightbox */
    'cert.cta':              'View Certificate',
    'cert.lightbox.drive':   'Open in Google Drive ↗',
    'cert.lightbox.empty':   'Certificate image not yet available.',
    /* Certifications — Karirnex */
    'cert.karirnex.cat':     'TRAINING CERTIFICATE',
    'cert.karirnex.period':  'October 2026',
    'cert.karirnex.title':   'Bootcamp Microsoft Office Excel, Word &amp; PowerPoint Specialist (Expert)',
    'cert.karirnex.desc':    '25-hour bootcamp by Karirnex (PT Ebiz Karisma Internasional) with Expert distinction, including a mini-project. Topics: PivotTable, VLOOKUP, INDEX-MATCH, data validation, interactive dashboards, and VBA macros.',
    /* Certifications — British Council */
    'cert.bc.cat':           'LANGUAGE CERTIFICATE',
    'cert.bc.period':        'March 2026',
    'cert.bc.title':         'English Score, British Council',
    'cert.bc.desc':          'English language certificate from British Council with a CEFR B1 result, valid March 2026 \u2013 March 2027.',
    /* Certifications — Odoo ERP */
    'cert.odoo.cat':         'WORKSHOP CERTIFICATE',
    'cert.odoo.period':      'June 2025',
    'cert.odoo.title':       'Workshop: Digital Transformation of Industry 4.0 with Odoo ERP',
    'cert.odoo.desc':        'Participant in a workshop on efficiency, innovation, and competitive advantage with Odoo ERP, held at Universitas Buana Perjuangan Karawang on 21 June 2025.',
    /* Certifications — HKI */
    'cert.hki.cat':          'IPR CERTIFICATE (INTELLECTUAL PROPERTY)',
    'cert.hki.period':       '2025',
    'cert.hki.title':        'Copyright Registration: Scam Prevention Education for Pasirmukti Village Residents',
    'cert.hki.desc':         'Listed as one of the creators of a written work on scam prevention as a digital literacy effort for residents of Pasirmukti Village. The registration letter was issued by the Directorate General of Intellectual Property, Ministry of Law of the Republic of Indonesia.',
    /* Certifications — HIMASI Upgrading */
    'cert.himasi-upgrading.cat':    'COMMITTEE CERTIFICATE',
    'cert.himasi-upgrading.period': 'June 2024',
    'cert.himasi-upgrading.title':  'Committee Member, HIMASI Upgrading 2024',
    'cert.himasi-upgrading.desc':   'Served as a committee member (logistics) at the HIMASI Upgrading event themed \u201cBuilding Academic Achievement and Developing the Information Systems Student Organization\u201d, held in Karawang on 29 June 2024.',
    /* Certifications — SIBootcamp UI/UX */
    'cert.sibootcamp-uiux.cat':    'TRAINING CERTIFICATE',
    'cert.sibootcamp-uiux.period': 'April \u2013 June 2024',
    'cert.sibootcamp-uiux.title':  'SIBootcamp: UI/UX Design',
    'cert.sibootcamp-uiux.desc':   'Participant in the SIBOOTCAMP program in UI/UX Design themed \u201cBuilding Practical Skills in the Era of Digital Transformation\u201d, 26 April \u2013 8 June 2024, 12 training hours in total, organized by HIMASI and the Faculty of Computer Science, Universitas Buana Perjuangan Karawang.',
    /* Navigation */
    'nav.lang':      'Languages',
    /* Languages */
    'lang.badge':    'Languages',
    'lang.title':    'Language Skills',
    'lang.desc':     'Languages I use to communicate.',
    'lang.id.name':  'Indonesian',
    'lang.id.sub':   'Primary language',
    'lang.id.badge': 'Fluent',
    'lang.en.name':  'English',
    'lang.en.sub':   'British Council certified',
    'lang.en.badge': 'Intermediate',
    'lang.en.note':  'English Score, British Council (March 2026 – March 2027)',
    'lang.jp.name':  'Japanese',
    'lang.jp.sub':   'Beginner stage',
    'lang.jp.badge': 'Basic',
    /* Contact */
    'contact.badge':  'Contact',
    'contact.title':  'Let\'s Connect',
    'contact.sub1':   'Information Systems Fresh Graduate \u2022 Karawang, Indonesia',
    'contact.sub2':   'Data Analysis \u2022 IT Support \u2022 Web Development',
    'contact.cta':    'Open to job and internship opportunities.',
    /* Footer */
    'footer.copy': '\u00a9 2026 Aufa Fahmi Azhar S. All rights reserved.',
  }
};

/* ============================================================
   EXPERIENCES CONFIGURATION
   Each item is rendered by initExperience() into the zigzag timeline.
   driveId: ID file Google Drive untuk foto kartu.
   TODO: Cara mengambil driveId —
     1. Buka file di Google Drive dan klik "Bagikan".
     2. Pastikan akses diatur ke "Siapa saja yang memiliki link" (Anyone with the link).
     3. Salin link, misalnya: https://drive.google.com/file/d/1AbCdEfGh.../view
     4. Bagian antara /d/ dan /view adalah driveId-nya: "1AbCdEfGh..."
     5. Tempelkan ID tersebut ke properti driveId di bawah.
   URL gambar yang dipakai: https://drive.google.com/thumbnail?id=<driveId>&sz=w1000
   ============================================================ */
const EXPERIENCES = [
  {
    id: 'exp-intern',
    icon: 'laptop',
    company: 'PT Combek Berkah Sejahtera',
    driveId: '1yyJEyyobu9EFM-WMbTtkDCBDk3kbbn1x',  // TODO: isi driveId setelah foto diunggah ke Google Drive
    photoAlt: 'Suasana magang di PT Combek Berkah Sejahtera',
    badge: { id: 'Penilaian: Sangat Baik', en: 'Evaluation: Very Good' },
    role:   { id: 'IT Intern', en: 'IT Intern' },
    period: { id: 'Okt 2024 - Jan 2025', en: 'Oct 2024 - Jan 2025' },
    bullets: {
      id: [
        'Mendukung kegiatan administrasi dan operasional harian perusahaan sesuai prosedur selama 3 bulan masa magang.',
        'Menyusun dokumentasi dan laporan kerja secara terstruktur sebagai bagian dari program kerja praktik.',
        'Membuat konten TikTok selama masa magang.',
        'Meraih penilaian akhir \u201cSangat Baik\u201d pada evaluasi kerja praktik.',
      ],
      en: [
        'Supported daily administrative and operational activities in line with company procedures during a 3-month internship.',
        'Prepared structured work documentation and reports as part of the internship program.',
        'Created TikTok content during the internship.',
        'Earned a final evaluation of \u201cVery Good\u201d (Sangat Baik) for the internship.',
      ],
    },
  },
  {
    id: 'exp-jtekt',
    icon: 'wrench',
    company: 'PT JTEKT Indonesia',
    driveId: '121onpmpfTGjjaQqFrdVSj67H3YrVHdbE',  // TODO: isi driveId setelah foto diunggah ke Google Drive
    photoAlt: 'Aktivitas kerja di PT JTEKT Indonesia',
    badge: null,
    role:   { id: 'Operator Assembly', en: 'Assembly Operator' },
    period: { id: 'Mar 2022 - Sep 2022', en: 'Mar 2022 - Sep 2022' },
    bullets: {
      id: [
        'Merakit komponen power steering dan mengaplikasikan grease pada gear sesuai prosedur kerja selama 6 bulan.',
        'Bekerja pada lini dengan target produksi sekitar 1.000 unit per shift, menjaga ketelitian di setiap tahap perakitan untuk mendukung kualitas produk dan kelancaran produksi.',
        'Berkolaborasi dengan tim untuk memenuhi kebutuhan produksi.',
      ],
      en: [
        'Assembled power steering components and applied grease to gears according to work procedures for 6 months.',
        'Worked on a line with a production target of around 1,000 units per shift, maintaining precision at every assembly step to support product quality and production flow.',
        'Collaborated with the team to meet production demand.',
      ],
    },
  },
  {
    id: 'exp-yamaha',
    icon: 'paint-roller',
    company: 'PT Yamaha Indonesia Motor Manufacturing West Java',
    driveId: '1ikW4rrw7fsxHLif9slqdzzHwdoqGvq8g',  // TODO: isi driveId setelah foto diunggah ke Google Drive
    photoAlt: 'Aktivitas kerja di PT Yamaha Indonesia Motor Manufacturing West Java',
    badge: null,
    role:   { id: 'Operator Painting', en: 'Painting Operator' },
    period: { id: 'Jan 2020 - Jan 2022', en: 'Jan 2020 - Jan 2022' },
    bullets: {
      id: [
        'Mengecat bodi sepeda motor dan memeriksa kualitas hasil painting selama 2 tahun.',
        'Memperbaiki bagian yang tidak sesuai standar melalui touch-up atau pengecatan ulang.',
        'Menjaga kelancaran lini produksi dengan loading part ke conveyor dan memastikan kesiapan part sebelum proses berikutnya.',
      ],
      en: [
        'Painted motorcycle bodies and inspected paint quality over 2 years.',
        'Corrected non-conforming parts through touch-up or repainting.',
        'Kept the production line running by loading parts onto the conveyor and confirming part readiness before the next process.',
      ],
    },
  },
];

/* ============================================================
   ABOUT CONFIGURATION
   ============================================================ */
/**
 * ABOUT.showStatus: set true to render the green "open to opportunities" badge,
 *                   false to hide it without touching HTML.
 */
const ABOUT = {
  showStatus: true,
};

/* ============================================================
   TYPING ROLES — localized
   ============================================================ */
const typingRoles = {
  id: ['Information Systems Graduate', 'Data Analyst', 'IT Support'],
  en: ['Information Systems Graduate', 'Data Analyst', 'IT Support'],
};

/* ============================================================
   STATE
   ============================================================ */
let currentLang  = 'id';
let currentTheme = 'dark';

/* ============================================================
   HELPERS
   ============================================================ */
/** Safe localStorage getter */
function lsGet(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
/** Safe localStorage setter */
function lsSet(key, val) {
  try { localStorage.setItem(key, val); } catch { /* ignore */ }
}

/** Check if device is touch-only (no fine pointer) */
function isTouchDevice() {
  return !window.matchMedia('(pointer: fine)').matches;
}

/* ============================================================
   THEME TOGGLE
   ============================================================ */
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  currentTheme = theme;
  lsSet('theme', theme);
}

function initTheme() {
  const saved = lsGet('theme');
  const preferred = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  applyTheme(saved || preferred);
}

document.getElementById('themeToggle').addEventListener('click', () => {
  applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
});

/* ============================================================
   LANGUAGE TOGGLE
   ============================================================ */
function applyLang(lang) {
  currentLang = lang;
  lsSet('lang', lang);

  // Update lang attribute for screen readers
  document.documentElement.lang = lang === 'id' ? 'id' : 'en';

  // Update all data-i18n elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (i18n[lang] && i18n[lang][key] !== undefined) {
      // Use innerHTML for strings with HTML tags (strong, em, etc.)
      el.innerHTML = i18n[lang][key];
    }
  });

  // Update toggle label: show the OTHER language as the button text
  document.getElementById('langLabel').textContent = lang === 'id' ? 'EN' : 'ID';

  // Re-render cert cards dengan bahasa baru
  refreshCertCards();
  // Re-render language cards dengan bahasa baru
  refreshLangCards();
  // Re-render experience cards dengan bahasa baru
  if (typeof window._refreshExpLang === 'function') window._refreshExpLang();
  // Refresh nav indicator after text width changes
  if (typeof window._navRefreshIndicator === 'function') {
    requestAnimationFrame(() => window._navRefreshIndicator());
  }
}

function initLang() {
  const saved = lsGet('lang') || 'id';
  applyLang(saved);
}

document.getElementById('langToggle').addEventListener('click', () => {
  applyLang(currentLang === 'id' ? 'en' : 'id');
  // Restart typing effect in new language
  startTyping();
});

/* ============================================================
   NAVBAR — Floating Pill: shrink, hamburger, scrollspy, indicator
   ============================================================ */
(function initNavbar() {
  const navbar      = document.getElementById('navbar');
  const hamburger   = document.getElementById('hamburger');
  const mobileMenu  = document.getElementById('mobileMenu');
  const navLinks    = document.querySelectorAll('.nav-link');
  const mNavLinks   = document.querySelectorAll('.mobile-nav-link');
  const indicator   = document.getElementById('navIndicator');
  const navLinksEl  = document.getElementById('navLinks');
  const sentinel    = document.getElementById('navSentinel');

  // ── Reduced-motion check ──────────────────────────────────────
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ── Shrink on scroll (sentinel IntersectionObserver) ─────────
  if (sentinel) {
    const shrinkObs = new IntersectionObserver(entries => {
      const scrolled = !entries[0].isIntersecting;
      navbar.classList.toggle('is-scrolled', scrolled);
    }, { rootMargin: '-40px 0px 0px 0px', threshold: 0 });
    shrinkObs.observe(sentinel);
  }
  // Apply shrink immediately on load (page may already be scrolled, e.g. refresh mid-page)
  if (window.scrollY > 40) navbar.classList.add('is-scrolled');
  // Re-position indicator after pill finishes shrink/grow transition
  navbar.addEventListener('transitionend', () => positionIndicator());

  // ── Overflow check: auto-collapse if links overflow pill ──────
  function checkOverflow() {
    if (!navLinksEl) return;
    // Always respect < 900px breakpoint first
    if (window.innerWidth < 900) {
      navbar.classList.add('is-collapsed');
      hamburger.style.display = '';
      return;
    }
    // Measure available width for links
    const container  = navbar.querySelector('.nav-container');
    const logoEl     = navbar.querySelector('.nav-logo');
    const controlsEl = navbar.querySelector('.nav-controls');
    if (!container || !logoEl || !controlsEl) return;

    // Temporarily show links to measure
    navLinksEl.style.display = 'flex';
    navbar.classList.remove('is-collapsed');
    hamburger.style.display = 'none';

    const pad    = 40; // safety gap
    const avail  = container.clientWidth - logoEl.offsetWidth - controlsEl.offsetWidth - pad;
    const needed = navLinksEl.scrollWidth;

    if (needed > avail) {
      navbar.classList.add('is-collapsed');
      navLinksEl.style.display = '';
      hamburger.style.display  = '';
    } else {
      navbar.classList.remove('is-collapsed');
      navLinksEl.style.display = '';
      hamburger.style.display  = '';
    }
  }

  // ResizeObserver for overflow detection
  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(() => { checkOverflow(); positionIndicator(); });
    ro.observe(document.documentElement);
  } else {
    window.addEventListener('resize', checkOverflow, { passive: true });
  }
  checkOverflow();

  // ── Mobile menu open / close ──────────────────────────────────
  function closeMobileMenu(returnFocus) {
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', i18n[currentLang]?.['nav.menu.open'] || 'Buka menu navigasi');
    if (returnFocus !== false) hamburger.focus();
  }

  function openMobileMenu() {
    mobileMenu.classList.add('open');
    hamburger.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    hamburger.setAttribute('aria-label', i18n[currentLang]?.['nav.menu.close'] || 'Tutup menu navigasi');
    // Move focus to first link
    const first = mobileMenu.querySelector('.mobile-nav-link');
    if (first) first.focus();
  }

  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.contains('open');
    isOpen ? closeMobileMenu() : openMobileMenu();
  });

  // Close on mobile nav link click
  mNavLinks.forEach(link => {
    link.addEventListener('click', () => closeMobileMenu(true));
  });

  // Close on outside click / touch
  document.addEventListener('click', e => {
    if (mobileMenu.classList.contains('open') &&
        !hamburger.contains(e.target) &&
        !mobileMenu.contains(e.target)) {
      closeMobileMenu(false);
    }
  });

  // Close on Esc
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
      closeMobileMenu(true);
    }
  });

  // Close when viewport grows past 900px
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 900 && mobileMenu.classList.contains('open')) {
      closeMobileMenu(false);
    }
  }, { passive: true });

  // ── Scrollspy (IntersectionObserver) ─────────────────────────
  // Track current active section id
  let currentSection = null;

  const sectionIds = ['tentang','keahlian','pengalaman','proyek','sertifikasi','bahasa','kontak'];
  const sections   = sectionIds.map(id => document.getElementById(id)).filter(Boolean);

  const spyObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        currentSection = entry.target.id;
      } else if (currentSection === entry.target.id) {
        // If this section left viewport, check which is still visible
        const visible = sections.find(s => s.getBoundingClientRect().top < window.innerHeight * 0.6 &&
                                           s.getBoundingClientRect().bottom > window.innerHeight * 0.4);
        if (visible) currentSection = visible.id;
      }
    });
    setActiveLinks();
  }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });

  sections.forEach(s => spyObserver.observe(s));

  // Determine active section immediately on load (hash URL or refresh mid-page)
  (function checkInitialSection() {
    const hash = window.location.hash.replace('#', '');
    if (hash && sectionIds.includes(hash)) {
      currentSection = hash;
    } else {
      // Find which section is currently visible
      const mid = window.innerHeight / 2;
      sections.forEach(s => {
        const r = s.getBoundingClientRect();
        if (r.top < mid && r.bottom > 0) currentSection = s.id;
      });
    }
    setActiveLinks();
  })();

  function setActiveLinks() {
    // If above first section → no active
    const firstSection = sections[0];
    let inHero = false;
    if (firstSection) {
      const rect = firstSection.getBoundingClientRect();
      inHero = rect.top > window.innerHeight * 0.3;
    }

    [...navLinks, ...mNavLinks].forEach(link => {
      const matches = !inHero && currentSection && link.getAttribute('href') === `#${currentSection}`;
      link.classList.toggle('active', matches);
      if (matches) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    positionIndicator();
  }

  // ── Sliding indicator ─────────────────────────────────────────
  function positionIndicator() {
    if (!indicator || !navLinksEl) return;

    // If collapsed / hamburger mode → hide indicator
    if (navbar.classList.contains('is-collapsed') || window.innerWidth < 900) {
      indicator.classList.remove('is-visible');
      return;
    }

    const activeLink = navLinksEl.querySelector('.nav-link.active');
    if (!activeLink) {
      indicator.classList.remove('is-visible');
      return;
    }

    // Use offsetLeft/offsetWidth relative to navLinksEl (position:relative).
    // This avoids getBoundingClientRect() being skewed by the pill's CSS translateX(-50%).
    const offsetLeft = activeLink.offsetLeft;
    const w          = activeLink.offsetWidth;

    if (reduced()) {
      indicator.style.transition = 'none';
    } else {
      indicator.style.transition = '';
    }

    indicator.style.transform = `translateY(-50%) translateX(${offsetLeft}px)`;
    indicator.style.width     = `${w}px`;
    indicator.classList.add('is-visible');
  }

  // Re-position indicator after lang change or font load
  if ('fonts' in document) {
    document.fonts.ready.then(() => positionIndicator());
  }
  // Expose for external callers (applyLang calls this)
  window._navRefreshIndicator = positionIndicator;
  window._navSetActiveLinks   = setActiveLinks;
  window._closeMobileMenu     = (returnFocus) => closeMobileMenu(returnFocus);

})(); // end initNavbar IIFE

/* ============================================================
   SCROLL REVEAL
   ============================================================ */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ============================================================
   BACK TO TOP
   ============================================================ */
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 400);
}, { passive: true });

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ============================================================
   FOOTER YEAR — tidak ada lagi #footerYear di HTML, skip jika null
   ============================================================ */
const footerYearEl = document.getElementById('footerYear');
if (footerYearEl) footerYearEl.textContent = new Date().getFullYear();

/* ============================================================
   TYPING EFFECT
   ============================================================ */
let typingTimer   = null;
let typingIndex   = 0;
let charIndex     = 0;
let isDeleting    = false;

function startTyping() {
  // Clear any existing timer
  if (typingTimer) clearTimeout(typingTimer);
  typingIndex = 0; charIndex = 0; isDeleting = false;

  const el = document.getElementById('typingText');
  if (!el) return;
  el.textContent = '';
  typeStep(el);
}

function typeStep(el) {
  const roles   = typingRoles[currentLang] || typingRoles.id;
  const current = roles[typingIndex % roles.length];

  if (isDeleting) {
    el.textContent = current.substring(0, charIndex - 1);
    charIndex--;
  } else {
    el.textContent = current.substring(0, charIndex + 1);
    charIndex++;
  }

  let speed = isDeleting ? 60 : 100;

  if (!isDeleting && charIndex === current.length) {
    // Pause before deleting
    speed = 2200;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    typingIndex++;
    speed = 400;
  }

  typingTimer = setTimeout(() => typeStep(el), speed);
}

/* ============================================================
   HERO CANVAS PARTICLES
   ============================================================ */
function initHeroCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  // Respect reduced-motion
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;

  let W, H, particles;

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  function createParticles() {
    const count = Math.min(60, Math.floor(W * H / 14000));
    particles = Array.from({ length: count }, () => ({
      x:  Math.random() * W,
      y:  Math.random() * H,
      r:  Math.random() * 2 + 0.5,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      a:  Math.random() * 0.5 + 0.1,
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // Draw connecting lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 110) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(225,6,0,${0.12 * (1 - dist / 110)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    // Draw dots
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(225,6,0,${p.a})`;
      ctx.fill();

      // Move
      p.x += p.vx;
      p.y += p.vy;

      // Wrap around edges
      if (p.x < 0) p.x = W;
      if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H;
      if (p.y > H) p.y = 0;
    });
  }

  let raf;
  function loop() { draw(); raf = requestAnimationFrame(loop); }

  window.addEventListener('resize', () => {
    resize();
    createParticles();
  });

  resize();
  createParticles();
  loop();
}

/* ============================================================
   MOUSE GLOW (desktop only)
   ============================================================ */
function initMouseGlow() {
  const glow = document.getElementById('heroGlow');
  if (!glow || isTouchDevice()) {
    if (glow) glow.style.display = 'none';
    return;
  }

  const hero = document.querySelector('.hero');
  hero.addEventListener('mousemove', e => {
    const rect  = hero.getBoundingClientRect();
    const x     = e.clientX - rect.left;
    const y     = e.clientY - rect.top;
    glow.style.left = x + 'px';
    glow.style.top  = y + 'px';
  }, { passive: true });
}

/* ============================================================
   CLUSTER PCA CANVAS (decorative illustration)
   ============================================================ */
function initClusterCanvas() {
  const canvas = document.getElementById('clusterCanvas');
  if (!canvas) return;

  const dpr = window.devicePixelRatio || 1;
  const SIZE = 360;
  canvas.width  = SIZE * dpr;
  canvas.height = SIZE * dpr;
  canvas.style.width  = SIZE + 'px';
  canvas.style.height = SIZE + 'px';

  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  // Three clusters mirroring the actual proportions:
  // Low: 81.04% (many small dots), Mid: 18.71%, High: 0.25% (a few)
  const clusters = [
    { cx: 160, cy: 220, spread: 90, count: 90, color: '#E10600', label: 'Rendah (81%)' },
    { cx: 240, cy: 120, spread: 50, count: 20, color: '#FF4D4D', label: 'Sedang (19%)' },
    { cx: 290, cy: 70,  spread: 20, count:  3, color: '#8F0A0A', label: 'Tinggi (0.25%)' },
  ];

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let frame     = 0;
  let dots      = [];

  // Pre-generate dot positions
  clusters.forEach(cl => {
    for (let i = 0; i < cl.count; i++) {
      const angle  = Math.random() * Math.PI * 2;
      const radius = Math.random() * cl.spread;
      dots.push({
        x:    cl.cx + Math.cos(angle) * radius,
        y:    cl.cy + Math.sin(angle) * radius,
        r:    Math.random() * 3 + 2,
        color:cl.color,
        phase:Math.random() * Math.PI * 2,
        // Animation entrance
        progress: 0,
        delay: i * (reduced ? 0 : 8),
      });
    }
  });

  function drawBackground() {
    // Dark card background
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    ctx.fillStyle = isDark ? '#1C1C24' : '#F0F0F5';
    ctx.fillRect(0, 0, SIZE, SIZE);

    // Grid lines
    ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= SIZE; i += 36) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, SIZE); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(SIZE, i); ctx.stroke();
    }
  }

  function drawAxes() {
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.2)';
    ctx.lineWidth   = 1;
    // X-axis
    ctx.beginPath(); ctx.moveTo(20, SIZE - 20); ctx.lineTo(SIZE - 10, SIZE - 20); ctx.stroke();
    // Y-axis
    ctx.beginPath(); ctx.moveTo(20, SIZE - 20); ctx.lineTo(20, 10); ctx.stroke();

    // Labels
    ctx.fillStyle = isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)';
    ctx.font      = '10px Inter, sans-serif';
    ctx.fillText('PC 1', SIZE - 32, SIZE - 6);
    ctx.fillText('PC 2', 24, 16);
  }

  function drawLegend() {
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    clusters.forEach((cl, i) => {
      const lx = 24, ly = 24 + i * 20;
      ctx.fillStyle = cl.color;
      ctx.beginPath(); ctx.arc(lx, ly, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = isDark ? 'rgba(255,255,255,0.65)' : 'rgba(0,0,0,0.6)';
      ctx.font      = '10px Inter, sans-serif';
      ctx.fillText(cl.label, lx + 10, ly + 4);
    });
  }

  function animate() {
    frame++;
    ctx.clearRect(0, 0, SIZE, SIZE);
    drawBackground();
    drawAxes();

    // Draw dots with entrance animation
    dots.forEach(dot => {
      if (frame > dot.delay) {
        dot.progress = Math.min(1, dot.progress + 0.04);
      }
      if (dot.progress === 0) return;

      // Gentle float
      const float = reduced ? 0 : Math.sin(frame * 0.03 + dot.phase) * 1.5;

      ctx.globalAlpha = dot.progress;
      ctx.beginPath();
      ctx.arc(
        dot.x,
        dot.y + float,
        dot.r * dot.progress,
        0, Math.PI * 2
      );
      ctx.fillStyle = dot.color;
      ctx.fill();

      // Glow
      const grd = ctx.createRadialGradient(dot.x, dot.y + float, 0, dot.x, dot.y + float, dot.r * 3);
      grd.addColorStop(0, dot.color + '40');
      grd.addColorStop(1, dot.color + '00');
      ctx.beginPath();
      ctx.arc(dot.x, dot.y + float, dot.r * 3, 0, Math.PI * 2);
      ctx.fillStyle = grd;
      ctx.fill();
      ctx.globalAlpha = 1;
    });

    drawLegend();

    if (!reduced) requestAnimationFrame(animate);
  }

  animate();

  // Re-draw on theme change (observe attribute)
  new MutationObserver(() => {
    frame = 0;
    dots.forEach(d => { d.progress = 0; d.delay = 0; });
    if (reduced) animate();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
}

/* ============================================================
   LANGUAGES CONFIG
   ============================================================ */
const LANGUAGES = [
  {
    id:       'id',
    flagCode: 'id',   // Iconify circle-flags: id → Indonesia
    nameKey:  'lang.id.name',
    subKey:   'lang.id.sub',
    badgeKey: 'lang.id.badge',
    noteKey:  null,
  },
  {
    id:       'en',
    flagCode: 'gb',   // Iconify circle-flags: gb → United Kingdom
    nameKey:  'lang.en.name',
    subKey:   'lang.en.sub',
    badgeKey: 'lang.en.badge',
    noteKey:  'lang.en.note',
  },
  {
    id:       'jp',
    flagCode: 'jp',   // Iconify circle-flags: jp → Japan
    nameKey:  'lang.jp.name',
    subKey:   'lang.jp.sub',
    badgeKey: 'lang.jp.badge',
    noteKey:  null,
  },
];

/* ============================================================
   CERTIFICATES CONFIG
   ─────────────────────────────────────────────────────────────
   Cara mengisi driveId:
   1. Buka file di Google Drive → klik kanan → "Bagikan" → atur
      akses menjadi "Siapa saja yang memiliki link" dapat melihat.
   2. Salin link berbagi, contoh:
      https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUvWxYz/view
   3. ID-nya adalah bagian antara /d/ dan /view:
      driveId: "1AbCdEfGhIjKlMnOpQrStUvWxYz"
   ─────────────────────────────────────────────────────────────
   Jika driveId dibiarkan kosong (""), kartu menampilkan
   placeholder gradien merah dengan ikon award.
   ============================================================ */
const CERTIFICATES = [
  {
    id:       'karirnex',
    driveId:  '1yo6qjCWmgD5r-GpNHH0_090eKkvTHdkK',
    tags:     ['Excel', 'PivotTable', 'Dashboard', 'VBA Macro'],
  },
  {
    id:       'bc',
    driveId:  '1SQI6jH8WPgHe2ix25X4u_2HpJFjV1Yg8',
    tags:     ['English', 'British Council', 'CEFR B1'],
  },
  {
    id:       'odoo',
    driveId:  '1b_uWBVGEoCrdz1bf61l-Muob_JEJI0rK',
    tags:     ['Odoo ERP', 'Industri 4.0'],
  },
  {
    id:       'hki',
    driveId:  '1G58_jmzNCMNktgaP3SjD79NxY25dnpwY',
    tags:     ['HKI', 'Literasi Digital'],
  },
  {
    id:       'himasi-upgrading',
    driveId:  '1W_M8GLvlJTZlkySvqhXP7qG4ONoMLkFK',
    tags:     ['Kepanitiaan', 'Logistik', 'HIMASI'],
    tagsEn:   ['Committee', 'Logistics', 'HIMASI'],
    photoAlt: 'Sertifikat kepanitiaan Upgrading HIMASI 2024',
  },
  {
    id:       'sibootcamp-uiux',
    driveId:  '1I4xA2jmCEfgAbqz7o5AVkoUiHo68FRRh',
    tags:     ['UI/UX Design', 'Transformasi Digital'],
    tagsEn:   ['UI/UX Design', 'Digital Transformation'],
    photoAlt: 'Sertifikat SIBootcamp Desain UI/UX',
  },
];

/* ============================================================
   CERT CARDS — render kartu dari CERTIFICATES config
   ============================================================ */
function buildCertCardHTML(cert, lang) {
  const t = key => (i18n[lang] && i18n[lang][key]) ? i18n[lang][key] : (i18n.id[key] || '');

  const hasDrive = cert.driveId && cert.driveId.trim() !== '';
  const thumbUrl  = hasDrive ? `https://drive.google.com/thumbnail?id=${cert.driveId}&sz=w1000` : '';
  const driveUrl  = hasDrive ? `https://drive.google.com/file/d/${cert.driveId}/view` : '#';

  /* ── Zona gambar ── */
  const imgHTML = hasDrive
    ? `<img
        src="${thumbUrl}"
        alt="${t('cert.'+cert.id+'.title').replace(/&amp;/g,'&').replace(/&ldquo;/g,'"').replace(/&rdquo;/g,'"')}"
        loading="lazy"
        referrerpolicy="no-referrer"
        onerror="this.style.display='none';this.parentElement.querySelector('.cert-img-placeholder').style.display='flex';"
      >`
    : '';

  /* ── Tags — gunakan tagsEn jika tersedia dan lang === 'en' ── */
  const activeTags = (lang === 'en' && cert.tagsEn) ? cert.tagsEn : cert.tags;
  const tagsHTML = activeTags.map(tag =>
    `<span class="cert-img-tag">${tag}</span>`
  ).join('');

  return `
    <article class="cert-img-card" role="listitem" data-cert-id="${cert.id}" data-drive-id="${cert.driveId}">
      <div class="cert-img-zone">
        ${imgHTML}
        <div class="cert-img-placeholder" style="${hasDrive ? 'display:none' : 'display:flex'}" aria-hidden="true">
          <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24"
               fill="none" stroke="currentColor" stroke-width="1.5"
               stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
          </svg>
          <span>${t('cert.'+cert.id+'.title').replace(/&amp;/g,'&').replace(/&ldquo;/g,'"').replace(/&rdquo;/g,'"')}</span>
        </div>
      </div>
      <div class="cert-img-body">
        <div class="cert-img-meta">
          <span class="cert-img-cat"  data-i18n="cert.${cert.id}.cat">${t('cert.'+cert.id+'.cat')}</span>
          <span class="cert-img-period" data-i18n="cert.${cert.id}.period">${t('cert.'+cert.id+'.period')}</span>
        </div>
        <h3 class="cert-img-title" data-i18n="cert.${cert.id}.title">${t('cert.'+cert.id+'.title')}</h3>
        <p  class="cert-img-desc"  data-i18n="cert.${cert.id}.desc">${t('cert.'+cert.id+'.desc')}</p>
        <div class="cert-img-footer">
          <div class="cert-img-tags">${tagsHTML}</div>
          <button
            class="cert-img-cta"
            data-cert-id="${cert.id}"
            data-drive-url="${driveUrl}"
            aria-label="${t('cert.cta')}: ${t('cert.'+cert.id+'.title').replace(/&amp;/g,'&').replace(/&ldquo;/g,'"').replace(/&rdquo;/g,'"')}"
            type="button"
          >
            <span data-i18n="cert.cta">${t('cert.cta')}</span>
            <span class="cta-arrow" aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </article>`;
}

function initCertCards() {
  const grid = document.getElementById('certGrid');
  if (!grid) return;

  /* Render semua kartu */
  grid.innerHTML = CERTIFICATES.map(cert => buildCertCardHTML(cert, currentLang)).join('');

  /* Hubungkan tombol CTA ke lightbox */
  grid.querySelectorAll('.cert-img-cta').forEach(btn => {
    btn.addEventListener('click', () => {
      const certId  = btn.dataset.certId;
      const cert    = CERTIFICATES.find(c => c.id === certId);
      if (cert) openCertLightbox(cert);
    });
  });

  /* Scroll reveal per kartu (stagger 80ms) */
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    grid.querySelectorAll('.cert-img-card').forEach(el => el.classList.add('visible'));
    return;
  }

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const cards = entry.target.querySelectorAll('.cert-img-card');
      cards.forEach((card, i) => {
        card.style.transitionDelay = `${i * 80}ms`;
        requestAnimationFrame(() => requestAnimationFrame(() => card.classList.add('visible')));
      });
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.1 });

  obs.observe(grid);
}

/* Re-render kartu saat bahasa diganti */
function refreshCertCards() {
  const grid = document.getElementById('certGrid');
  if (!grid || !grid.querySelector('.cert-img-card')) return;

  /* Simpan status visible agar tidak hilang setelah re-render */
  const wasVisible = Array.from(grid.querySelectorAll('.cert-img-card')).map(el => el.classList.contains('visible'));

  grid.innerHTML = CERTIFICATES.map(cert => buildCertCardHTML(cert, currentLang)).join('');

  /* Pulihkan kelas visible */
  grid.querySelectorAll('.cert-img-card').forEach((el, i) => {
    if (wasVisible[i]) { el.style.transitionDelay = '0ms'; el.classList.add('visible'); }
  });

  /* Pasang ulang event CTA */
  grid.querySelectorAll('.cert-img-cta').forEach(btn => {
    btn.addEventListener('click', () => {
      const cert = CERTIFICATES.find(c => c.id === btn.dataset.certId);
      if (cert) openCertLightbox(cert);
    });
  });
}

/* ============================================================
   LANG CARDS — render kartu dari LANGUAGES config
   ============================================================ */
function buildLangCardHTML(lang, currentLangKey) {
  const t = key => (i18n[currentLangKey] && i18n[currentLangKey][key]) ? i18n[currentLangKey][key] : (i18n.id[key] || '');
  const flagSrc = `https://cdn.jsdelivr.net/npm/circle-flags@2.7.0/flags/${lang.flagCode}.svg`;
  const noteHTML = lang.noteKey
    ? `<p class="lang-note">${t(lang.noteKey)}</p>`
    : '';
  return `
  <div class="lang-card" role="listitem" data-lang-id="${lang.id}">
    <div class="lang-flag-wrap">
      <img
        src="${flagSrc}"
        alt=""
        aria-hidden="true"
        onerror="this.style.display='none';this.nextElementSibling.style.display='flex';"
      >
      <div class="lang-flag-fallback" style="display:none;">${lang.flagCode.toUpperCase()}</div>
    </div>
    <h3 class="lang-name">${t(lang.nameKey)}</h3>
    <p class="lang-sub">${t(lang.subKey)}</p>
    <span class="lang-badge">${t(lang.badgeKey)}</span>
    ${noteHTML}
  </div>`;
}

function initLangCards() {
  const grid = document.getElementById('langGrid');
  if (!grid) return;

  grid.innerHTML = LANGUAGES.map(lang => buildLangCardHTML(lang, currentLang)).join('');

  /* Scroll reveal with stagger */
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    grid.querySelectorAll('.lang-card').forEach(card => card.classList.add('visible'));
    return;
  }

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const cards = entry.target.querySelectorAll('.lang-card');
      cards.forEach((card, i) => {
        card.style.transitionDelay = `${i * 100}ms`;
        requestAnimationFrame(() => requestAnimationFrame(() => card.classList.add('visible')));
      });
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.1 });

  obs.observe(grid);
}

function refreshLangCards() {
  const grid = document.getElementById('langGrid');
  if (!grid || !grid.querySelector('.lang-card')) return;

  const wasVisible = Array.from(grid.querySelectorAll('.lang-card')).map(el => el.classList.contains('visible'));

  grid.innerHTML = LANGUAGES.map(lang => buildLangCardHTML(lang, currentLang)).join('');

  grid.querySelectorAll('.lang-card').forEach((el, i) => {
    if (wasVisible[i]) { el.style.transitionDelay = '0ms'; el.classList.add('visible'); }
  });
}

/* ============================================================
   KONTAK ICONS — scroll reveal with stagger for .social-btn
   ============================================================ */
function initKontakIcons() {
  const container = document.getElementById('kontakIcons');
  if (!container) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    container.querySelectorAll('.social-btn').forEach(btn => btn.classList.add('visible'));
    return;
  }

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.querySelectorAll('.social-btn').forEach((btn, i) => {
        btn.style.transitionDelay = `${i * 60}ms`;
        requestAnimationFrame(() => requestAnimationFrame(() => btn.classList.add('visible')));
      });
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.1 });

  obs.observe(container);
}

/* ============================================================
   CERT LIGHTBOX
   ============================================================ */
function openCertLightbox(cert) {
  const lb      = document.getElementById('certLightbox');
  const img     = document.getElementById('certLightboxImg');
  const empty   = document.getElementById('certLightboxEmpty');
  const drive   = document.getElementById('certLightboxDrive');
  const title   = document.getElementById('lightboxTitle');
  if (!lb) return;

  const t = key => (i18n[currentLang] && i18n[currentLang][key]) ? i18n[currentLang][key] : (i18n.id[key] || '');
  const hasDrive = cert.driveId && cert.driveId.trim() !== '';

  /* Judul */
  title.innerHTML = t('cert.'+cert.id+'.title');

  /* Gambar / placeholder */
  if (hasDrive) {
    img.src = `https://drive.google.com/thumbnail?id=${cert.driveId}&sz=w2000`;
    img.alt = title.textContent;
    img.style.display = '';
    empty.hidden = true;
    drive.href = `https://drive.google.com/file/d/${cert.driveId}/view`;
    drive.hidden = false;
  } else {
    img.src = '';
    img.style.display = 'none';
    empty.hidden = false;
    drive.href  = '#';
    drive.hidden = true;
  }

  /* Label i18n tombol drive */
  drive.textContent = t('cert.lightbox.drive');
  empty.textContent = t('cert.lightbox.empty');

  /* Tampilkan */
  lb.removeAttribute('hidden');
  document.body.style.overflow = 'hidden';

  /* Fokus ke tombol tutup */
  const closeBtn = document.getElementById('certLightboxClose');
  if (closeBtn) closeBtn.focus();
}

function closeCertLightbox() {
  const lb = document.getElementById('certLightbox');
  if (!lb) return;
  lb.setAttribute('hidden', '');
  document.body.style.overflow = '';
}

function initCertLightbox() {
  const lb       = document.getElementById('certLightbox');
  const closeBtn = document.getElementById('certLightboxClose');
  const backdrop = document.getElementById('certLightboxBackdrop');
  if (!lb) return;

  /* Tombol tutup */
  if (closeBtn) closeBtn.addEventListener('click', closeCertLightbox);

  /* Klik di luar inner (backdrop) */
  if (backdrop) backdrop.addEventListener('click', closeCertLightbox);

  /* Tekan Escape */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !lb.hidden) closeCertLightbox();
  });

  /* Fokus trap — Tab / Shift+Tab terkurung di dalam lightbox */
  lb.addEventListener('keydown', e => {
    if (e.key !== 'Tab' || lb.hidden) return;
    const focusable = Array.from(lb.querySelectorAll(
      'button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )).filter(el => !el.disabled && el.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0];
    const last  = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault(); last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault(); first.focus();
    }
  });
}

/* ============================================================
   SKILLS ICON GRID — Stagger reveal per item
   Menggunakan IntersectionObserver pada .skill-category.
   Jika reduced-motion aktif atau JS gagal, semua item langsung tampil.
   ============================================================ */
function initSkillsReveal() {
  // Jika reduced-motion, langsung visible semua
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    document.querySelectorAll('.skill-icon-item').forEach(el => {
      el.classList.add('visible');
    });
    return;
  }

  // Observe tiap .skill-category, stagger children saat masuk viewport
  const catObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const items = entry.target.querySelectorAll('.skill-icon-item');
      items.forEach((item, idx) => {
        item.style.transitionDelay = `${idx * 60}ms`;
        // rAF agar transisi berjalan setelah style diterapkan
        requestAnimationFrame(() => {
          requestAnimationFrame(() => { item.classList.add('visible'); });
        });
      });
      catObserver.unobserve(entry.target);
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.skill-category').forEach(cat => catObserver.observe(cat));
}

/* ============================================================
   BOOT — Run after DOM is ready
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Load persisted preferences
  initTheme();
  initLang();

  // 2. Lucide icons (needs DOM ready)
  if (typeof lucide !== 'undefined') lucide.createIcons();

  // 3. Features
  startTyping();
  initHeroCanvas();
  initMouseGlow();
  initClusterCanvas();
  initSkillsReveal();
  initCertCards();
  initCertLightbox();
  initLangCards();
  initKontakIcons();
  initExperience();

  // About section — badge status visibility, CV button hide, smooth scroll
  initAbout();

  // Tilt efek ringan pada panel dekorasi foto (desktop/pointer only)
  initPhotoTilt();
});

/* ============================================================
   PENGALAMAN — Zigzag Timeline
   ============================================================ */
function initExperience() {
  const container = document.getElementById('expTimeline');
  if (!container) return;

  /* ── Media queries ── */
  const mqHover   = window.matchMedia('(hover: hover) and (pointer: fine)');
  const mqDesktop = window.matchMedia('(min-width: 900px)');
  const mqMotion  = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ── Inline SVG icons per key ── */
  const SVG_ICONS = {
    laptop: `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="13" rx="2"/><path d="M22 20H2"/><path d="M5 20v-3"/><path d="M19 20v-3"/></svg>`,
    wrench: `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
    'paint-roller': `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="14" height="7" rx="2"/><path d="M5 10v4"/><path d="M15 7h2a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-1"/><rect x="12" y="14" width="4" height="7" rx="1"/></svg>`,
  };

  const HINT_SVG = `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12l7 7 7-7"/></svg>`;

  /* ── Build HTML ── */
  container.innerHTML = '';

  EXPERIENCES.forEach((exp, idx) => {
    const item = document.createElement('div');
    item.className = 'exp-item';
    item.id = exp.id;
    item.dataset.index = String(idx);

    const detailId = `${exp.id}-detail`;
    const hasPhoto = !!exp.driveId;
    const photoSrc = hasPhoto ? `https://drive.google.com/thumbnail?id=${exp.driveId}&sz=w1000` : '';
    const expIcon  = SVG_ICONS[exp.icon] || SVG_ICONS.wrench;

    /* Determine hint text based on context — updated by _refreshExpHint() */
    const hintKey = (mqHover.matches && mqDesktop.matches) ? 'exp.hint' : 'exp.hint.touch';
    const hintText = i18n[currentLang][hintKey] || i18n[currentLang]['exp.hint'] || '';

    item.innerHTML = `
      <div class="exp-node" aria-hidden="true">${expIcon}</div>
      <div class="exp-card-wrap">
        <div class="exp-connector" aria-hidden="true"></div>
        <div class="exp-card"
             tabindex="0"
             role="button"
             aria-expanded="false"
             aria-controls="${detailId}">
          <div class="exp-summary">
            <p class="exp-company">${exp.company}</p>
            <p class="exp-role">${exp.role[currentLang]}</p>
            <span class="exp-period">${exp.period[currentLang]}</span>
            <p class="exp-hint">
              ${HINT_SVG}
              <span class="exp-hint-text">${hintText}</span>
            </p>
          </div>
          <div class="exp-detail" id="${detailId}">
            <div class="exp-photo-wrap">
              ${hasPhoto
                ? `<img class="exp-photo-img" data-src="${photoSrc}" alt="${exp.photoAlt}" loading="lazy">`
                : `<div class="exp-photo-placeholder">
                     ${expIcon}
                     <span>${exp.company}</span>
                   </div>`
              }
            </div>
            <ul class="exp-bullets">
              ${exp.bullets[currentLang].map(b => `<li>${b}</li>`).join('')}
            </ul>
            ${exp.badge ? `<span class="exp-badge">${exp.badge[currentLang]}</span>` : ''}
          </div>
        </div>
      </div>`;

    container.appendChild(item);
  });

  /* ── State ── */
  let openIndex    = -1;
  let hoverTimer   = null;
  let openedByHover = false;  // track whether current open was triggered by hover
  let hoverOpenTs  = -Infinity; // timestamp when last hover-open happened

  /* ── Core open/close ── */
  function _setHintText(item, isOpen) {
    const span = item.querySelector('.exp-hint-text');
    if (!span) return;
    if (isOpen) {
      span.textContent = i18n[currentLang]['exp.hint.open'] || 'Ketuk untuk menutup';
    } else {
      const key = (mqHover.matches && mqDesktop.matches) ? 'exp.hint' : 'exp.hint.touch';
      span.textContent = i18n[currentLang][key] || i18n[currentLang]['exp.hint'] || '';
    }
  }

  function closeCard(idx, { skipHintUpdate = false } = {}) {
    const item = container.children[idx];
    if (!item) return;
    item.classList.remove('is-open');
    const card = item.querySelector('.exp-card');
    if (card) card.setAttribute('aria-expanded', 'false');
    if (!skipHintUpdate) _setHintText(item, false);
    if (openIndex === idx) openIndex = -1;
  }

  function openCard(idx, { byHover = false } = {}) {
    if (openIndex === idx) return;          // already open
    if (openIndex !== -1) closeCard(openIndex);

    const item = container.children[idx];
    if (!item) return;
    item.classList.add('is-open');
    const card = item.querySelector('.exp-card');
    if (card) card.setAttribute('aria-expanded', 'true');
    openIndex     = idx;
    openedByHover = byHover;
    if (byHover) hoverOpenTs = Date.now();

    _setHintText(item, true);

    /* Lazy-load photo on first open */
    const img = item.querySelector('.exp-photo-img');
    if (img && !img.dataset.loaded && img.dataset.src) {
      img.src           = img.dataset.src;
      img.dataset.loaded = 'true';
      img.addEventListener('error', () => {
        const wrap = img.parentElement;
        if (wrap) {
          const exp = EXPERIENCES[idx];
          wrap.innerHTML = `<div class="exp-photo-placeholder">
            ${SVG_ICONS[exp.icon] || SVG_ICONS.wrench}
            <span>${exp.company}</span>
          </div>`;
        }
      }, { once: true });
    }

    /* Scroll into view on touch / small screen */
    if (!byHover) {
      const behavior = mqMotion.matches ? 'auto' : 'smooth';
      setTimeout(() => {
        item.scrollIntoView({ block: 'nearest', behavior });
      }, 50);
    }
  }

  function toggleCard(idx) {
    if (openIndex === idx) closeCard(idx);
    else openCard(idx);
  }

  /* ── Event listeners ── */
  Array.from(container.children).forEach((item, idx) => {
    const card = item.querySelector('.exp-card');
    if (!card) return;

    /* ── Pointer / click ── */
    card.addEventListener('pointerdown', e => {
      /* Record pointer type for the subsequent click */
      card._lastPtrType = e.pointerType; // 'mouse' | 'touch' | 'pen'
    });

    card.addEventListener('click', () => {
      const isMouse = card._lastPtrType === 'mouse';

      /* If this card was just opened by hover within 300ms, skip the click
         to prevent the immediate open→close flicker on hybrid devices. */
      if (isMouse && openedByHover && openIndex === idx && Date.now() - hoverOpenTs < 300) {
        return;
      }
      toggleCard(idx);
    });

    /* ── Keyboard ── */
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleCard(idx); }
      if (e.key === 'Escape') closeCard(idx);
    });

    /* ── Hover — ONLY for true mouse/trackpad on desktop ≥900px ── */
    card.addEventListener('pointerenter', e => {
      if (e.pointerType !== 'mouse') return;
      if (!mqDesktop.matches) return;
      clearTimeout(hoverTimer);
      openCard(idx, { byHover: true });
    });

    card.addEventListener('pointerleave', e => {
      if (e.pointerType !== 'mouse') return;
      hoverTimer = setTimeout(() => {
        if (openIndex === idx) {
          openedByHover = false;
          closeCard(idx);
        }
      }, 120);
    });
  });

  /* ── Click-outside to close (pointerdown on document) ── */
  document.addEventListener('pointerdown', e => {
    if (openIndex === -1) return;
    if (e.target.closest('.exp-card')) return;  // inside a card
    closeCard(openIndex);
  }, { passive: true });

  /* ── Reveal (IntersectionObserver) ── */
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  Array.from(container.children).forEach(item => revealObs.observe(item));

  /* ── Timeline line progress ── */
  if (mqMotion.matches) {
    container.style.setProperty('--line-progress', '1');
  } else {
    const lineObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        const pct = Math.min(1, e.intersectionRatio * 3);
        e.target.style.setProperty('--line-progress', pct);
      });
    }, { threshold: Array.from({ length: 21 }, (_, i) => i * 0.05) });
    lineObs.observe(container);
  }

  /* ── i18n refresh hook ── */
  window._refreshExpLang = () => {
    Array.from(container.children).forEach((item, idx) => {
      const exp = EXPERIENCES[idx];
      if (!exp) return;

      const role    = item.querySelector('.exp-role');
      const period  = item.querySelector('.exp-period');
      const bullets = item.querySelectorAll('.exp-bullets li');
      const badge   = item.querySelector('.exp-badge');
      const isOpen  = item.classList.contains('is-open');

      if (role)   role.textContent   = exp.role[currentLang];
      if (period) period.textContent = exp.period[currentLang];
      _setHintText(item, isOpen);
      bullets.forEach((li, bi) => {
        li.textContent = (exp.bullets[currentLang] || [])[bi] || '';
      });
      if (badge && exp.badge) badge.textContent = exp.badge[currentLang];
    });
  };
}

/* ============================================================
   ABOUT SECTION — badge status, CV button hide, smooth scroll
   ============================================================ */
function initAbout() {
  // ── 1. Status badge visibility (controlled by ABOUT.showStatus flag) ──
  const statusBadge = document.getElementById('aboutStatusBadge');
  if (statusBadge && !ABOUT.showStatus) {
    statusBadge.style.display = 'none';
  }

  // ── 2. Hide CV button gracefully if file not found ──
  // Uses a HEAD fetch; keeps href intact so it still works if file later exists.
  const cvBtn = document.getElementById('aboutBtnCV');
  if (cvBtn && cvBtn.href) {
    fetch(cvBtn.getAttribute('href'), { method: 'HEAD' })
      .then(r => { if (!r.ok) cvBtn.style.display = 'none'; })
      .catch(() => { /* network not available — keep button */ });
  }

  // ── 3. Smooth scroll for "Hubungi Saya / Contact Me" button ──
  const contactBtn = document.querySelector('.about-btn-contact');
  if (contactBtn) {
    contactBtn.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector('#kontak');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // close mobile menu if open
        if (typeof window._closeMobileMenu === 'function') window._closeMobileMenu(false);
      }
    });
  }
}

/* ============================================================
   PHOTO TILT — efek miring ringan mengikuti mouse, maks 6°
   Panel kaca memiliki rotasi dasar 5deg (dari CSS); tilt JS
   menambahkan paralaks via CSS custom property agar tidak
   menimpa rotate() dasar.
   Dinonaktifkan pada: layar sentuh & prefers-reduced-motion
   ============================================================ */
function initPhotoTilt() {
  // Nonaktifkan pada sentuh dan reduced-motion
  if (isTouchDevice()) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Gunakan .photo-stage sebagai area interaksi agar koordinat tepat seukuran foto
  const stage = document.querySelector('.photo-stage');
  const deco  = document.querySelector('.photo-deco');
  const wrap  = document.querySelector('.photo-wrapper');
  if (!stage || !deco || !wrap) return;

  const MAX_DEG = 5;

  stage.addEventListener('mousemove', e => {
    const rect  = stage.getBoundingClientRect();
    // Normalisasi -1..+1 relatif ke tengah stage
    const nx = ((e.clientX - rect.left)  / rect.width  - 0.5) * 2;
    const ny = ((e.clientY - rect.top)   / rect.height - 0.5) * 2;

    const rotX = (-ny * MAX_DEG).toFixed(2);
    const rotY = ( nx * MAX_DEG).toFixed(2);

    // Perspektif ringan pada foto
    wrap.style.transform  = `perspective(600px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    wrap.style.transition = 'transform 0.1s ease';

    // Panel kaca: hanya geser --deco-tx/ty; rotate(5deg) dasar CSS tidak tertimpa.
    // CSS transform: translate(calc(18px + var(--deco-tx, 0px)), calc(18px + var(--deco-ty, 0px))) rotate(5deg)
    deco.style.setProperty('--deco-tx', `${(nx * 4).toFixed(1)}px`);
    deco.style.setProperty('--deco-ty', `${(ny * 4).toFixed(1)}px`);
    deco.style.transition = 'transform 0.1s ease';
  }, { passive: true });

  // Reset saat mouse keluar stage
  stage.addEventListener('mouseleave', () => {
    wrap.style.transform  = 'perspective(600px) rotateX(0deg) rotateY(0deg)';
    wrap.style.transition = 'transform 0.4s ease';
    deco.style.setProperty('--deco-tx', '0px');
    deco.style.setProperty('--deco-ty', '0px');
    deco.style.transition = 'transform 0.4s ease';
  });
}

