// One coordinator owns route transitions, motion preferences and local animations.
function createMotion(root, home, load, save) {
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const key = 'omitalienska:ambient';
  const land = home.querySelector('.atlas');

  const running = new Set();
  const durations = getComputedStyle(document.documentElement);
  let enabled = load(key, true), visible = false, active, entered = false;
  function cancel() {
    active?.skipTransition();
    active = null;
    document.documentElement.removeAttribute('data-turn');
    for (const effect of running) effect.cancel();
    running.clear();
  }
  function sync() {
    const reduced = preference.matches;
    if (reduced) cancel();
    const on = !reduced && enabled;
    land.classList.toggle('has-light', on);
    land.classList.toggle('is-lit', on && visible && !document.hidden && !home.hidden);
  }
  function enter() {
    if (!entered && !home.hidden) {
      entered = true;
      if (enabled && !preference.matches) animate(land.querySelector('.headline'), [{opacity:.5},{opacity:1}], 'intro');
    }
    sync();
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([item]) => { visible = item.isIntersecting; sync(); }).observe(land);
  } else visible = true;
  if (preference.addEventListener) preference.addEventListener('change', sync);
  else preference.addListener(sync);
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('storage', e => { if (e.key === key || e.key === null) { enabled = load(key, true); sync(); } });
  function animate(element, frames, token) {
    if (!element?.animate || preference.matches || document.hidden) return;
    const effect = element.animate(frames, {
      duration: parseFloat(durations.getPropertyValue('--time-' + token)),
      easing: durations.getPropertyValue('--ease-out').trim()
    });
    running.add(effect);
    effect.finished.then(() => running.delete(effect), () => running.delete(effect));
  }
  function question(el) {
    animate(el, [{opacity:.62,transform:'translateY(6px)'},{opacity:1,transform:'none'}], 'local');
  }
  function feedback(el) {
    animate(el, [{opacity:.83},{opacity:1}], 'local');
  }
  // Keep the native progress element as the accessible, immediate source of truth.
  function meter(bar, from) {
    if (!bar) return;
    let track = bar.nextElementSibling;
    if (!track?.classList.contains('meter-track')) {
      track = document.createElement('span');
      track.className = 'meter-track';
      track.setAttribute('aria-hidden','true');
      track.append(document.createElement('i'));
      bar.after(track);
    }
    const fill = track.firstChild;
    const end = 'scaleX(' + bar.position + ')';
    fill.style.transform = end;
    if (from != null && from !== bar.position) animate(fill, [{transform:'scaleX(' + from + ')'},{transform:end}], 'turn');
  }
  async function change(kind, update) {
    if (!kind || preference.matches || document.hidden || !document.startViewTransition) return update();
    let applied = false;
    const once = () => { if (!applied) { applied = true; update(); } };
    document.documentElement.dataset.turn = kind;
    let transition;
    try {
      transition = document.startViewTransition(once);
    } catch (error) {
      document.documentElement.removeAttribute('data-turn');
      if (applied) throw error;
      return once();
    }
    active = transition;
    transition.ready.catch(() => {});
    const end = () => {
      if (active !== transition) return;
      active = null;
      document.documentElement.removeAttribute('data-turn');
    };
    transition.finished.then(end, end);
    await transition.updateCallbackDone;
  }
  return { cancel, enter, change, question, feedback, meter, animate };
}
