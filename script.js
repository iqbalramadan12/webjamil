// ============================================================
//  script.js — Portfolio Moch Jamil Nurlail
//  Fitur: Loading, Typing, Scroll Reveal, Counter, Skills,
//         Portfolio, Blog, Gallery, Testimonials, Contact,
//         Dark Mode, Cursor, Confetti, Toast, Quote, dll.
// ============================================================

/* ============================================================
   DATA — Project, Blog, Achievement, Gallery, Testimonials
   ============================================================ */

const projects = [
  {
    id: 1, emoji: "🏪", bg: "linear-gradient(135deg,#e8d5ff,#c5e8ff)",
    title: "Toko Online Modern", cat: "web",
    desc: "Website e-commerce dengan fitur keranjang belanja, filter produk, dan tampilan yang responsif dan modern.",
    tech: ["HTML", "CSS", "JavaScript"], demo: "#", source: "#", fav: false
  },
  {
    id: 2, emoji: "📊", bg: "linear-gradient(135deg,#d5f5e3,#c5e8ff)",
    title: "Dashboard Admin", cat: "app",
    desc: "Panel admin dengan grafik interaktif, manajemen data pengguna, dan tampilan dark/light mode.",
    tech: ["HTML", "CSS", "JS", "Chart.js"], demo: "#", source: "#", fav: false
  },
  {
    id: 3, emoji: "🎨", bg: "linear-gradient(135deg,#fce4f3,#e8d5ff)",
    title: "UI Kit Komponen", cat: "ui",
    desc: "Library komponen UI yang bisa dipakai ulang: button, card, modal, form, navbar, dan banyak lagi.",
    tech: ["Figma", "CSS", "HTML"], demo: "#", source: "#", fav: false
  },
  {
    id: 4, emoji: "📱", bg: "linear-gradient(135deg,#fff3d5,#fce4f3)",
    title: "Landing Page Startup", cat: "landing",
    desc: "Landing page modern untuk startup teknologi dengan animasi scroll dan CTA yang menarik.",
    tech: ["HTML", "CSS", "JavaScript"], demo: "#", source: "#", fav: false
  },
  {
    id: 5, emoji: "📰", bg: "linear-gradient(135deg,#c5e8ff,#d5f5e3)",
    title: "Blog Personal", cat: "web",
    desc: "Platform blog personal dengan fitur artikel, kategori, pencarian, dan halaman about yang menarik.",
    tech: ["HTML", "CSS", "JavaScript"], demo: "#", source: "#", fav: false
  },
  {
    id: 6, emoji: "🎵", bg: "linear-gradient(135deg,#d5f5e3,#fce4f3)",
    title: "Music Player App", cat: "app",
    desc: "Aplikasi pemutar musik dengan animasi visualizer, daftar lagu, dan kontrol yang intuitif.",
    tech: ["HTML", "CSS", "JS", "Web Audio API"], demo: "#", source: "#", fav: false
  },
  {
    id: 7, emoji: "🗓️", bg: "linear-gradient(135deg,#fff3d5,#c5e8ff)",
    title: "Task Manager", cat: "app",
    desc: "Aplikasi manajemen tugas dengan fitur drag & drop, kategori, deadline, dan penyimpanan lokal.",
    tech: ["HTML", "CSS", "JavaScript"], demo: "#", source: "#", fav: false
  },
  {
    id: 8, emoji: "🍕", bg: "linear-gradient(135deg,#fce4f3,#fff3d5)",
    title: "Website Restoran", cat: "landing",
    desc: "Website restoran dengan menu interaktif, reservasi online, dan galeri foto makanan yang menggugah selera.",
    tech: ["HTML", "CSS", "JavaScript"], demo: "#", source: "#", fav: false
  },
  {
    id: 9, emoji: "💼", bg: "linear-gradient(135deg,#e8d5ff,#d5f5e3)",
    title: "Portfolio Template", cat: "ui",
    desc: "Template portfolio premium siap pakai dengan design modern dan banyak pilihan section.",
    tech: ["HTML", "CSS", "JS"], demo: "#", source: "#", fav: false
  },
  {
    id: 10, emoji: "🌦️", bg: "linear-gradient(135deg,#c5e8ff,#e8d5ff)",
    title: "Weather App", cat: "web",
    desc: "Aplikasi cuaca real-time dengan animasi latar yang berubah sesuai kondisi cuaca.",
    tech: ["HTML", "CSS", "JS", "API"], demo: "#", source: "#", fav: false
  },
  {
    id: 11, emoji: "📚", bg: "linear-gradient(135deg,#d5f5e3,#fff3d5)",
    title: "Library App", cat: "app",
    desc: "Aplikasi perpustakaan digital dengan pencarian buku, manajemen koleksi, dan sistem rekomendasi.",
    tech: ["HTML", "CSS", "JavaScript"], demo: "#", source: "#", fav: false
  },
  {
    id: 12, emoji: "🔐", bg: "linear-gradient(135deg,#fce4f3,#c5e8ff)",
    title: "Login System UI", cat: "ui",
    desc: "Tampilan sistem login premium dengan animasi, validasi form real-time, dan keamanan UI yang kuat.",
    tech: ["HTML", "CSS", "JavaScript"], demo: "#", source: "#", fav: false
  }
];

const blogPosts = [
  {
    id: 1, emoji: "🌱", bg: "linear-gradient(135deg,#d5f5e3,#c5e8ff)",
    cat: "story", catLabel: "Story",
    title: "Perjalanan Saya Belajar Coding dari Nol",
    excerpt: "Dari tidak tahu apa-apa tentang coding, saya mulai belajar HTML di kelas 10. Ini adalah cerita lengkap perjalanan dan pelajaran berharga yang saya dapat.",
    readTime: "5 menit", date: "10 Jan 2025", likes: 42, saved: false, liked: false
  },
  {
    id: 2, emoji: "💡", bg: "linear-gradient(135deg,#fff3d5,#fce4f3)",
    cat: "tips", catLabel: "Tips",
    title: "10 Tips Ampuh untuk Programmer Pemula",
    excerpt: "Kumpulan tips praktis yang membantu saya menjadi programmer lebih baik dan lebih efisien. Dari belajar dengan proyek nyata hingga pentingnya komunitas.",
    readTime: "4 menit", date: "22 Jan 2025", likes: 68, saved: false, liked: false
  },
  {
    id: 3, emoji: "🎨", bg: "linear-gradient(135deg,#e8d5ff,#fce4f3)",
    cat: "tutorial", catLabel: "Tutorial",
    title: "Belajar HTML, CSS & JS: Panduan Lengkap",
    excerpt: "Tutorial step-by-step belajar tiga teknologi dasar web development. Cocok banget untuk pemula yang ingin memulai dari nol.",
    readTime: "8 menit", date: "5 Feb 2025", likes: 91, saved: false, liked: false
  },
  {
    id: 4, emoji: "🚀", bg: "linear-gradient(135deg,#c5e8ff,#d5f5e3)",
    cat: "story", catLabel: "Story",
    title: "Pengalaman Membuat Project Pertama Saya",
    excerpt: "Cerita seru di balik pembuatan project pertama saya. Banyak kesalahan, banyak pelajaran, dan akhirnya berhasil juga! Ini detail prosesnya.",
    readTime: "6 menit", date: "14 Feb 2025", likes: 55, saved: false, liked: false
  },
  {
    id: 5, emoji: "⚡", bg: "linear-gradient(135deg,#fff3d5,#c5e8ff)",
    cat: "tips", catLabel: "Tips",
    title: "Cara Produktif Belajar Coding Setiap Hari",
    excerpt: "Strategi dan rutinitas harian yang saya gunakan untuk konsisten belajar coding sambil sekolah. Kuncinya ada di konsistensi dan fokus.",
    readTime: "3 menit", date: "1 Mar 2025", likes: 77, saved: false, liked: false
  },
  {
    id: 6, emoji: "🛠️", bg: "linear-gradient(135deg,#fce4f3,#e8d5ff)",
    cat: "tutorial", catLabel: "Tutorial",
    title: "Tools & Teknologi Favorit Saya di 2025",
    excerpt: "Review lengkap tools dan teknologi yang saya gunakan setiap hari: VS Code, Figma, Git, dan banyak ekstensi keren yang meningkatkan produktivitas.",
    readTime: "5 menit", date: "15 Mar 2025", likes: 83, saved: false, liked: false
  }
];

const achievements = [
  { emoji: "🥇", badge: "Juara", title: "Juara 1 Web Design", desc: "Lomba web design tingkat kabupaten tahun 2024", year: "2024" },
  { emoji: "📜", badge: "Sertifikat", title: "Sertifikasi HTML5 & CSS3", desc: "Lulus uji kompetensi HTML5 dan CSS3 dari platform online", year: "2024" },
  { emoji: "🏅", badge: "Finalis", title: "Finalis Hackathon SMK", desc: "Masuk babak final hackathon tingkat provinsi bersama tim", year: "2023" },
  { emoji: "🎖️", badge: "Sertifikat", title: "JavaScript Fundamentals", desc: "Menyelesaikan kursus JavaScript dari platform ternama dengan nilai A", year: "2024" },
  { emoji: "🚀", badge: "Achievement", title: "12 Projects Selesai", desc: "Berhasil menyelesaikan 12 project nyata dalam waktu 2 tahun belajar", year: "2025" },
  { emoji: "⭐", badge: "Sertifikat", title: "UI/UX Design Basic", desc: "Menyelesaikan kursus UI/UX Design dengan Figma dari bootcamp online", year: "2024" }
];

const galleryItems = [
  { emoji: "🏪", bg: "linear-gradient(135deg,#e8d5ff,#c5e8ff)", cat: "web", label: "Toko Online Project" },
  { emoji: "🎨", bg: "linear-gradient(135deg,#fce4f3,#fff3d5)", cat: "design", label: "UI Kit Design" },
  { emoji: "📊", bg: "linear-gradient(135deg,#d5f5e3,#c5e8ff)", cat: "web", label: "Dashboard App" },
  { emoji: "📸", bg: "linear-gradient(135deg,#fff3d5,#fce4f3)", cat: "photo", label: "Event Coding" },
  { emoji: "💻", bg: "linear-gradient(135deg,#c5e8ff,#e8d5ff)", cat: "web", label: "Portfolio Web" },
  { emoji: "🌈", bg: "linear-gradient(135deg,#fce4f3,#d5f5e3)", cat: "design", label: "Color Palette" },
  { emoji: "📱", bg: "linear-gradient(135deg,#d5f5e3,#fff3d5)", cat: "design", label: "Mobile UI" },
  { emoji: "🎭", bg: "linear-gradient(135deg,#e8d5ff,#fce4f3)", cat: "photo", label: "Presentasi Project" },
  { emoji: "🔧", bg: "linear-gradient(135deg,#c5e8ff,#d5f5e3)", cat: "web", label: "Coding Session" }
];

const testimonials = [
  {
    name: "Budi Santoso", role: "Guru SMK RPL", initials: "BS",
    text: "Jamil adalah siswa yang luar biasa. Dedikasinya dalam belajar coding sangat tinggi. Karyanya selalu melampaui ekspektasi. Saya yakin dia akan sukses di dunia IT.",
    stars: 5
  },
  {
    name: "Siti Rahayu", role: "Teman Sekelas", initials: "SR",
    text: "Kerja kelompok sama Jamil tuh enak banget! Dia selalu punya ide kreatif dan bisa menjelaskan coding dengan cara yang mudah dipahami. Best partner ever!",
    stars: 5
  },
  {
    name: "Ahmad Fauzi", role: "Client Project", initials: "AF",
    text: "Jamil mengerjakan website untuk usaha saya dengan sangat profesional. Hasilnya melebihi ekspektasi, desainnya keren dan mudah digunakan. Highly recommended!",
    stars: 5
  },
  {
    name: "Dewi Lestari", role: "Kakak Kelas", initials: "DL",
    text: "Melihat perkembangan Jamil dari awal belajar sampai sekarang sangat menginspirasi. Dia adalah contoh nyata bahwa ketekunan adalah kunci kesuksesan.",
    stars: 5
  }
];

const quotes = [
  "Code is poetry. — WordPress",
  "Setiap ahli pernah menjadi pemula. ✨",
  "Build. Break. Learn. Repeat. 🔁",
  "Coding bukan tentang menulis kode, tapi memecahkan masalah. 💡",
  "Satu baris kode hari ini, ribuan kemungkinan besok. 🚀",
  "The best time to start was yesterday. The next best time is NOW. ⚡"
];

/* ============================================================
   LOADING SCREEN
   ============================================================ */
window.addEventListener("load", function () {
  const bar = document.getElementById("loader-bar");
  const text = document.getElementById("loader-text");
  const msgs = ["Memuat aset...", "Menyiapkan animasi...", "Hampir selesai...", "Selamat datang! 🎉"];
  let progress = 0;
  let msgIdx = 0;

  const interval = setInterval(() => {
    progress += Math.random() * 18 + 4;
    if (progress > 100) progress = 100;
    bar.style.width = progress + "%";

    // Update message
    const threshold = (msgIdx + 1) * 25;
    if (progress >= threshold && msgIdx < msgs.length - 1) {
      msgIdx++;
      text.textContent = msgs[msgIdx];
    }

    if (progress >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        document.getElementById("loading-screen").classList.add("fade-out");
        setTimeout(() => {
          document.getElementById("loading-screen").style.display = "none";
          // Show welcome popup
          document.getElementById("welcome-popup").classList.remove("hidden");
          // Start hero counters when visible
          initCounters();
          // Show quote after 5s
          setTimeout(showRandomQuote, 8000);
        }, 700);
      }, 300);
    }
  }, 60);
});

function closeWelcome() {
  document.getElementById("welcome-popup").classList.add("hidden");
  // Trigger confetti
  setTimeout(triggerConfetti, 300);
}

/* ============================================================
   CUSTOM CURSOR
   ============================================================ */
const cursor = document.getElementById("cursor-glow");
document.addEventListener("mousemove", (e) => {
  cursor.style.left = e.clientX - 14 + "px";
  cursor.style.top = e.clientY - 14 + "px";
});
document.addEventListener("mousedown", () => cursor.style.transform = "scale(1.6)");
document.addEventListener("mouseup", () => cursor.style.transform = "scale(1)");
document.querySelectorAll("a, button, .project-card, .blog-card, .gal-item").forEach(el => {
  el.addEventListener("mouseenter", () => {
    cursor.style.transform = "scale(1.8)";
    cursor.style.borderColor = "var(--accent3)";
  });
  el.addEventListener("mouseleave", () => {
    cursor.style.transform = "scale(1)";
    cursor.style.borderColor = "var(--accent)";
  });
});

/* ============================================================
   SCROLL PROGRESS BAR
   ============================================================ */
window.addEventListener("scroll", () => {
  const scrolled = window.scrollY / (document.body.scrollHeight - window.innerHeight);
  document.getElementById("scroll-progress").style.width = (scrolled * 100) + "%";
  // Back to top button
  const btn = document.getElementById("back-top");
  btn.classList.toggle("hidden", window.scrollY < 400);
});

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ============================================================
   NAVBAR: SCROLL + HAMBURGER + SPY
   ============================================================ */
const navbar = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 60);
  // Scroll spy
  const sections = document.querySelectorAll("section[id]");
  let current = "";
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 200) current = sec.id;
  });
  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + current);
  });
});

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  navLinks.classList.toggle("open");
});

// Close mobile menu when link clicked
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("open");
    navLinks.classList.remove("open");
  });
});

/* ============================================================
   DARK MODE TOGGLE
   ============================================================ */
const themeToggle = document.getElementById("theme-toggle");
let isDark = false;

themeToggle.addEventListener("click", () => {
  isDark = !isDark;
  document.body.classList.toggle("dark-mode", isDark);
  themeToggle.textContent = isDark ? "☀️" : "🌙";
  showToast(isDark ? "Mode gelap aktif 🌙" : "Mode terang aktif ☀️");
});

/* ============================================================
   MUSIC TOGGLE (dummy toggle — actual audio not loaded)
   ============================================================ */
const musicToggle = document.getElementById("music-toggle");
let musicOn = false;

musicToggle.addEventListener("click", () => {
  musicOn = !musicOn;
  musicToggle.textContent = musicOn ? "🔊" : "🎵";
  showToast(musicOn ? "Musik diputar 🎵" : "Musik dijeda ⏸️");
});

/* ============================================================
   TYPING ANIMATION
   ============================================================ */
const typingWords = ["Student 🎓", "Web Developer 💻", "Creative Thinker 💡", "Future Programmer 🚀"];
let tIdx = 0, cIdx = 0, deleting = false;
const typingEl = document.getElementById("typing-text");

function typeLoop() {
  const word = typingWords[tIdx];
  if (!deleting) {
    typingEl.textContent = word.slice(0, cIdx + 1);
    cIdx++;
    if (cIdx === word.length) {
      deleting = true;
      setTimeout(typeLoop, 1600);
      return;
    }
    setTimeout(typeLoop, 90);
  } else {
    typingEl.textContent = word.slice(0, cIdx - 1);
    cIdx--;
    if (cIdx === 0) {
      deleting = false;
      tIdx = (tIdx + 1) % typingWords.length;
    }
    setTimeout(typeLoop, 50);
  }
}
typeLoop();

/* ============================================================
   SCROLL REVEAL
   ============================================================ */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      // Trigger skills if in skills section
      if (entry.target.closest("#skills")) {
        animateSkills();
      }
    }
  });
}, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

function initReveal() {
  document.querySelectorAll(".reveal, .reveal-left, .reveal-right").forEach(el => {
    revealObserver.observe(el);
  });
}

/* ============================================================
   COUNTER ANIMATION
   ============================================================ */
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  let current = 0;
  const step = Math.ceil(target / 50);
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = current;
  }, 30);
}

function initCounters() {
  document.querySelectorAll("[data-target]").forEach(el => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting && el.textContent === "0") {
          animateCounter(el);
          obs.unobserve(el);
        }
      });
    });
    obs.observe(el);
  });
}

/* ============================================================
   SKILLS ANIMATION
   ============================================================ */
let skillsAnimated = false;
function animateSkills() {
  if (skillsAnimated) return;
  skillsAnimated = true;

  // Progress bars
  document.querySelectorAll(".skill-fill").forEach(bar => {
    setTimeout(() => bar.style.width = bar.dataset.width + "%", 200);
  });

  // Circular progress
  document.querySelectorAll(".circle-prog").forEach(circle => {
    const pct = parseInt(circle.dataset.pct);
    const circumference = 251.2;
    const offset = circumference - (pct / 100) * circumference;
    setTimeout(() => circle.style.strokeDashoffset = offset, 300);
  });

  // Circle counter
  document.querySelectorAll(".circle-pct").forEach(el => {
    const target = parseInt(el.dataset.target);
    let current = 0;
    const timer = setInterval(() => {
      current += 2;
      if (current >= target) { current = target; clearInterval(timer); }
      el.textContent = current;
    }, 25);
  });
}

/* ============================================================
   RENDER PORTFOLIO
   ============================================================ */
function renderPortfolio(filter = "all", search = "") {
  const grid = document.getElementById("port-grid");
  const filtered = projects.filter(p => {
    const matchFilter = filter === "all" || p.cat === filter;
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
                        p.desc.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  grid.innerHTML = filtered.map(p => `
    <div class="project-card reveal" style="--d:${(filtered.indexOf(p) % 3) * 0.08}s" data-cat="${p.cat}">
      <div class="project-thumb" style="background:${p.bg}">
        <span>${p.emoji}</span>
        <div class="project-overlay">
          <button class="ov-btn" onclick="openPortModal(${p.id}); event.stopPropagation()">Detail 🔍</button>
          <a href="${p.demo}" class="ov-btn" onclick="event.stopPropagation()">Demo 🚀</a>
        </div>
      </div>
      <div class="project-body">
        <div class="project-cat">${p.cat.toUpperCase()}</div>
        <div class="project-title">${p.title}</div>
        <div class="project-desc">${p.desc}</div>
        <div class="project-tech">
          ${p.tech.map(t => `<span class="tech-tag">${t}</span>`).join("")}
        </div>
      </div>
      <div class="project-footer">
        <a href="${p.source}" class="btn-tiny" onclick="event.stopPropagation()">Source Code</a>
        <button class="fav-btn ${p.fav ? "active" : ""}" onclick="toggleFav(${p.id}); event.stopPropagation()" title="Favorit">
          ${p.fav ? "❤️" : "🤍"}
        </button>
      </div>
    </div>
  `).join("");

  // Re-observe new cards
  grid.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));
}

function toggleFav(id) {
  const proj = projects.find(p => p.id === id);
  proj.fav = !proj.fav;
  renderPortfolio(currentPortFilter, document.getElementById("port-search").value);
  showToast(proj.fav ? "Ditambahkan ke favorit ❤️" : "Dihapus dari favorit");
}

function openPortModal(id) {
  const p = projects.find(p => p.id === id);
  document.getElementById("port-modal-content").innerHTML = `
    <div class="modal-thumb" style="background:${p.bg}">${p.emoji}</div>
    <div class="modal-title">${p.title}</div>
    <div class="project-cat">${p.cat.toUpperCase()}</div>
    <div class="modal-desc">${p.desc} Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt optio voluptates eos quasi facilis pariatur cupiditate sed.</div>
    <div class="modal-tech">${p.tech.map(t => `<span class="tech-tag">${t}</span>`).join("")}</div>
    <div class="modal-btns">
      <a href="${p.demo}" class="btn-primary">Live Demo 🚀</a>
      <a href="${p.source}" class="btn-outline">Source Code</a>
    </div>
  `;
  document.getElementById("port-modal").classList.remove("hidden");
}

let currentPortFilter = "all";
document.getElementById("port-filter").addEventListener("click", (e) => {
  if (e.target.classList.contains("filter-btn")) {
    document.querySelectorAll("#port-filter .filter-btn").forEach(b => b.classList.remove("active"));
    e.target.classList.add("active");
    currentPortFilter = e.target.dataset.filter;
    renderPortfolio(currentPortFilter, document.getElementById("port-search").value);
  }
});
document.getElementById("port-search").addEventListener("input", (e) => {
  renderPortfolio(currentPortFilter, e.target.value);
});

/* ============================================================
   RENDER BLOG
   ============================================================ */
function renderBlog(filter = "all", search = "") {
  const grid = document.getElementById("blog-grid");
  const filtered = blogPosts.filter(b => {
    const matchFilter = filter === "all" || b.cat === filter;
    const matchSearch = b.title.toLowerCase().includes(search.toLowerCase()) ||
                        b.excerpt.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  grid.innerHTML = filtered.map(b => `
    <div class="blog-card reveal" style="--d:${(filtered.indexOf(b) % 3) * 0.1}s">
      <div class="blog-thumb" style="background:${b.bg}">${b.emoji}</div>
      <div class="blog-body">
        <div class="blog-meta">
          <span class="blog-cat">${b.catLabel}</span>
          <span>📅 ${b.date}</span>
          <span>⏱️ ${b.readTime}</span>
        </div>
        <div class="blog-title">${b.title}</div>
        <div class="blog-excerpt">${b.excerpt}</div>
        <div class="blog-footer">
          <button class="btn-tiny" onclick="openBlogModal(${b.id})">Baca Selengkapnya →</button>
          <div class="blog-actions">
            <button class="like-btn ${b.liked ? "active" : ""}" onclick="toggleLike(${b.id}); event.stopPropagation()">
              ${b.liked ? "❤️" : "🤍"} <span>${b.likes}</span>
            </button>
            <button class="save-btn ${b.saved ? "active" : ""}" onclick="toggleSave(${b.id}); event.stopPropagation()">
              ${b.saved ? "🔖" : "📌"}
            </button>
          </div>
        </div>
      </div>
    </div>
  `).join("");

  grid.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));
}

function toggleLike(id) {
  const post = blogPosts.find(b => b.id === id);
  post.liked = !post.liked;
  post.likes += post.liked ? 1 : -1;
  renderBlog(currentBlogFilter, document.getElementById("blog-search").value);
  showToast(post.liked ? "Artikel disukai! ❤️" : "Like dihapus");
}

function toggleSave(id) {
  const post = blogPosts.find(b => b.id === id);
  post.saved = !post.saved;
  renderBlog(currentBlogFilter, document.getElementById("blog-search").value);
  showToast(post.saved ? "Artikel disimpan! 🔖" : "Artikel dihapus dari simpanan");
}

function openBlogModal(id) {
  const b = blogPosts.find(b => b.id === id);
  document.getElementById("blog-modal-content").innerHTML = `
    <div class="modal-thumb" style="background:${b.bg};font-size:4rem">${b.emoji}</div>
    <div class="blog-meta" style="margin-bottom:12px">
      <span class="blog-cat">${b.catLabel}</span>
      <span>📅 ${b.date}</span>
      <span>⏱️ ${b.readTime}</span>
    </div>
    <div class="modal-title">${b.title}</div>
    <div class="modal-desc">${b.excerpt}<br><br>
    Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus ducimus veritatis at quaerat laborum similique accusantium, atque eaque distinctio ullam quam natus. Pariatur ea eos magnam culpa soluta fugit tempora.<br><br>
    <strong>Pelajaran yang saya dapat:</strong><br>
    • Konsistensi adalah kunci dalam belajar coding<br>
    • Jangan takut membuat kesalahan, itu bagian dari proses<br>
    • Bergabung dengan komunitas mempercepat pembelajaran<br>
    • Project nyata lebih baik dari sekedar tutorial<br>
    </div>
    <div class="blog-footer" style="border-top:1.5px solid var(--border);padding-top:16px;display:flex;justify-content:space-between;align-items:center">
      <button class="like-btn ${b.liked ? "active" : ""}" onclick="toggleLike(${b.id})">${b.liked ? "❤️" : "🤍"} ${b.likes} Likes</button>
      <button class="btn-tiny" onclick="toggleSave(${b.id})">${b.saved ? "🔖 Tersimpan" : "📌 Simpan"}</button>
    </div>
  `;
  document.getElementById("blog-modal").classList.remove("hidden");
}

let currentBlogFilter = "all";
document.getElementById("blog-filter").addEventListener("click", (e) => {
  if (e.target.classList.contains("filter-btn")) {
    document.querySelectorAll("#blog-filter .filter-btn").forEach(b => b.classList.remove("active"));
    e.target.classList.add("active");
    currentBlogFilter = e.target.dataset.filter;
    renderBlog(currentBlogFilter, document.getElementById("blog-search").value);
  }
});
document.getElementById("blog-search").addEventListener("input", (e) => {
  renderBlog(currentBlogFilter, e.target.value);
});

/* ============================================================
   RENDER ACHIEVEMENTS
   ============================================================ */
function renderAchievements() {
  document.getElementById("ach-grid").innerHTML = achievements.map((a, i) => `
    <div class="ach-card reveal" style="--d:${i * 0.1}s">
      <div class="ach-icon">${a.emoji}</div>
      <div class="ach-badge">${a.badge}</div>
      <h4>${a.title}</h4>
      <p>${a.desc}</p>
      <small style="color:var(--accent);font-weight:600;margin-top:8px;display:block">${a.year}</small>
    </div>
  `).join("");
  document.querySelectorAll("#ach-grid .reveal").forEach(el => revealObserver.observe(el));
}

/* ============================================================
   RENDER GALLERY
   ============================================================ */
function renderGallery(filter = "all") {
  const grid = document.getElementById("gal-grid");
  const filtered = galleryItems.filter(g => filter === "all" || g.cat === filter);
  grid.innerHTML = filtered.map(g => `
    <div class="gal-item reveal" style="background:${g.bg}" data-cat="${g.cat}"
         onclick="openGalModal('${g.emoji}', '${g.bg}', '${g.label}')">
      ${g.emoji}
      <div class="gal-item-overlay">🔍 ${g.label}</div>
    </div>
  `).join("");
  grid.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));
}

function openGalModal(emoji, bg, label) {
  document.getElementById("gal-modal-content").innerHTML = `
    <div style="height:320px;border-radius:16px;background:${bg};
         display:flex;align-items:center;justify-content:center;
         font-size:6rem;margin-bottom:20px">${emoji}</div>
    <h3 style="font-family:var(--font-display);font-size:1.4rem;margin-bottom:8px">${label}</h3>
    <p style="color:var(--text2)">Karya visual oleh Moch Jamil Nurlail — 2024/2025</p>
  `;
  document.getElementById("gal-modal").classList.remove("hidden");
}

document.querySelector(".gal-filter").addEventListener("click", (e) => {
  if (e.target.classList.contains("filter-btn")) {
    document.querySelectorAll(".gal-filter .filter-btn").forEach(b => b.classList.remove("active"));
    e.target.classList.add("active");
    renderGallery(e.target.dataset.filter);
  }
});

/* ============================================================
   RENDER TESTIMONIALS SLIDER
   ============================================================ */
let testiIdx = 0;
function renderTestimonials() {
  const track = document.getElementById("testi-track");
  const dots = document.getElementById("testi-dots");

  track.innerHTML = testimonials.map(t => `
    <div class="testi-card">
      <div class="testi-avatar">${t.initials}</div>
      <div class="testi-stars">${"⭐".repeat(t.stars)}</div>
      <p class="testi-text">"${t.text}"</p>
      <div class="testi-name">${t.name}</div>
      <div class="testi-role">${t.role}</div>
    </div>
  `).join("");

  dots.innerHTML = testimonials.map((_, i) => `
    <div class="testi-dot ${i === 0 ? "active" : ""}" onclick="goTesti(${i})"></div>
  `).join("");
}

function goTesti(idx) {
  testiIdx = idx;
  document.getElementById("testi-track").style.transform = `translateX(-${idx * 100}%)`;
  document.querySelectorAll(".testi-dot").forEach((d, i) => d.classList.toggle("active", i === idx));
}

document.getElementById("testi-prev").addEventListener("click", () => {
  testiIdx = (testiIdx - 1 + testimonials.length) % testimonials.length;
  goTesti(testiIdx);
});
document.getElementById("testi-next").addEventListener("click", () => {
  testiIdx = (testiIdx + 1) % testimonials.length;
  goTesti(testiIdx);
});

// Auto-slide testimonials
setInterval(() => {
  testiIdx = (testiIdx + 1) % testimonials.length;
  goTesti(testiIdx);
}, 4500);

/* ============================================================
   CONTACT FORM VALIDATION
   ============================================================ */
function submitContact() {
  let valid = true;

  const name = document.getElementById("c-name").value.trim();
  const email = document.getElementById("c-email").value.trim();
  const msg = document.getElementById("c-msg").value.trim();

  document.getElementById("err-name").textContent = "";
  document.getElementById("err-email").textContent = "";
  document.getElementById("err-msg").textContent = "";

  if (name.length < 2) {
    document.getElementById("err-name").textContent = "Nama harus diisi minimal 2 karakter";
    valid = false;
  }
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRe.test(email)) {
    document.getElementById("err-email").textContent = "Format email tidak valid";
    valid = false;
  }
  if (msg.length < 10) {
    document.getElementById("err-msg").textContent = "Pesan harus diisi minimal 10 karakter";
    valid = false;
  }

  if (valid) {
    // Clear form
    document.getElementById("c-name").value = "";
    document.getElementById("c-email").value = "";
    document.getElementById("c-msg").value = "";
    showToast("Pesan berhasil dikirim! Terima kasih 🎉");
    triggerConfetti();
  }
}

/* ============================================================
   COPY EMAIL
   ============================================================ */
function copyEmail() {
  navigator.clipboard.writeText("jamil@example.com").then(() => {
    showToast("Email berhasil disalin! 📋");
  });
}

/* ============================================================
   TOAST NOTIFICATION
   ============================================================ */
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add("hidden"), 3000);
}

/* ============================================================
   MODAL CLOSE
   ============================================================ */
function closeModal(id) {
  document.getElementById(id).classList.add("hidden");
}
// Close on overlay click
document.querySelectorAll(".modal-overlay").forEach(overlay => {
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) overlay.classList.add("hidden");
  });
});
// Close on ESC key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document.querySelectorAll(".modal-overlay").forEach(m => m.classList.add("hidden"));
    document.getElementById("quote-float").classList.add("hidden");
  }
  // Easter egg: Ctrl+Shift+J = Confetti
  if (e.ctrlKey && e.shiftKey && e.key === "J") {
    triggerConfetti();
    showToast("🎉 Easter Egg ditemukan! Ctrl+Shift+J");
  }
  // Easter egg: Ctrl+Shift+D = Toggle Dark
  if (e.ctrlKey && e.shiftKey && e.key === "D") {
    isDark = !isDark;
    document.body.classList.toggle("dark-mode", isDark);
    themeToggle.textContent = isDark ? "☀️" : "🌙";
    showToast("Shortcut: Dark mode toggled 🌙");
  }
});

/* ============================================================
   MOTIVATIONAL QUOTE FLOAT
   ============================================================ */
function showRandomQuote() {
  const q = quotes[Math.floor(Math.random() * quotes.length)];
  document.getElementById("quote-float-text").textContent = q;
  document.getElementById("quote-float").classList.remove("hidden");
  setTimeout(() => document.getElementById("quote-float").classList.add("hidden"), 6000);
}

/* ============================================================
   FOOTER QUOTE
   ============================================================ */
function setFooterQuote() {
  const q = quotes[Math.floor(Math.random() * quotes.length)];
  document.getElementById("footer-quote").textContent = '"' + q + '"';
}

/* ============================================================
   CONFETTI ANIMATION
   ============================================================ */
function triggerConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#7c6ef7", "#5ba4f5", "#f093b0", "#f5c842", "#5cd97a", "#e4703a"];
  const particles = Array.from({ length: 120 }, () => ({
    x: Math.random() * canvas.width,
    y: -10,
    r: Math.random() * 6 + 3,
    color: colors[Math.floor(Math.random() * colors.length)],
    vx: (Math.random() - 0.5) * 3,
    vy: Math.random() * 4 + 2,
    opacity: 1,
    rotation: Math.random() * 360,
    rotationSpeed: (Math.random() - 0.5) * 8
  }));

  let frame = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r);
      ctx.restore();
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.rotationSpeed;
      p.opacity -= 0.012;
    });
    frame++;
    if (frame < 160) requestAnimationFrame(draw);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  draw();
}

/* ============================================================
   HERO MOUSE PARALLAX
   ============================================================ */
document.querySelector(".hero").addEventListener("mousemove", (e) => {
  const { clientX, clientY } = e;
  const { innerWidth, innerHeight } = window;
  const x = (clientX / innerWidth - 0.5) * 20;
  const y = (clientY / innerHeight - 0.5) * 20;
  document.querySelectorAll(".shape").forEach((shape, i) => {
    const factor = (i + 1) * 0.4;
    shape.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
  });
  document.querySelector(".photo-card").style.transform =
    `translateY(-16px) rotateX(${y * 0.3}deg) rotateY(${x * 0.3}deg)`;
});

/* ============================================================
   LAZY LOADING (dummy — using IntersectionObserver)
   ============================================================ */
// All images/emojis load on reveal, handled by revealObserver

/* ============================================================
   INIT ALL
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  renderPortfolio();
  renderBlog();
  renderAchievements();
  renderGallery();
  renderTestimonials();
  setFooterQuote();
  initReveal();
  initCounters();
});