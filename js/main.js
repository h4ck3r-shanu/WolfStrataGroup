const LOGO_SRC = "newlogo.png";
const WOLF_FRAMES = [
  "frames/ezgif-frame-001.jpg",
  "frames/ezgif-frame-002.jpg",
  "frames/ezgif-frame-003.jpg",
  "frames/ezgif-frame-004.jpg",
  "frames/ezgif-frame-005.jpg",
  "frames/ezgif-frame-006.jpg",
  "frames/ezgif-frame-007.jpg",
  "frames/ezgif-frame-008.jpg",
  "frames/ezgif-frame-009.jpg",
  "frames/ezgif-frame-010.jpg",
  "frames/ezgif-frame-011.jpg",
  "frames/ezgif-frame-012.jpg",
  "frames/ezgif-frame-013.jpg",
  "frames/ezgif-frame-014.jpg",
  "frames/ezgif-frame-015.jpg",
  "frames/ezgif-frame-016.jpg",
  "frames/ezgif-frame-017.jpg",
  "frames/ezgif-frame-018.jpg",
  "frames/ezgif-frame-019.jpg",
  "frames/ezgif-frame-020.jpg",
  "frames/ezgif-frame-021.jpg",
  "frames/ezgif-frame-022.jpg",
  "frames/ezgif-frame-023.jpg",
  "frames/ezgif-frame-024.jpg",
  "frames/ezgif-frame-025.jpg",
  "frames/ezgif-frame-026.jpg",
  "frames/ezgif-frame-027.jpg",
  "frames/ezgif-frame-028.jpg",
  "frames/ezgif-frame-029.jpg",
  "frames/ezgif-frame-030.jpg",
  "frames/ezgif-frame-031.jpg",
  "frames/ezgif-frame-032.jpg",
  "frames/ezgif-frame-033.jpg",
  "frames/ezgif-frame-034.jpg",
  "frames/ezgif-frame-035.jpg",
  "frames/ezgif-frame-036.jpg",
  "frames/ezgif-frame-037.jpg",
  "frames/ezgif-frame-038.jpg",
  "frames/ezgif-frame-039.jpg",
  "frames/ezgif-frame-040.jpg",
  "frames/ezgif-frame-041.jpg",
  "frames/ezgif-frame-042.jpg",
  "frames/ezgif-frame-043.jpg",
  "frames/ezgif-frame-044.jpg",
  "frames/ezgif-frame-045.jpg",
  "frames/ezgif-frame-046.jpg",
  "frames/ezgif-frame-047.jpg",
  "frames/ezgif-frame-048.jpg",
  "frames/ezgif-frame-049.jpg",
  "frames/ezgif-frame-050.jpg",
  "frames/ezgif-frame-051.jpg",
  "frames/ezgif-frame-052.jpg",
  "frames/ezgif-frame-053.jpg",
  "frames/ezgif-frame-054.jpg",
  "frames/ezgif-frame-055.jpg",
  "frames/ezgif-frame-056.jpg",
  "frames/ezgif-frame-057.jpg",
  "frames/ezgif-frame-058.jpg",
  "frames/ezgif-frame-059.jpg",
  "frames/ezgif-frame-060.jpg",
  "frames/ezgif-frame-061.jpg",
  "frames/ezgif-frame-062.jpg",
  "frames/ezgif-frame-063.jpg",
  "frames/ezgif-frame-064.jpg",
  "frames/ezgif-frame-065.jpg",
  "frames/ezgif-frame-066.jpg",
  "frames/ezgif-frame-067.jpg",
  "frames/ezgif-frame-068.jpg",
  "frames/ezgif-frame-069.jpg",
  "frames/ezgif-frame-070.jpg",
  "frames/ezgif-frame-071.jpg",
  "frames/ezgif-frame-072.jpg",
  "frames/ezgif-frame-073.jpg",
  "frames/ezgif-frame-074.jpg",
  "frames/ezgif-frame-075.jpg",
  "frames/ezgif-frame-076.jpg",
  "frames/ezgif-frame-077.jpg",
  "frames/ezgif-frame-078.jpg",
  "frames/ezgif-frame-079.jpg",
  "frames/ezgif-frame-080.jpg",
  "frames/ezgif-frame-081.jpg",
  "frames/ezgif-frame-082.jpg",
  "frames/ezgif-frame-083.jpg",
  "frames/ezgif-frame-084.jpg",
  "frames/ezgif-frame-085.jpg",
  "frames/ezgif-frame-086.jpg",
  "frames/ezgif-frame-087.jpg",
  "frames/ezgif-frame-088.jpg",
  "frames/ezgif-frame-089.jpg",
  "frames/ezgif-frame-090.jpg",
  "frames/ezgif-frame-091.jpg",
  "frames/ezgif-frame-092.jpg",
  "frames/ezgif-frame-093.jpg",
  "frames/ezgif-frame-094.jpg",
  "frames/ezgif-frame-095.jpg",
  "frames/ezgif-frame-096.jpg",
  "frames/ezgif-frame-097.jpg",
  "frames/ezgif-frame-098.jpg",
  "frames/ezgif-frame-099.jpg",
  "frames/ezgif-frame-100.jpg",
  "frames/ezgif-frame-101.jpg",
  "frames/ezgif-frame-102.jpg",
  "frames/ezgif-frame-103.jpg",
  "frames/ezgif-frame-104.jpg",
  "frames/ezgif-frame-105.jpg",
  "frames/ezgif-frame-106.jpg",
  "frames/ezgif-frame-107.jpg",
  "frames/ezgif-frame-108.jpg",
  "frames/ezgif-frame-109.jpg",
  "frames/ezgif-frame-110.jpg",
  "frames/ezgif-frame-111.jpg",
  "frames/ezgif-frame-112.jpg",
  "frames/ezgif-frame-113.jpg",
  "frames/ezgif-frame-114.jpg",
  "frames/ezgif-frame-115.jpg",
  "frames/ezgif-frame-116.jpg",
  "frames/ezgif-frame-117.jpg",
  "frames/ezgif-frame-118.jpg",
  "frames/ezgif-frame-119.jpg",
  "frames/ezgif-frame-120.jpg",
  "frames/ezgif-frame-121.jpg",
  "frames/ezgif-frame-122.jpg",
  "frames/ezgif-frame-123.jpg",
  "frames/ezgif-frame-124.jpg",
  "frames/ezgif-frame-125.jpg",
  "frames/ezgif-frame-126.jpg",
  "frames/ezgif-frame-127.jpg",
  "frames/ezgif-frame-128.jpg",
  "frames/ezgif-frame-129.jpg",
  "frames/ezgif-frame-130.jpg",
  "frames/ezgif-frame-131.jpg",
  "frames/ezgif-frame-132.jpg",
  "frames/ezgif-frame-133.jpg",
  "frames/ezgif-frame-134.jpg",
  "frames/ezgif-frame-135.jpg",
  "frames/ezgif-frame-136.jpg",
  "frames/ezgif-frame-137.jpg",
  "frames/ezgif-frame-138.jpg",
  "frames/ezgif-frame-139.jpg",
  "frames/ezgif-frame-140.jpg",
  "frames/ezgif-frame-141.jpg",
  "frames/ezgif-frame-142.jpg",
  "frames/ezgif-frame-143.jpg",
  "frames/ezgif-frame-144.jpg",
  "frames/ezgif-frame-145.jpg",
  "frames/ezgif-frame-146.jpg",
  "frames/ezgif-frame-147.jpg",
  "frames/ezgif-frame-148.jpg",
  "frames/ezgif-frame-149.jpg",
  "frames/ezgif-frame-150.jpg",
  "frames/ezgif-frame-151.jpg",
  "frames/ezgif-frame-152.jpg",
  "frames/ezgif-frame-153.jpg",
  "frames/ezgif-frame-154.jpg",
  "frames/ezgif-frame-155.jpg",
  "frames/ezgif-frame-156.jpg",
  "frames/ezgif-frame-157.jpg",
  "frames/ezgif-frame-158.jpg",
  "frames/ezgif-frame-159.jpg",
  "frames/ezgif-frame-160.jpg",
  "frames/ezgif-frame-161.jpg",
  "frames/ezgif-frame-162.jpg",
  "frames/ezgif-frame-163.jpg",
  "frames/ezgif-frame-164.jpg",
  "frames/ezgif-frame-165.jpg",
  "frames/ezgif-frame-166.jpg",
  "frames/ezgif-frame-167.jpg",
  "frames/ezgif-frame-168.jpg",
  "frames/ezgif-frame-169.jpg",
  "frames/ezgif-frame-170.jpg",
  "frames/ezgif-frame-171.jpg",
  "frames/ezgif-frame-172.jpg",
  "frames/ezgif-frame-173.jpg",
  "frames/ezgif-frame-174.jpg",
  "frames/ezgif-frame-175.jpg",
  "frames/ezgif-frame-176.jpg",
  "frames/ezgif-frame-177.jpg",
  "frames/ezgif-frame-178.jpg",
  "frames/ezgif-frame-179.jpg",
  "frames/ezgif-frame-180.jpg",
  "frames/ezgif-frame-181.jpg",
  "frames/ezgif-frame-182.jpg",
  "frames/ezgif-frame-183.jpg",
  "frames/ezgif-frame-184.jpg",
  "frames/ezgif-frame-185.jpg",
  "frames/ezgif-frame-186.jpg",
  "frames/ezgif-frame-187.jpg",
  "frames/ezgif-frame-188.jpg",
  "frames/ezgif-frame-189.jpg",
  "frames/ezgif-frame-190.jpg",
  "frames/ezgif-frame-191.jpg",
  "frames/ezgif-frame-192.jpg",
  "frames/ezgif-frame-193.jpg",
  "frames/ezgif-frame-194.jpg",
  "frames/ezgif-frame-195.jpg",
  "frames/ezgif-frame-196.jpg",
  "frames/ezgif-frame-197.jpg",
  "frames/ezgif-frame-198.jpg",
  "frames/ezgif-frame-199.jpg",
  "frames/ezgif-frame-200.jpg",
  "frames/ezgif-frame-201.jpg",
  "frames/ezgif-frame-202.jpg",
  "frames/ezgif-frame-203.jpg",
  "frames/ezgif-frame-204.jpg",
  "frames/ezgif-frame-205.jpg",
  "frames/ezgif-frame-206.jpg",
  "frames/ezgif-frame-207.jpg",
  "frames/ezgif-frame-208.jpg",
  "frames/ezgif-frame-209.jpg",
  "frames/ezgif-frame-210.jpg",
  "frames/ezgif-frame-211.jpg",
  "frames/ezgif-frame-212.jpg",
  "frames/ezgif-frame-213.jpg",
  "frames/ezgif-frame-214.jpg",
  "frames/ezgif-frame-215.jpg",
  "frames/ezgif-frame-216.jpg",
  "frames/ezgif-frame-217.jpg",
  "frames/ezgif-frame-218.jpg",
  "frames/ezgif-frame-219.jpg",
  "frames/ezgif-frame-220.jpg",
  "frames/ezgif-frame-221.jpg",
  "frames/ezgif-frame-222.jpg",
  "frames/ezgif-frame-223.jpg",
  "frames/ezgif-frame-224.jpg",
  "frames/ezgif-frame-225.jpg",
  "frames/ezgif-frame-226.jpg",
  "frames/ezgif-frame-227.jpg",
  "frames/ezgif-frame-228.jpg",
  "frames/ezgif-frame-229.jpg",
  "frames/ezgif-frame-230.jpg",
  "frames/ezgif-frame-231.jpg",
  "frames/ezgif-frame-232.jpg",
  "frames/ezgif-frame-233.jpg",
  "frames/ezgif-frame-234.jpg",
  "frames/ezgif-frame-235.jpg",
  "frames/ezgif-frame-236.jpg",
  "frames/ezgif-frame-237.jpg",
  "frames/ezgif-frame-238.jpg",
  "frames/ezgif-frame-239.jpg",
  "frames/ezgif-frame-240.jpg"
];

// Set logo + about image
const navLogo = document.getElementById("navLogo");
if (navLogo) navLogo.src = LOGO_SRC;

const footerLogo = document.getElementById("footerLogo");
if (footerLogo) footerLogo.src = LOGO_SRC;

const aboutImg = document.getElementById("aboutImg");
if (aboutImg) aboutImg.src = WOLF_FRAMES[195];

// Preload all frames
const imgs = WOLF_FRAMES.map(src => { const i = new Image(); i.src = src; return i; });
const TOTAL = imgs.length; // 60

const PHASES = ["THE ALPHA AWAKENS", "EYES OF DOMINANCE", "THE PULL BACK", "THE PACK STIRS", "THE PACK EMERGES", "STRENGTH IN UNITY"];

// CURSOR
const cur = document.getElementById("cur"), ring = document.getElementById("curRing");
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener("mousemove", e => { mx = e.clientX; my = e.clientY; });
(function ac() {
  rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12;
  if (cur) { cur.style.left = mx + "px"; cur.style.top = my + "px"; }
  if (ring) { ring.style.left = rx + "px"; ring.style.top = ry + "px"; }
  requestAnimationFrame(ac);
})();
document.querySelectorAll("a,button").forEach(el => {
  el.addEventListener("mouseenter", () => { if (ring) { ring.style.transform = "translate(-50%,-50%) scale(2)"; ring.style.borderColor = "rgba(195,125,35,0.7)"; } });
  el.addEventListener("mouseleave", () => { if (ring) { ring.style.transform = "translate(-50%,-50%) scale(1)"; ring.style.borderColor = "rgba(195,125,35,0.38)"; } });
});

// NAV
window.addEventListener("scroll", () => {
  const nav = document.getElementById("nav");
  if (nav) nav.classList.toggle("scrolled", window.scrollY > 50);
});

// FRAME STRIP
const fStrip = document.getElementById("fStrip");
if (fStrip) {
  for (let i = 0; i < TOTAL; i++) { const t = document.createElement("div"); t.className = "ftick"; t.id = "ft" + i; t.style.width = "1.5px"; fStrip.appendChild(t); }
}

// ─── CANVAS ENGINE ────────────────────────────────────────────
const canvas = document.getElementById("wolfCanvas");
const ctx = canvas ? canvas.getContext("2d") : null;
const offscreen = document.createElement("canvas");
const octx = offscreen.getContext("2d");
let curFrame = 0;

function setSize() {
  if (!canvas) return;
  canvas.width = offscreen.width = window.innerWidth;
  canvas.height = offscreen.height = window.innerHeight;
  ctx.imageSmoothingEnabled = octx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = octx.imageSmoothingQuality = "high";
}

function drawCover(c, img) {
  if (!img || !img.complete || !img.naturalWidth) return;
  c.imageSmoothingEnabled = true; c.imageSmoothingQuality = "high";
  const cw = canvas.width, ch = canvas.height;
  const s = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
  c.drawImage(img, (cw - img.naturalWidth * s) / 2, (ch - img.naturalHeight * s) / 2, img.naturalWidth * s, img.naturalHeight * s);
}

function renderBlended(a, b, t) {
  if (!canvas) return;
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  if (t <= 0.001) { drawCover(ctx, imgs[a]); }
  else if (t >= 0.999) { drawCover(ctx, imgs[b]); }
  else {
    drawCover(ctx, imgs[a]);
    octx.clearRect(0, 0, w, h); drawCover(octx, imgs[b]);
    ctx.save(); ctx.globalAlpha = t; ctx.drawImage(offscreen, 0, 0); ctx.restore();
  }
  ctx.fillStyle = "rgba(9,10,13,0.12)"; ctx.fillRect(0, 0, w, h);
}

// ─── INIT (safe: all vars above are declared) ─────────────────
setSize();
window.addEventListener("resize", () => { setSize(); renderBlended(curFrame, Math.min(curFrame + 1, TOTAL - 1), 0); });
function tryFirst() { if (imgs[0] && imgs[0].complete && imgs[0].naturalWidth) renderBlended(0, 1, 0); }
if (imgs[0]) imgs[0].onload = tryFirst; tryFirst();

// SCROLL
let targetP = 0, currentP = 0;
window.addEventListener("scroll", () => {
  const hero = document.getElementById("hero");
  if (hero) {
    const h = hero.offsetHeight - window.innerHeight;
    if (h > 0) targetP = Math.max(0, Math.min(1, window.scrollY / h));
  }
}, { passive: true });

// HUD
function updateHUD(p) {
  const fi = Math.min(Math.floor(p * TOTAL), TOTAL - 1);
  const fNum = document.getElementById("fNum");
  if (fNum) fNum.textContent = String(fi + 1).padStart(3, "0");
  const pLabel = document.getElementById("phaseLabel");
  if (pLabel) pLabel.textContent = PHASES[Math.min(Math.floor(p * 6), 5)];

  for (let i = 0; i < TOTAL; i++) {
    const t = document.getElementById("ft" + i); if (!t) continue;
    t.classList.remove("lit", "prev");
    if (i === fi) t.classList.add("lit"); else if (i < fi) t.classList.add("prev");
  }
  const seg = p * 5;
  for (let i = 0; i < 5; i++) {
    const dot = document.getElementById("pd" + i), line = document.getElementById("pl" + i), ndot = document.getElementById("pd" + (i + 1));
    if (dot) dot.classList.toggle("lit", seg >= i);
    if (ndot) ndot.classList.toggle("lit", seg > i + 1);
    if (line) line.style.height = seg > i + 1 ? "28px" : seg > i ? ((seg - i) * 28) + "px" : "0";
  }
  const pd5 = document.getElementById("pd5");
  if (pd5) pd5.classList.toggle("lit", p >= 0.98);
}

// MAIN LOOP
function loop() {
  if (!canvas) return; // Only run loop if canvas exists
  currentP += (targetP - currentP) * 0.08;
  const pos = currentP * (TOTAL - 1), a = Math.floor(pos), b = Math.min(a + 1, TOTAL - 1);
  renderBlended(a, b, pos - a); curFrame = a; updateHUD(currentP);
  requestAnimationFrame(loop);
}
if (canvas) loop();

// SCROLL REVEAL
const obs = new IntersectionObserver(entries => { entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); }); }, { threshold: 0.1 });
document.querySelectorAll(".reveal").forEach(el => obs.observe(el));

// --- MOBILE MENU ---
document.addEventListener("DOMContentLoaded", () => {
  const nav = document.getElementById("nav");
  if (nav && !document.querySelector('.mobile-toggle')) {
    const btn = document.createElement("button");
    btn.className = "mobile-toggle";
    btn.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="8" x2="20" y2="8"></line><line x1="4" y1="16" x2="20" y2="16"></line></svg>`;
    nav.insertBefore(btn, nav.querySelector('.nav-cta'));
    
    btn.addEventListener("click", () => {
      nav.classList.toggle("menu-open");
      if(nav.classList.contains("menu-open")) {
        btn.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="6" y1="6" x2="18" y2="18"></line><line x1="6" y1="18" x2="18" y2="6"></line></svg>`;
      } else {
        btn.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="8" x2="20" y2="8"></line><line x1="4" y1="16" x2="20" y2="16"></line></svg>`;
      }
    });

    // Close menu on link click
    nav.querySelectorAll('.nav-links a').forEach(a => {
        a.addEventListener('click', () => {
            nav.classList.remove('menu-open');
            btn.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="8" x2="20" y2="8"></line><line x1="4" y1="16" x2="20" y2="16"></line></svg>`;
        });
    });
  }
});
