const shelves = {
  base: [
    {
      id: 'farina', label: 'Farina 00', grams: 125,
      svg: '<svg viewBox="0 0 60 60"><path d="M16 14h28l4 38H12z" fill="#fff5e4" stroke="#5c3d2e" stroke-width="3"/><text x="30" y="39" font-size="13" font-weight="700" text-anchor="middle" fill="#9c6644">00</text></svg>'
    },
    {
      id: 'uova', label: 'Uova', grams: 0,
      svg: '<svg viewBox="0 0 60 60"><ellipse cx="30" cy="32" rx="15" ry="20" fill="#fde4cf" stroke="#5c3d2e" stroke-width="3"/></svg>'
    }
  ],
  pantry: [
    {
      id: 'zucchero', label: 'Zucchero', grams: 0,
      svg: '<svg viewBox="0 0 60 60"><rect x="16" y="18" width="28" height="32" rx="6" fill="#ffe5ec" stroke="#5c3d2e" stroke-width="3"/><rect x="20" y="11" width="20" height="7" rx="2" fill="#ff9ebb" stroke="#5c3d2e" stroke-width="3"/></svg>'
    },
    {
      id: 'latte', label: 'Latte', grams: 0,
      svg: '<svg viewBox="0 0 60 60"><path d="M22 10h16l4 12v30H18V22z" fill="#fff" stroke="#5c3d2e" stroke-width="3"/><rect x="18" y="31" width="24" height="10" fill="#bde0fe"/></svg>'
    }
  ],
  magic: [
    {
      id: 'amore', label: 'Amore', special: true, grams: 0,
      svg: '<svg viewBox="0 0 60 60"><path d="M30 50S8 36 8 20a12 12 0 0 1 22-6 12 12 0 0 1 22 6c0 16-22 30-22 30z" fill="#ff758f" stroke="#5c3d2e" stroke-width="3"/></svg>'
    },
    {
      id: 'pazienza', label: 'Pazienza', special: true, grams: 0,
      svg: '<svg viewBox="0 0 60 60"><circle cx="30" cy="31" r="18" fill="#d8f3dc" stroke="#5c3d2e" stroke-width="3"/><text x="30" y="37" font-size="16" text-anchor="middle">🕊️</text></svg>'
    },
    {
      id: 'felicita', label: 'Felicità', special: true, grams: 0,
      svg: '<svg viewBox="0 0 60 60"><polygon points="30,6 37,22 54,24 41,36 45,53 30,44 15,53 19,36 6,24 23,22" fill="#ffd166" stroke="#5c3d2e" stroke-width="3"/></svg>'
    }
  ]
};

const scale = document.getElementById('scale');
const lcd = document.getElementById('lcd');
let totalGrams = 0;

function spawnParticles(x, y, emoji) {
  for (let i = 0; i < 6; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.textContent = emoji;
    p.style.left = (x + (Math.random() * 44 - 22)) + 'px';
    p.style.top = (y + (Math.random() * 18 - 9)) + 'px';
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 850);
  }
}

Object.entries(shelves).forEach(([key, list]) => {
  const container = document.getElementById('shelf-' + key);
  list.forEach(item => {
    const el = document.createElement('div');
    el.className = 'item' + (item.special ? ' special' : '');
    el.innerHTML = `${item.svg}<span>${item.label}</span>`;

    let dragging = false;
    el.addEventListener('pointerdown', (e) => {
      dragging = true;
      el.setPointerCapture(e.pointerId);
      el.classList.add('dragging');
      move(e);
    });
    el.addEventListener('pointermove', (e) => { if (dragging) move(e); });
    el.addEventListener('pointerup', (e) => {
      if (!dragging) return;
      dragging = false;
      el.classList.remove('dragging');
      el.style.left = '';
      el.style.top = '';
      const r = scale.getBoundingClientRect();
      if (e.clientX >= r.left - 24 && e.clientX <= r.right + 24 && e.clientY >= r.top - 30 && e.clientY <= r.bottom + 20) {
        totalGrams += item.grams || 10;
        lcd.textContent = `${totalGrams} g`;
        scale.classList.add('hit');
        spawnParticles(e.clientX, e.clientY, item.id === 'farina' ? '🌾' : '✨');
        setTimeout(() => scale.classList.remove('hit'), 180);
      }
    });
    function move(e) {
      el.style.left = (e.clientX - el.offsetWidth / 2) + 'px';
      el.style.top = (e.clientY - el.offsetHeight / 2) + 'px';
    }
    container.appendChild(el);
  });
});
