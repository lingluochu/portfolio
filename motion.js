'use strict';

const vertexSource = `#version 300 es
out vec2 vUv;

void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = vec2(p.x, 1.0 - p.y);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

const fragmentSource = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 color;

uniform sampler2D uFrom;
uniform sampler2D uTo;
uniform vec4 uFromCrop;
uniform vec4 uToCrop;
uniform int uFromWorld;
uniform int uToWorld;
uniform vec2 uPointer;
uniform float uTime;
uniform float uProgress;
uniform float uDirection;
uniform float uScroll;
uniform float uAspect;

float oval(vec2 point, vec2 center, vec2 extent) {
  return 1.0 - smoothstep(0.48, 1.0, length((point - center) / extent));
}

vec2 hash(vec2 p) {
  vec2 h = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return fract(sin(h) * 43758.5453);
}

float flecks(vec2 uv, float density, vec2 wind, vec2 shape) {
  vec2 cell = uv * vec2(density * 1.777, density) - wind * uTime;
  vec2 noise = hash(floor(cell));
  vec2 position = (fract(cell) - (0.15 + noise * 0.7)) * shape;
  float distance = length(position);
  float core = 1.0 - smoothstep(0.01, 0.09, distance);
  float glow = exp(-distance * distance * 36.0);
  float pulse = 0.45 + 0.55 * pow(0.5 + 0.5 * sin(uTime * 1.35 + noise.y * 23.0), 1.65);
  return (core * 0.75 + glow * 0.25) * pulse * smoothstep(0.5, 0.92, noise.x);
}

vec3 world(sampler2D image, int scene, vec4 crop, vec2 point) {
  vec2 breathing = vec2(sin(uTime * 0.32), cos(uTime * 0.25) - 1.0) * 0.007;
  vec2 drift = uPointer * vec2(0.028, 0.022) + breathing - vec2(0.0, uScroll * 0.034);
  vec2 uv = crop.xy + crop.zw * ((point - 0.5) * 0.958 + 0.5 + drift);
  vec2 shifted = uv;

  if (scene == 0) {
    // The tower and foreground traveler are held in place while the water moves.
    float crest = oval(uv, vec2(0.58, 0.15), vec2(0.51, 0.34));
    crest *= 1.0 - oval(uv, vec2(0.731, 0.27), vec2(0.092, 0.39));
    float sea = smoothstep(0.67, 0.91, uv.y) * (1.0 - smoothstep(0.34, 0.62, uv.x));
    shifted.x += crest * (0.0054 * sin(uv.y * 82.0 + uv.x * 15.0 + uTime * 2.0));
    shifted.y += crest * (0.0095 * sin(uv.x * 25.0 - uv.y * 64.0 - uTime * 2.55))
               + sea * (0.0054 * sin(uv.x * 47.0 + uv.y * 27.0 + uTime * 2.35));
    vec3 base = texture(image, shifted).rgb;
    float shaft = oval(uv, vec2(0.73, 0.12), vec2(0.034, 0.33));
    float rays = pow(0.5 + 0.5 * sin(uv.y * 28.0 + uTime * 3.0 + uv.x * 27.0), 5.0);
    float ridge = pow(0.5 + 0.5 * sin(uv.x * 42.0 - uv.y * 33.0 - uTime * 2.0), 8.0);
    float spray = flecks(uv, 24.0, vec2(0.21, -0.67), vec2(1.7, 1.0));
    spray += 0.49 * flecks(uv + vec2(0.4, 0.2), 36.0, vec2(-0.33, -0.83), vec2(2.0, 0.83));
    float foam = smoothstep(0.31, 0.86, (base.g + base.b) * 0.57);
    return base + vec3(0.29, 0.9, 0.71) * (shaft * (0.055 + 0.23 * rays)
         + (crest + sea * 0.8) * (ridge * foam * 0.16 + spray * 0.26));
  }

  if (scene == 1) {
    // Drift the cloud valley around the ship, keeping the ship and buildings crisp.
    float mist = oval(uv, vec2(0.42, 0.74), vec2(0.57, 0.47));
    mist *= 1.0 - oval(uv, vec2(0.736, 0.478), vec2(0.306, 0.169));
    float brush = sin(uv.y * 32.0 - uv.x * 17.0 + uTime * 0.85);
    shifted.x += mist * 0.012 * sin(uv.y * 26.0 + uTime * 0.9 + uv.x * 7.2);
    shifted.y += mist * 0.006 * brush;
    vec3 base = texture(image, shifted).rgb;
    float current = pow(0.5 + 0.5 * sin(uv.y * 20.0 - uv.x * 27.0 + uTime * 1.18), 6.0);
    float day = oval(uv, vec2(0.91, 0.14), vec2(0.29, 0.29));
    float pollen = flecks(uv, 23.0, vec2(0.52, -0.23), vec2(0.72, 1.5));
    return base + vec3(0.92, 0.76, 0.48) * (mist * (current * 0.095 + pollen * 0.19)
         + day * (0.024 + 0.035 * sin(uTime * 0.9)));
  }

  vec2 ring = (uv - vec2(0.69, 0.485)) * vec2(1.28, 1.0);
  float arc = atan(ring.y, ring.x);
  float cavity = oval(uv, vec2(0.7, 0.61), vec2(0.31, 0.51));
  shifted.x += cavity * 0.0021 * sin(uv.y * 70.0 + uTime * 2.4);
  vec3 base = texture(image, shifted).rgb;
  float copper = smoothstep(0.045, 0.24, base.r - base.b);
  float runner = pow(0.5 + 0.5 * sin(arc * 3.0 - uTime * 2.3), 9.0);
  float wave = pow(0.5 + 0.5 * sin(length(ring) * 47.0 + uTime * 1.9), 6.0);
  float sparks = flecks(uv, 25.0, vec2(0.28, -1.19), vec2(1.4, 0.61));
  sparks += 0.45 * flecks(uv + vec2(0.35, 0.43), 35.0, vec2(-0.24, -1.03), vec2(1.9, 0.82));
  return base + vec3(1.0, 0.38, 0.12) * cavity *
    (copper * (0.09 + 0.22 * runner * wave) + sparks * 0.54);
}

void main() {
  if (uProgress >= 0.999) {
    color = vec4(world(uTo, uToWorld, uToCrop, vUv), 1.0);
    return;
  }

  float axis = uDirection > 0.0 ? vUv.x : 1.0 - vUv.x;
  float path = axis + (0.5 - vUv.y) * 0.13 + 0.023 * sin(vUv.y * 12.0 + uProgress * 5.0);
  float travel = mix(1.19, -0.18, uProgress);
  float front = path - travel;
  float revealing = smoothstep(-0.046, 0.038, front);
  float edge = exp(-abs(front) / 0.026);
  vec2 torque = vec2(edge * uDirection * 0.017, edge * 0.015 * sin(vUv.y * 17.0));
  vec3 oldArt = world(uFrom, uFromWorld, uFromCrop, vUv - torque);
  vec3 newArt = world(uTo, uToWorld, uToCrop, vUv + torque);
  vec3 tint = uToWorld == 0 ? vec3(0.36, 0.91, 0.71)
            : (uToWorld == 1 ? vec3(1.0, 0.82, 0.46) : vec3(1.0, 0.49, 0.27));
  float rim = exp(-abs(front) * 148.0) * 0.24 + edge * 0.045;
  float scattering = flecks(vec2(vUv.x * uAspect * 0.62, vUv.y), 23.0, vec2(0.9, -0.23), vec2(1.3, 1.0)) * edge;
  color = vec4(mix(oldArt, newArt, revealing) + tint * (rim + scattering * 0.3), 1.0);
}`;

(() => {
  const root = document.documentElement;
  const hero = document.querySelector('.hero');
  const canvas = document.querySelector('#hero-effects');
  const art = [...hero.querySelectorAll('.hero-image')];
  const sceneIds = art.map(image => image.dataset.art);
  const copy = [...hero.querySelector('.hero-copy').children];
  const toggle = document.querySelector('#motion-toggle');
  const label = document.querySelector('#motion-label');
  const dialog = document.querySelector('#detail');
  const teaser = document.querySelector('#scene-link');
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const lite = window.portfolioMedia.lite;
  const compact = matchMedia('(max-width: 740px)');
  const ease = 'cubic-bezier(.22,.75,.23,1)';
  const animations = new Map();
  const camera = [0, 0];
  const goal = [0, 0];
  const transitionDuration = 0.94;

  let active = true;
  let selected = 0;
  let inView = true;
  let scrollDepth = 0;
  let shift = null;
  let frame = 0;
  let previousFrame = null;
  let seconds = 0;
  let painter;
  let gl;
  let loading = false;
  let failed = false;
  let contextLost = false;
  let pictures;

  function shaderOf(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const detail = gl.getShaderInfoLog(shader);
      gl.deleteShader(shader);
      throw new Error(detail);
    }
    return shader;
  }

  async function decodeArt() {
    // Origin rules for file URLs differ across browsers. Package the same art
    // as data URLs for WebGL when the site is opened directly from disk.
    if (location.protocol !== 'file:') {
      // Wait only for the current scene. Other textures arrive on demand.
      await art[selected].decode();
      return art;
    }
    const script = document.createElement('script');
    script.src = 'assets/motion-textures.js';
    await new Promise((resolve, reject) => {
      script.onload = resolve;
      script.onerror = reject;
      document.head.append(script);
    });
    const sources = sceneIds.map(id => {
      const image = new Image();
      image.src = window.refractTextures[id];
      return image;
    });
    script.remove();
    delete window.refractTextures;
    await Promise.all(sources.map(image => image.decode()));
    return sources;
  }

  function makePainter(images) {
    const program = gl.createProgram();
    const vertex = shaderOf(gl.VERTEX_SHADER, vertexSource);
    const fragment = shaderOf(gl.FRAGMENT_SHADER, fragmentSource);
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    gl.bindVertexArray(gl.createVertexArray());

    const uniforms = {};
    for (const name of ['From', 'To', 'FromCrop', 'ToCrop', 'FromWorld', 'ToWorld',
      'Pointer', 'Time', 'Progress', 'Direction', 'Scroll', 'Aspect']) {
      uniforms[name] = gl.getUniformLocation(program, 'u' + name);
    }
    gl.uniform1i(uniforms.From, 0);
    gl.uniform1i(uniforms.To, 1);
    const textures = [];
    function upload(image) {
      const texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      if (gl.getError() !== gl.NO_ERROR) {
        gl.deleteTexture(texture);
        return null;
      }
      return texture;
    }

    let width = 0;
    let height = 0;
    let density = 0;
    const crops = [];
    function ensureTexture(i) {
      if (textures[i]) return true;
      const image = images[i];
      if (!image.complete || !image.naturalWidth) return false;
      textures[i] = upload(image);
      return !!textures[i];
    }

    function crop(i) {
      if (!crops[i]) {
        const { naturalWidth, naturalHeight } = images[i];
        const cover = Math.max(width / naturalWidth, height / naturalHeight);
        const x = width / (naturalWidth * cover);
        const y = height / (naturalHeight * cover);
        crops[i] = [(1 - x) * (compact.matches ? 0.67 : 0.6),
          (1 - y) * (compact.matches ? 0.5 : 0.49), x, y];
      }
      return crops[i];
    }

    function resize() {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return false;
      const maxPixels = compact.matches ? 660000 : 1390000;
      const scale = Math.min(devicePixelRatio, 1.4, Math.sqrt(maxPixels / (w * h)));
      if (width === w && height === h && density === scale) return true;
      width = w;
      height = h;
      density = scale;
      canvas.width = Math.max(1, Math.round(w * scale));
      canvas.height = Math.max(1, Math.round(h * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(uniforms.Aspect, width / height);
      crops.length = 0;
      return true;
    }

    return (from, to, progress, direction) => {
      if (!resize()) return false;
      if (!ensureTexture(to)) {
        // Keep CSS motion if this device cannot upload a texture.
        failed = true;
        painter = undefined;
        hero.dataset.artEngine = 'css';
        canvas.removeAttribute('data-rendering');
        return false;
      }
      if (!ensureTexture(from)) from = to;
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, textures[from]);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, textures[to]);
      gl.uniform4fv(uniforms.FromCrop, crop(from));
      gl.uniform4fv(uniforms.ToCrop, crop(to));
      gl.uniform1i(uniforms.FromWorld, from);
      gl.uniform1i(uniforms.ToWorld, to);
      gl.uniform2fv(uniforms.Pointer, camera);
      gl.uniform1f(uniforms.Time, seconds);
      gl.uniform1f(uniforms.Progress, progress);
      gl.uniform1f(uniforms.Direction, direction);
      gl.uniform1f(uniforms.Scroll, scrollDepth);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      return true;
    };
  }

  function canMove() {
    return active && inView && !document.hidden && !dialog.open;
  }

  async function prepareCanvas() {
    loading = true;
    try {
      gl ||= canvas.getContext('webgl2', {
        alpha: false, antialias: false, depth: false, powerPreference: 'low-power',
      });
      if (!gl) {
        failed = true;
        return;
      }
      pictures ||= decodeArt();
      const images = await pictures;
      if (!contextLost) painter = makePainter(images);
    } catch (error) {
      if (!contextLost) {
        failed = true;
        console.warn('Refract uses its CSS motion effects.', error);
      }
    } finally {
      loading = false;
      reconcile();
    }
  }

  function draw(now) {
    frame = 0;
    if (!canMove() || !painter || contextLost) return;
    const interval = 1000 / (compact.matches ? 30 : 60);
    const delta = previousFrame === null ? interval : now - previousFrame;
    if (delta < interval - 2) {
      frame = requestAnimationFrame(draw);
      return;
    }
    previousFrame = now;
    const step = Math.min(0.065, delta / 1000);
    seconds += step;
    const spring = 1 - Math.exp(-step * 4.8);
    camera[0] += (goal[0] - camera[0]) * spring;
    camera[1] += (goal[1] - camera[1]) * spring;

    const fraction = shift ? Math.min(1, (seconds - shift.start) / transitionDuration) : 1;
    const reveal = fraction * fraction * (3 - 2 * fraction);
    if (painter(shift?.from ?? selected, selected, reveal, shift?.direction ?? 1)) {
      if (hero.dataset.artEngine !== 'webgl2') hero.dataset.artEngine = 'webgl2';
      if (!canvas.hasAttribute('data-rendering')) canvas.setAttribute('data-rendering', '');
    }
    if (fraction === 1) shift = null;
    frame = requestAnimationFrame(draw);
  }

  function reconcile() {
    const playing = canMove();
    if (!active || document.hidden || dialog.open) resetPointer();
    updatePreview(playing);
    hero.toggleAttribute('data-motion-in-view', playing);
    if (!playing || contextLost) {
      cancelAnimationFrame(frame);
      frame = 0;
      previousFrame = null;
      canvas.removeAttribute('data-rendering');
    } else if (painter && !frame) {
      frame = requestAnimationFrame(draw);
    } else if (!painter && !loading && !failed) {
      void prepareCanvas();
    }
  }

  function play(element, frames, duration, delay = 0) {
    if (!active || !element?.animate) return;
    animations.get(element)?.cancel();
    const animation = element.animate(frames, { duration, delay, easing: ease, fill: 'backwards' });
    animations.set(element, animation);
    animation.onfinish = animation.oncancel = () => {
      if (animations.get(element) === animation) animations.delete(element);
    };
  }

  function rise(element, distance, duration, delay = 0, opacity = 0) {
    if (preference.matches) distance = Math.min(distance, 6);
    play(element, [
      { opacity, translate: '0 ' + distance + 'px' },
      { opacity: 1, translate: '0 0' },
    ], duration, delay);
  }

  function syncMotion() {
    root.dataset.motion = active ? 'active' : 'paused';
    label.textContent = active ? '暂停动效' : '播放动效';
    toggle.title = label.textContent;
    if (!active) {
      shift = null;
      camera.fill(0);
      for (const animation of animations.values()) animation.cancel();
      animations.clear();
      dialog.querySelector('.sweep')?.classList.remove('sweep');
      hero.dataset.artEngine = 'css';
    }
    reconcile();
  }

  toggle.addEventListener('click', () => {
    active = !active;
    syncMotion();
  });
  document.addEventListener('focusin', event => {
    for (const [element, animation] of animations) {
      if (element.contains(event.target)) animation.cancel();
    }
  });
  document.addEventListener('visibilitychange', reconcile);

  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    contextLost = true;
    painter = undefined;
    shift = null;
    hero.dataset.artEngine = 'css';
    reconcile();
  });
  canvas.addEventListener('webglcontextrestored', () => {
    contextLost = false;
    reconcile();
  });

  hero.addEventListener('refract:world', ({ detail: { index, previous } }) => {
    selected = index;
    updatePreview(canMove());
    if (!canMove()) {
      shift = null;
      return;
    }

    const direction = index > previous ? 1 : -1;
    if (painter) {
      const from = shift && seconds - shift.start < transitionDuration * 0.48 ? shift.from : previous;
      shift = { from, direction, start: seconds };
    }
    if (hero.dataset.artEngine !== 'webgl2') {
      const start = -96 * direction;
      play(hero.querySelector('.scene-flash'), [
        { opacity: 0, translate: start + '% 0' },
        { opacity: 0.47, offset: 0.55 },
        { opacity: 0, translate: -start + '% 0' },
      ], 880);
    }
    rise(teaser, 8, 440);
  });

  // New cards are created when the visitor filters or expands the portfolio.
  // Delegate pointer input so those cards behave like the initial selection.
  const backdrop = hero.querySelector('.hero-art');
  const surface = '.project-card, .teaser';
  const fraction = (position, start, size) => Math.max(0, Math.min(1, (position - start) / Math.max(1, size)));
  let tracking = null;
  let pointerFrame = 0;
  let pointer = null;

  function releaseCard() {
    tracking?.removeAttribute('data-follow');
    tracking = null;
  }

  function resetPointer() {
    cancelAnimationFrame(pointerFrame);
    pointerFrame = 0;
    pointer = null;
    releaseCard();
    goal.fill(0);
    backdrop.style.removeProperty('--pan-x');
    backdrop.style.removeProperty('--pan-y');
  }

  function followPointer() {
    pointerFrame = 0;
    const { card, onHero, x, y } = pointer;
    pointer = null;
    if (!active || document.hidden || dialog.open) return;
    const strength = preference.matches ? .6 : 1;

    if (onHero && canMove()) {
      const bounds = hero.getBoundingClientRect();
      goal[0] = (fraction(x, bounds.left, bounds.width) * 2 - 1) * strength;
      goal[1] = (fraction(y, bounds.top, bounds.height) * 2 - 1) * strength;
      // The image layer also follows the mouse while WebGL loads or is unavailable.
      if (hero.dataset.artEngine === 'css') {
        backdrop.style.setProperty('--pan-x', (-goal[0] * 2.6).toFixed(3) + '%');
        backdrop.style.setProperty('--pan-y', (-goal[1] * 2.1).toFixed(3) + '%');
      }
    }

    if (tracking !== card) releaseCard();
    if (!card?.isConnected) return;
    const box = card.getBoundingClientRect();
    const art = card.querySelector('.card-art, .teaser-picture');
    const photo = art.getBoundingClientRect();
    const range = strength * (card === teaser ? 3.5 : 5);
    const tiltX = (.5 - fraction(y, box.top, box.height)) * range;
    const tiltY = (fraction(x, box.left, box.width) - .5) * range;
    card.style.setProperty('--tilt-x', tiltX.toFixed(2) + 'deg');
    card.style.setProperty('--tilt-y', tiltY.toFixed(2) + 'deg');
    art.style.setProperty('--light-x', (100 * fraction(x, photo.left, photo.width)).toFixed(1) + '%');
    art.style.setProperty('--light-y', (100 * fraction(y, photo.top, photo.height)).toFixed(1) + '%');
    if (!tracking) {
      tracking = card;
      card.setAttribute('data-follow', '');
    }
  }

  document.addEventListener('pointermove', event => {
    if (!active || dialog.open || event.pointerType !== 'mouse') return;
    const card = event.target.closest(surface);
    const onHero = hero.contains(event.target);
    if (!card && !onHero) return;
    pointer = { card, onHero, x: event.clientX, y: event.clientY };
    if (!pointerFrame) pointerFrame = requestAnimationFrame(followPointer);
  }, { passive: true });

  document.addEventListener('pointerout', event => {
    if (event.pointerType !== 'mouse') return;
    const card = tracking || pointer?.card;
    if (card && !card.contains(event.relatedTarget)) {
      releaseCard();
      if (pointer) pointer.card = null;
    }
  }, { passive: true });
  hero.addEventListener('pointerleave', resetPointer);
  document.addEventListener('pointercancel', resetPointer);
  document.addEventListener('pointerdown', event => {
    if (event.pointerType === 'touch') resetPointer();
  }, { passive: true });
  window.addEventListener('blur', resetPointer);

  const film = document.querySelector('#hero-film');
  film.addEventListener('playing', () => {
    if (film.getAttribute('src') === film.dataset.src) film.classList.add('ready');
  });
  film.addEventListener('error', () => film.classList.remove('ready'));

  function updatePreview(playing) {
    // In mobile browsers, tapping the card opens the original video in the gallery.
    if (lite || compact.matches || !playing || !film.dataset.src || navigator.connection?.saveData) {
      film.pause();
      return;
    }
    if (film.getAttribute('src') !== film.dataset.src) film.src = film.dataset.src;
    if (film.paused) {
      film.muted = true;
      void film.play().catch(() => {});
    }
  }

  hero.addEventListener('portfolio:preview', () => updatePreview(canMove()));
  function exhibit(visual, start = 0) {
    if (!active || !visual) return;
    visual.classList.remove('sweep');
    void visual.offsetWidth;
    visual.classList.add('sweep');
    play(visual, [
      { opacity:.52, clipPath:'inset(0 7% 0 7% round 9px)' },
      { opacity:1, clipPath:'inset(0 0 0 0 round 9px)' },
    ], 575, start);
    play(visual.querySelector('img'), [{scale:1.055},{scale:1}], 730, start);
  }

  dialog.addEventListener('portfolio:detail', ({detail: {replacing}}) => {
    reconcile();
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
  dialog.addEventListener('close', reconcile);

  function observeSections() {
    if (!('IntersectionObserver' in window)) return;
    const visibleHero = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      reconcile();
    });
    visibleHero.observe(hero);
    const visibleContent = new IntersectionObserver(entries => {
      let order = 0;
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting || target.hidden) continue;
        visibleContent.unobserve(target);
        if (target.matches('.project-card, .award-card')) {
          // Only stagger the cards entering the viewport together.
          const delay = Math.min(order++, 4) * 54;
          rise(target, 21, 520, delay, .18);
        } else if (!target.contains(document.activeElement)) {
          rise(target, 16, 515);
        }
      }
    }, {rootMargin:'24px 0px'});

    const observeCards = () => {
      document.querySelectorAll('.reveal:not([hidden],[data-observed])').forEach(node => {
        node.dataset.observed = '';
        visibleContent.observe(node);
      });
    };
    observeCards();
    document.addEventListener('portfolio:featured', observeCards, true);
    document.addEventListener('portfolio:archive', observeCards, true);
    document.addEventListener('portfolio:awards', () => {
      // Award cards are hidden and reused when filters change.
      for (const card of document.querySelectorAll('.award-card[hidden][data-observed]')) {
        visibleContent.unobserve(card);
        animations.get(card)?.cancel();
        delete card.dataset.observed;
      }
      observeCards();
    }, true);
  }
  window.addEventListener('scroll', () => {
    scrollDepth = Math.max(0, Math.min(1, scrollY / innerHeight));
  }, {passive:true});
  hero.dataset.artEngine = 'css';
  toggle.hidden = false;
  syncMotion();
  observeSections();
  if (performance.now() < 1200 && scrollY < 60 && !dialog.open) copy.forEach((element,i) => rise(element, 13, 610, i * 65));
})();
