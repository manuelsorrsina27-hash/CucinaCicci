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
  chop() {
    const ctx = ensureAudio(); if (!ctx) return;
    const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sawtooth'; o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(85, t + 0.09);
    g.gain.setValueAtTime(0.06, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + 0.11);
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

const startOverlay = document.getElementById('start-overlay');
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
const chopperZone = document.getElementById('chopper-zone');
const chopBar = document.getElementById('chop-bar');
const chocoMilkMix = document.getElementById('choco-milk-mix');
const chocoChunks = document.getElementById('choco-chunks');
const chopBlade = document.getElementById('chop-blade');
const panZone = document.getElementById('pan-zone');
const cakeSide = document.getElementById('cake-side');
const cakeBatter = document.getElementById('cake-batter');
const cakeGlaze = document.getElementById('cake-glaze');
const glazeShine = document.getElementById('glaze-shine');
const fillingCanvas = document.getElementById('filling-canvas');
const spreadControls = document.getElementById('spread-controls');
const spreadBar = document.getElementById('spread-bar');
const doneSpreadBtn = document.getElementById('done-spread-btn');
const decoLayer = document.getElementById('deco-layer');
const cakeControls = document.getElementById('cake-controls');
const finishBtn = document.getElementById('finish-btn');
const ovenHotspot = document.getElementById('oven-hotspot');
const ovenLabel = document.getElementById('oven-label');
const potatoHelper = document.getElementById('potato-helper');
const potatoBubble = document.getElementById('potato-bubble');
const finalOverlay = document.getElementById('final-overlay');
const finalText = document.getElementById('final-text');

const fCtx = fillingCanvas.getContext('2d');
const heartPath = new Path2D('M110 148 C110 148 28 100 28 58 C28 36 47 22 68 22 C84 22 99 34 110 46 C121 34 136 22 152 22 C173 22 192 36 192 58 C192 100 110 148 110 148 Z');
const paintedCells = new Set();

let started = false;
let step = 'weigh', flourGrams = 0, eggsBroken = 0, requiredPantry = 0;
let specialAdded = [], mixProgress = 0, chopProgress = 0, bladeAngle = 0;
let selectedDeco = '🍓', decoCount = 0, hasGlaze = false, spreading = false, bubbleTimer;

document.getElementById('play-btn').addEventListener('click', () => {
  started = true;
  ensureAudio();
  SFX.chime();
  startOverlay.classList.add('hidden');
  sayPotato('Iniziamo chef! 👩‍🍳', 2200);
});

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

function sayPotato(text, dur = 2400) {
  potatoBubble.textContent = text;
  potatoBubble.classList.add('visible');
  clearTimeout(bubbleTimer);
  bubbleTimer = setTimeout(() => potatoBubble.classList.remove('visible'), dur);
}

const spots = [20, 27, 63, 71, 78];
const jokes = ['Posso assaggiare? 👀', 'Non ho rubato nulla!', 'Profumino ottimo! 🤤', 'Forzaaa chef!', 'Gnam gnam... cioè no!'];

function roamPotato() {
  if (!started) return;
  const currentLeft = parseFloat(potatoHelper.style.left) || 22;
  const next = spots[Math.floor(Math.random() * spots.length)];
  potatoHelper.classList.toggle('flip', next > currentLeft);
  potatoHelper.style.left = next + '%';

  if (Math.random() < 0.45) {
    setTimeout(() => {
      potatoHelper.classList.add('prank');
      sayPotato(jokes[Math.floor(Math.random() * jokes.length)]);
      const r = potatoHelper.getBoundingClientRect();
      spawnParticles(r.left + r.width / 2, r.top, '✨', 3);
      setTimeout(() => potatoHelper.classList.remove('prank'), 650);
    }, 1500);
  }
}
setInterval(roamPotato, 4200);

potatoHelper.addEventListener('click', () => {
  SFX.pop(1.3);
  potatoHelper.classList.add('prank');
  sayPotato('Ehi, mi fai il solletico! 😆');
  const r = potatoHelper.getBoundingClientRect();
  spawnParticles(r.left + r.width / 2, r.top + 10, '😄', 4);
  setTimeout(() => potatoHelper.classList.remove('prank'), 620);
});

function potatoToss(text, emoji, targetEl) {
  sayPotato(text, 2500);
  if (!targetEl || !targetEl.offsetParent) return;
  potatoHelper.classList.add('toss');
  SFX.toss();

  const pRect = potatoHelper.getBoundingClientRect();
  const tRect = targetEl.getBoundingClientRect();
  const startX = pRect.left + pRect.width * 0.5;
  const startY = pRect.top + pRect.height * 0.35;
  const endX = tRect.left + tRect.width / 2;
  const endY = tRect.top + tRect.height * 0.35;

  const flyer = document.createElement('div');
  flyer.className = 'flying-item';
  flyer.textContent = emoji;
  flyer.style.left = startX + 'px';
  flyer.style.top = startY + 'px';
  document.body.appendChild(flyer);

  const anim = flyer.animate([
    { transform: 'translate(0, 0) scale(0.8) rotate(0deg)' },
    { transform: `translate(${(endX - startX) * 0.5}px, ${Math.min(-90, (endY - startY) - 60)}px) scale(1.25) rotate(-180deg)` },
    { transform: `translate(${endX - startX}px, ${endY - startY}px) scale(0.95) rotate(-360deg)` }
  ], { duration: 580, easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' });

  anim.onfinish = () => {
    flyer.remove();
    if (targetEl === bowlZone) bounceBowl();
    SFX.pop(1.1);
    spawnParticles(endX, endY, emoji, 7);
  };
  setTimeout(() => potatoHelper.classList.remove('toss'), 520);
}

function markUsed(id) {
  const el = document.querySelector(`.item[data-id="${id}"]`);
  if (el) el.classList.add('used');
}

function setActiveProp(propEl) {
  [scaleZone, bowlZone, chopperZone, panZone].forEach(el => el.classList.remove('active'));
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
        if (!started || el.classList.contains('used')) return;
        if (step === 'weigh' && item.id !== 'farina') { SFX.nope(); return; }
        if (step === 'eggs' && item.id !== 'uova') { SFX.nope(); return; }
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
          e.clientX >= targetRect.left - 42 && e.clientX <= targetRect.right + 42 &&
          e.clientY >= targetRect.top - 42 && e.clientY <= targetRect.bottom + 34;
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
            stepBadge.textContent = 'Step 2/9';
            instruction.textContent = 'Step 2: Trascina le Uova nella ciotola (2 volte)!';
            setActiveProp(bowlZone);
            batter.style.opacity = 0.35;
            SFX.chime();
            setTimeout(() => potatoToss('Occhio ai gusci!', '🥚', bowlZone), 300);
          }
        } else if (step === 'eggs' && item.id === 'uova') {
          eggsBroken++;
          bounceBowl();
          SFX.crack();
          spawnParticles(e.clientX, e.clientY, '🥚', 7);
          batter.style.opacity = eggsBroken === 1 ? 0.52 : 0.68;

          if (eggsBroken >= 2) {
            markUsed('uova');
            step = 'add';
            stepBadge.textContent = 'Step 3/9';
            instruction.textContent = 'Step 3: Aggiungi Zucchero e Latte (Amore, Pazienza e Felicità sono opzionali!)';
            SFX.chime();
            setTimeout(() => sayPotato('I magici sono bonus! ✨'), 300);
          }
        } else if (step === 'add') {
          if (!item.special) markUsed(item.id);
          bounceBowl();
          SFX.pop(item.special ? 1.25 : 0.98);
          spawnParticles(e.clientX, e.clientY, item.emoji, 8);
          if (item.special) {
            specialAdded.push(item.label);
            sayPotato(`Che bel tocco di ${item.label}!`);
          } else {
            requiredPantry++;
          }
          batter.style.opacity = Math.min(1, 0.68 + (requiredPantry + specialAdded.length) * 0.07);

          if (requiredPantry >= 2) {
            step = 'mix';
            stepBadge.textContent = 'Step 4/9';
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
  if (step !== 'mix' || (e.buttons === 0 && e.pointerType === 'mouse')) return; e.preventDefault();
  whisk.classList.add('stirring');
  mixProgress = Math.min(100, mixProgress + 2.4);
  mixBar.style.width = mixProgress + '%';
  batter.style.background = mixProgress > 55
    ? 'radial-gradient(circle at 38% 35%, #fff0f4, #ffd1de)'
    : 'radial-gradient(circle at 38% 35%, #fff9e6, #f7d9b5)';
  SFX.swirl();
  if (Math.random() < 0.2) spawnParticles(e.clientX, e.clientY, '✨', 2);

  if (mixProgress >= 100) {
    whisk.classList.remove('stirring');
    whisk.style.display = 'none';
    mixBarWrap.style.display = 'none';
    step = 'pour';
    stepBadge.textContent = 'Step 5/9';
    instruction.textContent = 'Step 5: Tocca la tortiera a cuore per versare l\'impasto!';
    setActiveProp(panZone);
    SFX.chime();
  }
});
bowlZone.addEventListener('pointerup', () => whisk.classList.remove('stirring'));

// Step 5 (versa) e Step 9 (decora)
panZone.addEventListener('click', (e) => {
  if (step === 'pour') {
    cakeBatter.style.opacity = 1;
    SFX.pop(0.85);
    spawnParticles(e.clientX, e.clientY, '💖', 8);
    step = 'bake';
    stepBadge.textContent = 'Step 6/9';
    instruction.textContent = 'Step 6: Tocca il forno illuminato a destra per infornare!';
    ovenHotspot.classList.add('active');
    potatoToss('Inforniamola!', '🔥', ovenHotspot);
  } else if (step === 'decorate') {
    if (e.target.closest('#cake-controls') || e.target.closest('#spread-controls')) return;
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
    if (decoCount >= 1 || hasGlaze) finishBtn.style.display = 'inline-block';
  }
});

// Step 6: Forno -> poi Step 7 (Tritare cioccolato e latte)
ovenHotspot.addEventListener('click', () => {
  if (step !== 'bake') return;
  step = 'baking';
  setActiveProp(null);
  ovenHotspot.classList.add('baking');
  let sec = 3;
  ovenLabel.textContent = `Cottura: ${sec}s...`;
  SFX.pop(0.9);
  sayPotato('Aspettiamo... ⏳');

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
      cakeBatter.setAttribute('fill', '#e3a869');
      cakeSide.setAttribute('fill', '#c98a4b');
      step = 'chop';
      stepBadge.textContent = 'Step 7/9';
      instruction.textContent = 'Step 7: Tocca il tritatutto per tritare cioccolato e latte!';
      setActiveProp(chopperZone);
      sayPotato('Mmm, cioccolato! 🍫');
    }
  }, 1000);
});

// Step 7: Tritatutto cioccolato + latte
chopperZone.addEventListener('click', (e) => {
  if (step !== 'chop') return;
  chopProgress = Math.min(100, chopProgress + 16.7);
  chopBar.style.width = chopProgress + '%';
  bladeAngle += 140;
  chopBlade.style.transform = `rotate(${bladeAngle}deg)`;
  chopperZone.classList.remove('shake');
  void chopperZone.offsetWidth;
  chopperZone.classList.add('shake');

  const ratio = chopProgress / 100;
  chocoChunks.style.opacity = Math.max(0, 1 - ratio * 1.15);
  const r = Math.round(247 - ratio * 155);
  const g = Math.round(237 - ratio * 179);
  const b = Math.round(226 - ratio * 190);
  chocoMilkMix.setAttribute('fill', `rgb(${r},${g},${b})`);
  SFX.chop();
  spawnParticles(e.clientX, e.clientY, '🍫', 3);

  if (chopProgress >= 100) {
    step = 'spread';
    stepBadge.textContent = 'Step 8/9';
    instruction.textContent = 'Step 8: Colora dentro il cuore per spalmare il ripieno al cioccolato!';
    setActiveProp(panZone);
    fillingCanvas.classList.add('active');
    spreadControls.style.display = 'flex';
    SFX.chime();
    sayPotato('Spalma bene dentro! 🎨');
  }
});

// Step 8: "Colora dentro" il cuore per spalmare il ripieno al cioccolato
function paintAt(clientX, clientY) {
  const rect = fillingCanvas.getBoundingClientRect();
  const x = (clientX - rect.left) * (fillingCanvas.width / rect.width);
  const y = (clientY - rect.top) * (fillingCanvas.height / rect.height);

  fCtx.save();
  fCtx.clip(heartPath);
  fCtx.fillStyle = '#6b3e26';
  fCtx.beginPath();
  fCtx.arc(x, y, 16, 0, Math.PI * 2);
  fCtx.fill();
  fCtx.restore();

  if (fCtx.isPointInPath(heartPath, x, y)) {
    const gx = Math.floor(x / 12);
    const gy = Math.floor(y / 12);
    paintedCells.add(`${gx},${gy}`);
    const pct = Math.min(100, Math.round((paintedCells.size / 62) * 100));
    spreadBar.style.width = pct + '%';
    SFX.swirl();
    if (pct >= 45) doneSpreadBtn.style.display = 'inline-block';
    if (pct >= 85 && step === 'spread') finishSpreading();
  }
}

function finishSpreading() {
  if (step !== 'spread') return;
  fCtx.clearRect(0, 0, fillingCanvas.width, fillingCanvas.height);
  fillingCanvas.style.display = 'none';
  fillingCanvas.classList.remove('active');

  const fillLayer = document.getElementById('cake-filling-layer');
  if (fillLayer) fillLayer.style.opacity = 1;
  cakeBatter.setAttribute('fill', '#e3a869');
  cakeBatter.style.opacity = 1;

  spreadControls.style.display = 'none';
  step = 'decorate';
  stepBadge.textContent = 'Step 9/9';
  instruction.textContent = 'Step 9: Glassa e decora la tua torta a cuore!';
  cakeControls.style.display = 'flex';
  finishBtn.style.display = 'inline-block';
  SFX.chime();
  sayPotato('Chiusa col secondo strato! Ora glassa! 😍');
}

fillingCanvas.addEventListener('pointerdown', (e) => {
  if (step !== 'spread') return;
  spreading = true;
  fillingCanvas.setPointerCapture(e.pointerId);
  paintAt(e.clientX, e.clientY);
});
fillingCanvas.addEventListener('pointermove', (e) => {
  if (step !== 'spread') return; if (e.pointerType !== 'mouse' && !spreading) return;
  paintAt(e.clientX, e.clientY);
});
fillingCanvas.addEventListener('pointerup', () => { spreading = false; });
doneSpreadBtn.addEventListener('click', (e) => { e.stopPropagation(); finishSpreading(); });

// Step 9: Glassa e decorazioni
document.querySelectorAll('.glaze-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    document.querySelectorAll('.glaze-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    cakeGlaze.setAttribute('fill', btn.dataset.glaze);
    cakeGlaze.style.opacity = 1;
    glazeShine.style.opacity = 0.72;
    hasGlaze = true;
    SFX.pop(1.15);
    const r = panZone.getBoundingClientRect();
    spawnParticles(r.left + r.width / 2, r.top + r.height / 2, '✨', 5);
  });
});

document.getElementById('clear-glaze-btn').addEventListener('click', (e) => {
  e.stopPropagation();
  document.querySelectorAll('.glaze-btn').forEach(b => b.classList.remove('active'));
  cakeGlaze.style.opacity = 0;
  glazeShine.style.opacity = 0;
  hasGlaze = false;
  SFX.pick();
});

document.querySelectorAll('.deco-btn[data-deco]').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    document.querySelectorAll('.deco-btn[data-deco]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedDeco = btn.dataset.deco;
    SFX.pick();
  });
});

finishBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  step = 'done';
  const extraMsg = specialAdded.length > 0
    ? `Con un tocco speciale di <strong>${Object.entries(specialAdded.reduce((acc, k) => { acc[k] = (acc[k] || 0) + 1; return acc; }, {})).map(([k, v]) => v > 1 ? k + ' ×' + v : k).join(', ')}</strong> e gli scherzetti della tua <strong>Patatina</strong>! ❤️`
    : `Perfetta anche senza ingredienti segreti — grazie agli scherzetti della tua <strong>Patatina</strong>! ❤️`;
  finalText.innerHTML = `Impasto perfetto, cioccolato tritato col latte, ripieno spalmato dentro il cuore e decorato con cura.<br><br>${extraMsg}`;
  finalOverlay.classList.add('active');
  SFX.chime();
  spawnParticles(window.innerWidth / 2, window.innerHeight / 2, '❤️', 16);
});

document.getElementById('restart-btn').addEventListener('click', () => location.reload());

renderShelves();




// Messaggio segreto nella schermata iniziale
const secretOverlay = document.getElementById('secret-overlay');
const secretBtn = document.getElementById('secret-btn');
const closeSecretBtn = document.getElementById('close-secret-btn');
if (secretBtn && secretOverlay && closeSecretBtn) {
  secretBtn.addEventListener('click', () => {
    ensureAudio();
    SFX.chime();
    secretOverlay.classList.add('active');
  });
  closeSecretBtn.addEventListener('click', () => {
    SFX.pick();
    secretOverlay.classList.remove('active');
  });
  secretOverlay.addEventListener('click', (e) => {
    if (e.target === secretOverlay) secretOverlay.classList.remove('active');
  });
}
