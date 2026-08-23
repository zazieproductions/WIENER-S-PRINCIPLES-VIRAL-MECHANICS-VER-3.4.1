/**
 * Cybernetic Effects
 * Web Audio and Canvas Confetti
 */

// --- Audio ---
let audioCtx = null;

function initAudio() {
  if (!audioCtx) {
    audioCtx = new(window.AudioContext || window.webkitAudioContext)();
  }
}

export function playGoldenChime() {
  try {
    initAudio();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    const now = audioCtx.currentTime;

    // fundamental
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, now);
    osc.frequency.exponentialRampToValueAtTime(1320, now + 0.08);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.6);

    // harmonic
    const osc2 = audioCtx.createOscillator();
    const gain2 = audioCtx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(1320, now + 0.04);
    osc2.frequency.exponentialRampToValueAtTime(1760, now + 0.12);
    gain2.gain.setValueAtTime(0.08, now + 0.04);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
    osc2.connect(gain2);
    gain2.connect(audioCtx.destination);
    osc2.start(now + 0.04);
    osc2.stop(now + 0.5);

  } catch (e) {
    console.warn('Audio playback failed', e);
  }
}

// --- Confetti ---
let confettiParticles = [];
let confettiFrame = null;
let canvas, ctx;

export function initConfetti(canvasElement) {
  canvas = canvasElement;
  ctx = canvas.getContext('2d');
  resizeConfetti();
  window.addEventListener('resize', resizeConfetti);
}

function resizeConfetti() {
  if (!canvas) return;
  const rect = canvas.parentElement.getBoundingClientRect();
  canvas.width = rect.width;
  canvas.height = rect.height;
}

class ConfettiParticle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = 4 + Math.random() * 6;
    this.color = `hsl(${40 + Math.random() * 20}, ${80 + Math.random() * 20}%, ${55 + Math.random() * 30}%)`;
    this.vx = (Math.random() - 0.5) * 12;
    this.vy = -8 - Math.random() * 10;
    this.rotation = Math.random() * Math.PI * 2;
    this.rotSpeed = (Math.random() - 0.5) * 0.2;
    this.life = 1;
    this.decay = 0.005 + Math.random() * 0.008;
    this.gravity = 0.18 + Math.random() * 0.06;
    this.shape = Math.random() > 0.5 ? 'rect' : 'circle';
  }

  update() {
    this.vy += this.gravity;
    this.vx *= 0.99;
    this.x += this.vx;
    this.y += this.vy;
    this.rotation += this.rotSpeed;
    this.life -= this.decay;
    return this.life > 0;
  }

  draw(ctx) {
    const a = Math.max(0, this.life);
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation);
    ctx.globalAlpha = a;
    ctx.fillStyle = this.color;
    if (this.shape === 'rect') {
      ctx.fillRect(-this.size / 2, -this.size / 4, this.size, this.size / 2);
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

export function burstConfetti(originX, originY, count = 120) {
  if (!canvas) return;
  const w = canvas.width;
  const h = canvas.height;
  const cx = originX * w;
  const cy = originY * h;
  for (let i = 0; i < count; i++) {
    confettiParticles.push(new ConfettiParticle(cx, cy));
  }
  if (!confettiFrame) {
    confettiFrame = requestAnimationFrame(renderConfetti);
  }
}

function renderConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  confettiParticles = confettiParticles.filter(p => p.update());
  confettiParticles.forEach(p => p.draw(ctx));
  if (confettiParticles.length > 0) {
    confettiFrame = requestAnimationFrame(renderConfetti);
  } else {
    confettiFrame = null;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

export function clearConfetti() {
  confettiParticles = [];
  if (confettiFrame) {
    cancelAnimationFrame(confettiFrame);
    confettiFrame = null;
  }
  if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
}
