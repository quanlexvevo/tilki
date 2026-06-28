/* ===== ARKA PLAN KALPLERİ ===== */
const HEARTS = ['💕','💗','💖','💝','💓','✨','🌸','💞'];
const heartsBg = document.getElementById('heartsBg');

function spawnBgHeart() {
  const el = document.createElement('span');
  el.className = 'heart-bg-item';
  el.textContent = HEARTS[Math.floor(Math.random() * HEARTS.length)];
  el.style.left = Math.random() * 100 + 'vw';
  const dur = 6 + Math.random() * 8;
  el.style.animationDuration = dur + 's';
  el.style.fontSize = (1 + Math.random() * 2) + 'rem';
  el.style.animationDelay = (Math.random() * 4) + 's';
  heartsBg.appendChild(el);
  setTimeout(() => el.remove(), (dur + 4) * 1000);
}

for (let i = 0; i < 14; i++) {
  setTimeout(spawnBgHeart, i * 400);
}
setInterval(spawnBgHeart, 700);

/* ===== ÇOK BUTONU ===== */
const overlay = document.getElementById('cokOverlay');

// Her tıkta eklenen "ÇOK" sayısı artar
let cokCount = 0;
let clickCount = 0;

// Renk paleti — pembe-kırmızı tonları
const COK_COLORS = [
  { bg: '#e91e8c', text: '#fff' },
  { bg: '#ff2d6e', text: '#fff' },
  { bg: '#ff6eb4', text: '#fff' },
  { bg: '#c2185b', text: '#fff' },
  { bg: '#ff4081', text: '#fff' },
  { bg: '#ad1457', text: '#fff' },
  { bg: '#f06292', text: '#fff' },
  { bg: '#ff80ab', text: '#fff' },
];

// "ÇOK" metni: tıklama sayısına göre uzar
function getCokText(n) {
  let s = 'ÇOK';
  for (let i = 0; i < n; i++) s += ' ÇOK';
  return s;
}

// Rastgele çakışmayan pozisyon bulmaya çalış
function randomPos(width, height) {
  const maxX = window.innerWidth  - width  - 8;
  const maxY = window.innerHeight - height - 8;
  const x = 8 + Math.random() * Math.max(0, maxX);
  const y = 8 + Math.random() * Math.max(0, maxY);
  return { x, y };
}

function addCok() {
  clickCount++;

  // Her tıklamada eklenecek buton sayısı: 1, 2, 3, 4... (max 8)
  const toAdd = Math.min(clickCount, 8);

  for (let i = 0; i < toAdd; i++) {
    cokCount++;
    const colorSet = COK_COLORS[(cokCount - 1) % COK_COLORS.length];
    const text     = getCokText(Math.min(clickCount - 1, 5));

    const btn = document.createElement('button');
    btn.className   = 'cok-btn';
    btn.textContent = text + ' 💕';

    // Boyutu tıklamaya göre büyüt (min 13px, max 30px)
    const fs = Math.min(13 + clickCount * 2, 30);
    btn.style.fontSize = fs + 'px';

    const padV = Math.max(8,  4  + clickCount);
    const padH = Math.max(18, 10 + clickCount * 2);
    btn.style.padding = `${padV}px ${padH}px`;

    btn.style.background = colorSet.bg;
    btn.style.color      = colorSet.text;
    btn.style.animationDelay = (i * 60) + 'ms';

    overlay.appendChild(btn);

    // Tahmini boyutu hesapla, sonra konumla
    requestAnimationFrame(() => {
      const w = btn.offsetWidth  || 120;
      const h = btn.offsetHeight || 44;
      const pos = randomPos(w, h);
      btn.style.left = pos.x + 'px';
      btn.style.top  = pos.y + 'px';
    });
  }

  // "ÇOK" butonu metnini de güncelle
  const yesBtn = document.getElementById('yesBtn');
  if (clickCount > 1) {
    yesBtn.textContent = '💕 ÇOK'.repeat(Math.min(clickCount, 4)).trim();
    if (clickCount > 6) yesBtn.textContent = '💖 ÇOK ÇOK ÇOK ÇOK ÇOK!';
  }

  // 30+ tıklamada overlay pointer-events açılır (tıklanabilir ÇOK lar)
  if (cokCount > 30) {
    overlay.style.pointerEvents = 'auto';
    overlay.querySelectorAll('.cok-btn').forEach(b => {
      b.style.pointerEvents = 'auto';
      b.style.cursor = 'pointer';
      b.onclick = () => addCok();
    });
  }
}

/* ===== HAYIR BUTONU KAÇIŞ ===== */
const noBtn = document.getElementById('noBtn');
let noBtnFixed = false;

function getBtnSize() {
  return { w: noBtn.offsetWidth, h: noBtn.offsetHeight };
}

function escapeToRandom() {
  if (!noBtnFixed) {
    // İlk kaçışta absolute'dan fixed'a geç
    noBtnFixed = true;
    const rect = noBtn.getBoundingClientRect();
    noBtn.classList.add('escaping');
    noBtn.style.left = rect.left + 'px';
    noBtn.style.top  = rect.top  + 'px';
    noBtn.style.margin = '0';
    noBtn.style.transition = 'left 0.25s cubic-bezier(0.34,1.56,0.64,1), top 0.25s cubic-bezier(0.34,1.56,0.64,1)';
  }

  const { w, h } = getBtnSize();
  const maxX = window.innerWidth  - w  - 8;
  const maxY = window.innerHeight - h  - 8;
  const newX = 8 + Math.random() * Math.max(0, maxX);
  const newY = 8 + Math.random() * Math.max(0, maxY);
  noBtn.style.left = newX + 'px';
  noBtn.style.top  = newY + 'px';
}

// Desktop: mousemove / mouseover
function kacisBuTus(e) {
  escapeToRandom();
}

// Mobile: touchstart / touchmove
function kacisBuTusMobile(e) {
  e.preventDefault(); // default tıklamayı engelle
  escapeToRandom();
}

// Çok küçük ekranlarda buton kaçarsa ekran dışına çıkmasın
window.addEventListener('resize', () => {
  if (!noBtnFixed) return;
  const { w, h } = getBtnSize();
  const x = Math.min(parseFloat(noBtn.style.left), window.innerWidth  - w - 8);
  const y = Math.min(parseFloat(noBtn.style.top),  window.innerHeight - h - 8);
  noBtn.style.left = Math.max(8, x) + 'px';
  noBtn.style.top  = Math.max(8, y) + 'px';
});
