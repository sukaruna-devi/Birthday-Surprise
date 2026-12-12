/* =====================================================
   ✏️ EDIT HERE — everything personal lives in CONFIG
   ===================================================== */
const CONFIG = {
  friendName: "Birthday Girl",   // her name or nickname
  yourName: "Your Friend",       // your name (used in sign-offs)

  // 🔐 Accepted answers for the password. Add every format she might type.
  // Spaces, dots, dashes and slashes are ignored, so "05/03/2000" matches "05-03-2000".
  passwords: ["08122005", "08/12/2005", "08-12-2005", "08DEC2005"],  // <-- CHANGE THESE
  wrongMessages: [
    "Hmm, that's not it. Try again! 🙈",
    "So close... or not! One more go 😄",
    "Really? Your own birthday? 😜",
  ],

  greeting: "Hey, Birthday Girl! 🎀",
  subtitle: "Someone has prepared a little surprise just for you...",
  insideTitle: "Welcome in, birthday Girl ✨",
  intro: "This little corner of the internet is all yours. I put it together because you're one of my favourite people, and a friend like you deserves more than just a text on your birthday.",

  // 📸 Photos: files live in /photos. Replace the files (same names) or change the paths.
  photos: [
    { src: "photos/photo01.jpg", caption: "Sunshine yellow and a smile that has not changed one bit" },
    { src: "photos/photo02.jpg", caption: "Already the one who starts the party (drums not included)" },
    { src: "photos/photo03.jpg", caption: "Flowers, a long braid and full queen energy 👑" },
    { src: "photos/photo04.jpg", caption: "Checking herself out in the mirror, as one should" },
    { src: "photos/photo05.jpg", caption: "That look says: yes, I know I'm adorable" },
    { src: "photos/photo06.jpg", caption: "Little mint-green dress, big curious eyes" },
    { src: "photos/photo07.jpg", caption: "Giggles first, questions later" },
    { src: "photos/photo08.jpg", caption: "Holding roses like she already owns the garden" },
    { src: "photos/photo09.jpg", caption: "Cheeky tongue-out and a drum for company 🥁" },
    { src: "photos/photo10.jpg", caption: "Twirling in sparkle, dolls watching in awe" },
    { src: "photos/photo11.jpg", caption: "The original 'who, me?' face" },
    { src: "photos/photo01.jpg", caption: "The smile always wanted to see in your face" },
  ],

  // 💌 Message sections. "text" = paragraphs, "list" = bullet points.
  sections: [
    { title: "Why You're Special", text: [
      "Some people walk into your life and it just gets lighter. That's you. You make ordinary days feel like they have a little extra colour in them.",
      "You listen properly, you laugh at the right moments, and somehow you always know when to say nothing at all. That's rarer than you think."],},
    { title: "Some Beautiful Memories", list: [
      "The random latenight conversations during pre board exam that went on for way too long (worth it)",
      "The times we laughed until we couldn't explain what was funny",
      "I made a mistake that made you to cry on your Birthday",
      "The other side of you always ready to roast(IYKYK)",
    "Remember the meaning this heart colour 🖤 🤍"]},
    { title: "Things I Appreciate About You", list: [
      "Your kindness, which never needs an audience",
      "Your honesty, delivered gently",
      "The way you celebrate other people's wins like they're yours",
      "How you make me feel like I can be completely myself"] },
    { title: "A Birthday Message Just for You", text: [
      "Happy Birthday Sukaruna! I hope this year is gentle with you and generous too. I hope you get the good news, the long laughs, the quiet mornings and every little thing you've been quietly wishing for.",
      "Thank you for being my friend. I'm so glad I get to know you.",
      "— Harish"] },
  ],

  wishText: "Happy Birthday!",
  finalMessage: "Friends like you are the kind you thank the universe for. Today is all about you, and I'm cheering the loudest.",
  secretMessage: "💖Psst... you’re not just a friend, you’re my person. Whatever this year brings, I’ll be right here—probably laughing with you. No matter how life changes, good or bad, I’m always staying connected with you, and you’ll always be my favourite girl. 🤍",
};

/* =====================================================
   Below: behaviour. Safe to leave as is.
   ===================================================== */
const $ = (s) => document.querySelector(s);
const fx = $("#fx");

// Fill text from CONFIG
document.querySelectorAll("[data-text]").forEach((el) => (el.textContent = CONFIG[el.dataset.text]));

// Floating hearts, sparkles, flowers
const ICONS = ["🌸", "💗", "✨", "🌷", "⭐", "🎀", "💜"];
function spawn(icon, x, size, dur) {
  const s = document.createElement("span");
  s.textContent = icon;
  s.style.cssText = `left:${x}vw;font-size:${size}px;animation-duration:${dur}s`;
  fx.appendChild(s);
  setTimeout(() => s.remove(), dur * 1000);
}
setInterval(() => spawn(ICONS[Math.random() * ICONS.length | 0], Math.random() * 100, 14 + Math.random() * 18, 9 + Math.random() * 6), 900);

// Confetti burst
function confetti(n = 60) {
  const colors = ["#f9d5dd", "#d9ccf0", "#e3a79f", "#fff1c9", "#c98a82"];
  for (let i = 0; i < n; i++) {
    const c = document.createElement("span");
    const x = 50 + (Math.random() - .5) * 60;
    c.style.cssText = `left:${x}vw;top:-10px;bottom:auto;width:9px;height:14px;background:${colors[i % 5]};border-radius:2px;animation:fall ${2 + Math.random() * 2}s ease-in forwards`;
    fx.appendChild(c);
    setTimeout(() => c.remove(), 4200);
  }
}
document.head.insertAdjacentHTML("beforeend", "<style>@keyframes fall{to{transform:translateY(105vh) rotate(540deg);opacity:.9}}</style>");

// Page navigation
function show(id) {
  document.querySelectorAll(".page").forEach((p) => p.classList.remove("active"));
  $("#" + id).classList.add("active");
  window.scrollTo(0, 0);
}
$("#nextBtn").onclick = () => { confetti(30); show("gate"); setTimeout(() => $("#pw").focus(), 300); };
$("#backBtn").onclick = () => show("welcome");

// Password check (format-tolerant)
const norm = (v) => v.toLowerCase().replace(/[\s.\-\/,]/g, "");
let tries = 0;
function unlock() {
  const ok = CONFIG.passwords.some((p) => norm(p) === norm($("#pw").value));
  if (ok) {
    $("#pwMsg").textContent = "Unlocked! 🎉";
    confetti(80);
    setTimeout(() => { show("inside"); initReveal(); }, 700);
  } else {
    $("#pwMsg").textContent = CONFIG.wrongMessages[tries++ % CONFIG.wrongMessages.length];
    const c = $("#gateCard");
    c.classList.remove("shake"); void c.offsetWidth; c.classList.add("shake");
  }
}
$("#unlockBtn").onclick = unlock;
$("#pw").addEventListener("keydown", (e) => e.key === "Enter" && unlock());

// Build gallery (lazy-loaded images)
CONFIG.photos.forEach((p, i) => {
  const f = document.createElement("figure");
  f.className = "polaroid reveal";
  f.tabIndex = 0;
  f.style.setProperty("--r", ((i % 2 ? 1 : -1) * (1 + (i * 37 % 30) / 10)) + "deg");
  f.innerHTML = `<img loading="lazy" decoding="async" alt=""><figcaption></figcaption>`;
  f.querySelector("img").src = p.src;
  f.querySelector("img").alt = p.caption;
  f.querySelector("figcaption").textContent = p.caption;
  f.onclick = () => f.classList.toggle("up");
  $("#grid").appendChild(f);
});

// Build message sections
CONFIG.sections.forEach((s) => {
  const sec = document.createElement("section");
  const card = document.createElement("div");
  card.className = "msgcard reveal";
  const h = document.createElement("h2");
  h.textContent = s.title;
  card.appendChild(h);
  if (s.text) s.text.forEach((t) => { const p = document.createElement("p"); p.textContent = t; card.appendChild(p); });
  if (s.list) { const ul = document.createElement("ul"); s.list.forEach((t) => { const li = document.createElement("li"); li.textContent = t; ul.appendChild(li); }); card.appendChild(ul); }
  sec.appendChild(card);
  $("#sections").appendChild(sec);
});

// Scroll-reveal
function initReveal() {
  const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), { threshold: .15 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
}

// Animated wish, letter by letter
[...CONFIG.wishText].forEach((ch, i) => {
  const s = document.createElement("span");
  s.textContent = ch === " " ? "\u00a0" : ch;
  s.style.animationDelay = i * 0.08 + "s";
  $("#wish").appendChild(s);
});

// Final surprise
$("#lastBtn").onclick = () => {
  $("#secret").classList.add("open");
  confetti(100);
  $("#lastBtn").disabled = true;
  $("#secret").scrollIntoView({ behavior: "smooth", block: "center" });
};
