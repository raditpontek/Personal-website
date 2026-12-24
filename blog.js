/* ============================================================
   BLOG RADIT — cara nambah artikel baru:
   Salin satu blok { ... } di daftar ARTICLES di bawah,
   tempel paling atas (artikel terbaru tampil duluan),
   ganti slug (huruf kecil, pakai tanda -), judul, tanggal,
   kategori, ringkasan, dan isi. Isi ditulis pakai HTML
   sederhana: <p>paragraf</p>, <h2>subjudul</h2>,
   <blockquote>kutipan</blockquote>, <ul><li>poin</li></ul>.
   Simpan, upload blog.js ke GitHub. Selesai.
   ============================================================ */

var ARTICLES = [
  {
    slug: "javascript-bikin-website-nurut",
    title: "#5 JavaScript: HTML Rangka, CSS Tampilan, JavaScript Bikin Website Nurut",
    date: "23 Desember 2026",
    category: "Belajar Programming",
    tags: ["JavaScript", "Seri Belajar", "Kantor AI"],
    readTime: "4 menit baca",
    excerpt: "HTML bikin rangka, CSS bikin cakep, tapi yang bikin website bisa disuruh-suruh itu JavaScript. Ini yang gw pelajari di seri kelima perjalanan gw.",
    body: `
<p>Di seri belajar programming gw, urutannya kemarin begini: HTML dulu, terus CSS. Dua-duanya penting, tapi ada satu hal yang dari awal kerasa kurang. Website-nya diam. Diklik nggak gerak, disuruh apa-apa nggak nurut.</p>
<p>Ternyata memang begitu cara kerjanya. HTML itu rangka, CSS itu tampilan. Yang bikin website bisa bereaksi, itu JavaScript.</p>
<h2>Klik menu, menu kebuka. Itu JavaScript</h2>
<p>Contoh paling gampang: tombol menu diklik, menunya terbuka. Tombol dark mode ditekan, tampilannya jadi gelap. Kelihatannya sepele, tapi di balik itu ada yang lagi bekerja.</p>
<p>Di JavaScript, hal kayak gitu namanya <strong>event</strong>. Gampangnya: ada aksi, ada reaksi. Lu klik sesuatu, JavaScript dengar klik itu, lalu dia ubah tampilannya. Sesederhana itu konsepnya, dan itu yang bikin website terasa hidup, bukan cuma pajangan.</p>
<h2>Contohnya kantor AI yang lagi gw bangun</h2>
<p>Gw lagi bangun aplikasi kantor AI, isinya karakter-karakter yang bisa gw perintah: kerja, main game, ngopi, sampai tidur di kamarnya sendiri. Tiap gw klik perintahnya, karakternya bergerak sesuai perintah.</p>
<p>Semua gerakan itu JavaScript yang lagi bekerja. Ada perintah yang diklik, ada yang mendengarkan, lalu tampilan di layar berubah. Pas gw sadar itu, konsep event langsung kebayang, nggak cuma teori di kepala.</p>
<blockquote>Sebagai desainer, ini bagian yang paling kerasa bedanya buat gw. Dulu gw berhenti di tampilan. Sekarang tampilannya bisa diajak ngobrol.</blockquote>
<h2>Error itu bagian dari prosesnya</h2>
<p>Yang nggak kalah sering kejadian: gw klik, karakternya diam. Error. Dulu gw kira itu tanda gw nggak bisa. Sekarang gw mulai paham, error itu cuma bagian dari prosesnya.</p>
<p>Cek lagi, ubah sedikit, coba lagi. Kadang tiga kali, kadang lebih. Tapi tiap error yang beres, gw ngerti satu hal baru yang kemarin belum gw ngerti.</p>
<h2>Masih belajar, dan itu nggak apa-apa</h2>
<p>Gw belum ahli JavaScript, jauh dari itu. Tapi sekarang gw ngerti bedanya website yang cuma diam sama website yang terasa hidup, dan gw tahu harus belajar apa berikutnya.</p>
<p>HTML bikin website berdiri, CSS bikin dia cakep, JavaScript bikin dia nurut. Buat gw yang datang dari dunia desain, ini langkah yang paling kerasa.</p>
<p>Lu lagi belajar apa sekarang? Cerita di kolom komentar Instagram gw ya, atau balik ke daftar blog buat baca perjalanan gw dari awal.</p>`
  },
  {
    slug: "jangan-selalu-mengandalkan-tutorial",
    title: "Jangan Selalu Mengandalkan Tutorial",
    date: "16 Desember 2026",
    category: "Belajar Programming",
    tags: ["Dokumentasi", "Cara Belajar", "Pemula"],
    readTime: "4 menit baca",
    excerpt: "Dulu tiap mau belajar hal baru, gw nunggu ada tutorialnya dulu. Ternyata ada sumber yang lebih resmi dan selalu siap: dokumentasi.",
    body: `
<p>Ini tulisan dari video pertama seri belajar programming gw. Temanya sederhana, tapi ini pelajaran yang paling mengubah cara gw belajar: jangan selalu mengandalkan tutorial.</p>
<h2>Masalahnya bukan tutorialnya</h2>
<p>Tutorial itu membantu, gw juga masih nonton. Masalahnya kalau gw bergantung penuh. Tutorial belum tentu membahas yang lagi gw butuhkan, dan kalau nggak ada tutorialnya, gw berhenti. Nunggu. Padahal yang mau gw pelajari sudah ada di depan mata.</p>
<p>Sebagai orang yang latar belakangnya desain, gw terbiasa belajar dari contoh visual. Di programming, kebiasaan itu bikin gw lambat, karena nggak semua hal ada contoh videonya.</p>
<h2>Dokumentasi itu panduan resminya</h2>
<p>Dokumentasi adalah panduan resmi dari yang membuat teknologinya. Kalau gw belajar CSS, sumber aslinya misalnya MDN. Di sana penjelasannya lengkap, contohnya ada, dan itu yang dipakai para programmer beneran tiap hari.</p>
<p>Awalnya dokumentasi terasa berat, bahasanya kaku, halamannya panjang. Tapi ternyata dokumentasi itu bukan novel yang harus dibaca dari halaman pertama. Dia lebih kayak kamus: cari yang lu butuhkan, baca contohnya, coba, ubah sedikit-sedikit, baru pahami penjelasannya.</p>
<blockquote>Programmer itu nggak harus tahu semua jawaban. Yang penting tahu cara menemukannya.</blockquote>
<h2>Yang berubah buat gw</h2>
<p>Sejak berani buka dokumentasi, gw nggak lagi nunggu tutorial buat mulai. Mau coba hal baru, gw cari dulu di dokumentasinya, lihat contohnya, lalu praktik. Kalau mentok, baru cari tutorial atau tanya.</p>
<p>Kemampuan membaca dokumentasi ini ternyata kemampuan baru yang sama pentingnya dengan bisa nulis kode itu sendiri. Ini yang bikin gw bisa belajar mandiri, nggak tergantung orang lain bikin video dulu.</p>
<h2>Buat yang lagi mulai juga</h2>
<p>Kalau lu lagi belajar programming dan ngerasa stuck nunggu tutorial, coba buka dokumentasi resminya sekali saja. Nggak usah dibaca semua. Cari satu hal kecil yang lagi lu butuhkan, coba contohnya. Rasanya beda.</p>
<p>Dokumentasi apa yang terakhir kali lu buka? Cerita ya. Atau lanjut baca tulisan gw berikutnya soal JavaScript.</p>`
  },
  {
    slug: "dari-desainer-jadi-belajar-programming",
    title: "Dari Desainer Jadi Belajar Programming",
    date: "24 Desember 2026",
    category: "Perjalanan",
    tags: ["UI/UX", "Designer to Programmer", "Pondok Teknologi"],
    readTime: "5 menit baca",
    excerpt: "Gw mulai dari dunia desain, sekolah DKV, kerja di UI/UX. Sekarang gw belajar programming dari nol. Ini alasan dan perjalanan gw.",
    body: `
<p>Halo, gw Radit. Kalau lu mampir ke website ini, lu mungkin lihat gw sebagai Jr. UI/UX Designer. Itu benar, tapi itu baru separuh ceritanya. Separuh lainnya: gw lagi belajar programming, dari dasar, pelan-pelan, dan gw dokumentasikan prosesnya di sini.</p>
<h2>Mulai dari desain</h2>
<p>Latar belakang gw desain. Gw sekolah di SMK IDN Boarding School jurusan DKV, lalu masuk ke UI/UX design. Lebih dari dua tahun gw berkutat dengan Figma, wireframe, prototyping, design system, sampai usability testing. Gw bahkan pernah mengajar UI/UX di SMK.</p>
<p>Desain ngajarin gw cara melihat masalah dari sisi pengguna. Gimana bikin tampilan yang sederhana, jelas, dan enak dipakai. Itu bekal yang sampai sekarang kepakai banget.</p>
<h2>Kenapa nggak berhenti di desain?</h2>
<p>Karena lama-lama gw penasaran sama sisi satunya. Gw bisa bikin tampilan yang bagus di Figma, tapi pas mau diwujudkan jadi website atau aplikasi beneran, gw harus nunggu orang lain yang bangun. Gw mau bisa bangun sendiri.</p>
<p>Dasar programming pertama gw dapat waktu magang. Dari situ gw sadar, desainer yang bisa coding itu punya kelebihan: dia ngerti tampilan sekaligus ngerti cara tampilan itu hidup. Itu arah yang mau gw kejar.</p>
<blockquote>Designer, lalu Programmer, dan suatu hari Entrepreneur. Itu benang merah perjalanan gw.</blockquote>
<h2>Sekarang belajar di Pondok Teknologi</h2>
<p>Sekarang gw belajar di Pondok Teknologi. Di sana gw belajar programming, UI design, public speaking, bahasa Inggris, plus mindset dan spiritual. Perangkat utama gw MacBook Pro, dan hari-hari gw isinya VS Code, Figma, dan error yang datang bergantian.</p>
<p>Gw juga bikin konten seri personal branding, perjalanan dari desainer jadi programmer, tiap minggu. Bukan karena gw sudah ahli, justru karena gw masih belajar. Gw mau jujur soal prosesnya, termasuk bagian bingung dan salahnya.</p>
<h2>Yang sudah gw bangun sambil belajar</h2>
<p>Sambil belajar, gw bangun hal-hal kecil buat latihan. Website personal ini salah satunya, gw utak-atik sendiri, dari navbar, mode gelap-terang, sampai blog yang lagi lu baca ini. Ada juga aplikasi kantor AI yang karakternya bisa diperintah, dan Rodago, aplikasi jual beli mobil bekas yang awalnya cuma mockup desain gw.</p>
<p>Semua itu belum sempurna. Tapi tiap proyek ngajarin gw satu hal baru, dan itu yang penting buat gw sekarang.</p>
<h2>Ke mana arahnya?</h2>
<p>Target jauh gw: bisa kerja buat klien luar negeri, bangun agency sendiri, dan membiayai umrah dan haji keluarga dari penghasilan gw sendiri. Kedengarannya besar, dan memang besar. Makanya gw mulai dari langkah kecil yang konsisten.</p>
<p>Blog ini akan jadi catatan perjalanannya. Kalau lu juga lagi belajar hal baru dari nol, semoga tulisan-tulisan di sini nemenin. Lanjut baca tulisan berikutnya, atau cerita perjalanan lu di Instagram gw.</p>`
  }
];

/* ---------- Render daftar + artikel (tidak perlu diubah) ---------- */
(function () {
  var listEl = document.getElementById("blogList");
  var articleEl = document.getElementById("blogArticle");
  var heroEl = document.getElementById("blogHero");
  if (!listEl || !articleEl) return;

  function meta(a) {
    return '<span class="blog-cat">' + a.category + '</span>'
      + '<span>' + a.date + '</span><span aria-hidden="true">·</span><span>' + a.readTime + '</span>';
  }
  function tags(a) {
    return a.tags.map(function (t) { return '<span class="blog-tag">' + t + '</span>'; }).join("");
  }

  function renderList() {
    document.title = "Blog — Tyo Raditya";
    if (heroEl) heroEl.hidden = false;
    articleEl.hidden = true;
    listEl.hidden = false;
    listEl.innerHTML = ARTICLES.map(function (a) {
      return '<a class="blog-card" href="#' + a.slug + '">'
        + '<span class="blog-meta">' + meta(a) + '</span>'
        + '<h2>' + a.title + '</h2>'
        + '<p>' + a.excerpt + '</p>'
        + '<span class="blog-tags">' + tags(a) + '</span>'
        + '<span class="blog-read">Baca artikel <span aria-hidden="true">→</span></span>'
        + '</a>';
    }).join("");
    window.scrollTo(0, 0);
  }

  function renderArticle(a) {
    document.title = a.title + " — Blog Tyo Raditya";
    if (heroEl) heroEl.hidden = true;
    listEl.hidden = true;
    articleEl.hidden = false;
    var others = ARTICLES.filter(function (x) { return x.slug !== a.slug; }).slice(0, 2);
    articleEl.innerHTML =
      '<a class="blog-back" href="blog.html">← Semua artikel</a>'
      + '<div class="blog-meta">' + meta(a) + '</div>'
      + '<h1>' + a.title + '</h1>'
      + '<div class="blog-tags">' + tags(a) + '</div>'
      + '<div class="blog-body">' + a.body + '</div>'
      + '<div class="blog-cta"><p>Mau ngobrol soal tulisan ini?</p>'
      + '<a class="cv-btn" href="https://www.instagram.com/radit.pondokteknologi" target="_blank" rel="noopener">Komentar di Instagram</a>'
      + '<a class="blog-back" href="blog.html">← Balik ke daftar blog</a></div>'
      + (others.length ? '<h2 class="blog-more-title">Baca juga</h2><div class="blog-more">'
        + others.map(function (o) {
            return '<a class="blog-card" href="#' + o.slug + '"><span class="blog-meta">' + meta(o)
              + '</span><h2>' + o.title + '</h2><p>' + o.excerpt + '</p></a>';
          }).join("") + '</div>' : "");
    window.scrollTo(0, 0);
  }

  function route() {
    var slug = window.location.hash.replace(/^#/, "");
    var found = null;
    ARTICLES.forEach(function (a) { if (a.slug === slug) found = a; });
    if (found) renderArticle(found); else renderList();
  }
  window.addEventListener("hashchange", route);
  route();
})();

/* ---------- Navbar: bayangan, drawer HP, tema dark/light ---------- */
(function () {
  var navbar = document.getElementById("navbar");
  if (navbar) {
    var syncNavbar = function () { navbar.classList.toggle("scrolled", window.scrollY > 8); };
    window.addEventListener("scroll", syncNavbar, { passive: true });
    syncNavbar();
  }
  var menuBtn = document.getElementById("menuBtn");
  var drawer = document.getElementById("mobileDrawer");
  var backdrop = document.getElementById("backdrop");
  function setMenu(open) {
    if (!drawer) return;
    document.body.classList.toggle("menu-open", open);
    if (menuBtn) {
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menuBtn.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    }
    document.body.style.overflow = open ? "hidden" : "";
  }
  if (menuBtn) menuBtn.addEventListener("click", function () {
    setMenu(!document.body.classList.contains("menu-open"));
  });
  if (backdrop) backdrop.addEventListener("click", function () { setMenu(false); });
  if (drawer) drawer.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { setMenu(false); });
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  var root = document.documentElement;
  var buttons = document.querySelectorAll("[data-theme-toggle]");
  function syncTheme() {
    var light = root.getAttribute("data-theme") === "light";
    buttons.forEach(function (b) {
      b.setAttribute("aria-pressed", light ? "true" : "false");
      b.setAttribute("aria-label", light ? "Ganti ke mode gelap" : "Ganti ke mode terang");
    });
  }
  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
      syncTheme();
    });
  });
  syncTheme();

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
