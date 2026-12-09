// Restaurante Brasil: on a desktop a tel: link usually goes nowhere, so the click copies the number
// and says so in a toast (ask-sonner's model: one toaster, bottom centre, aria-live, 4 s, paused on hover,
// dismissed by dragging it back down the way it came: gestures). Phones keep the plain tel: link.
const desk = matchMedia('(hover: hover) and (pointer: fine)');
const toaster = document.querySelector('.toaster');
const NUMBER = '965 52 54 55';

function toast(html) {
  toaster.querySelector('.toast')?.remove();
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = html;
  toaster.append(el);
  requestAnimationFrame(() => requestAnimationFrame(() => (el.dataset.state = 'open')));

  let timer, left = 4000, started = performance.now();
  const close = () => {
    clearTimeout(timer);
    el.dataset.state = 'closed';
    el.style.removeProperty('--drag');
    el.addEventListener('transitionend', () => el.remove(), { once: true });
    setTimeout(() => el.remove(), 600);
  };
  const run = () => { started = performance.now(); timer = setTimeout(close, left); };
  const pause = () => { clearTimeout(timer); left -= performance.now() - started; };
  el.addEventListener('pointerenter', pause);
  el.addEventListener('pointerleave', () => { if (!el.dataset.dragging) run(); });
  run();

  // Drag down to dismiss: 1:1 with the pointer, rubber-band upwards, distance or velocity decides.
  let y0 = 0, t0 = 0, last = 0, lastT = 0, v = 0;
  el.addEventListener('pointerdown', (e) => {
    if (e.target.closest('a')) return;
    el.setPointerCapture(e.pointerId);
    el.dataset.dragging = '';
    y0 = e.clientY; t0 = lastT = e.timeStamp; last = 0; v = 0; pause();
  });
  el.addEventListener('pointermove', (e) => {
    if (!('dragging' in el.dataset)) return;
    let d = e.clientY - y0;
    if (d < 0) d *= 0.2;
    v = (d - last) / Math.max(1, e.timeStamp - lastT);
    last = d; lastT = e.timeStamp;
    el.style.setProperty('--drag', d + 'px');
  });
  const release = () => {
    if (!('dragging' in el.dataset)) return;
    delete el.dataset.dragging;
    if (last > el.offsetHeight * 0.45 || v > 0.11) close();
    else { el.style.setProperty('--drag', '0px'); run(); }
  };
  el.addEventListener('pointerup', release);
  el.addEventListener('pointercancel', release);
}

document.addEventListener('click', async (e) => {
  const a = e.target.closest('a[data-call]');
  if (!a || !desk.matches || e.metaKey || e.ctrlKey) return;
  e.preventDefault();
  let copied = false;
  try { await navigator.clipboard.writeText(NUMBER); copied = true; } catch {}
  toast(`<p>${copied ? 'Teléfono copiado' : 'Llama al'} ${NUMBER} para reservar.</p><a href="tel:+34965525455">Llamar</a>`);
});
