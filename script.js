function goTo(n) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const nextPage = document.getElementById('page' + n);
  nextPage.scrollTop = 0;
  nextPage.classList.add('active');
  if (n === 2) confetti('conf1');
  if (n === 9) confetti('conf2');
}

function blowOutCandles() {
  const cake = document.getElementById('cakeDisplay');
  const hint = document.getElementById('cakeHint');
  if (!cake || !hint) return;

  const blownOut = cake.getAttribute('aria-pressed') !== 'true';
  cake.setAttribute('aria-pressed', String(blownOut));
  cake.setAttribute(
    'aria-label',
    blownOut ? 'Candles are out. Tap the cake to light them again' : 'Tap the cake to blow out the candles'
  );
  hint.textContent = blownOut
    ? 'Wish made! Hope your year is full of magic 💙'
    : 'make a wish, then tap the cake to blow out the candles ✨';

  if (blownOut) confetti('conf1');
}

function revealGift(n) {
  setTimeout(() => {
    const c = document.getElementById('rc' + n);
    if (c) c.classList.add('open');
  }, 350);
}

function confetti(id) {
  const wrap = document.getElementById(id);
  if (!wrap) return;
  wrap.innerHTML = '';
  const colors = ['#4e8ec4','#b8d9f2','#1e4d78','#deeef9','#c9a96e','#ffffff','#a8cce8'];
  for (let i = 0; i < 60; i++) {
    const p = document.createElement('div');
    p.className = 'cp';
    const s = 5 + Math.random() * 8;
    p.style.cssText = `left:${Math.random()*100}%;width:${s}px;height:${s}px;background:${colors[~~(Math.random()*colors.length)]};border-radius:${Math.random()>.5?'50%':'2px'};animation-duration:${2+Math.random()*3}s;animation-delay:${Math.random()*2}s;`;
    wrap.appendChild(p);
  }
}

// Floating particles
(function spawnParticles() {
  const container = document.getElementById('particles');
  for (let i = 0; i < 18; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const s = 4 + Math.random() * 10;
    p.style.cssText = `width:${s}px;height:${s}px;left:${Math.random()*100}%;animation-duration:${8+Math.random()*12}s;animation-delay:${Math.random()*10}s;opacity:0;`;
    container.appendChild(p);
  }
})();
