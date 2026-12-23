// ====== Yahan badlav karo ======
const NAME = "Ishu";
const PASSCODE = "1806"; // secret code (4 ya zyada digits)
const HINT = "Hint: AFTER 116 DAYS MEET (DDMM) 💭";

// 🎵 GAANE (music/ folder)
const SONG = "music/chahat.mp3"; // MAIN gaana: unlock ke baad, cake, balloons, photo gallery, letter
const SCENE_SONGS = {
  // sirf in pages par alag gaana chalega
  poem1: "music/tumme ye mehrabaa.mp3", // Poem 1 page
  poem2: "music/tumhara chehra chaand sa hai.mp3", // Poem 2 page
  final: "music/din bhar baaate.mp3", // Last surprise page
  env: "music/kisi jma me bhi o lafj hi nhi.mp3",   // Envelope / letter page
};
// Abhi use nahi hue (chaho toh upar badal lo): "aaine me khud ko dkeho jra.mp3", "din bhar baaate.mp3",
// "kisi jma me bhi o lafj hi nhi.mp3", "uski aankhen bahut pyaari.mp3"

// 🖼️ PHOTOS (images/ folder) - gallery ki 12 photos: [photo, caption]
const GALLERY = [
  ["images/photo12.jpeg", "Humari pehli diwali"],
  ["images/photo8.jpeg", "Woh pyaari muskaan"],
  ["images/photo13.jpeg", "Hamesha saath"],
  ["images/photo3.jpeg", "Pagal wali masti"],
  ["images/photo20.jpeg", "Woh yaadgaar din"],
  ["images/photo18.jpeg", "Sabse khoobsurat pal"],
  ["images/photo11.jpeg", "Chai aur baatein"],
  ["images/photo19.jpeg", "Tumhari hansi"],
  ["images/photo5.jpeg", "Ek khaas shaam"],
  ["images/photo9.jpeg", "Jahan bhi tum"],
  ["images/photo4.jpeg", "Meri favourite photo"],
  ["images/photo17.jpeg", "Aur yaadein baaki hain"],
  
];
const PHOTOS = GALLERY.map((g, i) => [g[0], g[1], [-4, 3, -2, 4][i % 4]]);
// Poem 1, Poem 2 aur Last page ki photo
const POEM_PICS = {
  poem1: "images/photo8.jpeg",
  poem2: "images/photo11.jpeg",
  final: "images/photo15.jpeg",
};
const QUOTES = [
  // balloons ke love quotes
  "Tum meri sabse pyaari aadat ho, jise main kabhi chhodna nahi chahunga.",
  "Kuch log zindagi mein aate nahi, zindagi ban jaate hain.",
  "Teri ek muskaan par main saari duniya haar jaun.",
  "Chaand ko kya pata, tu usse zyada roshan hai.",
  "Chaand sharmayega chandi raat me,\n yu na julfo ko apni svara kro..."
];
const LETTER =
  "Dear " +
  NAME +
  ",\n\n Tumhari ek muskaan se din ban jaata hai, aur tumhari baaton se dil halka ho jaata hai. Tum jaisa insaan milna kisi gift se kam nahi.\n\nBhagwan kare tumhari zindagi hamesha khushiyon,\nhasi aur naye sapno se bhari rahe. Har din ek nayi shuruat aur har pal ek yaadgar kahani bane.\nTumhari pyari muskaan kabhi kam na ho, aur jo bhi tum chaho,\nwoh bina kisi rukawat ke tumhe mile. Bohot saara pyaar aur best wishes—enjoy\nyour special day to the fullest!. Hamesha aise hi hasti raho, chamakti raho.\n\nHappy Birthday! 🎂💖";
// ================================

const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
$$(".nm").forEach((e) => (e.textContent = NAME));
document.title = "Happy Birthday, " + NAME + " 💖";
for (let i = 0; i < 70; i++) {
  const s = document.createElement("i");
  s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;animation-delay:${Math.random() * 4}s;width:${1 + Math.random() * 2}px;height:${1 + Math.random() * 2}px`;
  $("#stars").appendChild(s);
}

/* ---------- scenes ---------- */
function restart(sel) {
  const e = $(sel);
  e.style.animation = "none";
  void e.offsetWidth;
  e.style.animation = "";
}
function go(id) {
  curScene = id;
  $$(".scene").forEach((s) => s.classList.toggle("show", s.id === "s-" + id));
  document.body.classList.toggle("light", id === "intro");
  if (id === "intro") {
    startTree();
    restart("#s-intro .txt");
    restart("#s-intro .btn");
  }
  if (id === "final") burst(innerWidth / 2, innerHeight / 2, 40);
  playSong(songFor(id));
}
$$("[data-go]").forEach((b) => (b.onclick = () => go(b.dataset.go)));
function burst(x, y, n) {
  for (let i = 0; i < n; i++) {
    const h = document.createElement("div");
    h.className = "fl";
    h.textContent = ["💖", "💗", "🌸", "✨", "💕"][i % 5];
    h.style.left = x + (Math.random() - 0.5) * 60 + "px";
    h.style.top = y + "px";
    h.style.setProperty("--dx", (Math.random() - 0.5) * 240 + "px");
    h.style.fontSize = 14 + Math.random() * 18 + "px";
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 2500);
  }
}

/* ---------- cake ---------- */
$("#cake").onclick = () => {
  const c = $("#cake");
  if (c.classList.contains("out")) return;
  c.classList.add("out");
  $("#cakemsg").textContent = "Happy Birthday, " + NAME + "! Wish maang li? 💫";
  $("#cakeNext").classList.remove("hide");
  const r = c.getBoundingClientRect();
  burst(r.left + r.width / 2, r.top, 18);
};

/* ---------- balloons ---------- */
function showCloud(q) {
  const c = $("#cloud");
  $("#cloudtxt").textContent = "“" + q + "”";
  c.classList.remove("pop");
  void c.offsetWidth;
  c.classList.add("pop");
}
let popped = 0;
["#ff6b95", "#ffc857", "#7ad7f0", "#a78bfa", "#ff9a6b"].forEach((col, i) => {
  const b = document.createElement("div");
  b.className = "bl";
  b.style.cssText = `left:${6 + i * 19}%;top:${(i % 2) * 40}px;background:radial-gradient(circle at 30% 30%,#fff9,${col});animation-delay:${i * 0.4}s`;
  b.onclick = () => {
    if (b.classList.contains("pop")) return;
    b.classList.add("pop");
    const r = b.getBoundingClientRect();
    burst(r.left + 28, r.top + 30, 8);
    showCloud(QUOTES[i]);
    if (++popped === 5) $("#balNext").classList.remove("hide");
  };
  $("#balloons").appendChild(b);
});

/* ---------- photos (image path, warna tap-to-upload) ---------- */
function frame(src, cap, rot) {
  const f = document.createElement("figure");
  f.className = "pol";
  f.style.setProperty("--r", rot + "deg");
  f.innerHTML =
    '<label class="pic"><span>🖼️</span><small>Photo lagao</small><input type="file" accept="image/*" hidden></label><figcaption></figcaption>';
  f.querySelector("figcaption").textContent = cap;
  const box = f.querySelector(".pic");
  const put = (u) => {
    box.querySelectorAll("img").forEach((i) => i.remove());
    const im = new Image();
    im.alt = cap;
    im.src = u;
    box.appendChild(im);
    box.classList.add("filled");
  };
  const base = src.replace(/\.[^.]+$/, ""),
    exts = ["jpeg", "jpg", "png", "webp", "JPEG", "JPG", "PNG"];
  (function tryNext(i) {
    if (i >= exts.length) return;
    const url = encodeURI(base + "." + exts[i]),
      t = new Image();
    t.onload = () => put(url);
    t.onerror = () => tryNext(i + 1);
    t.src = url;
  })(0);
  f.querySelector("input").onchange = (e) => {
    const fl = e.target.files[0];
    if (!fl) return;
    const r = new FileReader();
    r.onload = () => put(r.result);
    r.readAsDataURL(fl);
  };
  return f;
}
PHOTOS.forEach((p) => $("#gallery").appendChild(frame(...p)));
const ROT = { poem1: -3, poem2: 3, final: -2 };
$$(".pw").forEach((w) => {
  const k = w.dataset.pic;
  w.appendChild(frame(POEM_PICS[k], "For you 💖", ROT[k]));
});

/* ---------- envelope + typed letter ---------- */
$("#env").onclick = () => {
  const env = $("#env");
  if (env.classList.contains("open")) return;
  env.classList.add("open");
  $("#envsub").textContent = "";
  setTimeout(() => {
    const L = $("#letter");
    L.hidden = false;
    L.textContent = "";
    let i = 0;
    const t = setInterval(() => {
      L.textContent += LETTER[i++];
      if (i >= LETTER.length) {
        clearInterval(t);
        $("#letNext").classList.remove("hide");
      }
    }, 45);
  }, 700);
};

/* ---------- music: ek hi player, page ke hisaab se gaana badalta hai ---------- */
const aud = new Audio();
aud.loop = true;
const seq = [
  261.6, 329.6, 392, 523.3, 392, 329.6, 220, 261.6, 329.6, 440, 329.6, 261.6,
  174.6, 220, 261.6, 349.2, 261.6, 220, 196, 246.9, 293.7, 392, 293.7, 246.9,
];
let ctx,
  timer,
  step = 0,
  on = false,
  curSrc = "",
  curScene = "lock";
const pos = {};
function note(f) {
  const t = ctx.currentTime,
    o = ctx.createOscillator(),
    g = ctx.createGain();
  o.type = "triangle";
  o.frequency.value = f;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(0.11, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.001, t + 1.4);
  o.connect(g);
  g.connect(ctx.destination);
  o.start(t);
  o.stop(t + 1.5);
}
function synthOn() {
  // gaana file na mile toh soft dhun
  if (!on) return;
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    ctx.resume();
    clearInterval(timer);
    timer = setInterval(() => {
      note(seq[step++ % seq.length]);
      if (step % 3 === 0) note(seq[step % seq.length] / 2);
    }, 420);
  } catch (e) {}
}
aud.onplaying = () => clearInterval(timer);
const fallback = (e) => {
  if (!e || e.name !== "AbortError") synthOn();
};
const songFor = (id) => SCENE_SONGS[id] || SONG;
function playSong(src) {
  if (!on) return;
  if (src === curSrc) {
    if (aud.paused) aud.play().catch(fallback);
    return;
  }
  if (curSrc) pos[curSrc] = aud.currentTime; // purane gaane ki jagah yaad rakho
  curSrc = src;
  aud.src = encodeURI(src);
  aud.addEventListener(
    "loadedmetadata",
    () => {
      if (pos[src] && pos[src] < aud.duration - 1) aud.currentTime = pos[src];
    },
    { once: true },
  );
  aud.play().catch(fallback);
}
function startMusic() {
  if (on) return;
  on = true;
  $("#mbtn").classList.add("on");
  playSong(songFor(curScene));
}
function stopMusic() {
  on = false;
  aud.pause();
  clearInterval(timer);
  $("#mbtn").classList.remove("on");
}
$("#mbtn").onclick = () => (on ? stopMusic() : startMusic());

/* ---------- passcode lock ---------- */
(function () {
  let code = "";
  const dots = $("#dots"),
    msg = $("#lockmsg"),
    pad = $("#pad");
  $("#lockhint").textContent = HINT;
  for (let i = 0; i < PASSCODE.length; i++)
    dots.appendChild(document.createElement("i"));
  const paint = () =>
    [...dots.children].forEach((d, i) =>
      d.classList.toggle("f", i < code.length),
    );
  function press(k) {
    if (
      !$("#s-lock").classList.contains("show") ||
      dots.classList.contains("ok")
    )
      return;
    if (k === "C") code = "";
    else if (k === "⌫") code = code.slice(0, -1);
    else if (code.length < PASSCODE.length) code += k;
    msg.textContent = "";
    paint();
    if (code.length === PASSCODE.length) {
      if (code === PASSCODE) {
        dots.classList.add("ok");
        msg.textContent = "Unlocked 💖";
        startMusic();
        setTimeout(() => {
          go("intro");
        }, 900);
      } else {
        dots.classList.add("shake");
        msg.textContent = "Galat code, phir try karo 🙈";
        setTimeout(() => {
          dots.classList.remove("shake");
          code = "";
          paint();
        }, 450);
      }
    }
  }
  ["1", "2", "3", "4", "5", "6", "7", "8", "9", "C", "0", "⌫"].forEach((k) => {
    const b = document.createElement("button");
    b.textContent = k;
    b.onclick = () => press(k);
    pad.appendChild(b);
  });
  addEventListener("keydown", (e) => {
    if (/^\d$/.test(e.key)) press(e.key);
    else if (e.key === "Backspace") press("⌫");
  });
})();

/* ---------- intro: growing heart tree ---------- */
let treeRaf, t0;
function startTree() {
  t0 = performance.now();
  cancelAnimationFrame(treeRaf);
  drawTree();
}
function drawTree() {
  const c = $("#tree"),
    x = c.getContext("2d"),
    d = devicePixelRatio || 1;
  const W = c.clientWidth,
    H = c.clientHeight;
  c.width = W * d;
  c.height = H * d;
  x.setTransform(d, 0, 0, d, 0, 0);
  const br = [],
    L = H * 0.17;
  (function grow(x1, y1, a, l, w, dep) {
    if (dep > 6) return;
    const x2 = x1 + Math.cos(a) * l,
      y2 = y1 + Math.sin(a) * l;
    br.push({ x1, y1, x2, y2, w, dep });
    grow(x2, y2, a - 0.36 - Math.random() * 0.2, l * 0.76, w * 0.68, dep + 1);
    grow(x2, y2, a + 0.36 + Math.random() * 0.2, l * 0.76, w * 0.68, dep + 1);
  })(W / 2, H * 0.97, -Math.PI / 2, L, 9, 0);
  const k = Math.min((W * 0.85) / 34, (H * 0.5) / 30),
    cx = W / 2,
    cy = H * 0.36,
    cols = ["#ff6b95", "#ff8fb0", "#e0426f", "#ffb3c8", "#f43f7a"],
    hs = [];
  for (let i = 0; i < 170; i++) {
    const a = Math.random() * 6.283,
      f = Math.sqrt(Math.random()) * 0.95;
    hs.push({
      x: cx + 16 * Math.pow(Math.sin(a), 3) * k * f,
      y:
        cy -
        (13 * Math.cos(a) -
          5 * Math.cos(2 * a) -
          2 * Math.cos(3 * a) -
          Math.cos(4 * a)) *
          k *
          f,
      s: k * (0.7 + Math.random() * 0.8),
      c: cols[i % 5],
      at: 2000 + i * 6,
    });
  }
  const fall = [];
  const heart = (px, py, s) => {
    x.beginPath();
    x.moveTo(px, py + s * 0.3);
    x.bezierCurveTo(
      px - s,
      py - s * 0.5,
      px - s * 0.6,
      py - s * 1.1,
      px,
      py - s * 0.5,
    );
    x.bezierCurveTo(
      px + s * 0.6,
      py - s * 1.1,
      px + s,
      py - s * 0.5,
      px,
      py + s * 0.3,
    );
    x.fill();
  };
  let lastF = 0;
  (function loop(now) {
    if (!$("#s-intro").classList.contains("show")) return;
    const t = now - t0;
    x.clearRect(0, 0, W, H);
    x.lineCap = "round";
    x.strokeStyle = "#6b3a2e";
    br.forEach((b) => {
      const p = Math.max(0, Math.min(1, (t - b.dep * 300) / 300));
      if (!p) return;
      x.lineWidth = Math.max(1, b.w);
      x.beginPath();
      x.moveTo(b.x1, b.y1);
      x.lineTo(b.x1 + (b.x2 - b.x1) * p, b.y1 + (b.y2 - b.y1) * p);
      x.stroke();
    });
    hs.forEach((h) => {
      const p = Math.min(1, (t - h.at) / 300);
      if (p <= 0) return;
      x.fillStyle = h.c;
      heart(h.x, h.y, h.s * p);
    });
    if (t > 3500 && now - lastF > 450) {
      lastF = now;
      const h = hs[(Math.random() * hs.length) | 0];
      fall.push({
        x: h.x,
        y: h.y,
        s: h.s * 0.8,
        c: h.c,
        ph: Math.random() * 6,
      });
    }
    for (let i = fall.length - 1; i >= 0; i--) {
      const f = fall[i];
      f.y += 0.9;
      f.x += Math.sin(f.y / 18 + f.ph) * 0.6;
      x.fillStyle = f.c;
      heart(f.x, f.y, f.s);
      if (f.y > H) fall.splice(i, 1);
    }
    treeRaf = requestAnimationFrame(loop);
  })(performance.now());
}
startTree();
