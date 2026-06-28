/* ===== PARTICLES ===== */
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let W, H, dots = [];

function resize() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

function makeDot() {
  return {
    x: Math.random() * W,
    y: Math.random() * H,
    r: 0.5 + Math.random() * 1.2,
    a: Math.random() * Math.PI * 2,
    speed: 0.15 + Math.random() * 0.25,
    opacity: 0.08 + Math.random() * 0.18,
    pulse: Math.random() * Math.PI * 2,
    pulseSpeed: 0.008 + Math.random() * 0.012,
  };
}

for (let i = 0; i < 55; i++) dots.push(makeDot());

function animateParticles() {
  ctx.clearRect(0, 0, W, H);
  dots.forEach(d => {
    d.x += Math.cos(d.a) * d.speed;
    d.y += Math.sin(d.a) * d.speed * 0.5 - 0.15;
    d.pulse += d.pulseSpeed;
    if (d.y < -10) { d.y = H + 10; d.x = Math.random() * W; }
    if (d.x < -10) d.x = W + 10;
    if (d.x > W + 10) d.x = -10;
    const op = d.opacity * (0.7 + 0.3 * Math.sin(d.pulse));

    // ~1/3 kırmızı, kalanı krem
    const isRed = d.r < 0.9;
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
    ctx.fillStyle = isRed
      ? `rgba(201,24,74,${op})`
      : `rgba(240,230,211,${op * 0.6})`;
    ctx.fill();
  });
  requestAnimationFrame(animateParticles);
}
animateParticles();

/* ===== COK SISTEMI ===== */
const overlay   = document.getElementById('cokOverlay');
let clickCount  = 0;

const COK_STYLES = [
  { color: '#c9184a', size: 1.0 },
  { color: '#ff2d6e', size: 0.85 },
  { color: '#f0e6d3', size: 0.75 },
  { color: '#ff6b6b', size: 0.9 },
  { color: '#c9184a', size: 1.1 },
  { color: '#ff4081', size: 0.8 },
  { color: '#f0e6d3', size: 0.65 },
];

function getCokText(n) {
  const repeats = Math.min(n, 6);
  return Array(repeats).fill('çok').join(' ');
}

function addCok() {
  clickCount++;

  const perClick = Math.min(2 + Math.floor(clickCount / 2), 10);

  for (let i = 0; i < perClick; i++) {
    const style  = COK_STYLES[(clickCount + i) % COK_STYLES.length];
    const text   = getCokText(Math.max(1, Math.min(clickCount, 6)));
    const fs     = clamp(18 + clickCount * 4, 18, 80) * style.size;

    const el = document.createElement('div');
    el.className   = 'cok-btn';
    el.textContent = text;
    el.style.fontSize = fs + 'px';
    el.style.color    = style.color;
    el.style.animationDelay = (i * 55) + 'ms';
    el.style.opacity  = (0.55 + Math.random() * 0.45).toString();

    overlay.appendChild(el);

    requestAnimationFrame(() => {
      const w = el.offsetWidth  || 100;
      const h = el.offsetHeight || 40;
      el.style.left = clamp(8, Math.random() * (window.innerWidth  - w - 16), window.innerWidth  - w - 8) + 'px';
      el.style.top  = clamp(8, Math.random() * (window.innerHeight - h - 16), window.innerHeight - h - 8) + 'px';
    });
  }

  // Buton metnini güncelle
  const yesBtn = document.getElementById('yesBtn').querySelector('.btn-yes-inner');
  if (clickCount >= 3) {
    const repeats = Math.min(clickCount, 5);
    yesBtn.textContent = Array(repeats).fill('ÇOK').join(' · ');
  }
}

function clamp(min, val, max) { return Math.min(Math.max(min, val), max); }

/* ===== HAYIR KAÇIŞ ===== */
const noBtn = document.getElementById('noBtn');
let fixed   = false;

function escape() {
  if (!fixed) {
    fixed = true;
    const rect = noBtn.getBoundingClientRect();
    noBtn.classList.add('escaping');
    noBtn.style.left       = rect.left + 'px';
    noBtn.style.top        = rect.top  + 'px';
    noBtn.style.margin     = '0';
    noBtn.style.transition = 'left 0.28s cubic-bezier(0.22,1,0.36,1), top 0.28s cubic-bezier(0.22,1,0.36,1)';
  }
  const w = noBtn.offsetWidth  || 180;
  const h = noBtn.offsetHeight || 44;
  noBtn.style.left = clamp(8, Math.random() * (window.innerWidth  - w - 16), window.innerWidth  - w - 8) + 'px';
  noBtn.style.top  = clamp(8, Math.random() * (window.innerHeight - h - 16), window.innerHeight - h - 8) + 'px';
}

function kacisBuTus(e)       { escape(); }
function kacisBuTusMobile(e) { e.preventDefault(); escape(); }

window.addEventListener('resize', () => {
  if (!fixed) return;
  const w = noBtn.offsetWidth, h = noBtn.offsetHeight;
  noBtn.style.left = clamp(8, parseFloat(noBtn.style.left), window.innerWidth  - w - 8) + 'px';
  noBtn.style.top  = clamp(8, parseFloat(noBtn.style.top),  window.innerHeight - h - 8) + 'px';
});
