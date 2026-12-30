// Keep the first authors, Weiran and the final author in publication order.
function shortenAuthors(row) {
  const names = [...row.children];
  if (names.length <= 8) return;
  const full = document.createElement('span');
  const brief = document.createElement('span');
  const fewer = document.createElement('button');
  fewer.type = 'button';
  fewer.className = 'fewer';
  fewer.textContent = 'fewer authors';
  full.hidden = true;
  full.append(...row.childNodes, fewer);
  let omitted = 0;
  names.forEach((name, i) => {
    if (i > 1 && i < names.length - 1 && !name.querySelector('strong')) {
      omitted++;
      return;
    }
    if (omitted === 1) {
      brief.append(names[i - 1].cloneNode(true), ' ');
    } else if (omitted) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = omitted + ' more';
      button.setAttribute('aria-label', button.textContent + ', show all ' + names.length + ' authors');
      button.addEventListener('click', () => {
        full.hidden = false;
        brief.hidden = true;
        fewer.focus({preventScroll: true});
      });
      brief.append(button, ', ');
    }
    brief.append(name.cloneNode(true), ' ');
    omitted = 0;
  });
  fewer.addEventListener('click', () => {
    full.hidden = true;
    brief.hidden = false;
    brief.querySelector('button').focus({preventScroll: true});
  });
  row.append(brief, full);
}

// Sample the portrait only on first contact. Each dot returns to its place
// after the pointer passes. The original photograph remains an ordinary link.
function addPortraitEffect(link) {
  const photo = link.querySelector('img');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const size = 78;
  let ctx, dots, frame, then;
  const pointer = { x: 0, y: 0, time: 0 };

  function sample() {
    const canvas = document.createElement('canvas');
    ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.width = canvas.height = size;
    ctx.drawImage(photo, 0, 0, size, size);
    const data = ctx.getImageData(0, 0, size, size).data;
    dots = Array.from({ length: size * size }, (_, i) => {
      const k = i * 4;
      const grey = (.3 * data[k] + .59 * data[k + 1] + .11 * data[k + 2]) / 255;
      return { x: i % size + .5, y: Math.floor(i / size) + .5,
        radius: .575 * Math.sqrt(1 - grey), dx: 0, dy: 0, vx: 0, vy: 0, alpha: 0 };
    });
    canvas.width = canvas.height = size * 7;
    ctx.scale(7, 7);
    canvas.setAttribute('aria-hidden', 'true');
    link.append(canvas);
  }

  function paint(now) {
    ctx.clearRect(0, 0, size, size);
    frame = null;
    const dt = Math.min(1.5, Math.max(.1, (now - then) / 16.67));
    then = now;
    const elapsed = now - pointer.time;
    if (elapsed > 1150 || motion.matches) return;
    const strength = Math.min(1, Math.max(0, (470 - elapsed) / 260));
    const damping = Math.pow(.74, dt);
    ctx.fillStyle = 'white';
    for (const dot of dots) {
      const x = dot.x - pointer.x, y = dot.y - pointer.y;
      const r = Math.hypot(x, y);
      const influence = Math.max(0, 1 - r / 19) * strength;
      const force = .057 * influence * influence / (1 + r * .18);
      dot.vx = (dot.vx + ((x - y * .32) * force - dot.dx * .16) * dt) * damping;
      dot.vy = (dot.vy + ((y + x * .32) * force - dot.dy * .16) * dt) * damping;
      dot.dx += dot.vx * dt;
      dot.dy += dot.vy * dt;
      dot.alpha += (Math.min(1, influence * 2) - dot.alpha) * dt * .22;
      if (dot.alpha < .01) continue;
      ctx.globalAlpha = dot.alpha;
      ctx.fillRect(dot.x - .5, dot.y - .5, 1, 1);
    }
    ctx.fillStyle = '#202020';
    for (const dot of dots) {
      if (dot.alpha < .01) continue;
      ctx.globalAlpha = dot.alpha;
      ctx.beginPath();
      ctx.arc(dot.x + dot.dx, dot.y + dot.dy, dot.radius, 0, 2 * Math.PI);
      ctx.fill();
    }
    frame = requestAnimationFrame(paint);
  }

  function move(event) {
    if (motion.matches || !photo.complete || !photo.naturalWidth) return;
    if (!dots) sample();
    if (!ctx) return;
    const rect = photo.getBoundingClientRect();
    pointer.x = (event.clientX - rect.left) * size / rect.width;
    pointer.y = (event.clientY - rect.top) * size / rect.height;
    pointer.time = performance.now();
    if (!frame) {
      then = pointer.time;
      frame = requestAnimationFrame(paint);
    }
  }
  link.addEventListener('pointermove', move);
  link.addEventListener('pointerdown', move);
}
addPortraitEffect(document.querySelector('.portrait'));

// Photography stays in place until a reader lingers on one of the work links.
const notes = document.querySelector('#research-notes').content;
const compact = matchMedia('(max-width: 51rem), (hover: none)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const intro = document.querySelector('.intro');
let pending;

// A small schematic, independent of the measured Lattice experiment.
function drawSwarm(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.scale(3, 3);
  const peaks = [[49, 51], [133, 32], [99, 107], [179, 91]];
  const terrain = new Path2D();
  for (const [x, y] of peaks) {
    for (let r = 10; r < 46; r += 10) {
      terrain.moveTo(x + r, y);
      for (let k = 1; k <= 80; k++) {
        const a = k * Math.PI / 40;
        const d = r * (1 + .12 * Math.sin(3 * a) + .08 * Math.sin(2 * a));
        terrain.lineTo(x + d * Math.cos(a), y + .78 * d * Math.sin(a));
      }
    }
  }

  // A fixed seed keeps the picture consistent when the visitor returns.
  let seed = 17;
  function random() {
    seed = seed * 16807 % 2147483647;
    return seed / 2147483647;
  }
  const dots = Array.from({length: 1024}, () => {
    const x = 6 + random() * 208, y = 4 + random() * 140;
    const dist = ([u, v]) => (x - u) ** 2 + (y - v) ** 2;
    const [u, v] = peaks.reduce((a, b) => dist(a) < dist(b) ? a : b);
    return {x, y, dx: u - x, dy: v - y, speed: .22 + random() * .7, phase: random() * 6.28};
  });
  const start = performance.now();
  function draw(now) {
    if (!canvas.isConnected) return;
    const t = reducedMotion.matches ? 1 : Math.min(1, Math.max(0, (now - start) / 2500));
    ctx.clearRect(0, 0, 220, 148);
    ctx.strokeStyle = '#ccd1d5';
    ctx.lineWidth = .65;
    ctx.stroke(terrain);
    ctx.fillStyle = '#1067ba';
    const drift = Math.sin(t * Math.PI) * 6;
    for (const dot of dots) {
      const step = t * (2 - t) * dot.speed;
      const x = dot.x + dot.dx * step + drift * Math.cos(dot.phase + t * 5);
      const y = dot.y + dot.dy * step + drift * Math.sin(dot.phase + t * 5);
      ctx.fillRect(x - .72, y - .72, 1.44, 1.44);
    }
    if (t < 1) requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}

function makeNote(template) {
  const note = template.cloneNode(true);
  const canvas = note.querySelector('canvas');
  if (canvas) drawSwarm(canvas);
  if (reducedMotion.matches) note.querySelectorAll('animate').forEach(el => el.remove());
  const path = note.querySelector('.route');
  if (path && !reducedMotion.matches) {
    const dot = note.querySelector('circle');
    const length = path.getTotalLength();
    const start = performance.now();
    function travel(now) {
      if (!note.isConnected || reducedMotion.matches) return;
      const t = Math.max(0, Math.min(1, (now - start) / Number(path.dataset.duration)));
      const point = path.getPointAtLength(t * length);
      dot.setAttribute('cx', point.x);
      dot.setAttribute('cy', point.y);
      if (t < 1) requestAnimationFrame(travel);
    }
    requestAnimationFrame(travel);
  }
  return note;
}

function setSwarmButton(button, expanded) {
  const zh = document.documentElement.lang === 'zh-CN';
  button.textContent = expanded ? (zh ? '收起示意图' : 'Hide swarm') : (zh ? '搜索示意图' : 'See the swarm');
  button.setAttribute('aria-expanded', String(expanded));
}

function dismissNote() {
  clearTimeout(pending);
  intro.querySelector('.note')?.remove();
  const button = intro.querySelector('.swarm-toggle[aria-expanded=true]');
  if (button) setSwarmButton(button, false);
}
compact.addEventListener('change', dismissNote);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') dismissNote();
});

function addPreview(link, template) {
  function show(event) {
    if (compact.matches || event.pointerType === 'touch') return;
    dismissNote();
    pending = setTimeout(() => intro.append(makeNote(template)), 180);
  }
  function hide() {
    if (!compact.matches) dismissNote();
  }
  link.addEventListener('pointerenter', show);
  link.addEventListener('pointerleave', hide);
  link.addEventListener('focus', show);
  link.addEventListener('blur', hide);
}

intro.querySelectorAll('[data-note]').forEach(link => {
  const template = notes.querySelector('[data-paper="' + link.dataset.note + '"]');
  if (template) addPreview(link, template);
  if (link.dataset.note !== 'lattice' || !template) return;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'swarm-toggle';
  setSwarmButton(button, false);
  const paragraph = link.closest('p');
  paragraph.append(' ', button);
  button.addEventListener('click', () => {
    if (button.getAttribute('aria-expanded') === 'true') return dismissNote();
    paragraph.after(makeNote(template));
    setSwarmButton(button, true);
  });
});

document.querySelectorAll('.paper').forEach(paper => {
  shortenAuthors(paper.querySelector('.authors'));
  const figure = paper.querySelector('figure');
  const detail = figure.parentElement;
  const link = paper.querySelector('.show');
  const template = notes.querySelector('[data-paper="' + paper.id + '"]');
  const sketch = document.createElement('button');
  let active;

  if (template) {
    // Expose the same small illustrations when there is no room for hover previews.
    sketch.type = 'button';
    sketch.textContent = 'sketch';
    sketch.className = 'sketch';
    link.after(sketch);
    sketch.addEventListener('click', () => toggle(sketch));
    compact.addEventListener('change', () => {
      if (active === sketch) toggle(sketch);
    });
  }

  [link, sketch].forEach(control => {
    control.setAttribute('aria-controls', detail.id);
    control.setAttribute('aria-expanded', 'false');
  });

  async function toggle(control) {
    const close = control === active;
    if (active) {
      active.textContent = active === link ? 'figure' : 'sketch';
      active.setAttribute('aria-expanded', 'false');
      detail.querySelector('.note')?.remove();
      figure.hidden = true;
      active = null;
    }
    if (close) return;
    active = control;
    active.focus({preventScroll: true});
    active.setAttribute('aria-expanded', 'true');
    active.textContent = 'hide ' + active.textContent;
    const scrollStart = window.scrollY;
    if (active === link) {
      figure.hidden = false;
      const image = figure.querySelector('img');
      image.loading = 'eager';
      await image.decode().catch(() => {});
    } else {
      detail.append(makeNote(template));
    }
    if (active === control && scrollStart === window.scrollY) {
      paper.scrollIntoView({block: 'nearest', behavior: reducedMotion.matches ? 'instant' : 'smooth'});
    }
  }
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    toggle(link);
  });
  paper.addEventListener('keydown', event => {
    if (event.key === 'Escape' && active) {
      active.focus({preventScroll: true});
      toggle(active);
    }
  });
});
