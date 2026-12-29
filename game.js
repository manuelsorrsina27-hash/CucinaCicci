let audioCtx = null;
let soundOn = true;
let lastSwirlTime = 0;

function ensureAudio() {
  if (!soundOn) return null;
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

document.getElementById('sound-btn').addEventListener('click', (e) => {
  soundOn = !soundOn;
  e.target.textContent = soundOn ? '🔊' : '🔇';
});

// Suoni morbidi e sincronizzati
const SFX = {
  pick() {
    const ctx = ensureAudio(); if (!ctx) return;
    const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(340, t); o.frequency.exponentialRampToValueAtTime(480, t + 0.06);
    g.gain.setValueAtTime(0.06, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + 0.08);
  },
  pop(pitch = 1) {
    const ctx = ensureAudio(); if (!ctx) return;
    const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(320 * pitch, t); o.frequency.exponentialRampToValueAtTime(620 * pitch, t + 0.09);
    g.gain.setValueAtTime(0.09, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + 0.12);
  },
  crack() {
    const ctx = ensureAudio(); if (!ctx) return;
    const t = ctx.currentTime;
    const buf = ctx.createBuffer(1, ctx.sampleRate * 0.06, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.015));
    const src = ctx.createBufferSource(); src.buffer = buf;
    const filter = ctx.createBiquadFilter(); filter.type = 'bandpass'; filter.frequency.value = 1800;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.16, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
    src.connect(filter).connect(g).connect(ctx.destination); src.start(t);
  },
  swirl() {
    const ctx = ensureAudio(); if (!ctx) return;
    const now = performance.now();
    if (now - lastSwirlTime < 220) return;
    lastSwirlTime = now;
    const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'triangle'; o.frequency.setValueAtTime(220, t); o.frequency.linearRampToValueAtTime(280, t + 0.12);
    g.gain.setValueAtTime(0.035, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + 0.15);
  },
  toss() {
    const ctx = ensureAudio(); if (!ctx) return;
    const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(300, t); o.frequency.exponentialRampToValueAtTime(560, t + 0.16);
    g.gain.setValueAtTime(0.05, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + 0.19);
  },
  ding() {
    const ctx = ensureAudio(); if (!ctx) return;
    const t = ctx.currentTime;
    [880, 1318.5].forEach((f, idx) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(idx === 0 ? 0.08 : 0.03, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.9);
      o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + 0.95);
    });
  },
  chime() {
    const ctx = ensureAudio(); if (!ctx) return;
    const t = ctx.currentTime;
    [523.25, 659.25, 783.99].forEach((f, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(f, t + i * 0.09);
      g.gain.setValueAtTime(0.07, t + i * 0.09);
      g.gain.exponentialRampToValueAtTime(0.001, t + i * 0.09 + 0.35);
      o.connect(g).connect(ctx.destination); o.start(t + i * 0.09); o.stop(t + i * 0.09 + 0.38);
    });
  },
  nope() {
    const ctx = ensureAudio(); if (!ctx) return;
    const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'triangle'; o.frequency.setValueAtTime(190, t); o.frequency.linearRampToValueAtTime(140, t + 0.1);
    g.gain.setValueAtTime(0.06, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + 0.13);
  }
};

const shelves = {
  base: [
    { id: 'farina', label: 'Farina 00', emoji: '🌾', grams: 125, svg: '<svg viewBox="0 0 60 60"><path d="M16 14h28l4 38H12z" fill="#fff5e4" stroke="#5c3d2e" stroke-width="3"/><text x="30" y="39" font-size="13" font-weight="700" text-anchor="middle" fill="#9c6644">00</text></svg>' },
    { id: 'uova', label: 'Uova', emoji: '🥚', svg: '<svg viewBox="0 0 60 60"><ellipse cx="30" cy="32" rx="15" ry="20" fill="#fde4cf" stroke="#5c3d2e" stroke-width="3"/></svg>' }
  ],
  pantry: [
    { id: 'zucchero', label: 'Zucchero', emoji: '🍬', svg: '<svg viewBox="0 0 60 60"><rect x="16" y="18" width="28" height="32" rx="6" fill="#ffe5ec" stroke="#5c3d2e" stroke-width="3"/><rect x="20" y="11" width="20" height="7" rx="2" fill="#ff9ebb" stroke="#5c3d2e" stroke-width="3"/></svg>' },
    { id: 'latte', label: 'Latte', emoji: '🥛', svg: '<svg viewBox="0 0 60 60"><path d="M22 10h16l4 12v30H18V22z" fill="#fff" stroke="#5c3d2e" stroke-width="3"/><rect x="18" y="31" width="24" height="10" fill="#bde0fe"/></svg>' }
  ],
  magic: [
    { id: 'amore', label: 'Amore', emoji: '❤️', special: true, svg: '<svg viewBox="0 0 60 60"><path d="M30 50S8 36 8 20a12 12 0 0 1 22-6 12 12 0 0 1 22 6c0 16-22 30-22 30z" fill="#ff758f" stroke="#5c3d2e" stroke-width="3"/></svg>' },
    { id: 'pazienza', label: 'Pazienza', emoji: '🕊️', special: true, svg: '<svg viewBox="0 0 60 60"><circle cx="30" cy="31" r="18" fill="#d8f3dc" stroke="#5c3d2e" stroke-width="3"/><text x="30" y="37" font-size="16" text-anchor="middle">🕊️</text></svg>' },
    { id: 'felicita', label: 'Felicità', emoji: '🌟', special: true, svg: '<svg viewBox="0 0 60 60"><polygon points="30,6 37,22 54,24 41,36 45,53 30,44 15,53 19,36 6,24 23,22" fill="#ffd166" stroke="#5c3d2e" stroke-width="3"/></svg>' }
  ]
};

const stepBadge = document.getElementById('step-badge');
const instruction = document.getElementById('instruction');
const scaleZone = document.getElementById('scale-zone');
const scaleEl = document.getElementById('scale');
const lcd = document.getElementById('lcd');
const bowlZone = document.getElementById('bowl-zone');
const batter = document.getElementById('batter');
const whisk = document.getElementById('whisk');
const mixBarWrap = document.getElementById('mix-bar-wrap');
const mixBar = document.getElementById('mix-bar');
const panZone = document.getElementById('pan-zone');
const panFill = document.getElementById('pan-fill');
const decoLayer = document.getElementById('deco-layer');
const decoToolbar = document.getElementById('deco-toolbar');
const finishBtn = document.getElementById('finish-btn');
const ovenHotspot = document.getElementById('oven-hotspot');
const ovenLabel = document.getElementById('oven-label');
const potatoHelper = document.getElementById('potato-helper');
const potatoBubble = document.getElementById('potato-bubble');
const finalOverlay = document.getElementById('final-overlay');

let step = 'weigh', flourGrams = 0, eggsBroken = 0, addedOthers = 0;
let mixProgress = 0, selectedDeco = '🍓', decoCount = 0, potatoTimer;

function spawnParticles(x, y, emoji, count = 6) {
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.textContent = emoji;
    p.style.left = (x + (Math.random() * 52 - 26)) + 'px';
    p.style.top = (y + (Math.random() * 20 - 10)) + 'px';
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 850);
  }
}

function bounceBowl() {
  bowlZone.classList.add('bounce');
  setTimeout(() => bowlZone.classList.remove('bounce'), 200);
}

function potatoToss(text, emoji, targetEl = bowlZone) {
  potatoBubble.textContent = text;
  potatoHelper.classList.add('show');

  setTimeout(() => {
    potatoHelper.classList.add('toss');
    SFX.toss();

    const pRect = potatoHelper.getBoundingClientRect();
    const tRect = targetEl.getBoundingClientRect();
    const startX = pRect.left + pRect.width * 0.15;
    const startY = pRect.top + pRect.height * 0.45;
    const endX = tRect.left + tRect.width / 2;
    const endY = tRect.top + tRect.height * 0.3;

    const flyer = document.createElement('div');
    flyer.className = 'flying-item';
    flyer.textContent = emoji;
    flyer.style.left = startX + 'px';
    flyer.style.top = startY + 'px';
    document.body.appendChild(flyer);

    const anim = flyer.animate([
      { transform: 'translate(0, 0) scale(0.8) rotate(0deg)' },
      { transform: `translate(${(endX - startX) * 0.5}px, ${Math.min(-95, (endY - startY) - 65)}px) scale(1.3) rotate(-180deg)` },
      { transform: `translate(${endX - startX}px, ${endY - startY}px) scale(0.95) rotate(-360deg)` }
    ], { duration: 600, easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' });

    anim.onfinish = () => {
      flyer.remove();
      if (targetEl === bowlZone) bounceBowl();
      SFX.pop(1.1);
      spawnParticles(endX, endY, emoji, 8);
    };

    setTimeout(() => potatoHelper.classList.remove('toss'), 520);
  }, 550);

  clearTimeout(potatoTimer);
  potatoTimer = setTimeout(() => potatoHelper.classList.remove('show'), 2800);
}

function markUsed(id) {
  const el = document.querySelector(`.item[data-id="${id}"]`);
  if (el) el.classList.add('used');
}

function setActiveProp(propEl) {
  [scaleZone, bowlZone, panZone].forEach(el => el.classList.remove('active'));
  if (propEl) propEl.classList.add('active');
}

function renderShelves() {
  Object.entries(shelves).forEach(([key, list]) => {
    const container = document.getElementById('shelf-' + key);
    container.innerHTML = '';
    list.forEach(item => {
      const el = document.createElement('div');
      el.className = 'item' + (item.special ? ' special' : '');
      el.dataset.id = item.id;
      el.innerHTML = `${item.svg}<span>${item.label}</span>`;

      let dragging = false;
      el.addEventListener('pointerdown', (e) => {
        if (el.classList.contains('used')) return;
        if ((step === 'weigh' && item.id !== 'farina') || (step === 'eggs' && item.id !== 'uova')) {
          SFX.nope();
          return;
        }
        if (step === 'add' && (item.id === 'farina' || item.id === 'uova')) return;
        if (!['weigh', 'eggs', 'add'].includes(step)) return;

        dragging = true;
        el.setPointerCapture(e.pointerId);
        el.classList.add('dragging');
        SFX.pick();
        move(e);
      });

      el.addEventListener('pointermove', (e) => { if (dragging) move(e); });

      el.addEventListener('pointerup', (e) => {
        if (!dragging) return;
        dragging = false;
        el.classList.remove('dragging');
        el.style.left = '';
        el.style.top = '';

        const targetRect = (step === 'weigh' ? scaleZone : bowlZone).getBoundingClientRect();
        const hit =
          e.clientX >= targetRect.left - 28 && e.clientX <= targetRect.right + 28 &&
          e.clientY >= targetRect.top - 32 && e.clientY <= targetRect.bottom + 24;
        if (!hit) return;

        if (step === 'weigh' && item.id === 'farina') {
          flourGrams = Math.min(250, flourGrams + item.grams);
          lcd.textContent = `${flourGrams} g / 250 g`;
          scaleEl.classList.add('hit');
          setTimeout(() => scaleEl.classList.remove('hit'), 180);
          SFX.pop(flourGrams >= 250 ? 1.25 : 0.95);
          spawnParticles(e.clientX, e.clientY, '🌾', 7);

          if (flourGrams >= 250) {
            markUsed('farina');
            step = 'eggs';
            stepBadge.textContent = 'Step 2/7';
            instruction.textContent = 'Step 2: Trascina le Uova nella ciotola per romperle (2 volte)!';
            setActiveProp(bowlZone);
            batter.style.opacity = 0.3;
            SFX.chime();
            setTimeout(() => potatoToss('Occhio ai gusci!', '🥚'), 300);
          }
        } else if (step === 'eggs' && item.id === 'uova') {
          eggsBroken++;
          bounceBowl();
          SFX.crack();
          spawnParticles(e.clientX, e.clientY, '🥚', 7);
          batter.style.opacity = eggsBroken === 1 ? 0.48 : 0.65;

          if (eggsBroken >= 2) {
            markUsed('uova');
            step = 'add';
            stepBadge.textContent = 'Step 3/7';
            instruction.textContent = 'Step 3: Metti zucchero, latte e gli ingredienti magici!';
            SFX.chime();
            setTimeout(() => potatoToss('Pazienza extra!', '🕊️'), 300);
          }
        } else if (step === 'add') {
          markUsed(item.id);
          addedOthers++;
          bounceBowl();
          SFX.pop(0.9 + addedOthers * 0.08);
          spawnParticles(e.clientX, e.clientY, item.emoji, 8);
          batter.style.opacity = Math.min(1, 0.65 + addedOthers * 0.07);

          if (addedOthers === 2) setTimeout(() => potatoToss('Un po\' di coccole!', '🤗'), 260);
          else if (addedOthers === 4) setTimeout(() => potatoToss('Un bacio segreto!', '💋'), 260);

          if (addedOthers >= 5) {
            step = 'mix';
            stepBadge.textContent = 'Step 4/7';
            instruction.textContent = 'Step 4: Muovi il dito o il mouse nella ciotola per mescolare!';
            mixBarWrap.style.display = 'block';
            whisk.style.display = 'block';
            SFX.chime();
          }
        }
      });

      function move(e) {
        el.style.left = (e.clientX - el.offsetWidth / 2) + 'px';
        el.style.top = (e.clientY - el.offsetHeight / 2) + 'px';
      }

      container.appendChild(el);
    });
  });
}

// Step 4: Mescolare
bowlZone.addEventListener('pointermove', (e) => {
  if (step !== 'mix' || (e.buttons === 0 && e.pointerType === 'mouse')) return;
  whisk.classList.add('stirring');
  mixProgress = Math.min(100, mixProgress + 2.2);
  mixBar.style.width = mixProgress + '%';
  batter.style.background = mixProgress > 55
    ? 'radial-gradient(circle at 38% 35%, #ffe9ef, #ffb8cb)'
    : 'radial-gradient(circle at 38% 35%, #fff9e6, #f7d9b5)';
  SFX.swirl();

  if (Math.random() < 0.2) spawnParticles(e.clientX, e.clientY, '✨', 2);

  if (mixProgress >= 100) {
    whisk.classList.remove('stirring');
    whisk.style.display = 'none';
    mixBarWrap.style.display = 'none';
    step = 'pour';
    stepBadge.textContent = 'Step 5/7';
    instruction.textContent = 'Step 5: Tocca la tortiera a cuore per versare l\'impasto!';
    setActiveProp(panZone);
    SFX.chime();
  }
});
bowlZone.addEventListener('pointerup', () => whisk.classList.remove('stirring'));

// Step 5 & 7
panZone.addEventListener('click', (e) => {
  if (step === 'pour') {
    panFill.style.opacity = 1;
    SFX.pop(0.85);
    spawnParticles(e.clientX, e.clientY, '💖', 9);
    step = 'bake';
    stepBadge.textContent = 'Step 6/7';
    instruction.textContent = 'Step 6: Tocca il forno illuminato a destra per cuocere!';
    ovenHotspot.classList.add('active');
    potatoToss('Attenta a non bruciarla!', '🔥', ovenHotspot);
  } else if (step === 'decorate') {
    if (e.target.closest('.deco-toolbar') || e.target.closest('#finish-btn')) return;
    const rect = decoLayer.getBoundingClientRect();
    const x = e.clientX - rect.left, y = e.clientY - rect.top;
    if (x < 0 || y < 0 || x > rect.width || y > rect.height) return;

    const d = document.createElement('div');
    d.className = 'cake-deco';
    d.textContent = selectedDeco;
    d.style.left = x + 'px';
    d.style.top = y + 'px';
    decoLayer.appendChild(d);
    decoCount++;
    SFX.pop(1 + Math.min(decoCount * 0.05, 0.4));

    if (decoCount >= 3) finishBtn.style.display = 'inline-block';
  }
});

// Step 6: Forno
ovenHotspot.addEventListener('click', () => {
  if (step !== 'bake') return;
  step = 'baking';
  ovenHotspot.classList.add('baking');
  let sec = 3;
  ovenLabel.textContent = `Cottura: ${sec}s...`;
  SFX.pop(0.9);

  const timer = setInterval(() => {
    sec--;
    if (sec > 0) {
      ovenLabel.textContent = `Cottura: ${sec}s...`;
      SFX.pop(1 + (3 - sec) * 0.12);
    } else {
      clearInterval(timer);
      SFX.ding();
      ovenHotspot.classList.remove('active', 'baking');
      ovenLabel.innerHTML = '🔥 Tocca per<br>infornare!';
      step = 'decorate';
      stepBadge.textContent = 'Step 7/7';
      instruction.textContent = 'Step 7: Decora la torta a cuore cliccandoci sopra!';
      decoToolbar.style.display = 'flex';
      potatoToss('È bellissima!', '🍓', panZone);
    }
  }, 1000);
});

document.querySelectorAll('.deco-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    document.querySelectorAll('.deco-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedDeco = btn.dataset.deco;
    SFX.pick();
  });
});

finishBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  step = 'done';
  finalOverlay.classList.add('active');
  SFX.chime();
  spawnParticles(window.innerWidth / 2, window.innerHeight / 2, '❤️', 16);
});

document.getElementById('restart-btn').addEventListener('click', () => location.reload());

renderShelves();
