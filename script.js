// ===== 星空背景 =====
const starsCanvas = document.getElementById('stars');
const starsCtx = starsCanvas.getContext('2d');
let stars = [];

function initStars() {
  starsCanvas.width = window.innerWidth;
  starsCanvas.height = window.innerHeight;
  stars = Array.from({ length: 200 }, () => ({
    x: Math.random() * starsCanvas.width,
    y: Math.random() * starsCanvas.height,
    r: Math.random() * 1.5 + 0.5,
    speed: Math.random() * 0.3 + 0.1,
    opacity: Math.random(),
    twinkle: Math.random() * 0.02 + 0.005
  }));
}

function drawStars() {
  starsCtx.clearRect(0, 0, starsCanvas.width, starsCanvas.height);
  stars.forEach(s => {
    s.opacity += s.twinkle;
    if (s.opacity > 1 || s.opacity < 0.2) s.twinkle *= -1;
    starsCtx.beginPath();
    starsCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    starsCtx.fillStyle = `rgba(255, 255, 255, ${s.opacity})`;
    starsCtx.fill();
    s.y -= s.speed;
    if (s.y < 0) {
      s.y = starsCanvas.height;
      s.x = Math.random() * starsCanvas.width;
    }
  });
  requestAnimationFrame(drawStars);
}

// ===== 花瓣飘落 =====
const petalsCanvas = document.getElementById('petals');
const petalsCtx = petalsCanvas.getContext('2d');
let petals = [];

function initPetals() {
  petalsCanvas.width = window.innerWidth;
  petalsCanvas.height = window.innerHeight;
  petals = Array.from({ length: 30 }, () => createPetal());
}

function createPetal() {
  return {
    x: Math.random() * petalsCanvas.width,
    y: Math.random() * petalsCanvas.height - petalsCanvas.height,
    size: Math.random() * 8 + 4,
    speedY: Math.random() * 1 + 0.5,
    speedX: Math.random() * 1 - 0.5,
    rotation: Math.random() * 360,
    rotSpeed: Math.random() * 2 - 1,
    opacity: Math.random() * 0.5 + 0.3
  };
}

function drawPetals() {
  petalsCtx.clearRect(0, 0, petalsCanvas.width, petalsCanvas.height);
  petals.forEach(p => {
    petalsCtx.save();
    petalsCtx.translate(p.x, p.y);
    petalsCtx.rotate(p.rotation * Math.PI / 180);
    petalsCtx.globalAlpha = p.opacity;
    petalsCtx.fillStyle = '#ffb3d0';
    petalsCtx.beginPath();
    petalsCtx.ellipse(0, 0, p.size, p.size * 0.6, 0, 0, Math.PI * 2);
    petalsCtx.fill();
    petalsCtx.restore();

    p.y += p.speedY;
    p.x += p.speedX;
    p.rotation += p.rotSpeed;
    if (p.y > petalsCanvas.height) Object.assign(p, createPetal(), { y: -10 });
  });
  requestAnimationFrame(drawPetals);
}

window.addEventListener('resize', () => {
  initStars();
  initPetals();
});

initStars();
initPetals();
drawStars();
drawPetals();

// ===== 页面切换 =====
const screens = document.querySelectorAll('.screen');

function goTo(id) {
  screens.forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

document.getElementById('btnStart').addEventListener('click', () => goTo('envelope'));

// ===== 信封交互 =====
const envelopeBox = document.getElementById('envelopeBox');
const tapHint = document.getElementById('tapHint');
let envelopeOpened = false;

envelopeBox.addEventListener('click', () => {
  if (envelopeOpened) return;
  envelopeOpened = true;
  envelopeBox.classList.add('open');
  tapHint.classList.add('hidden');

  const lines = document.querySelectorAll('.letter-line');
  lines.forEach((line, i) => {
    setTimeout(() => line.classList.add('show'), 800 + i * 400);
  });

  setTimeout(() => goTo('memories'), 800 + lines.length * 400 + 2000);
});

document.getElementById('btnToQuestion').addEventListener('click', () => goTo('confession'));

// ===== "再想想"按钮逃跑 =====
const btnNo = document.getElementById('btnNo');
const btnYes = document.getElementById('btnYes');

function moveNoButton() {
  const maxX = window.innerWidth - btnNo.offsetWidth - 20;
  const maxY = window.innerHeight - btnNo.offsetHeight - 20;
  btnNo.style.position = 'fixed';
  btnNo.style.left = Math.max(10, Math.random() * maxX) + 'px';
  btnNo.style.top = Math.max(10, Math.random() * maxY) + 'px';
  btnNo.style.zIndex = '100';
}

btnNo.addEventListener('mouseenter', moveNoButton);
btnNo.addEventListener('touchstart', (e) => {
  e.preventDefault();
  moveNoButton();
});

btnNo.addEventListener('click', moveNoButton);

// ===== 愿意按钮 =====
btnYes.addEventListener('click', () => {
  goTo('success');
  document.getElementById('successDate').textContent =
    new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' });
  launchFireworks();
  spawnHearts();
});

// ===== 烟花效果 =====
function launchFireworks() {
  const container = document.getElementById('fireworks');
  const colors = ['#ff6b9d', '#ffd700', '#c084fc', '#ff4081', '#fff'];

  for (let i = 0; i < 8; i++) {
    setTimeout(() => {
      const x = Math.random() * window.innerWidth;
      const y = Math.random() * window.innerHeight * 0.6;
      for (let j = 0; j < 30; j++) {
        const particle = document.createElement('div');
        const angle = (j / 30) * Math.PI * 2;
        const velocity = 60 + Math.random() * 40;
        const color = colors[Math.floor(Math.random() * colors.length)];
        particle.style.cssText = `
          position: fixed;
          left: ${x}px;
          top: ${y}px;
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: ${color};
          pointer-events: none;
          z-index: 5;
        `;
        container.appendChild(particle);

        const dx = Math.cos(angle) * velocity;
        const dy = Math.sin(angle) * velocity;

        particle.animate([
          { transform: 'translate(0, 0) scale(1)', opacity: 1 },
          { transform: `translate(${dx}px, ${dy}px) scale(0)`, opacity: 0 }
        ], { duration: 1000, easing: 'cubic-bezier(0, 0.5, 0.5, 1)' }).onfinish = () => particle.remove();
      }
    }, i * 400);
  }
}

// ===== 漂浮爱心 =====
function spawnHearts() {
  const container = document.getElementById('floatingHearts');
  const hearts = ['💕', '💖', '💗', '💝', '❤️', '🌸'];

  setInterval(() => {
    const heart = document.createElement('div');
    heart.className = 'float-heart';
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.bottom = '-20px';
    heart.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
    heart.style.animationDuration = (Math.random() * 2 + 3) + 's';
    container.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
  }, 300);
}
