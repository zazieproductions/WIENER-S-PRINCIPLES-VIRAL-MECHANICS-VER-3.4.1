import { playGoldenChime, initConfetti, burstConfetti, clearConfetti } from './effects.js';
import { initViz, animateNode, resetNodeStyles, nodes, hideTooltip } from './viz.js';

/**
 * Main Application State
 */
let state = {
  level: 1,
  points: 0,
  viral: 0,
  referrals: 0,
  share1: 12,
  share2: 8,
  share3: 5,
  loopCount: 0,
  isAnimating: false
};

const MAX_LEVEL = 10;
const MAX_POINTS = 1000;
const MAX_VIRAL = 5.0;
const MAX_REFERRALS = 50;

// DOM Elements
const elements = {
  levelValue: document.getElementById('levelValue'),
  pointsValue: document.getElementById('pointsValue'),
  viralValue: document.getElementById('viralValue'),
  referralsValue: document.getElementById('referralsValue'),
  levelBar: document.getElementById('levelBar'),
  pointsBar: document.getElementById('pointsBar'),
  viralBar: document.getElementById('viralBar'),
  referralsBar: document.getElementById('referralsBar'),
  loopStateLabel: document.getElementById('loopStateLabel'),
  loopLog: document.getElementById('loopLog'),
  flexPrompt: document.getElementById('flexPrompt'),
  promptText: document.getElementById('promptText'),
  shareCount1: document.getElementById('shareCount1'),
  shareCount2: document.getElementById('shareCount2'),
  shareCount3: document.getElementById('shareCount3'),
  triggerBtn: document.getElementById('triggerBtn'),
  resetBtn: document.getElementById('resetBtn'),
  flexPromptBtn: document.getElementById('flexPromptBtn'),
  vizContainer: document.getElementById('viz-container')
};

function addLog(tag, msg, tagClass) {
  const entry = document.createElement('div');
  entry.className = 'log-entry';
  const timestamp = new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
  entry.innerHTML = `
    <span class="timestamp" style="font-size: 8px; color: rgba(255,255,255,0.1); font-family: monospace;">[${timestamp}]</span>
    <span class="tag ${tagClass || 'cyan'}">${tag}</span>
    <span class="msg">${msg}</span>
  `;
  elements.loopLog.appendChild(entry);
  
  // Auto-scroll log
  elements.loopLog.scrollTop = elements.loopLog.scrollHeight;
  
  if (elements.loopLog.children.length > 50) {
    elements.loopLog.removeChild(elements.loopLog.firstChild);
  }
}

function updateUI(animate = true) {
  const lvlPct = Math.min(100, (state.level / MAX_LEVEL) * 100);
  const ptsPct = Math.min(100, (state.points / MAX_POINTS) * 100);
  const virPct = Math.min(100, (state.viral / MAX_VIRAL) * 100);
  const refPct = Math.min(100, (state.referrals / MAX_REFERRALS) * 100);

  const transition = animate ? 'width 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)' : 'none';
  [elements.levelBar, elements.pointsBar, elements.viralBar, elements.referralsBar].forEach(bar => {
    bar.style.transition = transition;
  });

  elements.levelBar.style.width = lvlPct + '%';
  elements.pointsBar.style.width = ptsPct + '%';
  elements.viralBar.style.width = virPct + '%';
  elements.referralsBar.style.width = refPct + '%';

  elements.levelValue.textContent = state.level;
  elements.pointsValue.textContent = state.points;
  elements.viralValue.textContent = state.viral.toFixed(1);
  elements.referralsValue.textContent = state.referrals;

  elements.shareCount1.textContent = state.share1;
  elements.shareCount2.textContent = state.share2;
  elements.shareCount3.textContent = state.share3;

  // Pulse effect on counters
  [elements.shareCount1, elements.shareCount2, elements.shareCount3].forEach(el => {
    el.classList.remove('pulse');
    void el.offsetWidth;
    el.classList.add('pulse');
  });
}

const WIENER_QUOTES = [
  "Information is a name for the content of what is exchanged with the outer world.",
  "The world of the future will be an ever more demanding struggle against the limitations of our intelligence.",
  "We are but whirlpools in a river of ever-flowing water.",
  "To live effectively is to live with adequate information.",
  "Feedback is the property of being able to adjust future conduct by past performance."
];

async function triggerLoop() {
  if (state.isAnimating) return;
  state.isAnimating = true;
  
  elements.loopStateLabel.textContent = '⚡ looping...';
  elements.loopStateLabel.style.color = 'var(--gold)';

  // Random Wiener Quote
  if (Math.random() > 0.7) {
    const quote = WIENER_QUOTES[Math.floor(Math.random() * WIENER_QUOTES.length)];
    addLog('wiener', `"${quote}"`, 'magenta');
  }

  const svgRect = document.getElementById('viz-svg').getBoundingClientRect();

  // STAGE 1: Action
  addLog('action', 'Cybernetic trigger initiated ⚡', 'cyan');
  animateNode('action');
  await sleep(400);

  // STAGE 2: Reward
  addLog('reward', '✨ Feedback signal: Positive reinforcement', 'gold');
  playGoldenChime();
  
  const rx = (nodes[1].x / 600) * svgRect.width;
  const ry = (nodes[1].y / 420) * svgRect.height;
  burstConfetti(rx / svgRect.width, ry / svgRect.height, 140);
  animateNode('reward');
  await sleep(600);

  // STAGE 3: Status
  addLog('status', '📊 Metric recalibration: Status ascension', 'green');
  state.loopCount++;
  state.points += 70 + Math.floor(Math.random() * 40);
  state.level = Math.min(MAX_LEVEL, 1 + Math.floor(state.points / 180));
  state.viral = Math.min(MAX_VIRAL, state.viral + 0.2 + Math.random() * 0.25);
  state.referrals = Math.min(MAX_REFERRALS, state.referrals + 1 + Math.floor(Math.random() * 2));
  
  state.share1 += 1 + Math.floor(Math.random() * 2);
  state.share2 += Math.floor(Math.random() * 2);
  state.share3 += Math.floor(Math.random() * 2);

  updateUI(true);
  animateNode('status');
  await sleep(600);

  // STAGE 4: Flex
  addLog('flex', '🔥 Social output activated — signal propagation', 'magenta');
  elements.flexPrompt.classList.add('active');
  elements.promptText.textContent = `🔥 Signal level ${state.level} · ${state.points} units · Propagating via ${state.referrals} nodes`;
  animateNode('flex');
  await sleep(600);

  // COMPLETION
  addLog('loop', `⟳ Loop #${state.loopCount} stabilized`, 'gold');
  elements.loopStateLabel.textContent = `⚡ loop #${state.loopCount} · stable`;
  elements.loopStateLabel.style.color = 'rgba(255,215,0,0.6)';

  if (state.level >= MAX_LEVEL) {
    elements.loopStateLabel.textContent = '🏆 EQUILIBRIUM REACHED';
    addLog('system', 'Homeostatic equilibrium achieved at max capacity', 'gold');
  }

  state.isAnimating = false;
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Event Bindings
elements.triggerBtn.addEventListener('click', triggerLoop);

elements.flexPromptBtn.addEventListener('click', () => {
  state.share1 += 2 + Math.floor(Math.random() * 3);
  state.points += 15 + Math.floor(Math.random() * 20);
  state.viral = Math.min(MAX_VIRAL, state.viral + 0.05);
  updateUI(true);
  addLog('flex', '📢 Manual signal propagation recorded', 'gold');
  playGoldenChime();
  burstConfetti(0.5, 0.3, 50);
});

elements.resetBtn.addEventListener('click', () => {
  state = {
    level: 1, points: 0, viral: 0, referrals: 0,
    share1: 12, share2: 8, share3: 5,
    loopCount: 0, isAnimating: false
  };
  updateUI(false);
  resetNodeStyles();
  clearConfetti();
  elements.loopStateLabel.textContent = 'idle · system reset';
  elements.loopLog.innerHTML = `
    <div class="log-entry">
      <span class="tag cyan">system</span>
      <span class="msg">Feedback loop reset · Initial state restored</span>
    </div>
  `;
});

// Shortcuts
document.addEventListener('keydown', (e) => {
  if (e.key === ' ' || e.key === 'Enter') {
    if (document.activeElement.tagName !== 'BUTTON') {
      e.preventDefault();
      triggerLoop();
    }
  }
  if (e.key === 'r' || e.key === 'R') {
    elements.resetBtn.click();
  }
});

// Initialization
window.addEventListener('DOMContentLoaded', () => {
  initViz('#viz-svg');
  initConfetti(document.getElementById('confetti-canvas'));
  updateUI(false);
  addLog('system', 'Cybernetic interface initialized', 'cyan');
  addLog('info', 'Awaiting trigger signal [SPACE / CLICK]', 'cyan');
});

window.addEventListener('scroll', hideTooltip);
window.addEventListener('resize', hideTooltip);
