(() => {
  const style = document.createElement('style');
  style.textContent = `
    body { isolation:isolate; background-color:#000; }
    .games article { background:rgba(8,11,8,.72); }
    .code-rain {
      position:fixed; inset:0; z-index:-1; overflow:hidden;
      pointer-events:none; user-select:none; contain:strict;
      mask-image:linear-gradient(90deg,#000,#0007 18% 82%,#000);
    }
    .code-rain span {
      position:absolute; top:0; writing-mode:vertical-rl; text-orientation:upright;
      color:#36ff37; font:700 15px/18px Consolas,monospace;
      white-space:nowrap; mask-image:linear-gradient(transparent,#000 90%);
      animation:code-drop var(--time) linear infinite;
    }
    .code-rain span::after { content:attr(data-tip); color:#beffbe; text-shadow:0 0 7px #36ff37; }
    @keyframes code-drop { from { transform:translateY(-100%) } to { transform:translateY(100vh) } }
    .code-paused .code-rain span, .code-paused .rain i, .code-paused .typed::after,
    body:has(#stage:fullscreen) .code-rain span { animation-play-state:paused; }
    header .fx {
      margin-left:auto; padding:0; width:32px; height:32px; flex:none;
      border:1px solid #36ff3766; border-radius:50%; font-size:13px;
      background:#000; color:#36ff37;
    }
    button.fx:hover { background:#36ff37; color:#000; }
    @media(max-width:400px) { header { gap:8px; font-size:13px; } header .brand { gap:6px; font-size:16px; } }
    @media(prefers-reduced-motion:reduce) {
      .code-rain span { animation-play-state:paused; }
      button.fx { display:none; }
    }
  `;
  document.head.append(style);
  const layer = document.createElement('div');
  layer.className = 'code-rain';
  layer.setAttribute('aria-hidden','true');
  document.body.prepend(layer);
  const symbols = '01{}01[]01<>01/;=+';
  const glyph = () => symbols[Math.floor(Math.random()*symbols.length)];
  function fill() {
    const count = Math.min(180, Math.ceil(innerWidth/24) * Math.ceil(innerHeight/640));
    if (layer.childElementCount === count) return;
    layer.replaceChildren();
    for (let i = 0; i < count; i++) {
      const line = document.createElement('span');
      line.textContent = Array.from({length:10 + Math.floor(Math.random()*10)}, glyph).join('');
      line.dataset.tip = glyph();
      line.style.left = (i * 100 / count) + '%';
      line.style.opacity = .28 + Math.random() * .33;
      const seconds = 8 + Math.random()*8;
      line.style.setProperty('--time', seconds + 's');
      line.style.animationDelay = -(Math.random() * seconds) + 's';
      layer.append(line);
    }
  }
  fill();
  window.addEventListener('resize', fill);
  let button = document.querySelector('button.fx');
  if (!button) {
    button = document.createElement('button');
    button.type = 'button';
    button.className = 'fx';
    document.querySelector('header a:last-child').before(button);
  }
  function pause(stopped) {
    document.body.classList.toggle('code-paused', stopped);
    button.title = (stopped ? 'Play' : 'Pause') + ' code animation';
    button.setAttribute('aria-label', button.title);
    button.textContent = stopped ? '▶' : 'Ⅱ';
  }
  let paused = false;
  try { paused = localStorage.getItem('tl-code-paused') === 'true'; } catch {}
  pause(paused);
  button.onclick = () => {
    paused = !paused;
    pause(paused);
    try { localStorage.setItem('tl-code-paused', String(paused)); } catch {}
  };
})();
