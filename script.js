/**
 * ============================================================================
 * KONFIGURASI AZHYNIME (GANTI LINK & DATA DI SINI SEBELUM UPLOAD KE GITHUB)
 * ============================================================================
 */
const SITE_CONFIG = {
  channelHandle: "@AzhyNime",
  // Angka di section utama: cukup ubah di sini
  youtubeViews: { id: "72rb+", en: "72K+" },
  youtubeVideos: "50+",

  // Ganti "" dengan link asli akun masing-masing platform
  links: {
    youtube: "https://www.youtube.com/@AzhyNime",
    youtubeShorts: "https://www.youtube.com/@AzhyNime/shorts",
    instagram: "https://www.instagram.com/azhynime",
    facebook: "https://www.facebook.com/share/1EdZmiW1uq/",
    tiktok: "https://www.tiktok.com/@azhynime",
    sv: "https://www.snackvideo.com/@AzhyNime",
    saweria: "https://saweria.co/AzhyNime",
  },

  /**
   * ALGORITMA AUTO-DETECT SAMPUL TERBARU (GitHub REST API + JS Murni)
   * ----------------------------------------------------------------
   * Cara pakai:
   * 1. Upload foto sampul baru ke folder `asset/konten/` di repository GitHub
   *    dengan nama berurutan (contoh: 007.webp, 008.webp, ..., 011.webp)
   *    ATAU format tanggal (contoh: 2027-01-01.webp, 2027-01-02.webp).
   * 2. Jika `githubOwner` & `githubRepo` dikosongkan, skrip otomatis mendeteksi
   *    keduanya dari URL *.github.io saat sudah online di GitHub Pages!
   *    Kalau pakai custom domain, cukup isi manual `githubOwner` & `githubRepo`.
   * 3. JavaScript akan mengurutkan dari angka/nama terbesar ke terkecil lalu
   *    mengambil maksimal `maxDisplay` (10) sampul terbaru. Begitu upload ke-11,
   *    sampul ke-1 otomatis tergeser keluar dari tampilan.
   */
  contentGallery: {
    githubOwner: "",              // opsional, contoh: "azhynime"
    githubRepo: "",               // opsional, contoh: "azhynime-web"
    branch: "main",
    folderPath: "asset/konten",
    maxDisplay: 10,               // maksimal foto sampul terbaru yang tampil
    cacheMinutes: 15,             // cache localStorage agar hemat limit GitHub API (60 req/jam)

  },
};

/* ============================================================================
 * DATA KEY VISUAL TABLET & MASKOT TURNAROUND
 * ============================================================================ */
const KEY_VISUALS = [
  {
    src: "./asset/via-nee-hero-image1.webp",
    alt: "Via-nee, maskot AzhyNime, sedang tersenyum dan mengedipkan mata",
    sticker: "Mascot",
    labelId: "Wink Mode",
    labelEn: "Wink Mode",
    isLogo: false,
  },
  {
    src: "./asset/via-nee-hero-image2.webp",
    alt: "Via-nee dengan senyum santai dan latar bokeh biru langit",
    sticker: "Mascot",
    labelId: "Santai Mode",
    labelEn: "Chill Mode",
    isLogo: false,
  },
  {
    src: "./asset/via-nee-hero-image3.webp",
    alt: "Banner langit biru AzhyNime dengan Via-nee ekspresi smug",
    sticker: "Mascot",
    labelId: "Banner Langit",
    labelEn: "Sky Banner",
    isLogo: false,
  },
];

const MASCOT_VIEWS = {
  front: {
    src: "./asset/via-nee-front-potrait.webp",
    alt: "Via-nee tampak depan full body",
    captionId: "Tampak Depan — Full Body",
    captionEn: "Front View — Full Body",
  },
  side: {
    src: "./asset/via-nee-side-potrait.webp",
    alt: "Via-nee tampak samping full body",
    captionId: "Tampak Samping — Full Body",
    captionEn: "Side View — Full Body",
  },
  back: {
    src: "./asset/via-nee-back-potrait.webp",
    alt: "Via-nee tampak belakang full body",
    captionId: "Tampak Belakang — Full Body",
    captionEn: "Back View — Full Body",
  },
};

/* ============================================================================
 * KAMUS BAHASA (ID / EN) — Terinspirasi dari toggle bahasa di referensi
 * ============================================================================ */
const I18N = {
  id: {
    navTop: "BERANDA",
    navShorts: "SHORTS",
    navSocial: "SOSMED",
    drawerHome: "Beranda",
    drawerIntro: "Tentang AzhyNime",
    drawerMascot: "Maskot & Logo (Via-nee)",
    drawerShorts: "Konten Terbaru",
    drawerSocial: "Platform Sosmed",
    drawerNote: "Hadir di YouTube, Instagram, Facebook, TikTok, dan SnackVideo.",
    ctaYoutube: "Tonton di YouTube",
    heroMascotTag: "sama Via-nee",
    heroCap: "Kadang Serius Dikit",
    heroTagline: "BAHAS ANIME SINGKAT & SANTAI!",
    heroSub: "Mulai dari sinopsis, momen menarik, sampai karakter favorit lu, mungkin....",
    statViews: "Views YT",
    statVideos: "Video Shorts",
    statPlatforms: "Platform",
    ctaExplore: "Jelajahi Shorts",
    availableAt: "Ada di:",
    introTitle: "Kenalan Dulu",
    introBody:
      '<a href="#sosmed" class="inline-chip chip-blue">AzhyNime ›</a> hadir sejak 18 Oktober 2026 sebagai tempat berbagi hal-hal menarik seputar dunia anime. Mulai dari kenalan anime baru lewat sinopsis, ngebahas momen seru dan kocak di sebuah episode, sampai ngulik lebih jauh karakter dari suatu anime. Semuanya dikemas dalam video pendek dengan gaya penyampaian yang khas, santai, informatif, dan sesekali bercanda, tapi kadang juga serius. Tentunya, ditemani sama <a href="#maskot" class="inline-chip chip-red">Via-nee ›</a> sebagai maskot resmi AzhyNime!',
    hl1: "Bahasan singkat & mudah dicerna",
    hl2: "Gaya santai, humor & sedikit serius",
    hl3: "Rutin tayang lintas 5 platform",
    mascotTitle: "Via-nee & Logo",
    mascotLead:
      "Yuk, kenalan lebih jauh sama Via-nee, maskot AzhyNime, sekaligus cari tahu cerita dan detail menarik di balik logo AzhyNime!",
    viewAll: "3 Sisi",
    viewFront: "Depan",
    viewSide: "Samping",
    viewBack: "Belakang",
    profileBadge: "Maskot Resmi",
    profileDesc:
      "Via-nee merupakan maskot sekaligus wajah publik AzhyNime. Dengan kepribadian yang ceria, ekspresif, dan sedikit usil, ia hadir di setiap video AzhyNime untuk menemani kalian.",
    traitHeading: "Ciri-ciri Via-nee",
    traitHairLabel: "Rambut",
    traitHairVal: "Hitam charcoal, sangat panjang, ponytail tinggi",
    traitBangsLabel: "Poni",
    traitBangsVal: "Poni jatuh di antara mata, helaian panjang di samping wajah",
    traitEyesLabel: "Mata",
    traitEyesVal: "Merah crimson",
    traitTopLabel: "Atasan",
    traitTopVal: "Kemeja putih berkerah, dimasukkan ke rok",
    traitRibbonLabel: "Pita",
    traitRibbonVal: "Pita tali merah di kerah",
    traitOutfitLabel: "Outer",
    traitOutfitVal: "Cardigan gelap oversized, melorot di bahu",
    traitSkirtLabel: "Rok",
    traitSkirtVal: "Rok mini lipit hitam",
    traitBeltLabel: "Sabuk",
    traitBeltVal: "Sabuk hitam dengan gesper perak",
    traitSocksLabel: "Kaus kaki",
    traitSocksVal: "Putih, model longgar",
    traitShoesLabel: "Sepatu",
    traitShoesVal: "Loafers hitam bersol tebal",
    zoomFull: "Utuh",
    zoomFace: "Wajah & Mata",
    zoomRibbon: "Pita Merah",
    zoomBelt: "Sabuk & Rok",
    easterTag: "Detail Rahasia Logo",
    logoStoryText:
      "Coba perhatikan garis tengah logo AzhyNime: ada Via-nee versi mini yang lagi meluncur main perosotan!",
    zoomInBtn: "Perbesar Logo",
    zoomOutBtn: "Perkecil Logo",
    shortsTitle: "Konten Terbaru",
    latestCountDefault: "Maks. 10 Terbaru",
    latestCountLabel: (n) => `${n} Sampul Terbaru`,
    coverAlt: (idx) => `Sampul konten terbaru AzhyNime #${idx}`,
    ctaMoreShorts: "Lihat Shorts Lainnya di YouTube",
    socialTitle: "Ngumpul Bareng",
    socialLead:
      "AzhyNime hadir di lima platform video pendek. Pilih tempat nongkrong favoritmu dan jangan lupa follow cuy!",
    bannerEyebrow: "Hyyy, yuk gabung!",
    bannerTitle: "Punya Rekomendasi Anime buat Dibahas Via-nee?",
    bannerText:
      "Mampir ke kolom komentar YouTube atau sosmed lainnya AzhyNime, titip judul anime yang pengen dibahas buat konten selanjutnya.",
    bannerBtn: "Kunjungi Channel",
    donateBtn: "Donasi via Saweria",
    shareBtn: "Bagikan AzhyNime",
    shareCopied: "Link sudah disalin!",
    footerTag: "Bahas anime singkat & santai, bareng Via-nee.",
    footerMascot: "Via-nee",
    modalCta: "Buka Shorts di YouTube",
    linkUnset: (name) =>
      `Link ${name} belum diisi. Silakan masukkan URL asli di file script.js sebelum upload ke GitHub Pages.`,
  },
  en: {
    navTop: "TOP",
    navShorts: "SHORTS",
    navSocial: "SOCIALS",
    drawerHome: "Home",
    drawerIntro: "About AzhyNime",
    drawerMascot: "Mascot & Logo (Via-nee)",
    drawerShorts: "Latest Covers",
    drawerSocial: "Social Platforms",
    drawerNote: "Available on YouTube, Instagram, Facebook, TikTok, and SnackVideo.",
    ctaYoutube: "Watch on YouTube",
    heroMascotTag: "with Via-nee",
    heroTagline: "QUICK & CHILL ANIME TALKS!",
    heroCap: "A Bit Serious Sometimes",
    heroSub: "From synopses and fun moments to your favorite characters, maybe....",
    statViews: "YT Views",
    statVideos: "Short Videos",
    statPlatforms: "Platforms",
    ctaExplore: "Explore Shorts",
    availableAt: "Find us on:",
    introTitle: "Introduction",
    introBody:
      '<a href="#sosmed" class="inline-chip chip-blue">AzhyNime ›</a> has been around since October 18, 2026 as a place to share interesting things from the world of anime. From discovering new anime through synopses, to talking about exciting and funny moments in an episode, to digging deeper into a character. It is all packed into short videos with a distinct style: chill, informative, with the occasional joke, and sometimes serious too. And of course, <a href="#maskot" class="inline-chip chip-red">Via-nee ›</a> comes along as the official AzhyNime mascot!',
    hl1: "Quick & easy-to-digest topics",
    hl2: "Casual, witty & slightly serious tone",
    hl3: "Active across 5 short-video platforms",
    mascotTitle: "Via-nee & Logo",
    mascotLead:
      "Get to know Via-nee, AzhyNime's mascot, and discover the story and fun details behind the AzhyNime logo!",
    viewAll: "3 Views",
    viewFront: "Front",
    viewSide: "Side",
    viewBack: "Back",
    profileBadge: "Official Mascot",
    profileDesc:
      "Via-nee is the mascot and public face of AzhyNime. Cheerful, expressive, and a little mischievous, she appears in every AzhyNime video to keep you company.",
    traitHeading: "Via-nee's Features",
    traitHairLabel: "Hair",
    traitHairVal: "Very long charcoal black, high ponytail",
    traitBangsLabel: "Bangs",
    traitBangsVal: "Falling between her eyes, long side strands",
    traitEyesLabel: "Eyes",
    traitEyesVal: "Crimson red",
    traitTopLabel: "Top",
    traitTopVal: "Tucked-in white collared shirt",
    traitRibbonLabel: "Ribbon",
    traitRibbonVal: "Red string ribbon at the collar",
    traitOutfitLabel: "Outerwear",
    traitOutfitVal: "Oversized dark cardigan worn off the shoulders",
    traitSkirtLabel: "Skirt",
    traitSkirtVal: "Black pleated mini skirt",
    traitBeltLabel: "Belt",
    traitBeltVal: "Black belt with a silver buckle",
    traitSocksLabel: "Socks",
    traitSocksVal: "White slouch socks",
    traitShoesLabel: "Shoes",
    traitShoesVal: "Black chunky loafers",
    zoomFull: "Full",
    zoomFace: "Face & Eyes",
    zoomRibbon: "Red Ribbon",
    zoomBelt: "Belt & Skirt",
    easterTag: "Hidden Logo Detail",
    logoStoryText:
      "Look closely at the middle stroke of AzhyNime's logo: a tiny Via-nee is sliding down it like a playground slide!",
    zoomInBtn: "Zoom In Logo",
    zoomOutBtn: "Zoom Out Logo",
    shortsTitle: "Latest Covers",
    latestCountDefault: "Top 10 Latest",
    latestCountLabel: (n) => `${n} Latest Covers`,
    coverAlt: (idx) => `AzhyNime latest content cover #${idx}`,
    ctaMoreShorts: "Watch More Shorts on YouTube",
    socialTitle: "Hang Out With Us",
    socialLead:
      "AzhyNime posts across five short-video platforms. Pick your favorite spot and hit follow!",
    bannerEyebrow: "Heyy, join us!",
    bannerTitle: "Got an Anime Pick for Via-nee to Cover?",
    bannerText:
      "Drop by the comments on YouTube or AzhyNime’s other socials and suggest the anime you want covered in upcoming content.",
    bannerBtn: "Visit Channel",
    donateBtn: "Donate via Saweria",
    shareBtn: "Share AzhyNime",
    shareCopied: "Link copied!",
    footerTag: "Quick & chill anime talks, with Via-nee.",
    footerMascot: "Via-nee",
    modalCta: "Open Short on YouTube",
    linkUnset: (name) =>
      `${name} link is not set yet. Add the real URL inside script.js before deploying to GitHub Pages.`,
  },
};

/* ============================================================================
 * STATE & INITIALIZATION
 * ============================================================================ */
/* Navigasi selalu berbahasa Inggris di mode ID maupun EN */
const NAV_TEXT = {
  navTop: "TOP",
  navShorts: "SHORTS",
  navSocial: "SOCIALS",
  drawerHome: "Top",
  drawerIntro: "About AzhyNime",
  drawerMascot: "Mascot & Logo (Via-nee)",
  drawerShorts: "Latest Content",
  drawerSocial: "Social Platforms",
  footerMascot: "Via-nee",
};
Object.keys(I18N).forEach((lang) => Object.assign(I18N[lang], NAV_TEXT));

let currentLang = "id";
let currentKvIndex = 0;
let currentMascotView = "front";
let currentCoverFiles = [];
let logoZoomed = false;
let toastTimer = null;

const IMAGE_EXT_REGEX = /\.(webp|png|jpe?g|gif|avif)$/i;

document.addEventListener("DOMContentLoaded", () => {
  applySiteConfig();
  initLanguageSwitcher();
  initDrawer();
  initKeyVisualSwitcher();
  initMascotViewer();
  initLogoZoom();
  initLatestCoversGallery();
  initScrollTopAndNavSpy();
  initRevealObserver();
  initModal();
  initShare();
  initHideHeader();
  initSnapshot();
  initPaperPlane();
});

/* Easter egg: tombol bulat tablet memotret Via-nee */
const SNAP_SECRETS = [
  { img: 1, id: "Hayoo, fotonya mau buat apa tuu? 👀", en: "Heyy, what are those photos for? 👀" },
  { img: 1, id: "Hmm… 🤭", en: "Hmm… 🤭" },
  { img: 1, id: "Kalo udah puas motret, tonton Shorts-nya juga dong 🤗", en: "Done snapping? Go watch the Shorts too 🤗" },
  { img: 2, id: "Memori HP kamu aman kan? 😏", en: "Is your phone storage okay? 😏" },
  { img: 2, id: "Oke, ini foto eksklusif. Jangan disebar, hehe 😁", en: "Okay, this one's exclusive. Don't share it, hehe 😁" },
];
const SNAP_BAG_KEY = "azhynime_snap_bag_v2";
let snapBag = { queue: [], last: -1 };

/* Seperti kocok kartu: semua pesan muncul dulu, baru dikocok ulang */
function nextSecretIndex() {
  const total = SNAP_SECRETS.length;
  try {
    const saved = JSON.parse(localStorage.getItem(SNAP_BAG_KEY));
    if (saved && Array.isArray(saved.queue)) snapBag = saved;
  } catch { /* penyimpanan diblokir: pakai memori */ }

  if (!snapBag.queue.length) {
    const queue = Array.from({ length: total }, (_, i) => i);
    for (let i = total - 1; i > 0; i -= 1) {
      const k = Math.floor(Math.random() * (i + 1));
      [queue[i], queue[k]] = [queue[k], queue[i]];
    }
    // Pesan terakhir putaran lalu tidak boleh langsung muncul lagi
    if (queue[0] === snapBag.last) queue.push(queue.shift());
    snapBag.queue = queue;
  }

  snapBag.last = snapBag.queue.shift();
  try { localStorage.setItem(SNAP_BAG_KEY, JSON.stringify(snapBag)); } catch { /* abaikan */ }
  return snapBag.last;
}

/* Easter egg: 2 pesawat kertas terbang kanan ke kiri di belakang Via-nee */
function initPaperPlane() {
  const art = document.getElementById("sky-art");
  if (!art) return;
  const NS = "http://www.w3.org/2000/svg";
  const make = (tag, attrs) => {
    const el = document.createElementNS(NS, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    return el;
  };
  let busy = false;

  const fly = () => {
    if (busy) return;
    busy = true;
    const { width: w, height: h } = art.getBoundingClientRect();
    const svg = make("svg", { class: "sky-flight", viewBox: `0 0 ${w} ${h}`, "aria-hidden": "true" });
    art.insertBefore(svg, art.querySelector(".sky-character"));

    const defs = make("defs", {});
    const gradient = (id, stops, attrs) => {
      const g = make("linearGradient", { id, ...attrs });
      stops.forEach(([offset, color, opacity = 1]) =>
        g.appendChild(make("stop", { offset, "stop-color": color, "stop-opacity": opacity }))
      );
      defs.appendChild(g);
      return g;
    };
    // Warna sisi bawah pesawat: dekat terang, jauh teduh, lipatan tengah paling gelap
    gradient("pp-near", [[0, "#ffffff"], [1, "#c9d9f2"]], { x1: 0, y1: 0, x2: 1, y2: 1 });
    gradient("pp-far", [[0, "#eef4ff"], [1, "#a9bfe4"]], { x1: 0, y1: 0, x2: 1, y2: 0 });
    gradient("pp-keel", [[0, "#dbe6fa"], [1, "#6f89ba"]], { x1: 0, y1: 0, x2: 1, y2: 1 });
    svg.appendChild(defs);

    // y: ketinggian awal, tengah, akhir (bagian dari tinggi banner). Makin ke kiri makin naik
    const scale = Math.min(1.15, Math.max(0.75, w / 420));
    const planes = [
      { y: [0.44, 0.45, 0.07], size: 0.95 * scale, delay: 0 },
      { y: [0.64, 0.65, 0.32], size: 0.62 * scale, delay: 380 },
    ].map((cfg, i) => {
      const fade = gradient(`pp-trail-${i}`, [[0, "#ffffff", 0.95], [0.55, "#ffffff", 0.55], [1, "#ffffff", 0]], {
        gradientUnits: "userSpaceOnUse",
      });
      const trail = make("path", { fill: `url(#pp-trail-${i})` });
      const plane = make("g", { visibility: "hidden" });
      plane.append(
        make("path", { d: "M0 24 78 0 58 23Z", fill: "url(#pp-far)" }),
        make("path", { d: "M0 24 58 23 70 50Z", fill: "url(#pp-near)" }),
        make("path", { d: "M0 24 58 23 52 35Z", fill: "url(#pp-keel)" }),
        make("path", { d: "M0 24 58 23", stroke: "#ffffff", "stroke-width": 1.2, fill: "none" })
      );
      svg.append(trail, plane);
      return { ...cfg, trail, fade, plane };
    });

    // Lintasan lengkung (kurva Bezier kuadratik) dari kanan ke kiri
    const pointAt = (p, t) => {
      const u = 1 - t;
      const xs = [w + 60, w * 0.5, -70];
      const ys = p.y.map((v) => v * h);
      return {
        x: u * u * xs[0] + 2 * u * t * xs[1] + t * t * xs[2],
        y: u * u * ys[0] + 2 * u * t * ys[1] + t * t * ys[2],
      };
    };

    /* Jejak mulus: tebal di dekat pesawat, meruncing dan memudar di belakang */
    const drawTrail = (p, head) => {
      const tail = Math.max(0, head - 0.6);
      if (head <= tail) return;
      const upper = [];
      const lower = [];
      for (let i = 0; i <= 30; i += 1) {
        const k = i / 30;
        const t = tail + (head - tail) * k;
        const a = pointAt(p, t);
        const b = pointAt(p, t + 0.01);
        const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
        const half = (0.3 + 3.4 * k) * p.size;
        const nx = (-(b.y - a.y) / len) * half;
        const ny = ((b.x - a.x) / len) * half;
        upper.push(`${(a.x + nx).toFixed(1)} ${(a.y + ny).toFixed(1)}`);
        lower.unshift(`${(a.x - nx).toFixed(1)} ${(a.y - ny).toFixed(1)}`);
      }
      p.trail.setAttribute("d", `M${upper.concat(lower).join("L")}Z`);
      const from = pointAt(p, head);
      const to = pointAt(p, Math.max(0, head - 0.6));
      Object.entries({ x1: from.x, y1: from.y, x2: Math.max(to.x, from.x + 1), y2: to.y }).forEach(
        ([key, value]) => p.fade.setAttribute(key, value)
      );
    };

    const DURATION = 2200;
    const start = performance.now();
    const frame = (now) => {
      let running = false;
      planes.forEach((p) => {
        const t = (now - start - p.delay) / DURATION;
        // Setelah pesawat keluar, jejaknya tetap menyusul sampai habis
        if (t < 1.5) running = true;
        if (t < 0) return;
        const pos = pointAt(p, t);
        const next = pointAt(p, t + 0.01);
        const angle = (Math.atan2(next.y - pos.y, next.x - pos.x) * 180) / Math.PI - 180;
        const size = p.size * (0.75 + 0.35 * Math.min(1, t)); // makin dekat makin besar
        p.plane.setAttribute("visibility", "visible");
        p.plane.setAttribute(
          "transform",
          `translate(${pos.x} ${pos.y}) rotate(${angle}) scale(${size}) translate(-36 -24)`
        );
        drawTrail(p, t - (20 * size) / (w + 130));
      });
      if (running) {
        requestAnimationFrame(frame);
        return;
      }
      svg.remove();
      busy = false;
    };
    requestAnimationFrame(frame);
  };

  art.addEventListener("click", fly);
  art.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      fly();
    }
  });
}

/* Card pesan Via-nee */
let snapCardTimer = null;
let snapCardShownAt = 0;

function hideSnapCard() {
  clearTimeout(snapCardTimer);
  document.getElementById("snap-card")?.classList.remove("is-shown");
  document.getElementById("snap-backdrop")?.classList.remove("is-shown");
}

function showSnapCard(secret) {
  let card = document.getElementById("snap-card");
  if (!card) {
    card = document.createElement("div");
    card.id = "snap-card";
    card.className = "snap-card";
    card.innerHTML =
      '<img class="snap-card-img" alt="" width="84" height="84">' +
      '<div class="snap-card-body" role="status"><strong class="snap-card-name">Via-nee</strong><p></p></div>' +
      '<button type="button" class="snap-card-close">✕</button>';
    card.querySelector("button").addEventListener("click", hideSnapCard);
    const backdrop = document.createElement("div");
    backdrop.id = "snap-backdrop";
    backdrop.className = "snap-backdrop";
    // Jeda singkat supaya ketukan beruntun tidak langsung menutup card
    backdrop.addEventListener("click", () => {
      if (Date.now() - snapCardShownAt > 500) hideSnapCard();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") hideSnapCard();
    });
    document.body.append(backdrop, card);
    card.getBoundingClientRect(); // supaya animasi pertama ikut jalan
  }
  card.querySelector("img").src = `./asset/via-nee-small${secret.img}.webp`;
  card.querySelector("p").textContent = secret[currentLang];
  card.querySelector("button").setAttribute("aria-label", currentLang === "id" ? "Tutup" : "Close");
  card.classList.add("is-shown");
  document.getElementById("snap-backdrop").classList.add("is-shown");
  snapCardShownAt = Date.now();
  clearTimeout(snapCardTimer);
  snapCardTimer = setTimeout(hideSnapCard, 5000);
}

function initSnapshot() {
  const btn = document.getElementById("snap-btn");
  const img = document.getElementById("key-visual-img");
  const screen = img?.parentElement;
  if (!btn || !screen) return;
  let count = 0;
  let busy = false;

  btn.addEventListener("click", () => {
    if (busy) return;
    busy = true;
    count += 1;
    btn.classList.add("is-used");

    const flash = document.createElement("div");
    flash.className = "snap-flash";
    screen.appendChild(flash);

    const photo = document.createElement("figure");
    photo.className = "snap-photo";
    photo.setAttribute("aria-hidden", "true");
    const shot = document.createElement("img");
    shot.src = img.currentSrc || img.src;
    shot.alt = "";
    const caption = document.createElement("figcaption");
    caption.textContent = "Via-nee ✦";
    photo.append(shot, caption);
    btn.parentElement.appendChild(photo);

    setTimeout(() => flash.remove(), 350);
    setTimeout(() => {
      photo.remove();
      busy = false;
    }, 1800);

    if (count % 4 === 0) showSnapCard(SNAP_SECRETS[nextSecretIndex()]);
  });
}

function initShare() {
  const btn = document.getElementById("share-btn");
  if (!btn) return;
  btn.addEventListener("click", async () => {
    const url = document.querySelector('link[rel="canonical"]')?.href || window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: "AzhyNime", url });
      } else {
        await navigator.clipboard.writeText(url);
        showToast(I18N[currentLang].shareCopied);
      }
    } catch (err) {
      if (err && err.name !== "AbortError") showToast(url);
    }
  });
}

/* Navbar sembunyi saat scroll ke bawah, muncul saat scroll ke atas */
function initHideHeader() {
  const header = document.getElementById("site-header");
  if (!header) return;
  let lastY = window.scrollY;
  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) < 8) return;
      header.classList.toggle("is-hidden", y > lastY && y > 120);
      lastY = y;
    },
    { passive: true }
  );
}

/* Apply links & basic stats from SITE_CONFIG */
function applySiteConfig() {
  const vidsEl = document.getElementById("stat-videos");
  if (vidsEl) vidsEl.textContent = SITE_CONFIG.youtubeVideos;

  const viewsEl = document.getElementById("stat-views");
  if (viewsEl) viewsEl.textContent = SITE_CONFIG.youtubeViews[currentLang];

  const yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const labels = {
    youtube: "YouTube",
    youtubeShorts: "YouTube Shorts",
    instagram: "Instagram",
    facebook: "Facebook",
    tiktok: "TikTok",
    sv: "SnackVideo",
    saweria: "Saweria",
  };

  document.querySelectorAll("[data-platform-link]").forEach((anchor) => {
    const key = anchor.dataset.platformLink;
    const url = SITE_CONFIG.links[key];
    if (url && url.trim() !== "") {
      anchor.href = url;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
    } else {
      anchor.href = "#sosmed";
      anchor.removeAttribute("target");
      anchor.addEventListener("click", (e) => {
        e.preventDefault();
        showToast(I18N[currentLang].linkUnset(labels[key] || key));
      });
    }
  });
}

function showToast(message) {
  const toast = document.getElementById("toast-notice");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 3600);
}

/* Language Toggle (ID / EN) */
const LANG_KEY = "azhynime_lang";
let langBusy = false;

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll(".lang-btn").forEach((b) => {
    const active = b.dataset.lang === lang;
    b.classList.toggle("is-active", active);
    b.setAttribute("aria-pressed", String(active));
  });
  updateTranslations();
}

/* Kilau bintang yang memancar dari tombol bahasa */
function castSparkles(origin) {
  const box = origin.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const layer = document.createElement("div");
  layer.className = "magic-layer";
  layer.setAttribute("aria-hidden", "true");
  document.body.appendChild(layer);

  const colors = ["#2b8fff", "#d63a4a", "#ffffff", "#ffd54a"];
  for (let i = 0; i < 28; i += 1) {
    const star = document.createElement("span");
    star.className = "magic-star";
    star.textContent = i % 3 === 0 ? "✧" : "✦";
    star.style.left = `${x}px`;
    star.style.top = `${y}px`;
    star.style.color = colors[i % colors.length];
    star.style.fontSize = `${12 + Math.random() * 18}px`;
    layer.appendChild(star);
    const dx = Math.random() * window.innerWidth - x;
    const dy = Math.random() * window.innerHeight * 0.85 - y;
    star.animate(
      [
        { transform: "translate(-50%, -50%) scale(0.2)", opacity: 0 },
        { opacity: 1, offset: 0.3 },
        { transform: `translate(${dx}px, ${dy}px) scale(1.2) rotate(180deg)`, opacity: 0 },
      ],
      { duration: 380 + Math.random() * 120, easing: "cubic-bezier(0.2, 0.7, 0.3, 1)", fill: "both" }
    );
  }
  setTimeout(() => layer.remove(), 520);
}

/* Total sekitar 0,5 detik: teks lama memudar, diganti, lalu muncul lagi */
function switchWithMagic(lang, origin) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !document.body.animate) {
    applyLanguage(lang);
    return;
  }
  langBusy = true;
  castSparkles(origin);

  const targets = [...document.querySelectorAll(
    "[data-i18n], [data-i18n-html], #stat-views, #kv-sticker-text, #logo-zoom-label, #latest-count-text"
  )].filter((el) => {
    const r = el.getBoundingClientRect();
    return r.bottom > 0 && r.top < window.innerHeight && !el.closest(".site-header");
  });

  const hidden = { opacity: 0, filter: "blur(5px)" };
  const shown = { opacity: 1, filter: "blur(0px)" };
  const out = targets.map((el) => el.animate([shown, hidden], { duration: 200, fill: "forwards" }));

  setTimeout(() => {
    applyLanguage(lang);
    targets.forEach((el, i) => {
      out[i].cancel();
      const top = Math.max(0, el.getBoundingClientRect().top);
      const delay = Math.min(80, (top / window.innerHeight) * 80);
      el.animate([hidden, shown], { duration: 220, delay, fill: "backwards" });
    });
  }, 200);

  setTimeout(() => {
    langBusy = false;
  }, 500);
}

function initLanguageSwitcher() {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.lang;
      if (langBusy || lang === currentLang || !I18N[lang]) return;
      try { localStorage.setItem(LANG_KEY, lang); } catch { /* penyimpanan diblokir */ }
      switchWithMagic(lang, btn);
    });
  });

  let saved = null;
  try { saved = localStorage.getItem(LANG_KEY); } catch { /* penyimpanan diblokir */ }
  if (saved && I18N[saved] && saved !== currentLang) applyLanguage(saved);
}

function updateTranslations() {
  const dict = I18N[currentLang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.dataset.i18nHtml;
    if (dict[key]) el.innerHTML = dict[key];
  });

  // Refresh dynamic labels
  const viewsEl = document.getElementById("stat-views");
  if (viewsEl) viewsEl.textContent = SITE_CONFIG.youtubeViews[currentLang];
  const kv = KEY_VISUALS[currentKvIndex];
  const kvSticker = document.getElementById("kv-sticker-text");
  if (kvSticker && kv) kvSticker.textContent = stickerText(kv);
  const kvLabel = document.getElementById("kv-label-text");
  if (kvLabel && kv) kvLabel.textContent = currentLang === "id" ? kv.labelId : kv.labelEn;

  const mv = MASCOT_VIEWS[currentMascotView];
  const mvLabel = document.getElementById("mascot-view-label");
  if (mvLabel && mv) mvLabel.textContent = currentLang === "id" ? mv.captionId : mv.captionEn;

  const zoomLabel = document.getElementById("logo-zoom-label");
  if (zoomLabel) zoomLabel.textContent = logoZoomed ? dict.zoomOutBtn : dict.zoomInBtn;

  renderLatestCovers(currentCoverFiles);
}

/* Slide-out Drawer */
function initDrawer() {
  const toggleBtn = document.getElementById("menu-toggle-btn");
  const closeBtn = document.getElementById("drawer-close-btn");
  const drawer = document.getElementById("nav-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  if (!toggleBtn || !drawer || !backdrop) return;

  const openDrawer = () => {
    backdrop.hidden = false;
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    toggleBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  };

  const closeDrawer = () => {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    toggleBtn.setAttribute("aria-expanded", "false");
    backdrop.hidden = true;
    document.body.style.overflow = "";
  };

  toggleBtn.addEventListener("click", openDrawer);
  closeBtn?.addEventListener("click", closeDrawer);
  backdrop.addEventListener("click", closeDrawer);
  drawer.querySelectorAll("[data-drawer-link]").forEach((link) => {
    link.addEventListener("click", closeDrawer);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) {
      closeDrawer();
    }
  });
}

/* "Mascot" ditulis "Maskot" di mode Indonesia */
function stickerText(item) {
  return item.sticker === "Mascot" && currentLang === "id" ? "Maskot" : item.sticker;
}

/* Gambar detail Via-nee (file terpisah, ganti nama di sini kalau beda) */
const DETAIL_IMAGES = {
  full: "./asset/via-nee-front-potrait.webp",
  face: "./asset/via-nee-face-detail.webp",
  ribbon: "./asset/via-nee-tie-detail.webp",
  belt: "./asset/via-nee-belt-detail.webp",
};

/* Muat gambar lebih dulu supaya pergantian pertama tidak patah-patah */
const imageCache = {};
function preloadImage(src) {
  if (!imageCache[src]) {
    const pre = new Image();
    pre.src = src;
    imageCache[src] = { el: pre, ready: pre.decode().catch(() => {}) };
  }
  return imageCache[src].ready;
}

/* Efek zoom yang sama untuk semua pergantian gambar */
function playZoom(img) {
  img.classList.remove("zoom-pop");
  void img.offsetWidth;
  img.classList.add("zoom-pop");
}

/* Ganti gambar setelah siap, lalu jalankan efek zoom */
function swapImage(img, src, alt) {
  img.dataset.next = src;
  preloadImage(src).then(() => {
    if (img.dataset.next !== src) return;
    img.src = src;
    if (alt) img.alt = alt;
    playZoom(img);
  });
}

window.addEventListener("load", () => {
  [
    ...KEY_VISUALS.map((item) => item.src),
    ...Object.values(DETAIL_IMAGES),
    ...Object.values(MASCOT_VIEWS).map((view) => view.src),
    "./asset/azhynime-logo.webp",
    "./asset/via-nee-detail-in-logo-azhynime.webp",
  ].forEach(preloadImage);
});

/* Hero Tablet Key Visual Switcher */
function initKeyVisualSwitcher() {
  const img = document.getElementById("key-visual-img");
  const sticker = document.getElementById("kv-sticker-text");
  const overlayLabel = document.getElementById("kv-label-text");
  const thumbs = document.querySelectorAll(".kv-thumb");
  if (!img || !thumbs.length) return;

  thumbs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.kvIndex);
      const item = KEY_VISUALS[idx];
      if (!item || idx === currentKvIndex) return;
      currentKvIndex = idx;

      thumbs.forEach((b) => {
        const active = Number(b.dataset.kvIndex) === idx;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      img.classList.toggle("is-logo-mode", item.isLogo);
      if (sticker) sticker.textContent = stickerText(item);
      if (overlayLabel) {
        overlayLabel.textContent = currentLang === "id" ? item.labelId : item.labelEn;
      }
      swapImage(img, item.src, item.alt);
    });
  });
}

/* Mascot Turnaround Viewer */
function markDetail(key) {
  document.querySelectorAll("#detail-zoom [data-zoom]").forEach((btn) => {
    const active = btn.dataset.zoom === key;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
}

function initMascotViewer() {
  const img = document.getElementById("mascot-stage-img");
  const detail = document.getElementById("detail-zoom");
  const tabs = document.querySelectorAll(".view-tab[data-view]");
  if (!img || !tabs.length) return;

  document.querySelectorAll("#detail-zoom [data-zoom]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.zoom;
      markDetail(key);
      swapImage(img, DETAIL_IMAGES[key]);
    });
  });

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const view = tab.dataset.view;
      const data = MASCOT_VIEWS[view];
      if (!data || view === currentMascotView) return;
      currentMascotView = view;

      tabs.forEach((t) => {
        const active = t.dataset.view === view;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });

      markDetail("full");
      if (detail) detail.hidden = view !== "front";
      swapImage(img, data.src, data.alt);
    });
  });
}

/* Logo Easter Egg Zoom Toggle */
function initLogoZoom() {
  const btn = document.getElementById("logo-zoom-btn");
  const img = document.getElementById("logo-story-img");
  const label = document.getElementById("logo-zoom-label");
  if (!btn || !img) return;

  btn.addEventListener("click", () => {
    logoZoomed = !logoZoomed;
    btn.setAttribute("aria-pressed", String(logoZoomed));
    img.classList.toggle("is-zoomed", logoZoomed);
    swapImage(img, logoZoomed
      ? "./asset/via-nee-detail-in-logo-azhynime.webp"
      : "./asset/azhynime-logo.webp");
    img.alt = logoZoomed
      ? "Zoom mini Via-nee yang sedang bermain perosotan di garis diagonal logo AzhyNime"
      : "Logo AzhyNime dengan mini Via-nee bermain perosotan di huruf diagonal";
    if (label) {
      label.textContent = logoZoomed
        ? I18N[currentLang].zoomOutBtn
        : I18N[currentLang].zoomInBtn;
    }
  });
}

/* ============================================================================
 * GALERI SAMPUL TERBARU (OPSI A: GitHub REST API + Natural Sort + Max 10)
 * ============================================================================ */
function resolveGitHubRepo() {
  const cfg = SITE_CONFIG.contentGallery;
  if (cfg.githubOwner && cfg.githubRepo) {
    return { owner: cfg.githubOwner.trim(), repo: cfg.githubRepo.trim() };
  }

  // Otomatis deteksi jika web berjalan di *.github.io (tanpa perlu edit config!)
  const host = window.location.hostname;
  if (host.endsWith(".github.io")) {
    const owner = host.replace(/\.github\.io$/i, "");
    const firstSegment = window.location.pathname.split("/").filter(Boolean)[0];
    const repo = firstSegment || `${owner}.github.io`;
    return { owner, repo };
  }

  return null;
}

/**
 * Mengurutkan nama file dari terbaru -> terlama secara natural:
 * 011.webp > 010.webp > 002.webp > 001.webp (atau 2027-01-02.webp > 2026-12-31.webp)
 * lalu memotong maksimal `maxDisplay` (default 10) file teratas.
 */
function pickLatestFiles(filenames, maxDisplay) {
  return [...filenames]
    .filter((name) => IMAGE_EXT_REGEX.test(name))
    .sort((a, b) => b.localeCompare(a, undefined, { numeric: true, sensitivity: "base" }))
    .slice(0, maxDisplay);
}

function readGalleryCache(cacheKey, cacheMinutes) {
  try {
    const raw = localStorage.getItem(cacheKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.files)) return null;
    const maxAgeMs = cacheMinutes * 60 * 1000;
    if (Date.now() - parsed.savedAt > maxAgeMs) return null;
    return parsed.files;
  } catch {
    return null;
  }
}

function writeGalleryCache(cacheKey, files) {
  try {
    localStorage.setItem(cacheKey, JSON.stringify({ savedAt: Date.now(), files }));
  } catch {
    // Abaikan jika browser memblokir localStorage
  }
}

function imageExists(url) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = url;
  });
}

/* Cadangan kalau daftar dari GitHub tidak terbaca: cari 001.webp, 002.webp, dst. */
async function probeLocalCovers(folder) {
  const found = [];
  for (let start = 1; start < 1000; start += 10) {
    const names = Array.from({ length: 10 }, (_, i) => `${String(start + i).padStart(3, "0")}.webp`);
    const ok = await Promise.all(names.map((n) => imageExists(`./${folder}/${n}`)));
    const hits = names.filter((_, i) => ok[i]);
    if (!hits.length) break;
    found.push(...hits);
  }
  return found;
}

async function showCovers(names) {
  const cfg = SITE_CONFIG.contentGallery;
  const folder = cfg.folderPath.replace(/^\/+|\/+$/g, "");
  const latest = pickLatestFiles(names, cfg.maxDisplay || 10);
  const ok = await Promise.all(latest.map((n) => imageExists(`./${folder}/${encodeURIComponent(n)}`)));
  const real = latest.filter((_, i) => ok[i]);
  if (!real.length) return false;
  currentCoverFiles = real;
  renderLatestCovers(currentCoverFiles);
  return true;
}

async function initLatestCoversGallery() {
  const cfg = SITE_CONFIG.contentGallery;
  const folder = cfg.folderPath.replace(/^\/+|\/+$/g, "");
  renderLatestCovers([]);

  const repoInfo = resolveGitHubRepo();
  if (repoInfo) {
    const cacheKey = `azhynime_covers_v2_${repoInfo.owner}_${repoInfo.repo}_${cfg.branch}_${cfg.folderPath}`;
    const cached = readGalleryCache(cacheKey, cfg.cacheMinutes || 15);
    if (cached && cached.length > 0 && (await showCovers(cached))) return;

    const encodedPath = cfg.folderPath.split("/").map((part) => encodeURIComponent(part)).join("/");
    const apiUrl = `https://api.github.com/repos/${encodeURIComponent(repoInfo.owner)}/${encodeURIComponent(repoInfo.repo)}/contents/${encodedPath}?ref=${encodeURIComponent(cfg.branch)}`;
    try {
      const res = await fetch(apiUrl, { headers: { Accept: "application/vnd.github+json" } });
      const entries = res.ok ? await res.json() : null;
      if (Array.isArray(entries)) {
        const names = entries
          .filter((e) => e && e.type === "file" && IMAGE_EXT_REGEX.test(e.name))
          .map((e) => e.name);
        if (await showCovers(names)) {
          writeGalleryCache(cacheKey, currentCoverFiles);
          return;
        }
      }
    } catch {
      // Offline atau GitHub API kena limit: lanjut cari file langsung
    }
  }

  await showCovers(await probeLocalCovers(folder));
}

function chooseGridCols(count) {
  if (count >= 9) return "5"; // 9–10 item -> 5×2 super rapi
  if (count >= 7) return "4"; // 7–8 item -> 4×2 rapi
  return "3";                 // 1–6 item -> 3×2 rapi
}

function renderLatestCovers(files) {
  const grid = document.getElementById("shorts-grid");
  const countText = document.getElementById("latest-count-text");
  if (!grid) return;

  const cfg = SITE_CONFIG.contentGallery;
  const maxDisplay = cfg.maxDisplay || 10;
  const dict = I18N[currentLang];
  const baseFolder = cfg.folderPath.replace(/^\/+|\/+$/g, "");

  grid.setAttribute("data-cols", chooseGridCols(files.length));
  if (countText) {
    countText.textContent = dict.latestCountLabel(files.length);
    countText.parentElement.style.display = files.length ? "" : "none";
  }

  grid.innerHTML = files
    .map((filename, index) => {
      const src = `./${baseFolder}/${encodeURIComponent(filename)}`;
      const alt = dict.coverAlt(index + 1);
      return `
        <button
          type="button"
          class="short-card"
          data-cover-src="${src}"
          data-cover-alt="${alt}"
          aria-label="${alt}"
        >
          <div class="short-thumb">
            <img src="${src}" alt="${alt}" />
          </div>
        </button>
      `;
    })
    .join("");

  grid.querySelectorAll(".short-card").forEach((card) => {
    // Sampul yang filenya tidak ada dibuang, supaya jumlahnya sesuai yang benar-benar tampil
    card.querySelector("img").addEventListener("error", () => {
      card.remove();
      const total = grid.querySelectorAll(".short-card").length;
      grid.setAttribute("data-cols", chooseGridCols(total));
      if (countText) countText.textContent = dict.latestCountLabel(total);
    });
    card.addEventListener("click", () => {
      openCoverModal(card.dataset.coverSrc, card.dataset.coverAlt);
    });
  });
}

/* Clean Cover Lightbox Modal */
function initModal() {
  const modal = document.getElementById("short-modal");
  const closeBtn = document.getElementById("modal-close-btn");
  if (!modal) return;

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  closeBtn?.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });
}

function openCoverModal(src, alt) {
  const modal = document.getElementById("short-modal");
  const img = document.getElementById("modal-img");
  const link = document.getElementById("modal-yt-link");
  if (!modal) return;

  if (img) {
    img.src = src;
    img.alt = alt || "Foto sampul konten AzhyNime";
  }
  if (link) link.href = SITE_CONFIG.links.youtubeShorts;

  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

/* Scroll Top Sticker Button & Active Nav Highlight */
function initScrollTopAndNavSpy() {
  const scrollBtn = document.getElementById("scroll-top-btn");
  const navTop = document.getElementById("nav-top");
  const navShorts = document.getElementById("nav-shorts");
  const navSocial = document.getElementById("nav-social");
  const shortsEl = document.getElementById("shorts");
  const socialEl = document.getElementById("sosmed");

  const updateScroll = () => {
    const y = window.scrollY;
    if (scrollBtn) scrollBtn.classList.toggle("is-visible", y > 420);

    if (navTop && navShorts && navSocial && shortsEl && socialEl) {
      const socialTop = socialEl.offsetTop - 220;
      const shortsTop = shortsEl.offsetTop - 220;
      navTop.classList.remove("is-active");
      navShorts.classList.remove("is-active");
      navSocial.classList.remove("is-active");

      if (y >= socialTop) {
        navSocial.classList.add("is-active");
      } else if (y >= shortsTop) {
        navShorts.classList.add("is-active");
      } else {
        navTop.classList.add("is-active");
      }
    }
  };

  scrollBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("scroll", updateScroll, { passive: true });
  updateScroll();
}

/* Subtle Scroll Reveal */
function initRevealObserver() {
  const targets = document.querySelectorAll(".reveal");
  if (!targets.length || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-revealed"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  targets.forEach((el) => observer.observe(el));
}
