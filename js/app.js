// ====== CONFIG ======
const PASSWORD = "04112024";

// 10 photos
const photos = Array.from({ length: 10 }, (_, i) => ({
  src: `assets/photos/${i + 1}.jpg`,
  title: "ma gurl",
  caption: "💖",
}));

// romantic letter
const letter = [
  "Happy birthday adekk sayanggg💖 Today is your day, and I wish I could be right next to you—hugging you, looking at you, and telling you how proud I am of you. Hari ini adalah hari yang spesial banget, karena hari ini dunia pernah “dipercantik” dengan hadirnya adek. Dan mamas bersyukur banget, karena mamas termasuk orang yang beruntung bisa kenal adek… bahkan bisa punya adek di hidup mamas.",
  "mamas cuma mau bilang makasih ya sayanggg, udah jadi seseorang yang selalu bikin hari-hari mamas terasa lebih ringan. kadang cuma dari chat adek, dari suara adek, atau dari cara adek cerita hal-hal kecil, itu aja udah cukup bikin mamas ngerasa bahagia. even from far away, Im still here. loving you. missing you. choosing you—every single day.",
  "di ulang tahun adek ini, mamas berharap adek selalu sehat, selalu dikelilingi hal-hal baik, dan dimudahkan semua urusan hidupnya. mamass juga berharap adek selalu punya alasan untuk tersenyum, walaupun nanti ada hari yang berat. kaloo suatu saat adek ngerasa capek, ngerasa sendiri, atau ngerasa dunia lagi gak ramah… inget ya sayanggg, adek punya mamas. Mamas ada buat adek. Selalu",
  "mamas gak janji hidup kita bakal selalu gampang, tapi mamas janji… mamas bakal selalu berusaha jadi tempat pulang adek yang paling nyaman. I’m proud of you. adekk kuat, adekk itu udah hebat, adekk cantik… bukan cuma dari luar, tapi dari hati adekk. please never doubt how special you are.",
  "suatu hari nanti, jarak ini cuma jadi cerita yang kita ceritain sambil ketawa. Tapi untuk sekarang, izinkan mamass mencintai lewat cara yang mamas bisa: lewat perhatian kecil, lewat doa, dan lewat rindu yang gak pernah habis.",
];

const badges = [
  { id: "badge_story", title: "Story Explorer", desc: "Visited Home 💫" },
  { id: "badge_gallery", title: "Memory Keeper", desc: "Opened Gallery 📸" },
  { id: "badge_letter", title: "Heart Reader", desc: "Read the letter 💌" },
  { id: "badge_quiz", title: "LDR Champion", desc: "Finished the quiz 🎮" },
];

const quiz = [
  { q: "Tanggal spesial kita yang jadi password itu…?😏", options: ["04112024","04122024","04112023","05112024"], answer: 0 },
  { q: "Kamu itu kalau lagi kangen paling sering…", options: ["Diam-diam","Bilang langsung","Ngambek lucu","Semua benar 😭"], answer: 3 },
  { q: "Kalau kita ketemu nanti, aku pengen…", options: ["Hug you","Makan bareng","Foto bareng","Semua!!"], answer: 3 },
  { q: "What is my favorite thing about you?", options: ["Your smile","Your voice","Your heart","All of you"], answer: 3 },
  { q: "Onya itu…", options: ["Lucu","Manis","Cantik","Semua benar 😌"], answer: 3 },
];

// ====== COMMON HELPERS ======
function isUnlocked() {
  return localStorage.getItem("unlocked") === "true";
}
function requireUnlock() {
  const page = document.body.dataset.page;
  if (page !== "index" && !isUnlocked()) {
    window.location.href = "index.html";
  }
}
function setActiveNav() {
  const page = document.body.dataset.page;
  document.querySelectorAll(".nav a").forEach(a => {
    if (a.dataset.page === page) a.classList.add("active");
  });
}
function getBadgeList() {
  const raw = localStorage.getItem("badges");
  return raw ? JSON.parse(raw) : [];
}
function setBadge(id) {
  const raw = localStorage.getItem("badges");
  const list = raw ? JSON.parse(raw) : [];
  if (!list.includes(id)) list.push(id);
  localStorage.setItem("badges", JSON.stringify(list));
}

// ====== INDEX (PASSWORD) ======
function initIndex() {
  const unlockBtn = document.getElementById("unlockBtn");
  const pw = document.getElementById("pw");
  const err = document.getElementById("err");

  if (isUnlocked()) window.location.href = "home.html";

  function unlock() {
    if (pw.value === PASSWORD) {
      localStorage.setItem("unlocked", "true");
      setBadge("badge_story"); // set initial
      window.location.href = "home.html";
    } else {
      err.textContent = "Passwordnya salah 😭 coba ingat tanggal spesial kita!";
    }
  }

  unlockBtn.addEventListener("click", unlock);
  pw.addEventListener("keydown", (e) => { if (e.key === "Enter") unlock(); });
}

// ====== HOME ======
function initHome() {
  setBadge("badge_story");
}

// ====== GALLERY ======
function initGallery() {
  setBadge("badge_gallery");

  const photoGrid = document.getElementById("photoGrid");
  const videoGrid = document.getElementById("videoGrid");

  photos.forEach((p) => {
    const div = document.createElement("div");
    div.className = "item";
    div.innerHTML = `
      <img src="${p.src}" alt="${p.title}">
      <h4>${p.title}</h4>
      <p class="muted">${p.caption}</p>
    `;
    div.addEventListener("click", () => openModal("photo", p));
    photoGrid.appendChild(div);
  });

  videos.forEach((v) => {
    const div = document.createElement("div");
    div.className = "item";
    div.innerHTML = `
      <video src="${v.src}" muted></video>
      <h4>${v.title}</h4>
      <p class="muted">${v.caption}</p>
    `;
    div.addEventListener("click", () => openModal("video", v));
    videoGrid.appendChild(div);
  });
}

// ====== MODAL (GALLERY) ======
function openModal(type, data) {
  const modal = document.getElementById("modal");
  const modalTitle = document.getElementById("modalTitle");
  const modalCaption = document.getElementById("modalCaption");
  const modalContent = document.getElementById("modalContent");

  modalTitle.textContent = data.title;
  modalCaption.textContent = data.caption;
  modalContent.innerHTML = "";

  if (type === "photo") {
    const img = document.createElement("img");
    img.src = data.src;
    modalContent.appendChild(img);
  } else {
    const video = document.createElement("video");
    video.src = data.src;
    video.controls = true;
    modalContent.appendChild(video);
  }

  modal.classList.remove("hidden");
}
function closeModal() {
  document.getElementById("modal")?.classList.add("hidden");
}
function initModal() {
  const closeBtn = document.getElementById("closeModal");
  const modal = document.getElementById("modal");
  if (!modal) return;

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
}

// ====== LETTER ======
let letterIndex = 0;
function initLetter() {
  setBadge("badge_letter");

  const typing = document.getElementById("typing");
  const prevBtn = document.getElementById("prev");
  const nextBtn = document.getElementById("next");
  const pageNum = document.getElementById("pageNum");
  const closing = document.getElementById("closing");

  function typeText(text) {
    typing.textContent = "";
    closing.classList.add("hidden");
    let i = 0;
    const timer = setInterval(() => {
      typing.textContent += text.charAt(i);
      i++;
      if (i >= text.length) {
        clearInterval(timer);
        if (letterIndex === letter.length - 1) closing.classList.remove("hidden");
      }
    }, 14);
  }

  function updateLetter() {
    pageNum.textContent = `${letterIndex + 1} / ${letter.length}`;
    typeText(letter[letterIndex]);
  }

  prevBtn.addEventListener("click", () => {
    letterIndex = Math.max(0, letterIndex - 1);
    updateLetter();
  });

  nextBtn.addEventListener("click", () => {
    letterIndex = Math.min(letter.length - 1, letterIndex + 1);
    updateLetter();
  });

  updateLetter();
}

// ====== QUIZ ======
let quizStep = 0;
let score = 0;
function initGame() {
  const quizBox = document.getElementById("quizBox");

  function renderQuiz() {
    quizBox.innerHTML = "";

    if (quizStep >= quiz.length) {
      quizBox.innerHTML = `
        <div class="card">
          <h3 style="color:#ff4fa3;margin:0;">You did it! 🎉</h3>
          <p>Score kamu: <b>${score}</b> / ${quiz.length}</p>
          <div class="closing">
            <b>🏆 Badge Unlocked: LDR Champion</b>
            <p class="muted">Because you’re my strongest & cutest person 💖</p>
          </div>
          <div class="btn-group">
            <a href="badges.html" style="text-decoration:none;">
              <button class="pink">See Badges 💖</button>
            </a>
          </div>
        </div>
      `;
      setBadge("badge_quiz");
      return;
    }

    const current = quiz[quizStep];
    const wrapper = document.createElement("div");
    wrapper.className = "card";
    wrapper.innerHTML = `
      <p class="muted">Question ${quizStep + 1} / ${quiz.length}</p>
      <h3 style="color:#ff4fa3;margin-top:6px;">${current.q}</h3>
      <div id="opts" class="btn-group" style="margin-top:14px;"></div>
    `;

    const opts = wrapper.querySelector("#opts");
    current.options.forEach((opt, idx) => {
      const b = document.createElement("button");
      b.className = "white";
      b.style.textAlign = "left";
      b.textContent = opt;
      b.addEventListener("click", () => {
        if (idx === current.answer) score++;
        quizStep++;
        renderQuiz();
      });
      opts.appendChild(b);
    });

    quizBox.appendChild(wrapper);
  }

  renderQuiz();
}

// ====== BADGES ======
function initBadges() {
  const badgeGrid = document.getElementById("badgeGrid");
  const bar = document.getElementById("bar");
  const progressText = document.getElementById("progressText");

  const owned = getBadgeList();
  const progress = Math.round((owned.length / badges.length) * 100);

  bar.style.width = `${progress}%`;
  progressText.textContent = `${progress}% unlocked (${owned.length}/${badges.length})`;

  badges.forEach(b => {
    const unlocked = owned.includes(b.id);
    const div = document.createElement("div");
    div.className = "item";
    if (!unlocked) div.style.opacity = "0.6";
    div.innerHTML = `
      <h4>${unlocked ? "✅" : "🔒"} ${b.title}</h4>
      <p class="muted">${b.desc}</p>
      <small class="muted">${unlocked ? "Unlocked with love 💖" : "Keep exploring..."}</small>
    `;
    badgeGrid.appendChild(div);
  });
}

// ====== MAIN INIT ======
document.addEventListener("DOMContentLoaded", () => {
  requireUnlock();
  setActiveNav();
  initModal();

  const page = document.body.dataset.page;

  if (page === "index") initIndex();
  if (page === "home") initHome();
  if (page === "gallery") initGallery();
  if (page === "letter") initLetter();
  if (page === "game") initGame();
  if (page === "badges") initBadges();
});
