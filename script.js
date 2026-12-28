
const bahasa = [
  { benda: "Matahari", nama: "C", warna: "#ffb627", ukuran: 46, peran: "Induk bahasa pemrograman",
    isi: "Lahir awal 1970-an dan memengaruhi sintaks banyak bahasa, seperti C++, Java, dan JavaScript. Julukan induk ini populer, tetapi C bukan bahasa pertama: sebelumnya sudah ada Assembly dan Fortran.",
    kode: 'printf("Halo, Galaksi!");' },
  { benda: "Merkurius", nama: "HTML", warna: "#b8aca0", ukuran: 12, peran: "Kerangka halaman web",
    isi: "Bahasa markup (bukan bahasa pemrograman murni) untuk menyusun judul, teks, gambar, dan tombol.",
    kode: "<h1>Halo, Galaksi!</h1>" },
  { benda: "Venus", nama: "CSS", warna: "#e8c27a", ukuran: 17, peran: "Penata tampilan",
    isi: "Bahasa style sheet yang mengatur warna, ukuran, tata letak, dan animasi.",
    kode: "h1 { color: gold; }" },
  { benda: "Bumi", nama: "Indonesiaku", warna: "#3d8bff", ukuran: 19, peran: "Ngoding pakai bahasa Indonesia",
    isi: "Gagasan bahasa pemrograman dengan kata perintah berbahasa Indonesia agar mudah dipahami pemula. Contoh di bawah hanya ilustrasi.",
    kode: 'tulis("Halo, Indonesia!")' },
 { benda: "Bulan", nama: "KerinciLang", warna: "#d9d9e3", ukuran: 9, peran: "Gaya bahasa Kerinci",
    isi: "Bahasa pemrograman eksperimental berbasis kosakata bahasa Kerinci dengan dukungan multi-dialek. Dijalankan dengan interpreter ringkas dalam satu berkas Python tanpa dependensi eksternal.",
    kode: 'barang umur = 21\nnyetak "Umur kau " + umur' },
  { benda: "Mars", nama: "Python", warna: "#e5603c", ukuran: 15, peran: "Mudah dibaca, serbaguna",
    isi: "Populer untuk belajar, otomatisasi, analisis data, dan kecerdasan buatan.",
    kode: 'print("Halo, Mars!")' },
  { benda: "Jupiter", nama: "Java", warna: "#d9a066", ukuran: 34, peran: "Aplikasi berskala besar",
    isi: "Berjalan di Java Virtual Machine. Banyak dipakai di sistem perusahaan dan Android.",
    kode: 'System.out.println("Halo, Jupiter!");' },
  { benda: "Saturnus", nama: "PHP", warna: "#e6cf8b", ukuran: 26, peran: "Bekerja di sisi server",
    isi: "Sering dipakai untuk login, formulir, dan database. Bisa dijalankan di XAMPP.",
    kode: '<?php echo "Halo, Saturnus!"; ?>' },
  { benda: "Uranus", nama: "C++", warna: "#7fe0e0", ukuran: 22, peran: "Cepat dan dekat ke mesin",
    isi: "Pengembangan dari C. Banyak dipakai untuk game dan perangkat lunak berperforma tinggi.",
    kode: 'std::cout << "Halo, Uranus!";' },
  { benda: "Neptunus", nama: "Go", warna: "#4a62e8", ukuran: 21, peran: "Sederhana untuk server",
    isi: "Dibuat di Google. Cocok untuk layanan jaringan dan program yang berjalan bersamaan.",
    kode: 'fmt.Println("Halo, Neptunus!")' }
];

const langit = document.getElementById("langit");
const canvas = document.getElementById("galaksi");
const ctx = canvas.getContext("2d");
const tombolJeda = document.getElementById("jeda");
let MIRING = 0.6;

// Partikel Bima Sakti: 4 lengan spiral
const acak = () => Math.random() - 0.5;

function buatPartikel(jumlah, warna, ukuran, sebar, alfa, geser = 0) {
  return Array.from({ length: jumlah }, (_, i) => {
    // Empat lengan spiral logaritmik sebagai pendekatan struktur Bima Sakti.
    const r = Math.pow(Math.random(), 0.8);
    const lengan = i % 4;
    const sudutSpiral = lengan * Math.PI / 2 + Math.log(r + 0.12) * 1.65;
    return {
      r: r + acak() * 0.025,
      sudut: sudutSpiral + geser + (acak() + acak()) * sebar * 0.42,
      besar: ukuran * (0.5 + Math.random()),
      warna: warna[i % warna.length],
      alfa: alfa * (1 - r * 0.5)
    };
  });
}

const partikel = [
  ...buatPartikel(90, ["#5b4bd6", "#3b6fd0", "#b0509a"], 14, 0.5, 0.09),
  ...buatPartikel(4500, ["#b9b4ff", "#ffffff", "#8fc4ff"], 1, 0.8, 0.8),
  ...buatPartikel(900, ["#05061a"], 2.5, 0.25, 0.7, 0.35),
  ...buatPartikel(250, ["#ff9ecb", "#9fe8ff", "#ffffff"], 2, 0.4, 1),
  ...Array.from({ length: 900 }, () => {
    const r = Math.abs(acak() + acak() + acak()) * 0.25;
    return {
      r,
      sudut: Math.random() * Math.PI * 2,
      besar: Math.random() * 1.6 + 0.4,
      warna: "#ffd99a",
      alfa: 0.8
    };
  }),
  // Batang bintang di pusat galaksi (ciri galaksi spiral berbatang).
  ...Array.from({ length: 650 }, () => ({
    r: Math.random() * 0.19,
    sudut: Math.random() * Math.PI * 2,
    besar: 0.7 + Math.random() * 1.7,
    warna: Math.random() > 0.45 ? "#ffe2b0" : "#fff5dc",
    alfa: 0.5 + Math.random() * 0.4,
    bar: true
  }))
];

// Bintang latar
const latar = Array.from({ length: 2000 }, () => ({
  x: Math.random(),
  y: Math.random(),
  besar: Math.random() * 1.4 + 0.3,
  fase: Math.random() * 7
}));

// Urutan orbit
let urutan = 0;

const planet = bahasa.map(data => {
  const el = document.createElement("button");
  el.type = "button";
  el.className = "planet";

  if (data.benda === "Saturnus") el.classList.add("cincin");
  if (data.benda === "Matahari") el.classList.add("matahari");

  el.style.setProperty("--warna", data.warna);
  el.innerHTML = "<i></i><span>" + data.nama + "</span>";
  el.addEventListener("click", () => pilih(data, el));

  langit.appendChild(el);

  const i = data.benda === "Matahari" || data.benda === "Bulan"
    ? -1
    : urutan++;

  return {
    el,
    data,
    orbit: 0.2 + i * 0.115,
    sudut: i * 2.4,
    laju: 0.3 - i * 0.03
  };
});

function pilih(data, el) {
  planet.forEach(p => p.el.classList.toggle("aktif", p.el === el));

  const panel = document.getElementById("panel");
  panel.classList.add("tampil");
  panel.setAttribute("aria-hidden", "false");
  document.body.classList.add("detail-terbuka");

  document.getElementById("nama").textContent = data.nama;
  document.getElementById("peran").textContent = data.peran;
  document.getElementById("isi").textContent = data.isi;
  document.getElementById("kode").textContent = data.kode;
}

let lebar, tinggi;

function ukur() {
  lebar = langit.clientWidth;
  tinggi = langit.clientHeight;

  const dpr = window.devicePixelRatio || 1;

  MIRING = Math.min(1.15, Math.max(0.6, tinggi / lebar * 0.9));

  const skala = Math.max(0.65, Math.min(1, lebar / 700));

  planet.forEach(p =>
    p.el.style.setProperty("--ukuran", p.data.ukuran * skala + "px")
  );

  canvas.width = lebar * dpr;
  canvas.height = tinggi * dpr;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener("resize", ukur);
ukur();

// Putar galaksi dengan mouse atau sentuhan
let putar = 0, sudutLalu = null, pusatX = 0, pusatY = 0;

const sudutMouse = e =>
  Math.atan2((e.clientY - pusatY) / MIRING, e.clientX - pusatX);

langit.addEventListener("pointerdown", e => {
  if (e.target.closest(".planet")) return;

  sudutLalu = sudutMouse(e);
  langit.setPointerCapture(e.pointerId);
});

langit.addEventListener("pointermove", e => {
  if (sudutLalu === null) return;

  const kini = sudutMouse(e);
  putar += kini - sudutLalu;
  sudutLalu = kini;
});

["pointerup", "pointercancel"].forEach(n =>
  langit.addEventListener(n, () => sudutLalu = null)
);

langit.addEventListener("dblclick", () => putar = 0);

let jalan = !matchMedia("(prefers-reduced-motion: reduce)").matches;

tombolJeda.textContent = jalan ? "Jeda orbit" : "Jalankan orbit";

tombolJeda.addEventListener("click", () => {
  jalan = !jalan;
  tombolJeda.textContent = jalan ? "Jeda orbit" : "Jalankan orbit";
});

let waktu = 0, lalu = performance.now();

function gambar(kini) {
  const dt = Math.min((kini - lalu) / 1000, 0.05);
  lalu = kini;

  if (jalan) waktu += dt;

  const hp = lebar <= 760;
  const luas = hp ? lebar : lebar - 340;
  const tengah = tinggi * (hp ? 0.42 : 0.55);

  const cx = luas / 2;
  const cy = tengah;

  pusatX = cx;
  pusatY = cy;

  const R = Math.max(
    120,
    Math.min(luas / 2 - 36, (tinggi * (hp ? 0.6 : 0.85) / 2) / MIRING)
  );

  ctx.clearRect(0, 0, lebar, tinggi);

  ctx.fillStyle = "#ffffff";

  latar.forEach(l => {
    ctx.globalAlpha = 0.35 + 0.3 * Math.sin(waktu * 2 + l.fase);
    ctx.fillRect(l.x * lebar, l.y * tinggi, l.besar, l.besar);
  });

  partikel.forEach(b => {
    const a = b.sudut + waktu * 0.04 + putar;

    const faktorBar = b.bar ? 1.75 : 1;
    const x = cx + Math.cos(a) * b.r * R * 1.15 * faktorBar;
    const y = cy + Math.sin(a) * b.r * R * 1.15 * MIRING * (b.bar ? 0.58 : 1);

    ctx.globalAlpha = b.alfa;
    ctx.fillStyle = b.warna;

    if (b.besar > 4) {
      ctx.beginPath();
      ctx.arc(x, y, b.besar * R / 250, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillRect(x, y, b.besar, b.besar);
    }
  });

  ctx.globalAlpha = 1;

  const cahaya = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 0.2);

  cahaya.addColorStop(0, "#fff6df");
  cahaya.addColorStop(0.3, "rgba(255,217,154,.7)");
  cahaya.addColorStop(1, "rgba(255,217,154,0)");

  ctx.fillStyle = cahaya;
  ctx.fillRect(cx - R * 0.2, cy - R * 0.2, R * 0.4, R * 0.4);

  ctx.strokeStyle = "rgba(237,234,255,.15)";

  const letak = (p, x, y) => {
    const d = p.el.firstChild.offsetWidth;
    p.el.style.transform =
      `translate(${x - p.el.offsetWidth / 2}px, ${y - d / 2}px)`;
  };

  const lingkar = (x, y, rx, ry) => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();
  };

  let bumi;

  planet.forEach(p => {
    if (p.data.benda === "Matahari") return letak(p, cx, cy);

    if (p.data.benda === "Bulan") {
      const j = Math.max(24, R * 0.09);
      const a = waktu * 1.6;

      lingkar(bumi.x, bumi.y, j, j * 0.7);

      return letak(
        p,
        bumi.x + Math.cos(a) * j,
        bumi.y + Math.sin(a) * j * 0.7
      );
    }

    const r = p.orbit * R;
    const a = p.sudut + waktu * p.laju;

    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r * MIRING;

    lingkar(cx, cy, r, r * MIRING);
    letak(p, x, y);

    if (p.data.benda === "Bumi") bumi = { x, y };
  });

  requestAnimationFrame(gambar);
}

requestAnimationFrame(gambar);

// Keterangan hanya dibuka setelah planet dipilih.
const panelKeterangan = document.getElementById("panel");
const tombolTutupPanel = document.getElementById("tutup-panel");

function tutupKeterangan() {
  panelKeterangan.classList.remove("tampil");
  panelKeterangan.setAttribute("aria-hidden", "true");
  document.body.classList.remove("detail-terbuka");
  planet.forEach(p => p.el.classList.remove("aktif"));
}

tombolTutupPanel.addEventListener("click", tutupKeterangan);


// Pembukaan cerita pembentukan Bima Sakti
const introGalaksi = document.getElementById("intro-galaksi");
const tombolLewatiIntro = document.getElementById("lewati-intro");

function tutupIntroGalaksi() {
  if (!introGalaksi) return;

  introGalaksi.classList.add("selesai");
  introGalaksi.remove();
}

if (introGalaksi) {
  introGalaksi.addEventListener("animationend", e => {
    if (e.animationName === "intro-menghilang") {
      tutupIntroGalaksi();
    }
  });
}

if (tombolLewatiIntro) {
  tombolLewatiIntro.addEventListener("click", tutupIntroGalaksi);
}


// Visual galaksi pembukaan - versi optimasi performa
(() => {
  const intro = document.getElementById("intro-galaksi");
  const introCanvas = document.getElementById("intro-galaksi-canvas");

  if (!intro || !introCanvas) return;

  const ictx = introCanvas.getContext("2d", { alpha: true });
  if (!ictx) return;

  let iw = 0, ih = 0, idpr = 1;
  let frameIntro = null;
  let introAktif = true;

  const warnaDebu = ["#b9b4ff", "#ffffff", "#8fc4ff", "#d9c8ff"];

  // Partikel pembukaan dioptimalkan.
  const galaksiPartikel = Array.from({ length: 1300 }, (_, i) => {
    const r = Math.pow(Math.random(), 0.78);
    const lengan = i % 4;

    return {
      r,
      sudut: lengan * Math.PI / 2 + Math.log(r + .12) * 1.65 + (Math.random() - .5) * .62,
      size: .45 + Math.random() * (r < .25 ? 1.7 : 1.15),
      color: r < .22
        ? (Math.random() > .45 ? "#ffe0aa" : "#fff5dc")
        : warnaDebu[i % warnaDebu.length],
      alpha: .42 + Math.random() * .55
    };
  });

  const bintangGalaksi = Array.from({ length: 100 }, () => ({
    r: Math.random() * .95,
    a: Math.random() * Math.PI * 2,
    size: .7 + Math.random() * 1.6,
    alpha: .35 + Math.random() * .6
  }));

  function ukuranIntro() {
    const rect = intro.getBoundingClientRect();

    iw = rect.width;
    ih = rect.height;

    idpr = Math.min(window.devicePixelRatio || 1, 1.5);

    introCanvas.width = Math.round(iw * idpr);
    introCanvas.height = Math.round(ih * idpr);

    introCanvas.style.width = iw + "px";
    introCanvas.style.height = ih + "px";

    ictx.setTransform(idpr, 0, 0, idpr, 0, 0);
  }

  window.addEventListener("resize", ukuranIntro);
  ukuranIntro();

  const mulai = performance.now();

  function desenhaGalaksi(cx, cy, radius, rotation, opacity, flatten, scale = 1) {
    ictx.save();

    ictx.translate(cx, cy);
    ictx.rotate(rotation);
    ictx.scale(1, flatten);
    ictx.globalAlpha = opacity;

    const core = ictx.createRadialGradient(0, 0, 0, 0, 0, radius * .34);

    core.addColorStop(0, "rgba(255,248,222,.98)");
    core.addColorStop(.13, "rgba(255,211,150,.78)");
    core.addColorStop(.42, "rgba(171,151,255,.22)");
    core.addColorStop(1, "rgba(93,116,255,0)");

    ictx.fillStyle = core;
    ictx.beginPath();
    ictx.arc(0, 0, radius * .34, 0, Math.PI * 2);
    ictx.fill();

    // Tonjolan pusat dan batang bintang memanjang khas galaksi spiral berbatang.
    const batang = ictx.createLinearGradient(-radius * .24, 0, radius * .24, 0);
    batang.addColorStop(0, "rgba(255,190,125,0)");
    batang.addColorStop(.5, "rgba(255,229,184,.62)");
    batang.addColorStop(1, "rgba(255,190,125,0)");
    ictx.fillStyle = batang;
    ictx.beginPath();
    ictx.ellipse(0, 0, radius * .25, radius * .075, 0, 0, Math.PI * 2);
    ictx.fill();

    // Partikel spiral digambar menggunakan kotak kecil.
    for (const p of galaksiPartikel) {
      const a = p.sudut + rotation * .16;
      const rr = p.r * radius * scale;

      const x = Math.cos(a) * rr;
      const y = Math.sin(a) * rr;

      ictx.globalAlpha = opacity * p.alpha * (1 - p.r * .32);
      ictx.fillStyle = p.color;

      const ukuran = Math.max(0.5, p.size * (radius / 260));

      ictx.fillRect(x, y, ukuran, ukuran);
    }

    // Bintang kecil di sekitar galaksi.
    ictx.fillStyle = "#dce5ff";

    for (const s of bintangGalaksi) {
      const a = s.a + rotation * .12;
      const rr = s.r * radius * 1.08;

      ictx.globalAlpha = opacity * s.alpha;

      ictx.fillRect(
        Math.cos(a) * rr,
        Math.sin(a) * rr,
        s.size,
        s.size
      );
    }

    ictx.restore();
  }

  function animasiIntro(now) {
    if (!introAktif || !intro.isConnected) {
      hentikanIntro();
      return;
    }

    if (document.hidden) {
      frameIntro = null;
      return;
    }

    const elapsed = (now - mulai) / 1000;
    const t = Math.min(1, elapsed / 5.2);
    const ease = t * t * (3 - 2 * t);

    ictx.clearRect(0, 0, iw, ih);

    const radius = Math.min(iw * .205, ih * .29, 245);

    if (elapsed < 5.25) {
      const separation = iw * (.31 * (1 - ease) + .025);

      const leftScale = .82 + ease * .12;
      const rightScale = .78 + ease * .16;

      desenhaGalaksi(
        iw / 2 - separation,
        ih * .46,
        radius * leftScale,
        elapsed * .22 - .35,
        1,
        .43
      );

      desenhaGalaksi(
        iw / 2 + separation,
        ih * .46,
        radius * rightScale,
        -elapsed * .25 + .55,
        1,
        .43
      );

    } else if (elapsed < 6.1) {
      const progress = Math.min(1, (elapsed - 5.25) / .85);

      desenhaGalaksi(
        iw / 2,
        ih * .46,
        radius * (1.08 + progress * .08),
        elapsed * .16,
        progress,
        .43
      );

    } else {
      const fade = Math.min(1, (elapsed - 6.1) / .65);
      const finalRadius = Math.min(iw * .235, ih * .34, 285);

      desenhaGalaksi(
        iw / 2,
        ih * .46,
        finalRadius,
        elapsed * .09,
        fade,
        .42
      );
    }

    frameIntro = requestAnimationFrame(animasiIntro);
  }

  function hentikanIntro() {
    introAktif = false;

    if (frameIntro !== null) {
      cancelAnimationFrame(frameIntro);
      frameIntro = null;
    }

    window.removeEventListener("resize", ukuranIntro);
    document.removeEventListener("visibilitychange", lanjutIntro);

    if (observer) observer.disconnect();
  }

  function lanjutIntro() {
    if (!introAktif) return;

    if (document.hidden) {
      if (frameIntro !== null) {
        cancelAnimationFrame(frameIntro);
        frameIntro = null;
      }
    } else if (frameIntro === null) {
      frameIntro = requestAnimationFrame(animasiIntro);
    }
  }

  const observer = new MutationObserver(() => {
    if (!intro.isConnected) {
      hentikanIntro();
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });

  document.addEventListener("visibilitychange", lanjutIntro);

  frameIntro = requestAnimationFrame(animasiIntro);
})();
