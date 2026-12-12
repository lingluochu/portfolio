(() => {
  const root = document.documentElement;
  const hero = document.querySelector('.hero');
  const film = document.querySelector('#hero-film');
  const screen = document.querySelector('#hero-screen');
  const seam = screen.querySelector('.hero-seam');
  const panel = document.querySelector('#scene-info');
  const dialog = document.querySelector('#detail');
  const archive = document.querySelector('#archive-grid');
  const toggle = document.querySelector('#motion-toggle');
  const label = document.querySelector('#motion-label');
  const precise = matchMedia('(hover: hover) and (pointer: fine)');
  const ease = 'cubic-bezier(.22,.74,.23,1)';
  const animations = new Map();
  let active = root.dataset.motion === 'active';
  let heroInView = true;
  let filmRequest = null;
  let outgoing = null;

  function play(target, frames, duration, delay = 0, easing = ease) {
    if (!active || !target?.animate) return null;
    animations.get(target)?.cancel();
    const animation = target.animate(frames, { duration, delay, easing, fill:'backwards' });
    animations.set(target, animation);
    const forget = () => {
      if (animations.get(target) === animation) animations.delete(target);
    };
    animation.onfinish = forget;
    animation.oncancel = forget;
    return animation;
  }

  function rise(target, distance = 16, duration = 480, delay = 0, opacity = 0) {
    play(target, [
      { opacity, translate:'0 ' + distance + 'px' },
      { opacity:1, translate:'0 0' },
    ], duration, delay);
  }

  function canMove() {
    return active && heroInView && !document.hidden && !dialog.open;
  }

  function reconcileFilm() {
    const moving = canMove();
    hero.toggleAttribute('data-running', moving);
    const showingFilm = moving && hero.dataset.scene === 'film';
    if (!showingFilm) {
      film.pause();
      if (!active) film.removeAttribute('data-playing');
      return;
    }
    if (!film.getAttribute('src')) film.src = film.dataset.src;
    if (!film.paused || filmRequest) return;
    filmRequest = film.play()
      .then(() => {
        if (canMove() && hero.dataset.scene === 'film') film.setAttribute('data-playing', '');
        else film.pause();
      })
      .catch(() => {})
      .finally(() => { filmRequest = null; });
  }

  function clearOutgoing() {
    outgoing?.classList.remove('is-under');
    outgoing = null;
  }

  function sync() {
    root.dataset.motion = active ? 'active' : 'paused';
    label.textContent = active ? '暂停动效' : '播放动效';
    if (!active) {
      for (const animation of animations.values()) animation.cancel();
      animations.clear();
      clearOutgoing();
      for (const media of dialog.querySelectorAll('.sweep')) media.classList.remove('sweep');
      screen.style.removeProperty('--pan-x');
      screen.style.removeProperty('--pan-y');
    }
    reconcileFilm();
  }

  toggle.addEventListener('click', () => {
    active = !active;
    sync();
  });
  document.addEventListener('visibilitychange', reconcileFilm);
  new IntersectionObserver(([entry]) => {
    heroInView = entry.intersectionRatio > .16;
    reconcileFilm();
  }, { threshold:[0,.16] }).observe(hero);

  function mask(front, direction) {
    const start = direction > 0 ? 0 : 100;
    const edge = start + front * direction;
    return 'polygon(' + start + '% 0,' + (edge + 6 * direction) + '% 0,' +
      (edge - 2 * direction) + '% 47%,' + (edge + 4 * direction) + '% 100%,' + start + '% 100%)';
  }

  hero.addEventListener('portfolio:scene', ({detail: {from,to,direction}}) => {
    reconcileFilm();
    for (const scene of screen.querySelectorAll('.scene')) animations.get(scene)?.cancel();
    clearOutgoing();
    if (!canMove()) return;
    outgoing = from;
    from.classList.add('is-under');
    const transition = play(to, [
      { clipPath:mask(-12,direction) },
      { clipPath:mask(112,direction) },
    ], 880, 0, 'cubic-bezier(.31,.6,.22,1)');
    if (transition) {
      transition.addEventListener('finish', () => {
        if (outgoing === from) clearOutgoing();
      }, { once:true });
    } else clearOutgoing();

    play(seam, [
      { opacity:0, translate:-60 * direction + '% 0' },
      { opacity:.77, offset:.27 },
      { opacity:.56, offset:.64 },
      { opacity:0, translate:60 * direction + '% 0' },
    ], 880, 0, 'cubic-bezier(.31,.6,.22,1)');
    rise(panel, 9, 440, 103, .2);
  });

  hero.addEventListener('pointermove', event => {
    if (!canMove() || !precise.matches || event.pointerType === 'touch') return;
    const bounds = hero.getBoundingClientRect();
    screen.style.setProperty('--pan-x', (event.clientX / bounds.width - .5) * 15 + 'px');
    screen.style.setProperty('--pan-y', ((event.clientY - bounds.top) / bounds.height - .5) * 11 + 'px');
  }, { passive:true });
  hero.addEventListener('pointerleave', () => {
    screen.style.removeProperty('--pan-x');
    screen.style.removeProperty('--pan-y');
  });

  const reveals = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      reveals.unobserve(target);
      const delay = target.classList.contains('project-card') ? Math.min(150, [...target.parentElement.children].indexOf(target) % 4 * 43) : 0;
      rise(target, 21, 570, delay, .15);
    }
  }, { threshold:.11 });
  for (const target of document.querySelectorAll('.reveal')) reveals.observe(target);
  function revealFilteredCards(event) {
    const visible = [...event.currentTarget.children].filter(card => !card.hidden);
    for (const [index, card] of visible.entries()) {
      rise(card, 13, 360, Math.min(index,5) * 38, .2);
    }
  }
  archive.addEventListener('portfolio:archive', revealFilteredCards);
  document.querySelector('#selected-grid').addEventListener('portfolio:featured', revealFilteredCards);
  document.querySelector('#awards-list').addEventListener('portfolio:awards', revealFilteredCards);

  document.addEventListener('pointermove', event => {
    if (!active || !precise.matches || event.pointerType === 'touch') return;
    const card = event.target.closest('.project-card');
    if (!card) return;
    const bounds = card.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    card.style.setProperty('--light-x', x * 100 + '%');
    card.style.setProperty('--light-y', y * 100 + '%');
    card.style.setProperty('--tilt-x', (x - .5) * 5 + 'deg');
    card.style.setProperty('--tilt-y', (.5 - y) * 5 + 'deg');
  }, { passive:true });

  function exhibit(visual, start = 0) {
    if (!active || !visual) return;
    visual.classList.remove('sweep');
    void visual.offsetWidth;
    visual.classList.add('sweep');
    play(visual, [
      { opacity:.52, clipPath:'inset(0 7% 0 7% round 9px)' },
      { opacity:1, clipPath:'inset(0 0 0 0 round 9px)' },
    ], 575, start);
    play(visual.querySelector('img'), [{scale:1.065},{scale:1}], 750, start);
  }

  dialog.addEventListener('portfolio:detail', ({detail: {replacing}}) => {
    reconcileFilm();
    const content = dialog.querySelector('.detail-body');
    const start = replacing ? 16 : 105;
    play(content.querySelector('.detail-title'), [
      { opacity:.42, translate:'0 15px', clipPath:'inset(0 0 77% 0)' },
      { opacity:1, translate:'0 0', clipPath:'inset(0 0 -7px 0)' },
    ], 440, start);
    rise(content.querySelector('.detail-intro'), 10, 410, start + 56);
    rise(content.querySelector('.detail-tags'), 8, 390, start + 84, .2);
    exhibit(content.querySelector('.media-display'), start + 70);
    content.querySelectorAll('.detail-facts, .detail-actions, .media-tabs, .detail-note, .detail-related').forEach((element,index) => {
      rise(element, 10, 390, start + 120 + 34 * index, .22);
    });
  });
  dialog.addEventListener('portfolio:media', ({detail}) => exhibit(detail.screen));
  dialog.addEventListener('close', reconcileFilm);
  document.addEventListener('focusin', event => {
    for (const [element, animation] of animations) {
      if (element.contains(event.target) && !element.matches('.scene, .hero-seam')) animation.cancel();
    }
  });

  toggle.hidden = false;
  sync();
  if (scrollY < 70 && !dialog.open) {
    hero.querySelectorAll('.hero-copy > *').forEach((element,index) => rise(element, index === 1 ? 24 : 12, 560, index * 55, .16));
  }
})();
