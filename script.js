/**
 * PORTOFOLIO RANIAH & DIGITAL NOTEBOOK PARTISI 1 & 2
 * Tema: Futuristic Cyber Blue / Glassmorphism Neon Tech
 * Pure Vanilla JavaScript: Cepat, Ringan, & Responsif
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initActiveScrollSpy();
  initCopyEmail();
  initPartisiFilterAndSearch();
  initInteractiveSessionModal();
  initHeroSearchShortcut();
  initSmoothScroll();
});

/* ==========================================================================
   1. MENU NAVIGASI MOBILE (HAMBURGER)
   ========================================================================== */
function initMobileMenu() {
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!hamburgerBtn || !navMenu) return;

  function toggleMenu() {
    const isOpen = navMenu.classList.toggle('open');
    hamburgerBtn.setAttribute('aria-expanded', isOpen);
  }

  hamburgerBtn.addEventListener('click', toggleMenu);

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // Tutup menu jika klik di luar area navbar
  document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('open') && !navMenu.contains(e.target) && !hamburgerBtn.contains(e.target)) {
      navMenu.classList.remove('open');
      hamburgerBtn.setAttribute('aria-expanded', 'false');
    }
  });
}

/* ==========================================================================
   2. SCROLLSPY (HIGHLIGHT MENU AKTIF KETIKA SCROLL)
   ========================================================================== */
function initActiveScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if (sections.length === 0 || navLinks.length === 0) return;

  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    let currentId = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  }, { passive: true });
}

/* ==========================================================================
   3. SALIN EMAIL & TOAST NOTIFIKASI
   ========================================================================== */
function showToast(message) {
  const toast = document.getElementById('toastNotification');
  const toastMessage = document.getElementById('toastMessage');
  if (!toast || !toastMessage) return;

  toastMessage.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 2800);
}

function initCopyEmail() {
  const btnCopy = document.getElementById('btnCopyEmail');
  const emailText = 'h1101261024@student.untan.ac.id';

  if (!btnCopy) return;

  btnCopy.addEventListener('click', () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(emailText)
        .then(() => {
          showToast(`Email (${emailText}) berhasil disalin! ⚡`);
        })
        .catch(() => {
          fallbackCopyText(emailText);
        });
    } else {
      fallbackCopyText(emailText);
    }
  });
}

function fallbackCopyText(text) {
  const tempInput = document.createElement('textarea');
  tempInput.value = text;
  tempInput.style.position = 'fixed';
  tempInput.style.opacity = '0';
  document.body.appendChild(tempInput);
  tempInput.select();
  try {
    document.execCommand('copy');
    showToast(`Email (${text}) berhasil disalin! ⚡`);
  } catch (err) {
    showToast('Gagal menyalin email.');
  }
  document.body.removeChild(tempInput);
}

/* ==========================================================================
   4. DATA LENGKAP KONTEN MATERI PARTISI 1 & 2 (UNTUK MODAL PEMBACA)
   ========================================================================== */
const partisiFullData = {
  'materi-1-1': {
    stage: 'PARTISI 1 • MATERI #01',
    title: 'Mengenal Organisasi HMSI FMIPA Universitas Tanjungpura',
    speaker: 'Nabil Nur Fauzan',
    htmlContent: `
      <p>
        <strong>Himpunan Mahasiswa Sistem Informasi (HMSI) FMIPA Universitas Tanjungpura</strong> merupakan organisasi kemahasiswaan yang menjadi wadah bagi mahasiswa Program Studi Sistem Informasi untuk mengembangkan potensi, kreativitas, serta kemampuan berorganisasi. HMSI didirikan pada tanggal <strong>23 Juli 2016</strong> dan secara resmi diresmikan pada tanggal <strong>22 September 2016</strong>.
      </p>
      <p>
        Keberadaan HMSI memiliki peran penting dalam mendukung kehidupan mahasiswa, tidak hanya dalam bidang akademik, tetapi juga dalam kegiatan non-akademik. Melalui organisasi ini, mahasiswa dapat mengembangkan kemampuan bekerja sama, berkomunikasi, menyampaikan pendapat, serta belajar menjadi pribadi yang memiliki rasa tanggung jawab dan jiwa kepemimpinan.
      </p>

      <h4>Visi dan Misi HMSI</h4>
      <p>
        <strong>Visi HMSI:</strong><br>
        Mewujudkan mahasiswa Sistem Informasi yang kreatif, inovatif, dan adaptif dalam membangun potensi akademik maupun non-akademik. Visi tersebut menunjukkan harapan agar mahasiswa Sistem Informasi mampu mengikuti perkembangan zaman, menghasilkan ide-ide baru, serta memiliki kemampuan untuk menghadapi berbagai tantangan.
      </p>
      <p>
        <strong>Misi HMSI:</strong><br>
        Menyediakan wadah bagi mahasiswa Sistem Informasi dalam menyalurkan minat dan bakat. Dengan demikian, mahasiswa memiliki kesempatan untuk mengembangkan kemampuan dan ketertarikan mereka melalui berbagai kegiatan serta program kerja organisasi.
      </p>

      <h4>Struktur Organisasi HMSI</h4>
      <p>Dalam menjalankan berbagai kegiatan dan tanggung jawabnya, HMSI memiliki struktur organisasi yang terdiri dari beberapa bagian, yaitu:</p>
      <ol>
        <li><strong>Badan Pengawas:</strong> Berperan dalam mengawasi dan mengevaluasi jalannya organisasi agar tetap sesuai dengan aturan serta tujuan yang telah ditetapkan.</li>
        <li><strong>Ketua Umum:</strong> Memimpin organisasi, mengoordinasikan setiap bagian, serta mengambil keputusan yang berkaitan dengan keberlangsungan organisasi.</li>
        <li><strong>Sekretaris:</strong> Mengelola administrasi organisasi, menyusun surat-menyurat, mencatat hasil rapat, serta mengatur berbagai dokumen penting.</li>
        <li><strong>Bendahara Umum:</strong> Mengelola keuangan organisasi, mencatat pemasukan dan pengeluaran, serta memastikan penggunaan dana dilakukan secara transparan dan bertanggung jawab.</li>
        <li><strong>Staff Divisi:</strong> Membantu menjalankan berbagai program kerja sesuai dengan bidang dan tugas masing-masing divisi.</li>
        <li><strong>Dewan Pembimbing:</strong> Memberikan arahan, masukan, serta bimbingan agar kegiatan dan pengelolaan organisasi dapat berjalan dengan baik.</li>
      </ol>
      <p>
        Melalui keberadaan HMSI, mahasiswa Sistem Informasi diharapkan tidak hanya memperoleh pengetahuan di dalam perkuliahan, tetapi juga pengalaman berorganisasi yang dapat menjadi bekal untuk kehidupan profesional di masa depan.
      </p>
    `
  },
  'materi-1-2': {
    stage: 'PARTISI 1 • MATERI #02',
    title: 'Esensi Pengkaderan Mahasiswa Sistem Informasi',
    speaker: 'Syukri Mar-Am, S.Kom',
    htmlContent: `
      <p>
        Pengkaderan atau kaderisasi merupakan salah satu proses penting dalam kehidupan organisasi kemahasiswaan. Dalam lingkungan Program Studi Sistem Informasi, kaderisasi menjadi proses pembinaan yang bertujuan untuk membentuk mahasiswa agar memiliki pemahaman, sikap, serta tanggung jawab sebagai bagian dari lingkungan akademik dan organisasi.
      </p>
      <p>
        Kaderisasi bukan sekadar kegiatan pengenalan organisasi, tetapi juga menjadi sarana untuk membangun karakter, meningkatkan kemampuan diri, serta menanamkan nilai-nilai yang perlu dijaga oleh setiap mahasiswa. Melalui proses ini, mahasiswa diharapkan dapat mengenal lingkungan kampus dan organisasi lebih dalam, sekaligus mempersiapkan diri untuk berkontribusi secara aktif.
      </p>

      <h4>Mengapa Kaderisasi Diperlukan?</h4>
      <p>Kaderisasi memiliki beberapa tujuan dan alasan penting dalam kehidupan mahasiswa, di antaranya:</p>
      <ol>
        <li><strong>Pengarahan dan Orientasi:</strong> Kaderisasi membantu mahasiswa mengenal lingkungan perkuliahan, organisasi, serta berbagai aturan dan nilai yang berlaku. Dengan adanya pengarahan, mahasiswa memiliki gambaran mengenai peran dan tanggung jawabnya sebagai mahasiswa Sistem Informasi.</li>
        <li><strong>Wadah untuk Tumbuh dan Berkembang:</strong> Melalui kaderisasi, mahasiswa mendapatkan kesempatan untuk mengembangkan kemampuan diri, baik dalam berkomunikasi, bekerja sama, berpikir kritis, maupun berorganisasi. Proses ini juga membantu mahasiswa membangun rasa percaya diri dan kepemimpinan.</li>
        <li><strong>Menjaga Nilai-Nilai yang Telah Dibangun:</strong> Kaderisasi berperan dalam meneruskan nilai, budaya, serta tujuan organisasi kepada generasi mahasiswa berikutnya. Dengan begitu, nilai-nilai positif yang telah dibangun dapat terus dipertahankan dan dikembangkan.</li>
        <li><strong>Memiliki Kedudukan dan Landasan Legalitas:</strong> Pelaksanaan kaderisasi memiliki dasar dan pedoman yang menjadi acuan dalam proses pembinaan mahasiswa. Beberapa pedoman yang berkaitan dengan hal ini antara lain pedoman FMIPA Universitas Tanjungpura, buku pedoman HMSI, serta gerbang PARTISI sebagai bagian dari proses kaderisasi mahasiswa Sistem Informasi.</li>
        <li><strong>Persyaratan Akademik:</strong> Kaderisasi juga memiliki keterkaitan dengan persyaratan akademik mahasiswa, salah satunya sebagai syarat untuk mendaftar seminar proposal. Hal ini menunjukkan bahwa proses kaderisasi tidak hanya berkaitan dengan pengembangan organisasi, tetapi juga memiliki hubungan dengan perjalanan akademik mahasiswa.</li>
      </ol>

      <h4>Alur Kaderisasi PARTISI</h4>
      <p>Dalam pelaksanaannya, proses kaderisasi PARTISI terdiri dari empat tahapan utama yang dilakukan secara bertahap, yaitu:</p>
      <ul>
        <li><strong>Orientasi:</strong> Tahap awal untuk memperkenalkan mahasiswa pada lingkungan Sistem Informasi, organisasi HMSI, serta tujuan dan nilai-nilai yang menjadi dasar kaderisasi.</li>
        <li><strong>Pembinaan:</strong> Tahap pengembangan diri melalui pemberian materi, arahan, dan berbagai kegiatan yang bertujuan meningkatkan pengetahuan, sikap, serta kemampuan mahasiswa.</li>
        <li><strong>Evaluasi:</strong> Tahap untuk menilai pemahaman dan perkembangan mahasiswa selama mengikuti proses kaderisasi. Evaluasi juga menjadi sarana untuk mengetahui hal-hal yang perlu diperbaiki dan dikembangkan.</li>
        <li><strong>Pengukuhan:</strong> Tahap akhir sebagai bentuk pengesahan bahwa mahasiswa telah menyelesaikan rangkaian proses kaderisasi sesuai dengan ketentuan yang berlaku.</li>
      </ul>

      <h4>Pentingnya Kaderisasi bagi Mahasiswa Sistem Informasi</h4>
      <p>
        Melalui proses kaderisasi, mahasiswa diharapkan tidak hanya mengenal organisasi dan lingkungan kampus, tetapi juga mampu membangun karakter yang disiplin, bertanggung jawab, serta memiliki rasa kebersamaan. Kaderisasi menjadi langkah awal bagi mahasiswa untuk memahami perannya dalam lingkungan akademik maupun organisasi.
      </p>
      <p>
        Dengan demikian, kaderisasi PARTISI bukan hanya sebuah rangkaian kegiatan yang harus diselesaikan, melainkan juga proses pembelajaran dan pengembangan diri yang dapat memberikan bekal bagi mahasiswa selama menjalani kehidupan perkuliahan.
      </p>
    `
  },
  'materi-1-3': {
    stage: 'PARTISI 1 • MATERI #03',
    title: 'Budaya Kampus, Etika, dan Tanggung Jawab Akademik dalam Sistem Informasi',
    speaker: 'Devi Gusmita, S.Kom., M.Kom',
    htmlContent: `
      <p>
        Budaya kampus merupakan salah satu aspek penting dalam membentuk karakter mahasiswa selama menjalani kehidupan perkuliahan. Budaya kampus tidak hanya berkaitan dengan kegiatan belajar mengajar, tetapi juga mencakup bagaimana mahasiswa menerapkan etika, sopan santun, kedisiplinan, serta tanggung jawab dalam lingkungan akademik.
      </p>
      <p>
        Sebagai mahasiswa Sistem Informasi, penerapan budaya kampus menjadi hal yang perlu diperhatikan karena bidang ini tidak hanya mempelajari teknologi, tetapi juga melibatkan manusia sebagai pengguna dan pengelola sistem. Oleh karena itu, mahasiswa perlu memahami bahwa kemampuan akademik dan keterampilan teknologi harus diimbangi dengan sikap yang baik serta rasa tanggung jawab.
      </p>

      <h4>Apa itu Sistem Informasi?</h4>
      <p>
        <strong>Sistem Informasi</strong> merupakan perpaduan antara manusia, data, teknologi, dan prosedur yang saling berhubungan untuk mengumpulkan, mengolah, menyimpan, serta menyebarkan informasi. Informasi yang dihasilkan kemudian dapat digunakan untuk membantu proses pengambilan keputusan dalam suatu organisasi maupun perusahaan.
      </p>
      <p>
        Dalam penerapannya, Sistem Informasi tidak hanya berfokus pada penggunaan komputer atau pembuatan aplikasi. Ada keterlibatan manusia, proses bisnis, dan pengelolaan data yang saling mendukung agar sistem dapat berjalan secara efektif dan memberikan manfaat bagi penggunanya.
      </p>

      <h4>Pentingnya Etika dalam Profesi Sistem Informasi</h4>
      <p>
        Etika merupakan salah satu aspek penting yang harus dimiliki oleh seseorang yang bekerja maupun berkarier di bidang Sistem Informasi. Hal ini dikarenakan seorang profesional SI dapat berhubungan langsung dengan berbagai informasi dan data yang dimiliki oleh individu maupun organisasi. Beberapa prinsip etika yang perlu diterapkan antara lain:
      </p>
      <ol>
        <li><strong>Menghindari Tindakan yang Merugikan:</strong> Sistem atau teknologi yang dikembangkan harus memberikan manfaat bagi penggunanya dan tidak menimbulkan kerugian. Seorang pengembang sistem perlu mempertimbangkan keamanan, kenyamanan, serta dampak dari teknologi yang dibuat.</li>
        <li><strong>Jujur dan Dapat Dipercaya:</strong> Kejujuran merupakan dasar penting dalam mengelola informasi. Data yang digunakan maupun dihasilkan harus sesuai dengan keadaan sebenarnya dan tidak boleh dimanipulasi demi kepentingan pribadi atau pihak tertentu.</li>
        <li><strong>Menghormati Privasi:</strong> Setiap individu memiliki hak atas informasi pribadinya. Oleh karena itu, penggunaan data pengguna harus dilakukan dengan izin dan tujuan yang jelas. Data pribadi tidak boleh disalahgunakan untuk kepentingan yang tidak semestinya.</li>
        <li><strong>Menjaga Kerahasiaan:</strong> Seorang profesional Sistem Informasi harus mampu menjaga informasi yang bersifat rahasia agar tidak diketahui atau disebarluaskan kepada pihak yang tidak memiliki wewenang. Hal ini penting untuk mempertahankan kepercayaan pengguna maupun organisasi.</li>
      </ol>

      <h4>Penerapan Etika dalam Kehidupan Mahasiswa</h4>
      <p>
        Prinsip etika tersebut sebenarnya tidak hanya berlaku ketika seseorang sudah bekerja sebagai profesional Sistem Informasi, tetapi juga perlu diterapkan sejak masih menjadi mahasiswa.
      </p>
      <p>
        Contohnya adalah mengerjakan tugas secara jujur tanpa melakukan plagiarisme, tidak menyebarkan informasi pribadi milik orang lain, menghargai pendapat teman ketika berdiskusi, serta menggunakan teknologi secara bijak dan bertanggung jawab.
      </p>
      <p>
        Dengan memahami dan menerapkan etika sejak dini, mahasiswa Sistem Informasi dapat membangun kebiasaan positif yang nantinya berguna dalam dunia kerja. Sebab, seorang profesional yang baik bukan hanya dinilai dari kemampuan teknisnya, tetapi juga dari integritas, tanggung jawab, dan cara mereka menggunakan teknologi untuk memberikan manfaat bagi orang lain.
      </p>
    `
  },
  'materi-2-1': {
    stage: 'PARTISI 2 • MATERI #01',
    title: 'Public Speaking dan Teknik Komunikasi yang Efektif',
    speaker: 'Irwansyah',
    htmlContent: `
      <p>
        Public speaking merupakan kemampuan seseorang dalam menyampaikan informasi, gagasan, maupun pendapat kepada orang lain secara lisan di hadapan audiens. Kemampuan ini menjadi salah satu keterampilan penting yang perlu dimiliki oleh mahasiswa, terutama dalam lingkungan perkuliahan dan organisasi.
      </p>
      <p>
        Sebagai mahasiswa, kemampuan public speaking dapat digunakan dalam berbagai situasi, seperti menyampaikan pendapat ketika berdiskusi, melakukan presentasi tugas, menjadi moderator, hingga berbicara di hadapan banyak orang dalam suatu kegiatan. Oleh karena itu, kemampuan berbicara di depan umum perlu dilatih agar seseorang dapat menyampaikan pesan dengan jelas, terstruktur, dan mudah dipahami oleh pendengar.
      </p>
      <p>
        Dalam materi ini, dijelaskan beberapa teknik dasar yang perlu diperhatikan ketika melakukan public speaking, mulai dari pelafalan kata, penggunaan mikrofon, intonasi suara, hingga gestur tubuh.
      </p>

      <h4>Teknik Dasar dalam Public Speaking</h4>
      <p>Terdapat beberapa aspek yang perlu diperhatikan untuk menunjang kemampuan berbicara di depan umum, di antaranya:</p>
      <ol>
        <li><strong>Pelafalan Huruf dan Kata:</strong> Pelafalan merupakan cara seseorang mengucapkan huruf, kata, maupun kalimat ketika berbicara. Pengucapan yang jelas dan tepat dapat membantu audiens memahami informasi yang disampaikan. Oleh karena itu, seorang pembicara perlu memperhatikan artikulasi agar kata-kata yang diucapkan tidak terdengar samar atau sulit dimengerti.</li>
        <li><strong>Teknik Memegang Mikrofon:</strong> Penggunaan mikrofon juga menjadi hal penting dalam kegiatan public speaking. Mikrofon perlu dipegang dengan posisi dan jarak yang sesuai agar suara dapat terdengar dengan jelas oleh audiens. Selain itu, pembicara perlu menghindari kebiasaan menutup bagian kepala mikrofon atau memegangnya terlalu jauh dari mulut karena dapat memengaruhi kualitas suara yang dihasilkan.</li>
        <li><strong>Intonasi Suara:</strong> Intonasi merupakan tinggi rendahnya nada suara ketika seseorang berbicara. Penggunaan intonasi yang tepat dapat membuat penyampaian materi menjadi lebih menarik dan tidak monoton. Pembicara perlu menyesuaikan intonasi dengan isi pembicaraan agar bagian informasi yang penting dapat lebih mudah diperhatikan oleh audiens.</li>
        <li><strong>Gestur Tubuh:</strong> Gestur tubuh merupakan bentuk komunikasi nonverbal yang mendukung penyampaian pesan secara lisan. Gerakan tangan, posisi tubuh, ekspresi wajah, serta kontak mata dapat membantu pembicara menyampaikan informasi dengan lebih meyakinkan. Gestur yang tepat juga dapat menunjukkan rasa percaya diri dan membantu membangun interaksi dengan audiens.</li>
      </ol>

      <h4>Pentingnya Kemampuan Public Speaking bagi Mahasiswa</h4>
      <p>
        Kemampuan public speaking tidak hanya dibutuhkan oleh seseorang yang berprofesi sebagai pembicara atau pembawa acara, tetapi juga memiliki manfaat dalam kehidupan sehari-hari mahasiswa.
      </p>
      <p>
        Melalui kemampuan ini, mahasiswa dapat lebih percaya diri ketika menyampaikan pendapat, mengemukakan ide, serta berkomunikasi dengan orang lain. Selain itu, public speaking juga membantu mahasiswa dalam mengembangkan kemampuan berpikir secara terstruktur karena informasi yang disampaikan perlu disusun agar mudah dipahami oleh pendengar.
      </p>
      <p>
        Dalam lingkungan organisasi, kemampuan public speaking menjadi salah satu keterampilan yang mendukung kelancaran koordinasi, penyampaian informasi, dan pelaksanaan berbagai kegiatan. Dengan demikian, kemampuan berbicara di depan umum perlu terus dilatih dan dikembangkan agar mahasiswa mampu berkomunikasi secara efektif dalam berbagai situasi.
      </p>
    `
  },
  'materi-2-2': {
    stage: 'PARTISI 2 • MATERI #02',
    title: 'Pengembangan Diri, Pengenalan Potensi, dan Kesehatan Mental',
    speaker: 'Fitri',
    htmlContent: `
      <p>
        Pengembangan diri merupakan proses mengenali, memahami, serta meningkatkan kemampuan dan potensi yang dimiliki oleh setiap individu. Dalam kehidupan mahasiswa, pengembangan diri menjadi hal penting karena masa perkuliahan merupakan salah satu tahap untuk membentuk karakter, meningkatkan kemampuan, serta mempersiapkan diri dalam menghadapi berbagai tantangan.
      </p>
      <p>
        Selain kemampuan akademik, mahasiswa juga perlu memiliki pemahaman terhadap kondisi diri sendiri, termasuk kelebihan, kekurangan, ketakutan, serta hal-hal yang dapat memengaruhi perkembangan pribadi. Dengan mengenali diri sendiri, seseorang dapat mengetahui hal-hal yang perlu dipertahankan maupun diperbaiki agar dapat berkembang menjadi pribadi yang lebih baik.
      </p>

      <h4>Mengenali Diri Sendiri melalui Refleksi Diri</h4>
      <p>
        Salah satu kegiatan yang dilakukan dalam materi ini adalah <strong>pengisian kompas diri</strong>. Kegiatan tersebut merupakan bentuk refleksi diri yang bertujuan membantu peserta mengenali kondisi psikologis, hambatan, serta potensi yang dimiliki.
      </p>
      <p>
        Melalui kegiatan ini, peserta diajak untuk memahami berbagai aspek dalam dirinya, seperti ketakutan terbesar, rasa tidak percaya diri, cara menghadapi permasalahan, serta langkah-langkah yang dapat dilakukan untuk mengatasi hambatan tersebut.
      </p>
      <p>
        Refleksi diri juga membantu seseorang dalam mengenali hal-hal yang selama ini mungkin belum disadari. Dengan memahami kondisi diri sendiri, seseorang dapat menentukan langkah pengembangan yang lebih sesuai dengan kebutuhan dan kemampuannya.
      </p>

      <h4>Pentingnya Mengenali Kondisi Psikologis</h4>
      <p>
        Mengenali kondisi psikologis merupakan salah satu langkah penting dalam proses pengembangan diri. Setiap individu memiliki pengalaman, ketakutan, dan tantangan yang berbeda-beda. Oleh karena itu, seseorang perlu memahami kondisi dirinya sendiri tanpa harus selalu membandingkan kemampuan atau pencapaiannya dengan orang lain.
      </p>
      <p>
        Rasa takut dan tidak percaya diri merupakan hal yang dapat dialami oleh siapa saja. Namun, hal tersebut tidak seharusnya menjadi alasan untuk berhenti mencoba atau menghambat perkembangan diri. Dengan memahami sumber permasalahan dan mencari cara untuk mengatasinya, seseorang dapat belajar menghadapi tantangan dengan lebih baik.
      </p>
      <p>
        Selain itu, kemampuan mengenali diri sendiri juga membantu seseorang dalam menentukan keputusan, membangun hubungan dengan orang lain, serta memahami batas kemampuan yang dimiliki.
      </p>

      <h4>Pentingnya Pengembangan Diri bagi Mahasiswa</h4>
      <p>
        Sebagai mahasiswa, pengembangan diri tidak hanya berkaitan dengan peningkatan kemampuan akademik, tetapi juga mencakup perkembangan mental, emosional, dan sosial. Mahasiswa akan menghadapi berbagai situasi baru, seperti lingkungan pertemanan yang berbeda, tuntutan perkuliahan, kegiatan organisasi, serta tanggung jawab yang semakin besar.
      </p>
      <p>
        Melalui pengenalan diri, mahasiswa diharapkan mampu memahami potensi dan kekurangan yang dimiliki, mengelola rasa tidak percaya diri, serta menentukan langkah yang tepat untuk menghadapi berbagai tantangan.
      </p>
      <p>
        Dengan demikian, kegiatan refleksi diri dapat menjadi salah satu sarana untuk membantu mahasiswa lebih memahami dirinya sendiri. Pemahaman tersebut diharapkan menjadi dasar dalam membangun kepercayaan diri, mengembangkan potensi, serta menjalani kehidupan perkuliahan dengan lebih terarah.
      </p>
    `
  }
};

/* ==========================================================================
   5. INTERACTIVE CYBER MODAL READER
   ========================================================================== */
function initInteractiveSessionModal() {
  const modalBackdrop = document.getElementById('sessionModalBackdrop');
  const modalContent = document.getElementById('sessionModalContent');
  const btnClose = document.getElementById('btnCloseSessionModal');
  const triggerBtns = document.querySelectorAll('.btn-open-session-modal');

  if (!modalBackdrop || !modalContent) return;

  function openSessionModal(sessionId) {
    const data = partisiFullData[sessionId];
    if (!data) return;

    modalContent.innerHTML = `
      <div style="margin-bottom: 1.5rem;">
        <span class="stage-tag" style="margin-bottom: 0.75rem; display: inline-block;">${data.stage}</span>
        <h3>${data.title}</h3>
        <div class="modal-speaker-badge">
          <i class="fa-solid fa-chalkboard-user"></i>
          <span>Pemateri: <strong>${data.speaker}</strong></span>
        </div>
      </div>
      <div class="modal-body-text">
        ${data.htmlContent}
      </div>
      <div style="display: flex; justify-content: flex-end; gap: 1rem; margin-top: 2rem; padding-top: 1.25rem; border-top: 1px solid var(--border-glass);">
        <a href="partisi.html#${sessionId}" class="btn-cyber-primary" style="font-size: 0.88rem; padding: 0.6rem 1.4rem;">
          <i class="fa-solid fa-book-open"></i> Buka Versi Jurnal / Cetak PDF
        </a>
      </div>
    `;

    modalBackdrop.classList.add('show');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeSessionModal() {
    modalBackdrop.classList.remove('show');
    modalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  triggerBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const sessionId = btn.getAttribute('data-session');
      openSessionModal(sessionId);
    });
  });

  if (btnClose) {
    btnClose.addEventListener('click', closeSessionModal);
  }

  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) {
      closeSessionModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop.classList.contains('show')) {
      closeSessionModal();
    }
  });
}

/* ==========================================================================
   6. FILTER & LIVE SEARCH BLOG KOTAK-KOTAK PARTISI
   ========================================================================== */
function initPartisiFilterAndSearch() {
  const filterTabs = document.querySelectorAll('#partisiFilterTabs .tab-filter-btn');
  const searchInput = document.getElementById('partisiLiveSearch');
  const blogCards = document.querySelectorAll('.blog-card-box');

  if (blogCards.length === 0) return;

  let activeFilter = 'all';
  let searchQuery = '';

  function applyFilters() {
    blogCards.forEach(card => {
      const category = card.getAttribute('data-category');
      const textContent = card.textContent.toLowerCase();

      const matchCategory = (activeFilter === 'all') || (category === activeFilter);
      const matchSearch = searchQuery === '' || textContent.includes(searchQuery);

      if (matchCategory && matchSearch) {
        card.style.display = 'flex';
        card.style.animation = 'fadeInCard 0.3s ease';
      } else {
        card.style.display = 'none';
      }
    });
  }

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeFilter = tab.getAttribute('data-filter');
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      applyFilters();
    });
  }
}

/* ==========================================================================
   7. SHORTCUT SEARCH PADA HERO SECTION
   ========================================================================== */
function initHeroSearchShortcut() {
  const heroInput = document.getElementById('heroSearchInput');
  const btnHeroSearch = document.getElementById('btnHeroSearch');
  const liveSearch = document.getElementById('partisiLiveSearch');

  if (!heroInput) return;

  function handleHeroSearch() {
    const query = heroInput.value.trim();
    const partisiSection = document.getElementById('partisi');
    if (partisiSection) {
      partisiSection.scrollIntoView({ behavior: 'smooth' });
    }
    if (liveSearch) {
      liveSearch.value = query;
      liveSearch.dispatchEvent(new Event('input'));
    }
  }

  heroInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleHeroSearch();
    }
  });

  if (btnHeroSearch) {
    btnHeroSearch.addEventListener('click', handleHeroSearch);
  }
}

/* ==========================================================================
   8. SMOOTH SCROLL DENGAN OFFSET NAVBAR
   ========================================================================== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '' || targetId.startsWith('#materi')) return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}
