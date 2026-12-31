(() => {
  const strip = document.getElementById('ny-strip');
  if (!strip) return;
  const status = document.getElementById('ny-status');
  const countdown = document.getElementById('ny-countdown');
  const messages = document.getElementById('ny-messages');
  const nodes = [...messages.querySelectorAll('.ny-message')];
  const toggle = document.getElementById('ny-snow-toggle');
  const canvas = document.getElementById('ny-snow');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const target = new Date('2027-01-01T00:00:00');

  const before = [
    ['“i\'ll lock in next year” starts tomorrow', 'pick your 2027 track before midnight'],
    ['new year, $0 tuition, zero excuses'],
    ['55 careers ready for day 1 of 2027']
  ];
  const after = [
    ['happy new year', 'open a book and make day 1 count'],
    ['new year, $0 tuition, zero excuses'],
    ['55 careers ready for your 2027 lock-in']
  ];
  let phase = null;
  let active = 0;

  function setText(el, value) {
    if (el.textContent !== value) el.textContent = value;
  }
  function tick() {
    const now = new Date();
    const diff = target.getTime() - now.getTime();
    const live = diff <= 0;
    if (phase !== live) {
      phase = live;
      strip.classList.toggle('is-live', live);
      (live ? after : before).forEach((parts, i) => {
        nodes[i].replaceChildren(document.createTextNode(parts[0]));
        if (parts[1]) {
          const sep = document.createElement('span');
          sep.textContent = '·';
          nodes[i].append(document.createTextNode(' '), sep, document.createTextNode(' ' + parts[1]));
        }
      });
    }
    countdown.hidden = live;
    if (live) {
      const day = Math.round((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(2027, 0, 1)) / 86400000) + 1;
      setText(status, '2027 LOCK-IN IS LIVE · DAY ' + day);
      return;
    }
    setText(status, '2027 LOCK-IN STARTS IN');
    const total = Math.ceil(diff / 1000);
    const days = Math.floor(total / 86400);
    const h = Math.floor((total % 86400) / 3600);
    const m = Math.floor((total % 3600) / 60);
    const sec = total % 60;
    const pad = n => String(n).padStart(2, '0');
    setText(countdown, (days ? days + 'd ' : '') + h + 'h ' + pad(m) + 'm ' + pad(sec) + 's');
  }
  function show(index) {
    nodes[active].classList.remove('is-active');
    nodes[active].setAttribute('aria-hidden', 'true');
    active = index;
    nodes[active].classList.add('is-active');
    nodes[active].removeAttribute('aria-hidden');
  }
  nodes.forEach((n, i) => { if (i) n.setAttribute('aria-hidden', 'true'); });

  let paused = false;
  strip.addEventListener('mouseenter', () => { paused = true; });
  strip.addEventListener('mouseleave', () => { paused = false; });
  setInterval(() => {
    if (document.hidden || motion.matches || paused || strip.contains(document.activeElement)) return;
    show((active + 1) % nodes.length);
  }, 5500);

  tick();
  setInterval(tick, 250);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) tick(); });

  const ctx = canvas.getContext('2d');
  let enabled = true;
  try { enabled = window.localStorage.getItem('zero-ny-snow') !== 'off'; } catch (_) {}
  let width = 0, height = 0, frame = 0, last = 0;
  const rand = (a, b) => a + Math.random() * (b - a);
  const flakes = Array.from({ length: window.innerWidth < 650 ? 20 : 28 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: rand(1.4, 3.1),
    speed: rand(9, 22),
    phase: rand(0, Math.PI * 2),
    drift: rand(4, 12),
    crystal: Math.random() > .45
  }));

  function draw() {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = '#8c7048';
    ctx.fillStyle = '#8c7048';
    ctx.lineWidth = .85;
    ctx.lineCap = 'round';
    for (const f of flakes) {
      ctx.beginPath();
      if (f.crystal) {
        for (let k = 0; k < 3; k++) {
          const a = k * Math.PI / 3 + f.phase * .15;
          const dx = Math.cos(a) * f.r;
          const dy = Math.sin(a) * f.r;
          ctx.moveTo(f.x * width - dx, f.y * height - dy);
          ctx.lineTo(f.x * width + dx, f.y * height + dy);
        }
        ctx.stroke();
      } else {
        ctx.arc(f.x * width, f.y * height, f.r * .55, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (enabled && !motion.matches) draw();
  }
  function animate(t) {
    frame = 0;
    if (!enabled || motion.matches || document.hidden) return;
    const dt = last ? Math.min((t - last) / 1000, .05) : 0;
    last = t;
    for (const f of flakes) {
      f.phase += dt * .65;
      f.y += f.speed * dt / Math.max(height, 1);
      f.x += Math.sin(f.phase) * f.drift * dt / Math.max(width, 1);
      if (f.y > 1.02) {
        f.y = -.02;
        f.x = Math.random();
      }
    }
    draw();
    frame = requestAnimationFrame(animate);
  }
  function syncSnow() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
    const on = enabled && !motion.matches;
    canvas.hidden = !on;
    toggle.setAttribute('aria-pressed', String(on));
    toggle.title = on ? 'Pause snowfall' : 'Turn on snowfall';
    if (ctx) ctx.clearRect(0, 0, width, height);
    if (on) {
      draw();
      if (!document.hidden) frame = requestAnimationFrame(animate);
    }
  }
  toggle.addEventListener('click', () => {
    enabled = !enabled;
    try { window.localStorage.setItem('zero-ny-snow', enabled ? 'on' : 'off'); } catch (_) {}
    syncSnow();
  });
  window.addEventListener('resize', resize);
  motion.addEventListener('change', syncSnow);
  document.addEventListener('visibilitychange', syncSnow);
  resize();
  syncSnow();
})();
