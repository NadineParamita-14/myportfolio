/* ═══════════════════════════════════════════════════════════
   NADINE PARAMITA: AI PORTFOLIO
   animations + Nova (AI assistant): emoji-free
   ═══════════════════════════════════════════════════════════ */

/* ── site config: edit here ───────────────────────────── */
const SITE = {
  name: "Nadine Paramita",
  email: "nadine.riskia14@gmail.com",
  github: "https://github.com/NadineParamita-14",
  linkedin: "https://www.linkedin.com/in/nadineparamita",
  instagram: "https://www.instagram.com/nadinnparamita",
};

/* ═══════════════ PRELOADER · elegan ═══════════════ */
(() => {
  const pre = document.getElementById("preloader");
  if (!pre) return;
  const countEl = document.getElementById("loaderCount");
  const fill = document.getElementById("loaderFill");
  const dot = document.getElementById("loaderDot");
  const tag = document.getElementById("loaderTag");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const TAGS = ["machine learning", "computer vision", "nlp systems", "explainable ai", "time series"];

  let p = 0, ti = 0, pageLoaded = false, finished = false;
  window.addEventListener("load", () => { pageLoaded = true; }, { once: true });
  setTimeout(() => { pageLoaded = true; }, 4500); // jaring aman: jangan tunggu load selamanya

  // kunci scroll selama intro
  document.documentElement.style.overflow = "hidden";
  // catatan: class "intro" (zoom + blur + redup di awal) dipasang statis di <body>
  // lewat JS malah membuat transisi terkunci di frame pertama (quirk Chrome)

  // kata di bawah nama berganti dengan fade pelan
  let tagTimer = null;
  if (!reduced && tag) {
    tagTimer = setInterval(() => {
      tag.style.opacity = "0";
      tag.style.transform = "translateY(4px)";
      setTimeout(() => {
        ti = (ti + 1) % TAGS.length;
        tag.textContent = TAGS[ti];
        tag.style.opacity = "1";
        tag.style.transform = "translateY(0)";
      }, 220);
    }, 1500);
  }

  const render = () => {
    countEl.textContent = Math.round(p) + "%";
    fill.style.transform = `scaleX(${p / 100})`;
    if (dot) dot.style.left = p + "%";
  };

  const timer = setInterval(() => {
    const step = reduced ? 18 : 1.6 + Math.random() * 5.2;
    const cap = pageLoaded ? 100 : 88;
    p = Math.min(cap, p + step);
    if (p >= 100 && pageLoaded) { finish(); return; }
    render();
  }, 80);

  function finish() {
    if (finished) return;
    finished = true;
    clearInterval(timer);
    clearInterval(tagTimer);
    p = 100;
    render();
    setTimeout(() => {
      pre.classList.add("done");
      document.documentElement.style.overflow = "";
      // lepas kondisi intro → halaman mengendap sangat pelan selagi loader memudar
      setTimeout(() => document.body.classList.remove("intro"), 100);
      // hero baru ber-animasi ketika veil loader hampir habis — bukan seketika,
      // supaya gerakannya tidak terkejar oleh fade dan terasa "muncul tiba-tiba"
      setTimeout(() => window.dispatchEvent(new Event("preloader:done")), reduced ? 100 : 750);
      setTimeout(() => { pre.style.display = "none"; }, 2400);
    }, reduced ? 100 : 600);
  }

  setTimeout(() => finish(), 6000); // jaring aman kedua
  render();
})();

/* ═══════════════ CUSTOM CURSOR ═══════════════ */
(() => {
  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  if (!dot || !ring) return;
  if (window.matchMedia("(pointer: coarse)").matches) return;

  let mx = 0, my = 0, rx = 0, ry = 0;
  window.addEventListener("mousemove", (e) => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
  });
  (function follow() {
    rx += (mx - rx) * 0.14;
    ry += (my - ry) * 0.14;
    ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
    requestAnimationFrame(follow);
  })();

  const grow = () => ring.classList.add("grow");
  const shrink = () => ring.classList.remove("grow");
  document.querySelectorAll("a, button, .tilt").forEach((el) => {
    el.addEventListener("mouseenter", grow);
    el.addEventListener("mouseleave", shrink);
  });
})();

/* ═══════════════ TYPEWRITER ═══════════════ */
(() => {
  const el = document.getElementById("typewriter");
  if (!el) return;
  const phrases = [
    "Machine Learning Enthusiast",
    "Computer Vision Builder",
    "NLP Explorer",
    "Informatics Student",
    "Explainability Advocate",
  ];
  let pi = 0, ci = 0, deleting = false;

  function tick() {
    const word = phrases[pi];
    el.textContent = deleting ? word.slice(0, --ci) : word.slice(0, ++ci);
    let delay = deleting ? 40 : 75;
    if (!deleting && ci === word.length) { delay = 1900; deleting = true; }
    else if (deleting && ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; delay = 350; }
    setTimeout(tick, delay);
  }
  setTimeout(tick, 1200);
})();

/* ═══════════════ SCROLL REVEAL ═══════════════ */
(() => {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("revealed");
          io.unobserve(en.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  const els = document.querySelectorAll("[data-reveal]");
  const start = () => els.forEach((el) => io.observe(el));
  // mulai reveal saat tirai preloader terbuka, agar hero ikut ber-animasi
  if (document.getElementById("preloader")) {
    window.addEventListener("preloader:done", start, { once: true });
  } else {
    start();
  }
})();

/* ═══════════════ SKILL BARS ═══════════════ */
(() => {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.querySelectorAll(".bar-track i").forEach((bar, i) => {
          setTimeout(() => (bar.style.width = bar.dataset.w), 150 + i * 180);
        });
        io.unobserve(en.target);
      });
    },
    { threshold: 0.3 }
  );
  document.querySelectorAll(".skill-card").forEach((el) => io.observe(el));
})();

/* ═══════════════ TILT EFFECT ═══════════════ */
(() => {
  if (window.matchMedia("(pointer: coarse)").matches) return;
  document.querySelectorAll(".tilt").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${-y * 7}deg) rotateY(${x * 9}deg) translateY(-5px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transition = "transform .55s cubic-bezier(.22,1,.36,1)";
      card.style.transform = "";
      setTimeout(() => (card.style.transition = ""), 550);
    });
  });
})();

/* ═══════════════ MAGNETIC BUTTONS ═══════════════ */
(() => {
  if (window.matchMedia("(pointer: coarse)").matches) return;
  document.querySelectorAll(".magnetic").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const r = btn.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      btn.style.transform = `translate(${x * 0.18}px, ${y * 0.28}px)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transition = "transform .5s cubic-bezier(.34,1.56,.64,1)";
      btn.style.transform = "";
      setTimeout(() => (btn.style.transition = ""), 500);
    });
  });
})();

/* ═══════════════ NAVBAR ═══════════════ */
(() => {
  const nav = document.getElementById("nav");
  const burger = document.getElementById("navBurger");
  const links = document.getElementById("navLinks");

  window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 40);
  }, { passive: true });

  burger.addEventListener("click", () => {
    burger.classList.toggle("open");
    links.classList.toggle("open");
  });
  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      burger.classList.remove("open");
      links.classList.remove("open");
    })
  );

  // active section highlight
  const sections = [...document.querySelectorAll("section[id]")];
  const navAnchors = [...links.querySelectorAll(".nav-link")];
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        navAnchors.forEach((a) =>
          a.classList.toggle("active", a.getAttribute("href") === `#${en.target.id}`)
        );
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => spy.observe(s));
})();

/* ═══════════════ HERO BLOB PARALLAX ═══════════════ */
(() => {
  if (window.matchMedia("(pointer: coarse)").matches) return;
  const blobs = document.querySelectorAll(".blob, .orb");
  const photo = document.querySelector(".hero-photo");
  window.addEventListener("mousemove", (e) => {
    const x = e.clientX / window.innerWidth - 0.5;
    const y = e.clientY / window.innerHeight - 0.5;
    blobs.forEach((b, i) => {
      const depth = (i + 1) * 14;
      b.style.marginLeft = `${x * depth}px`;
      b.style.marginTop = `${y * depth}px`;
    });
    // photo drifts the opposite way, gently
    if (photo) photo.style.translate = `${x * -18}px ${y * -12}px`;
  });
})();

/* ═══════════════ FOOTER YEAR ═══════════════ */
document.getElementById("year").textContent = new Date().getFullYear();

/* ═══════════════ CONTACT: ORB MAINAN
   Orb kaca yang mengejar cursor dengan fisika pegas — kalau cursor
   menyentuhnya, orb terdorong (bisa "ditendang"). Tanpa cursor,
   orb melayang balik ke rumahnya. ═══════════════ */
(() => {
  const card = document.querySelector(".contact-card");
  const pet = document.getElementById("orbPet");
  if (!card || !pet) return;
  if (window.matchMedia("(pointer: coarse)").matches) { pet.style.display = "none"; return; }
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { pet.style.display = "none"; return; }

  const R = 74;                     // diameter orb
  const HOME = { x: 0.16, y: 0.3 }; // posisi rumah (fraksi ukuran kartu)
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

  let cw = 0, ch = 0;               // ukuran kartu (cache)
  let x = 0, y = 0, vx = 0, vy = 0; // posisi & kecepatan orb
  let tx = 0, ty = 0;               // posisi cursor
  let chasing = false, active = false;

  function place() {
    const r = card.getBoundingClientRect();
    cw = r.width; ch = r.height;
    x = cw * HOME.x; y = ch * HOME.y;
    tx = x; ty = y;
    vx = vy = 0;
  }
  place();
  window.addEventListener("resize", place);

  card.addEventListener("mousemove", (e) => {
    const r = card.getBoundingClientRect();
    tx = e.clientX - r.left;
    ty = e.clientY - r.top;
    chasing = true;
  });
  card.addEventListener("mouseleave", () => { chasing = false; });

  // hemat CPU: fisika hanya jalan saat kartu terlihat
  new IntersectionObserver((en) => { active = en[0]?.isIntersecting ?? false; })
    .observe(card);

  let last = performance.now();
  (function tick(now) {
    const dt = clamp((now - last) / 16.7, 0.5, 2.5); // satuan ~1 frame
    last = now;

    if (active) {
      // target: cursor kalau di dalam kartu, kalau tidak → pulang sambil melayang
      let gx = tx, gy = ty;
      if (!chasing) {
        gx = cw * HOME.x + Math.sin(now / 900) * 26;
        gy = ch * HOME.y + Math.cos(now / 1100) * 18;
      }
      vx += (gx - x) * 0.014 * dt;
      vy += (gy - y) * 0.014 * dt;

      // dorongan menjauh saat cursor menabrak orb
      if (chasing) {
        const dx = x + R / 2 - tx, dy = y + R / 2 - ty;
        const d2 = dx * dx + dy * dy;
        const min = R / 2 + 30;
        if (d2 < min * min && d2 > 0.01) {
          const d = Math.sqrt(d2);
          const f = ((min - d) / min) * 2.6;
          vx += (dx / d) * f * dt;
          vy += (dy / d) * f * dt;
        }
      }

      vx = clamp(vx, -16, 16);
      vy = clamp(vy, -16, 16);
      vx *= 0.92; vy *= 0.92;
      x += vx * dt; y += vy * dt;
      x = clamp(x, -12, cw - R + 12);
      y = clamp(y, -12, ch - R + 12);

      // squash-stretch mengikuti kecepatan + sedikit rotasi
      const sp = Math.hypot(vx, vy);
      const sq = Math.min(sp / 24, 0.2);
      pet.style.transform =
        `translate(${x}px, ${y}px) rotate(${vx * 1.2}deg) scale(${1 + sq * .6}, ${1 - sq * .6})`;
    }
    requestAnimationFrame(tick);
  })(last);
})();

/* ═══════════════ PROJECTS: HORIZONTAL SCROLL
   Scroll vertikal diterjemahkan jadi geser kartu ke samping.
   Section di-pin (sticky) setinggi 1 viewport + lebar track yang tersisa.
   Di layar sentuh / reduced-motion: fallback ke carousel native. ═══════════════ */
(() => {
  const section = document.getElementById("projects");
  const pin = section?.querySelector(".hscroll-pin");
  const viewport = section?.querySelector(".hscroll-viewport");
  const track = document.getElementById("hscrollTrack");
  const bar = document.getElementById("hProgressBar");
  if (!section || !pin || !viewport || !track || !bar) return;

  const desktop = window.matchMedia("(min-width: 901px)");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pinned = () => desktop.matches && !reduced;

  let max = 0, top = 0, len = 1, ticking = false;

  const setBar = (p) => { bar.style.transform = `scaleX(${Math.min(1, Math.max(0, p))})`; };

  function measure() {
    const on = pinned();
    section.classList.toggle("hscroll-on", on);
    if (!on) {
      section.style.height = "";
      track.style.transform = "";
      setBar(track.scrollWidth > track.clientWidth ? track.scrollLeft / (track.scrollWidth - track.clientWidth) : 0);
      // mode carousel native: kartu langsung tampil — sliver kartu berikutnya
      // terlalu kecil untuk memicu reveal via IntersectionObserver
      track.querySelectorAll("[data-reveal]").forEach((c) => c.classList.add("revealed"));
      return;
    }
    max = Math.max(track.scrollWidth - viewport.clientWidth, 0);
    const pinH = pin.offsetHeight;
    section.style.height = `${Math.round(pinH + max)}px`;
    top = section.getBoundingClientRect().top + window.scrollY;
    len = Math.max(section.offsetHeight - pinH, 1);
  }

  function update() {
    if (!pinned()) return;
    const p = (window.scrollY - top) / len;
    const clamped = Math.min(1, Math.max(0, p));
    track.style.transform = `translate3d(${-clamped * max}px, 0, 0)`;
    setBar(clamped);
  }

  // di mode carousel native (mobile / reduced-motion), progress mengikuti scroll track-nya
  track.addEventListener("scroll", () => {
    if (pinned()) return;
    const m = track.scrollWidth - track.clientWidth;
    setBar(m > 0 ? track.scrollLeft / m : 0);
  }, { passive: true });

  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; update(); });
  }, { passive: true });

  window.addEventListener("resize", () => { measure(); update(); });
  window.addEventListener("load", () => { measure(); update(); });
  desktop.addEventListener("change", () => { measure(); update(); });

  measure();
  update();
})();

/* ═══════════════ NOVA: AI ASSISTANT WIDGET
   ═══════════════════════════════════════════════════════════ */
(() => {
  const fab = document.getElementById("aiFab");
  const panel = document.getElementById("aiPanel");
  const closeBtn = document.getElementById("aiClose");
  const teaser = document.getElementById("aiTeaser");
  const teaserClose = document.getElementById("aiTeaserClose");
  const messages = document.getElementById("aiMessages");
  const form = document.getElementById("aiForm");
  const input = document.getElementById("aiInput");
  const chips = document.getElementById("aiChips");
  if (!fab) return;

  /* ── knowledge base (bilingual: `en` + `id` answers, keywords in both languages) ── */
  const KB = [
    {
      k: ["halo", "hi", "hello", "hey", "hai", "pagi", "siang", "sore", "malam", "good morning"],
      en: `Hi! I'm <b>Nova</b>, ${SITE.name}'s little AI assistant. I can tell you about her projects, skills, or how to reach her. What do you want to know?`,
      id: `Hai! Aku <b>Nova</b>, asisten AI ${SITE.name}. Aku bisa ceritakan soal proyek, skill, atau cara menghubungi dia. Mau tahu apa?`,
    },
    {
      k: ["siapa", "who", "about", "tentang", "nadine", "diri", "bio", "profile", "profil", "dia"],
      en: `<b>Nadine Paramita</b> is a 7th semester Informatics student focused on <b>AI & Machine Learning</b>.<br><br>She builds intelligent systems across 5 domains: <b>Computer Vision</b>, <b>NLP</b>, <b>Time Series Forecasting</b>, <b>Fraud Detection</b>, and <b>Network Anomaly Detection</b>. Her rule: <i>a model you can't explain is a model you can't trust</i>.`,
      id: `<b>Nadine Paramita</b> adalah mahasiswa Informatika semester 7 yang fokus pada <b>AI & Machine Learning</b>.<br><br>Ia membangun sistem cerdas di 5 domain: <b>Computer Vision</b>, <b>NLP</b>, <b>Time Series Forecasting</b>, <b>Fraud Detection</b>, dan <b>Deteksi Anomali Jaringan</b>. Prinsipnya: <i>model yang tidak bisa menjelaskan dirinya adalah model yang tidak bisa dipercaya</i>.`,
    },
    {
      k: ["project", "proyek", "portfolio", "portofolio", "karya", "work", "repo", "repositories"],
      en: `Here are her selected projects:<ul>
        <li><b>CS Agent</b>: WhatsApp customer-service AI bot from her LinkIT 360 internship</li>
        <li><b>Credit Fraud Detector</b>: fraud detection with SHAP explainability</li>
        <li><b>Bitcoin Forecasting</b>: LSTM & Seq2Seq, predicting 24 hours ahead</li>
        <li><b>Fruit Ninja CV</b>: finger-controlled game via hand tracking</li>
        <li><b>Animal Classification</b>: CNN for the Coding Camp 2026 submission</li>
        <li><b>Tokopedia Sentiment</b>: NLP on thousands of app reviews</li>
        <li><b>Cooperative Management System</b>: internal web system from her IT internship</li>
        <li><b>MONETA</b>: AI-based network anomaly monitoring (in progress)</li>
        <li><b>NeoKarir</b>: AI career platform, Top 15 capstone at Coding Camp (DBS Foundation)</li></ul>
        Scroll down in the projects section — the cards slide sideways. Want the details on one?`,
      id: `Ini proyek-proyek pilihannya:<ul>
        <li><b>CS Agent</b>: bot AI customer-service WhatsApp dari magangnya di LinkIT 360</li>
        <li><b>Credit Fraud Detector</b>: deteksi fraud dengan explainability SHAP</li>
        <li><b>Bitcoin Forecasting</b>: LSTM & Seq2Seq, prediksi 24 jam ke depan</li>
        <li><b>Fruit Ninja CV</b>: game yang dikendalikan lewat tracking jari</li>
        <li><b>Animal Classification</b>: CNN untuk submission Coding Camp 2026</li>
        <li><b>Tokopedia Sentiment</b>: NLP atas ribuan ulasan aplikasi</li>
        <li><b>Cooperative Management System</b>: sistem web internal dari magang IT-nya</li>
        <li><b>MONETA</b>: monitoring anomali jaringan berbasis AI (sedang dikerjakan)</li>
        <li><b>NeoKarir</b>: platform karier AI, capstone Top 15 di Coding Camp (DBS Foundation)</li></ul>
        Scroll ke bawah di bagian proyek — kartu-kartunya bergeser ke samping. Mau detail salah satunya?`,
    },
    {
      k: ["cs agent", "chatbot pulsa", "pulsa", "whatsapp", "telkomsel", "cs chatbot"],
      en: `<b>CS Agent</b>: a <b>WhatsApp AI customer-service agent</b> built during her AI Engineer internship at LinkIT 360 — intent handling, knowledge-base answers, and a live admin dashboard that monitors chats, AI usage, and sessions.<br><br><a href="${SITE.github}/Chatbot-Pulsa" target="_blank">View on GitHub →</a>`,
      id: `<b>CS Agent</b>: <b>agent AI customer-service di WhatsApp</b> yang dibangun saat magang AI Engineer di LinkIT 360 — penanganan intent, jawaban dari knowledge base, plus dashboard admin live untuk memantau chat, pemakaian AI, dan sesi.<br><br><a href="${SITE.github}/Chatbot-Pulsa" target="_blank">Lihat di GitHub →</a>`,
    },
    {
      k: ["fraud", "credit", "kartu", "shap"],
      en: `<b>Credit Fraud Detector</b>: an end-to-end fraud detection project. EDA on highly imbalanced transaction data, feature engineering, model comparison, and <b>SHAP</b> so every flagged transaction comes with an explanation.<br><br><a href="${SITE.github}/credit-fraud-detector" target="_blank">View on GitHub →</a>`,
      id: `<b>Credit Fraud Detector</b>: proyek deteksi fraud end-to-end. EDA pada data transaksi yang sangat tidak seimbang, feature engineering, perbandingan model, dan <b>SHAP</b> agar setiap transaksi yang ditandai selalu punya penjelasan.<br><br><a href="${SITE.github}/credit-fraud-detector" target="_blank">Lihat di GitHub →</a>`,
    },
    {
      k: ["bitcoin", "btc", "crypto", "forecast", "lstm", "seq2seq", "time series"],
      en: `<b>Bitcoin Price Forecasting</b>: multivariate, multi-step prediction of BTC prices <b>24 hours ahead</b>, comparing an <b>LSTM baseline</b> against a <b>Seq2Seq</b> model trained with teacher forcing.<br><br><a href="${SITE.github}/Bitcoin-Price-Forecasting-LSTM-Seq2Seq" target="_blank">View on GitHub →</a>`,
      id: `<b>Bitcoin Price Forecasting</b>: prediksi harga BTC multivariat, multi-step <b>24 jam ke depan</b>, membandingkan baseline <b>LSTM</b> dengan arsitektur <b>Seq2Seq</b> yang dilatih dengan teacher forcing.<br><br><a href="${SITE.github}/Bitcoin-Price-Forecasting-LSTM-Seq2Seq" target="_blank">Lihat di GitHub →</a>`,
    },
    {
      k: ["fruit", "ninja", "game", "hand", "tracking", "finger", "jari"],
      en: `<b>Fruit Ninja: Finger Controller</b>: a playable Fruit Ninja game controlled with your <b>index finger</b>, using real-time hand tracking with GPU acceleration. The webcam becomes the game controller!<br><br><a href="${SITE.github}/ComputerVision--Fruit_Ninja_Game" target="_blank">View on GitHub →</a>`,
      id: `<b>Fruit Ninja: Finger Controller</b>: game Fruit Ninja yang bisa dimainkan dengan <b>telunjuk</b>, memakai real-time hand tracking dengan akselerasi GPU. Webcam jadi controller game-nya!<br><br><a href="${SITE.github}/ComputerVision--Fruit_Ninja_Game" target="_blank">Lihat di GitHub →</a>`,
    },
    {
      k: ["cnn", "animal", "hewan", "classification", "klasifikasi", "gambar", "image"],
      en: `<b>Animal Image Classification</b>: a <b>CNN</b>-based animal image classifier, built as the <b>Coding Camp 2026</b> Deep Learning track submission: data pipeline, augmentation, training, and evaluation.<br><br><a href="${SITE.github}/Computer_Vision_Klasifikasi_Gambar" target="_blank">View on GitHub →</a>`,
      id: `<b>Animal Image Classification</b>: classifier gambar hewan berbasis <b>CNN</b>, dibuat sebagai submission jalur Deep Learning <b>Coding Camp 2026</b>: data pipeline, augmentasi, training, dan evaluasi.<br><br><a href="${SITE.github}/Computer_Vision_Klasifikasi_Gambar" target="_blank">Lihat di GitHub →</a>`,
    },
    {
      k: ["sentiment", "sentimen", "tokopedia", "review", "nlp", "ulasan"],
      en: `<b>Tokopedia Sentiment Analysis</b>: mining thousands of real user reviews and classifying opinions into <b>positive / neutral / negative</b>, with Bahasa Indonesia text preprocessing.<br><br><a href="${SITE.github}/Analisis-Sentimen-Tokopedia" target="_blank">View on GitHub →</a>`,
      id: `<b>Tokopedia Sentiment Analysis</b>: menambang ribuan ulasan pengguna nyata dan mengklasifikasi opini menjadi <b>positif / netral / negatif</b>, dengan preprocessing teks Bahasa Indonesia.<br><br><a href="${SITE.github}/Analisis-Sentimen-Tokopedia" target="_blank">Lihat di GitHub →</a>`,
    },
    {
      k: ["moneta", "network", "jaringan", "anomaly", "anomali", "monitoring"],
      en: `<b>MONETA</b>: a network monitoring system with <b>AI-based anomaly detection</b>: it watches traffic patterns and flags the suspicious ones before they become incidents.<br><br><a href="${SITE.github}/MONETA" target="_blank">View on GitHub →</a>`,
      id: `<b>MONETA</b>: sistem monitoring jaringan dengan <b>deteksi anomali berbasis AI</b>: mengawasi pola traffic dan menandai yang mencurigakan sebelum jadi insiden.<br><br><a href="${SITE.github}/MONETA" target="_blank">Lihat di GitHub →</a>`,
    },
    {
      k: ["skill", "skills", "kemampuan", "tools", "stack", "tech", "teknologi", "keahlian"],
      en: `Her stack:<ul>
        <li><b>Core ML</b>: Scikit-learn, feature engineering, SHAP</li>
        <li><b>Deep Learning</b>: TensorFlow/Keras, CNN, LSTM, Seq2Seq</li>
        <li><b>Vision & NLP</b>: OpenCV, MediaPipe, text classification</li>
        <li><b>Data & Tools</b>: Python, Pandas, NumPy, Git, Jupyter, Colab</li></ul>`,
      id: `Stack yang dia kuasai:<ul>
        <li><b>Core ML</b>: Scikit-learn, feature engineering, SHAP</li>
        <li><b>Deep Learning</b>: TensorFlow/Keras, CNN, LSTM, Seq2Seq</li>
        <li><b>Vision & NLP</b>: OpenCV, MediaPipe, text classification</li>
        <li><b>Data & Tools</b>: Python, Pandas, NumPy, Git, Jupyter, Colab</li></ul>`,
    },
    {
      k: ["contact", "kontak", "email", "hubungi", "menghubungi", "reach", "linkedin", "github", "instagram", "social", "media"],
      en: `How to reach Nadine:<ul>
        <li><b>LinkedIn</b>: <a href="${SITE.linkedin}" target="_blank">${SITE.linkedin.replace("https://www.", "")}</a> (fastest reply)</li>
        <li><b>GitHub</b>: <a href="${SITE.github}" target="_blank">${SITE.github.replace("https://", "")}</a></li>
        <li><b>Email</b>: ${SITE.email}</li>
        <li><b>Instagram</b>: <a href="${SITE.instagram}" target="_blank">${SITE.instagram.replace("https://www.", "")}</a></li></ul>`,
      id: `Cara menghubungi Nadine:<ul>
        <li><b>LinkedIn</b>: <a href="${SITE.linkedin}" target="_blank">${SITE.linkedin.replace("https://www.", "")}</a> (paling cepat dibalas)</li>
        <li><b>GitHub</b>: <a href="${SITE.github}" target="_blank">${SITE.github.replace("https://", "")}</a></li>
        <li><b>Email</b>: ${SITE.email}</li>
        <li><b>Instagram</b>: <a href="${SITE.instagram}" target="_blank">${SITE.instagram.replace("https://www.", "")}</a></li></ul>`,
    },
    {
      k: ["hire", "recruit", "available", "open to", "rekrut", "open work", "kesempatan"],
      en: `Nadine is an <b>AI Engineer Intern at LinkIT 360</b> in Jakarta (Sep – Dec 2026), and she is <b>open to collaborations & opportunities</b> in Machine Learning, Data Science, or Applied AI.<br><br>The fastest way is <a href="${SITE.linkedin}" target="_blank">LinkedIn</a>.`,
      id: `Nadine adalah <b>AI Engineer Intern di LinkIT 360</b> di Jakarta (Sep – Des 2026), dan dia <b>terbuka untuk kolaborasi & peluang</b> di Machine Learning, Data Science, atau Applied AI.<br><br>Cara tercepat lewat <a href="${SITE.linkedin}" target="_blank">LinkedIn</a>.`,
    },
    {
      k: ["intern", "internship", "magang", "linkit", "experience", "pengalaman", "kerja", "chatbot", "customer service", "capstone", "neokarir", "pdam", "web", "genbi", "scholarship", "beasiswa", "organisasi", "organization", "study club", "public relations"],
      en: `Her experience so far:<ul>
        <li><b>AI Engineer Intern at LinkIT 360</b> (Sep to Dec 2026, Jakarta, hybrid): building a customer-service chatbot</li>
        <li><b>Top 15 Best Capstone</b> at Coding Camp powered by DBS Foundation (Jul 2026): NeoKarir, an AI career recommendation platform</li>
        <li><b>AI Engineer Cohort</b> at Coding Camp by DBS Foundation (Feb to Jul 2026, remote)</li>
        <li><b>IT Intern (Web Development)</b> at PDAM Tirta Mulia Pemalang (Feb to Apr 2026): internal cooperative management system</li>
        <li><b>Bank Indonesia Scholarship</b> awardee via GenBI (2025 to 2026)</li>
        <li><b>Head of Public Relations Division</b> at the Informatics Study Club of UIN Sunan Kalijaga (since Jun 2025)</li></ul>
        Check the <a href="#journey">Journey</a> section for the full timeline.`,
      id: `Pengalaman dia sejauh ini:<ul>
        <li><b>AI Engineer Intern di LinkIT 360</b> (Sep–Des 2026, Jakarta, hybrid): membangun chatbot customer-service</li>
        <li><b>Top 15 Best Capstone</b> di Coding Camp powered by DBS Foundation (Jul 2026): NeoKarir, platform rekomendasi karier berbasis AI</li>
        <li><b>AI Engineer Cohort</b> di Coding Camp by DBS Foundation (Feb–Jul 2026, remote)</li>
        <li><b>IT Intern (Web Development)</b> di PDAM Tirta Mulia Pemalang (Feb–Apr 2026): sistem manajemen koperasi internal</li>
        <li><b>Beasiswa Bank Indonesia</b> via GenBI (2025–2026)</li>
        <li><b>Ketua Divisi Humas</b> Informatics Study Club UIN Sunan Kalijaga (sejak Jun 2025)</li></ul>
        Lihat bagian <a href="#journey">Journey</a> untuk linimasa lengkap.`,
    },
    {
      k: ["study", "kuliah", "student", "education", "sekolah", "university", "kampus", "informatika", "uin", "sunan kalijaga", "yogyakarta"],
      en: `Nadine has been an <b>Informatics undergraduate at UIN Sunan Kalijaga, Yogyakarta since 2023</b>, now in <b>semester 7</b>. She deepens her skills through <b>Coding Camp (DBS Foundation)</b> and her internship at LinkIT 360, while building AI projects on the side. Learning by building.`,
      id: `Nadine adalah <b>mahasiswa Informatika di UIN Sunan Kalijaga, Yogyakarta sejak 2023</b>, sekarang <b>semester 7</b>. Ia memperdalam skill lewat <b>Coding Camp (DBS Foundation)</b> dan magang di LinkIT 360, sambil membangun proyek AI di sela waktu. Belajar dengan membangun.`,
    },
    {
      k: ["nova", "kamu", "you", "ai", "bot", "assistant", "chatbot", "siapakah kamu"],
      en: `I'm <b>Nova</b>: a small AI assistant living on this website. I know Nadine's projects, skills, and contacts. Ask me anything... just don't ask for her WiFi password.`,
      id: `Aku <b>Nova</b>: asisten AI kecil yang tinggal di website ini. Aku tahu proyek, skill, dan kontak Nadine. Tanya apa saja... asal jangan minta password WiFi-nya.`,
    },
    {
      k: ["rag", "llm", "genai", "generative", "era ai", "embedding", "vector", "gpt", "transformer"],
      en: `<b>RAG & LLM</b>: what Nadine is seriously studying, covered in the <a href="#about">About</a> section: embeddings, chunking, vector search, and reranking. Her first RAG project is in progress: a RAG over her own lecture notes, so every answer can cite its source.<br><br>The classic ML foundation (the repos) stays the base. Fun fact: I'm a pocket-size mini-RAG myself. Try asking <i>"how do you work"</i>.`,
      id: `<b>RAG & LLM</b>: apa yang sedang Nadine pelajari serius, seperti di bagian <a href="#about">About</a>: embeddings, chunking, vector search, dan reranking. Proyek RAG pertamanya sedang berjalan: RAG atas catatan kuliahnya sendiri, supaya setiap jawaban bisa menyebut sumbernya.<br><br>Fondasi ML klasik (repo-repo di atas) tetap jadi dasar. Fakta lucu: aku sendiri mini-RAG saku. Coba tanya <i>"cara kerjamu"</i>.`,
    },
    {
      k: ["cara kerja", "how do you work", "how you work", "retrieval", "mini rag", "kepake gimana", "teknologimu"],
      en: `How I work, <b>pocket-size RAG edition</b>:<ul>
        <li>1. Your question is matched against a <b>local knowledge base</b> with a keyword score (that's the retrieval step)</li>
        <li>2. The most relevant entry becomes the answer (that's the "generation" step: templates, no hallucination)</li></ul>
        No LLM, no cloud, no API key, no tracking. 100% running in your browser.<br><br>Real RAG is basically this idea scaled up: it uses embeddings and vector search, and Nadine is building one for her lecture notes.`,
      id: `Cara kerjaku, <b>edisi RAG saku</b>:<ul>
        <li>1. Pertanyaanmu dicocokkan dengan <b>knowledge base lokal</b> memakai skor kata kunci (itu langkah retrieval)</li>
        <li>2. Entri paling relevan jadi jawabannya (langkah "generation": template, tanpa halusinasi)</li></ul>
        Tanpa LLM, tanpa cloud, tanpa API key, tanpa tracking. 100% berjalan di browser-mu.<br><br>RAG sungguhan pada dasarnya ide yang sama di-skala besar: embeddings dan vector search, dan Nadine sedang membangunnya untuk catatan kuliahnya.`,
    },
    {
      k: ["makasih", "thanks", "terima kasih", "thank", "nice", "keren", "wow", "mantap", "keren banget"],
      en: `You're welcome! If you want to know more, just connect with Nadine on <a href="${SITE.linkedin}" target="_blank">LinkedIn</a>.`,
      id: `Sama-sama! Kalau mau tahu lebih banyak, terhubung saja dengan Nadine di <a href="${SITE.linkedin}" target="_blank">LinkedIn</a>.`,
    },
  ];

  const FALLBACK = `Hmm, that one is outside my vocabulary.<br><br>I'm best with Nadine's <b>projects</b>, <b>skills</b>, and <b>contact</b>. Try one of those?`;
  const FALLBACK_ID = `Hmm, itu di luar kosakataku.<br><br>Aku paling jago soal <b>proyek</b>, <b>skill</b>, dan <b>kontak</b> Nadine. Coba tanya salah satunya?`;

  /* ── helpers ── */
  function addMsg(html, who = "bot") {
    const div = document.createElement("div");
    div.className = `msg msg-${who}`;
    div.innerHTML = html;
    messages.appendChild(div);
    messages.scrollTo({ top: messages.scrollHeight, behavior: "smooth" });
    return div;
  }

  function showTyping() {
    const div = document.createElement("div");
    div.className = "msg msg-bot msg-typing";
    div.innerHTML = "<i></i><i></i><i></i>";
    messages.appendChild(div);
    messages.scrollTo({ top: messages.scrollHeight, behavior: "smooth" });
    return div;
  }

  /* Bahasa Indonesia markers: if the question uses any of these, reply in Indonesian.
     Covers function words (apa, siapa, ...) and common content words (proyek, pengalaman, ...)
     so short Indonesian questions without grammar words are still detected. */
  const ID_RE = /\b(yang|apa|apakah|siapa|bagaimana|gimana|kenapa|mengapa|bisa|boleh|tolong|sudah|udah|belum|tidak|gak|nggak|ngga|bukan|berapa|kapan|dimana|dong|saya|aku|kamu|dia|tentang|dengan|untuk|dari|adalah|lebih|paling|juga|semua|saja|mau|ingin|pengen|cari|tahu|tau|jelaskan|jelasin|ceritakan|cerita|lihat|tunjukkan|banget|sih|nih|kak|makasih|terima kasih|halo|hai|proyek|projek|pengalaman|kontak|kemampuan|keahlian|magang|kerja|beasiswa|organisasi|kuliah|kampus|sama)\b/;

  function answer(q) {
    const text = q.toLowerCase();
    const isID = ID_RE.test(text);
    let best = null, bestScore = 0;
    for (const entry of KB) {
      const score = entry.k.reduce((s, kw) => {
        const re = new RegExp("\\b" + kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
        return re.test(text) ? s + kw.length : s;
      }, 0);
      if (score > bestScore) { bestScore = score; best = entry; }
    }
    const reply = best ? (isID ? best.id : best.en) : (isID ? FALLBACK_ID : FALLBACK);
    const typing = showTyping();
    const delay = 550 + Math.min(reply.length * 3, 900);
    setTimeout(() => {
      typing.remove();
      addMsg(reply);
    }, delay);
  }

  /* ── open / close ── */
  function openChat() {
    panel.classList.add("open");
    fab.classList.add("open");
    panel.setAttribute("aria-hidden", "false");
    teaser.classList.add("hidden");
    if (!messages.children.length) {
      const typing = showTyping();
      setTimeout(() => {
        typing.remove();
        addMsg(`Hi! I'm <b>Nova</b>, the AI assistant on this site. Ask me anything about Nadine's <b>projects</b>, <b>skills</b>, or <b>contact</b> — I speak English & Bahasa Indonesia.`);
      }, 800);
    }
    setTimeout(() => input.focus(), 450);
  }
  function closeChat() {
    panel.classList.remove("open");
    fab.classList.remove("open");
    panel.setAttribute("aria-hidden", "true");
  }

  fab.addEventListener("click", () =>
    panel.classList.contains("open") ? closeChat() : openChat()
  );
  closeBtn.addEventListener("click", closeChat);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && panel.classList.contains("open")) closeChat();
  });

  /* ── teaser bubble: muncul cepat agar pengunjung tahu ada AI di sini ── */
  let teaserShown = false;
  setTimeout(() => {
    if (!panel.classList.contains("open") && !teaserShown) {
      teaserShown = true;
      teaser.classList.remove("hidden");
      setTimeout(() => teaser.classList.add("hidden"), 15000);
    }
  }, 4000);
  teaserClose.addEventListener("click", () => teaser.classList.add("hidden"));

  /* ── input & chips ── */
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = input.value.trim();
    if (!q) return;
    addMsg(q.replace(/</g, "&lt;"), "user");
    input.value = "";
    answer(q);
  });

  chips.querySelectorAll("button").forEach((b) =>
    b.addEventListener("click", () => {
      addMsg(b.dataset.q, "user");
      answer(b.dataset.q);
    })
  );
})();
