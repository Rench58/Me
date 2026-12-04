(() => {
  const root = document.documentElement;
  const section = document.getElementById('stratum');
  if (!section) return;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = value => Math.min(1, Math.max(0, value));
  const smoothstep = (start, end, value) => {
    const t = clamp((value - start) / Math.max(1, end - start));
    return t * t * (3 - 2 * t);
  };
  let frame = 0;
  let amount = 0;
  let lastTime = 0;
  let first = true;

  function render(now) {
    frame = 0;
    const viewport = window.innerHeight;
    const scroll = window.scrollY;
    const bounds = section.getBoundingClientRect();
    const top = bounds.top + scroll;
    const bottom = bounds.bottom + scroll;
    const maxScroll = Math.max(0, root.scrollHeight - viewport);
    // The entire page darkens as Stratum approaches the centre of the viewport.
    // Clamp the return to white to the real end of the document (short footers).
    const exitEnd = Math.min(bottom - viewport * .1, maxScroll);
    const fullDarkAt = Math.min(top - viewport * .55, exitEnd - viewport * .25);
    const enterStart = Math.min(top - viewport * 1.05, fullDarkAt - viewport * .3);
    const enter = smoothstep(enterStart, fullDarkAt, scroll);
    // Keep a fully black interval even on tall screens with a short contact section.
    const exitStart = Math.min(exitEnd - 1, Math.max(
      fullDarkAt + viewport * .08,
      Math.min(top - viewport * .15, exitEnd - viewport * .18),
      Math.min(bottom - viewport * .45, exitEnd - viewport * .35)
    ));
    const exit = 1 - smoothstep(exitStart, exitEnd, scroll);
    const target = Math.min(enter, exit);
    const elapsed = Math.min(64, Math.max(1, now - lastTime || 16));
    lastTime = now;
    if (first || reducedMotion.matches) amount = target;
    else amount += (target - amount) * (1 - Math.exp(-elapsed / 85));
    first = false;
    if (Math.abs(target - amount) < .001) amount = target;
    const background = Math.round(255 - amount * 247);
    const useLightInk = background < 118;
    // A black/white ink switch avoids gray text disappearing halfway through.
    const ink = useLightInk ? 255 : 0;
    const muted = useLightInk ? Math.min(255, background + 180) : Math.max(0, background - 150);
    const panel = Math.round(230 - amount * 203);
    root.style.setProperty('--page-bg', `rgb(${background},${background},${background})`);
    root.style.setProperty('--page-ink', `rgb(${ink},${ink},${ink})`);
    root.style.setProperty('--page-muted', `rgb(${muted},${muted},${muted})`);
    root.style.setProperty('--page-panel', `rgb(${panel},${panel},${panel})`);
    root.style.setProperty('--page-line', `rgba(${ink},${ink},${ink},.24)`);
    root.style.setProperty('--theme-progress', amount.toFixed(4));
    root.style.colorScheme = useLightInk ? 'dark' : 'light';
    if (amount !== target) schedule();
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(render);
  }
  window.addEventListener('scroll', schedule, { passive:true });
  window.addEventListener('resize', schedule);
  window.addEventListener('hashchange', schedule);
  window.addEventListener('pageshow', () => { first = true; schedule(); });
  window.addEventListener('load', schedule);
  reducedMotion.addEventListener('change', schedule);
  // Re-evaluate positions after lazy images, fonts or viewport dimensions change.
  if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(document.body);
  schedule();
})();
