const PHOTOS = [
  { src: '0af82dc9af2ac27e2bdbd8c405eb599a.jpg', caption: '郭伊涵', sub: '我想把这一面，看一辈子' },
  { src: 'c0e099bb49e0e3252fc209c99c3b22b0.jpg', caption: '第一次把你放进眼睛里', sub: '浅粉的裙摆，像整座夏天的风' },
  { src: 'e231d947ade62f3c18e14251cb8941b9.jpg', caption: '草坪爱人人', sub: '可我只爱这一眼的你' },
  { src: '9e15e08c24e8e8309e8109bffc44c951.jpg', caption: '你眨眼的时候', sub: '我把整颗心都交了出去' },
  { src: 'f60ee2cdfc5db6a6a33a0a884eb4d3e8.jpg', caption: '原来温柔是会发光的', sub: '连怀里的小家伙都舍不得睁眼' },
  { src: '2f50b8df772b46f01bdd058a4aecf36a.jpg', caption: '人潮里也能一眼认出你', sub: '因为你是我的光' },
  { src: 'bda89b6922da535ca8666ba7e2330672.jpg', caption: '墨镜下的眼睛', sub: '比海边的阳光还耀眼' },
  { src: '4ed5a6e22191861ff680dfc55c7cc15c.jpg', caption: '副驾驶的风', sub: '都在偷偷喜欢你' },
  { src: '372da3433ed34857308d24685c349d3a.jpg', caption: '掉进蓝色的梦', sub: '梦里全是你' },
  { src: '85fd39195f94d7591b07226d98fa74a0.jpg', caption: '水光与鱼群', sub: '都比不上你安静看我的样子' },
  { src: '810e2c608ae96ee5669bf65efd7659e9.jpg', caption: '这一束蓝光', sub: '只照着世界上最想保护的人' },
  { src: '3cfdef2527dd335af303b8e6cb2026cb.jpg', caption: '夜色因为你', sub: '才肯这样温柔' }
];

const LYRICS = [
  { t: 0.76, text: '我从未如此相信' },
  { t: 4.86, text: '如此确定' },
  { t: 6.38, text: '谁会是我的宿命' },
  { t: 8.83, text: '直到你的光晕' },
  { t: 12.12, text: '在我黑夜降临' },
  { t: 17.35, text: '浩瀚回忆里我沉浮' },
  { t: 22.82, text: '那片天空渐渐陷落于荒芜' },
  { t: 31.13, text: '仿佛不曾铭心刻骨' },
  { t: 36.39, text: '所有感触也随着时间模糊' },
  { t: 44.03, text: '我找寻什么' },
  { t: 50.33, text: '总在犹豫不决着' },
  { t: 56.19, text: '我从未如此相信' },
  { t: 58.93, text: '如此确定' },
  { t: 60.61, text: '谁会是我的宿命' },
  { t: 63.08, text: '直到你的光晕' },
  { t: 66.13, text: '在我黑夜降临' },
  { t: 69.67, text: '我从未如此相信' },
  { t: 72.48, text: '如此确定' },
  { t: 74.03, text: '谁会是我的宿命' },
  { t: 76.50, text: '直到了你降临' },
  { t: 79.66, text: '原来这所有曾经' },
  { t: 84.23, text: '只是作为背景' },
  { t: 87.67, text: '衬托终将破晓的黎明' },
  { t: 118.80, text: '浩瀚回忆里我沉浮' },
  { t: 123.92, text: '那片天空渐渐陷落于荒芜' },
  { t: 132.59, text: '仿佛不曾铭心刻骨' },
  { t: 137.56, text: '所有感触也随着时间模糊' },
  { t: 145.24, text: '我找寻什么' },
  { t: 152.13, text: '总在犹豫不决着' },
  { t: 157.60, text: '我从未如此相信' },
  { t: 160.36, text: '如此确定' },
  { t: 162.00, text: '谁会是我的宿命' },
  { t: 164.50, text: '直到你的光晕' },
  { t: 167.71, text: '在我黑夜降临' },
  { t: 171.03, text: '我从未如此相信' },
  { t: 173.85, text: '如此确定' },
  { t: 175.35, text: '谁会是我的宿命' },
  { t: 177.93, text: '直到了你降临' },
  { t: 181.22, text: '原来这所有曾经' },
  { t: 185.76, text: '只是作为背景' },
  { t: 189.09, text: '衬托终将破晓的黎明' },
  { t: 218.40, text: '我从未如此相信' },
  { t: 221.21, text: '如此确定' },
  { t: 222.91, text: '谁会是我的宿命' },
  { t: 225.31, text: '直到你的光晕' },
  { t: 228.68, text: '在我黑夜降临' },
  { t: 231.86, text: '我从未如此相信' },
  { t: 234.70, text: '如此确定' },
  { t: 236.35, text: '谁会是我的宿命' },
  { t: 238.84, text: '直到了你降临' },
  { t: 241.99, text: '原来这所有曾经' },
  { t: 246.66, text: '只是作为背景' },
  { t: 249.99, text: '衬托终将破晓的黎明' },
  { t: 263.27, text: '衬托终于破晓的黎明' }
];

const audio = document.getElementById('bgm');
audio.volume = 0.78;
const screens = document.querySelectorAll('.screen');
let photoIndex = 0;
let photoTimer = null;
let showingA = true;
let heartsTimer = null;
let lyricIndex = 0;

function goTo(id) {
  screens.forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  document.body.classList.toggle('finale-on', id === 'finale');
}

function pad(n) {
  const m = Math.floor(n / 60);
  const s = Math.floor(n % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function spawnHeartBurst(count = 8) {
  const container = document.getElementById('floatingHearts');
  const icons = ['💕', '💖', '💗', '✨', '🌸'];
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'float-heart';
    el.textContent = icons[Math.floor(Math.random() * icons.length)];
    el.style.left = Math.random() * 100 + 'vw';
    el.style.bottom = '-10px';
    el.style.fontSize = (Math.random() * 1.1 + 0.7) + 'rem';
    el.style.animationDuration = (Math.random() * 2 + 3.5) + 's';
    container.appendChild(el);
    setTimeout(() => el.remove(), 5500);
  }
}

function startHeartRain() {
  if (heartsTimer) return;
  heartsTimer = setInterval(() => spawnHeartBurst(3), 1400);
}

const starsCanvas = document.getElementById('stars');
const starsCtx = starsCanvas.getContext('2d');
let stars = [];

function initStars() {
  starsCanvas.width = window.innerWidth;
  starsCanvas.height = window.innerHeight;
  stars = Array.from({ length: 160 }, () => ({
    x: Math.random() * starsCanvas.width,
    y: Math.random() * starsCanvas.height,
    r: Math.random() * 1.5 + 0.4,
    speed: Math.random() * 0.25 + 0.05,
    opacity: Math.random(),
    twinkle: Math.random() * 0.02 + 0.004
  }));
}

function drawStars() {
  starsCtx.clearRect(0, 0, starsCanvas.width, starsCanvas.height);
  stars.forEach(s => {
    s.opacity += s.twinkle;
    if (s.opacity > 1 || s.opacity < 0.15) s.twinkle *= -1;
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

const petalsCanvas = document.getElementById('petals');
const petalsCtx = petalsCanvas.getContext('2d');
let petals = [];

function initPetals() {
  petalsCanvas.width = window.innerWidth;
  petalsCanvas.height = window.innerHeight;
  petals = Array.from({ length: 22 }, () => createPetal());
}

function createPetal() {
  const gold = Math.random() > 0.5;
  return {
    x: Math.random() * petalsCanvas.width,
    y: Math.random() * petalsCanvas.height - petalsCanvas.height,
    size: Math.random() * 7 + 3,
    speedY: Math.random() * 0.9 + 0.35,
    speedX: Math.random() * 0.8 - 0.4,
    rotation: Math.random() * 360,
    rotSpeed: Math.random() * 2 - 1,
    opacity: Math.random() * 0.4 + 0.2,
    color: gold ? '#ffd7a8' : '#ffb3d0'
  };
}

function drawPetals() {
  petalsCtx.clearRect(0, 0, petalsCanvas.width, petalsCanvas.height);
  petals.forEach(p => {
    petalsCtx.save();
    petalsCtx.translate(p.x, p.y);
    petalsCtx.rotate(p.rotation * Math.PI / 180);
    petalsCtx.globalAlpha = p.opacity;
    petalsCtx.fillStyle = p.color;
    petalsCtx.beginPath();
    petalsCtx.ellipse(0, 0, p.size, p.size * 0.58, 0, 0, Math.PI * 2);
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

PHOTOS.forEach(p => { const img = new Image(); img.src = p.src; });

function playMusic() {
  audio.play().catch(() => {});
}

document.getElementById('btnStart').addEventListener('click', () => {
  playMusic();
  goTo('finale');
  setupFinale();
  spawnHeartBurst(12);
  startHeartRain();
});

function setupSparkles() {
  const box = document.getElementById('sparkles');
  if (box.childElementCount) return;
  const icons = ['✦', '♡', '✧', '♥'];
  for (let i = 0; i < 18; i++) {
    const el = document.createElement('span');
    el.className = 'sparkle';
    el.textContent = icons[i % icons.length];
    el.style.left = Math.random() * 100 + '%';
    el.style.top = Math.random() * 100 + '%';
    el.style.animationDelay = (Math.random() * 6) + 's';
    el.style.color = i % 2 ? '#ff8fb3' : '#f2d38a';
    box.appendChild(el);
  }
}

function setupFinale() {
  const wave = document.getElementById('wave');
  if (!wave.childElementCount) {
    for (let i = 0; i < 48; i++) {
      const s = document.createElement('span');
      s.style.setProperty('--d', (i * 0.04) + 's');
      s.style.setProperty('--h', (35 + Math.random() * 65) + '%');
      wave.appendChild(s);
    }
  }
  const lyrics = document.getElementById('lyrics');
  lyrics.innerHTML = LYRICS.map((item, i) =>
    `<div class="line${i === 0 ? ' on' : ''}" data-i="${i}">${item.text}</div>`
  ).join('');
  setupSparkles();
  renderPhoto(0, true);
  syncPlayer(true);
  startPhotoLoop();
}

function renderPhoto(i, instant) {
  photoIndex = (i + PHOTOS.length) % PHOTOS.length;
  const p = PHOTOS[photoIndex];
  const a = document.getElementById('finaleHeroA');
  const b = document.getElementById('finaleHeroB');
  const next = showingA ? b : a;
  const prev = showingA ? a : b;
  next.src = p.src;
  if (instant) {
    next.classList.add('on');
    prev.classList.remove('on');
  } else {
    next.classList.add('on');
    prev.classList.remove('on');
  }
  showingA = !showingA;
  document.getElementById('finaleBg').style.backgroundImage = `url('${p.src}')`;
  document.getElementById('vinylPhoto').style.backgroundImage = `url('${p.src}')`;
  document.getElementById('heroWish').textContent = p.sub;
}

function startPhotoLoop() {
  clearInterval(photoTimer);
  photoTimer = setInterval(() => renderPhoto(photoIndex + 1), 4500);
}

function syncPlayer(playing) {
  document.getElementById('btnPlay').textContent = playing ? '❚❚' : '▶';
  document.getElementById('vinyl').classList.toggle('playing', playing);
  document.getElementById('wave').classList.toggle('live', playing);
}

function togglePlay() {
  if (audio.paused) {
    audio.play().then(() => syncPlayer(true)).catch(() => {});
  } else {
    audio.pause();
    syncPlayer(false);
  }
}

document.getElementById('btnPlay').addEventListener('click', togglePlay);

document.getElementById('btnPrev').addEventListener('click', () => {
  renderPhoto(photoIndex - 1);
  startPhotoLoop();
});
document.getElementById('btnNext').addEventListener('click', () => {
  renderPhoto(photoIndex + 1);
  startPhotoLoop();
});
document.getElementById('btnShuffle').addEventListener('click', () => {
  renderPhoto(Math.floor(Math.random() * PHOTOS.length));
  startPhotoLoop();
});

document.getElementById('btnLike').addEventListener('click', (e) => {
  e.currentTarget.classList.toggle('liked');
  spawnHeartBurst(14);
});

document.getElementById('btnRepeat').addEventListener('click', (e) => {
  audio.loop = !audio.loop;
  e.currentTarget.style.opacity = audio.loop ? '1' : '0.35';
});

function seekTo(ratio) {
  if (!audio.duration) return;
  audio.currentTime = ratio * audio.duration;
}

document.getElementById('seek').addEventListener('click', (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  seekTo((e.clientX - r.left) / r.width);
});

function currentLyric(time) {
  let idx = 0;
  for (let i = 0; i < LYRICS.length; i++) {
    if (time >= LYRICS[i].t) idx = i;
    else break;
  }
  return idx;
}

function tickUI() {
  const dur = audio.duration || 0;
  const cur = audio.currentTime || 0;
  const ratio = dur ? (cur / dur) * 100 : 0;
  document.getElementById('timeNow').textContent = pad(cur);
  document.getElementById('timeAll').textContent = pad(dur);
  document.getElementById('seekFill').style.width = ratio + '%';
  document.getElementById('seekHeart').style.left = ratio + '%';

  const idx = currentLyric(cur);
  if (idx !== lyricIndex) {
    lyricIndex = idx;
    const lines = document.querySelectorAll('#lyrics .line');
    lines.forEach((el, i) => el.classList.toggle('on', i === idx));
    const box = document.getElementById('lyrics');
    const on = lines[idx];
    if (on && box) {
      const top = on.offsetTop - box.clientHeight / 2 + on.clientHeight / 2;
      box.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  }

  if (!audio.paused) syncPlayer(true);
  requestAnimationFrame(tickUI);
}
tickUI();
