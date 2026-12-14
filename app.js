(() => {
  const { projects, featured, hero: preview, journeys, awards } = window.portfolio;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const byId = new Map(projects.map(project => [project.id, project]));
  const entries = new Map([
    ...projects.map(project => ['project-' + project.id, { kind: 'project', item: project }]),
    ...awards.map(award => ['award-' + award.id, { kind: 'award', item: award }]),
  ]);
  const awardAliases = new Map(awards.flatMap(award =>
    (award.legacyIds || []).map(id => ['award-' + id, 'award-' + award.id]),
  ));

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function linkTo(id, className, text) {
    const link = element('a', className, text);
    link.href = '#' + id;
    link.dataset.detailLink = '';
    return link;
  }

  function image(src, alt = '', className = '') {
    const img = element('img', className);
    img.src = src;
    img.alt = alt;
    img.decoding = 'async';
    img.loading = 'lazy';
    return img;
  }

  const hero = $('.hero');
  const screen = $('#hero-screen');
  const tabs = $('#scene-tabs');
  const info = $('#scene-info');
  const sceneLink = $('#scene-link');
  let activeScene = 0;
  const scenes = preview.map((entry, index) => {
    if (index === 0) return $('.scene', screen);
    const scene = element('div', 'scene');
    scene.dataset.id = entry.id;
    scene.dataset.style = entry.style;
    scene.append(image(byId.get(entry.id).cover, '', 'scene-media'));
    screen.prepend(scene);
    return scene;
  });

  const sceneTabs = preview.map((entry, index) => {
    const project = byId.get(entry.id);
    const button = element('button', 'scene-tab');
    const title = (entry.title || project.title).replace(/[《》]/g, '');
    button.append(image(project.cover), element('strong', '', title));
    button.type = 'button';
    button.id = 'tab-' + entry.id;
    button.dataset.style = entry.style;
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-controls', 'scene-info');
    button.addEventListener('click', () => selectScene(index));
    return button;
  });
  tabs.append(...sceneTabs);

  function selectScene(index) {
    const previous = activeScene;
    activeScene = index;
    const entry = preview[index];
    const title = (entry.title || byId.get(entry.id).title).replace(/^《|》$/g, '');
    hero.dataset.scene = entry.style;
    info.setAttribute('aria-labelledby', sceneTabs[index].id);
    $('#scene-type').textContent = entry.label;
    sceneLink.textContent = title;
    sceneLink.setAttribute('aria-label', '查看项目详情 · ' + title);
    sceneLink.href = '#project-' + entry.id;
    scenes.forEach((scene, i) => scene.classList.toggle('is-visible', i === index));
    sceneTabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
    });
    if (previous !== index) {
      hero.dispatchEvent(new CustomEvent('portfolio:scene', { detail: {
        from: scenes[previous], to: scenes[index], direction: index > previous ? 1 : -1,
      } }));
    }
  }
  tabs.addEventListener('keydown', event => {
    let target;
    if (event.key === 'ArrowRight') target = (activeScene + 1) % scenes.length;
    else if (event.key === 'ArrowLeft') target = (activeScene + scenes.length - 1) % scenes.length;
    else if (event.key === 'Home') target = 0;
    else if (event.key === 'End') target = scenes.length - 1;
    else return;
    event.preventDefault();
    selectScene(target);
    sceneTabs[target].focus();
  });

  function card(project, selected = false) {
    const link = linkTo('project-' + project.id, 'project-card reveal');
    link.dataset.id = project.id;
    const art = element('div', 'card-art');
    art.append(image(project.cover));
    const copy = element('div', 'card-copy');
    copy.append(
      element('p', 'card-meta', project.context || project.tech.slice(0, 2).join(' · ')),
      element('h3', 'card-title', project.title),
    );
    if (selected) copy.append(element('p', 'card-summary', project.desc));
    const preview = selected && project.media.find(item => item.previewSeconds);
    const action = preview ? '查看详情 · ' + preview.previewSeconds + ' 秒演示' : '查看详情';
    copy.append(element('span', 'card-link', action));
    link.append(art, copy);
    return link;
  }
  const featuredGrid = $('#selected-grid');
  const subtitle = $('.hero-subtitle');
  const fields = Array.from(subtitle.children);
  const directionButtons = featured.map(({ name }, index) => {
    const button = element('button', 'filter', name);
    button.type = 'button';
    button.setAttribute('aria-controls', 'selected-grid archive-grid');
    button.addEventListener('click', () => showDirection(index));
    return button;
  });
  $('#featured-filters').append(...directionButtons);

  function showDirection(index, animate = true) {
    const { id, ids, scene } = featured[index];
    subtitle.replaceChildren(...(id === 'art' ? [...fields].reverse() : fields));
    for (const intro of hero.querySelectorAll('.hero-intro')) intro.hidden = intro.dataset.focus !== id;
    selectScene(preview.findIndex(entry => entry.id === scene));
    if (animate && /^https?:$/.test(location.protocol)) {
      const url = new URL(location.href);
      url.searchParams.set('focus', id);
      history.replaceState(history.state, '', url);
    }
    featuredGrid.replaceChildren(...ids.map(id => card(byId.get(id), true)));
    directionButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    archives = projects.filter(project => !ids.includes(project.id));
    renderArchive();
    if (animate) featuredGrid.dispatchEvent(new Event('portfolio:featured'));
  }

  const groupSets = [
    ['全部', []], ['VR / MR', ['vr']], ['三维资产', ['3d']], ['Unity', ['unity']],
    ['动画', ['animation']], ['其他实践', ['ai','other']],
  ];
  let archives;
  const archiveGrid = $('#archive-grid');
  const filters = $('#filters');
  const more = $('#archive-more');
  const defaultCount = 8;
  let group = 0;
  let expanded = false;

  const filterButtons = groupSets.map(([name], index) => {
    const button = element('button', 'filter', name);
    button.type = 'button';
    button.addEventListener('click', () => {
      group = index;
      expanded = false;
      renderArchive(true);
    });
    return button;
  });
  filters.append(...filterButtons);
  more.addEventListener('click', () => {
    expanded = !expanded;
    renderArchive(true);
    if (!expanded && more.getBoundingClientRect().top < 72) more.scrollIntoView({ block:'nearest' });
  });

  function renderArchive(animate = false) {
    const tags = groupSets[group][1];
    const matches = tags.length ? archives.filter(project => tags.some(tag => project.groups.includes(tag))) : archives;
    const visible = expanded ? matches : matches.slice(0, defaultCount);
    archiveGrid.replaceChildren(...visible.map(project => card(project)));
    filterButtons.forEach((button, index) => button.setAttribute('aria-pressed', String(index === group)));
    $('#archive-count').textContent = '显示 ' + visible.length + ' / ' + matches.length + ' 件作品';
    more.hidden = matches.length <= defaultCount;
    more.textContent = expanded ? '收起作品' : '展开全部作品';
    more.setAttribute('aria-expanded', String(expanded));
    if (animate) archiveGrid.dispatchEvent(new Event('portfolio:archive'));
  }
  const focus = new URLSearchParams(location.search).get('focus');
  showDirection(Math.max(0, featured.findIndex(group => group.id === focus)), false);

  const practiceList = $('#practice-list');
  journeys.forEach((experience, index) => {
    const step = element('li', 'practice-step');
    const dates = element('div', 'practice-dates');
    const [start, end] = experience.time.split(' — ');
    const startTime = element('time', 'practice-time', start);
    startTime.dateTime = start.replaceAll('.', '-');
    dates.append(startTime);
    if (end) {
      const endTime = element('time', '', end);
      endTime.dateTime = end.replaceAll('.', '-');
      const rangeEnd = element('span', 'practice-until');
      rangeEnd.append('至 ', endTime);
      dates.append(rangeEnd);
    }

    const item = element('details', 'practice-item reveal');
    const summary = element('summary');
    const heading = element('span', 'practice-heading');
    heading.append(element('span', 'practice-title', experience.title), element('span', 'practice-org', experience.org));
    const plus = element('span', 'practice-glyph');
    plus.setAttribute('aria-hidden', 'true');
    summary.append(heading, plus);

    const body = element('div', 'practice-body');
    if (experience.desc) body.append(element('p', '', experience.desc));
    if (experience.tasks) {
      const tasks = element('dl', 'practice-tasks');
      for (const [area, description] of experience.tasks) {
        tasks.append(element('dt', '', area), element('dd', '', description));
      }
      body.append(tasks);
    }
    if (experience.project) body.append(linkTo('project-' + experience.project, 'text-link', '查看项目详情'));
    item.append(summary, body);
    item.open = index === 0;
    step.append(dates, item);
    practiceList.append(step);
  });

  $('#latest-practice').addEventListener('click', () => {
    $('details', practiceList).open = true;
  });

  const awardsList = $('#awards-list');
  const awardCards = awards.map(award => {
    const card = linkTo('award-' + award.id, 'award-card reveal');
    const thumbnail = award.thumbnail || award.files?.[0]?.[0] || award.resumeExcerpt;
    if (thumbnail) {
      const preview = element('div', 'award-preview');
      preview.append(image(thumbnail));
      card.append(preview);
    }

    const copy = element('div', 'award-copy');
    const meta = element('p', 'award-meta');
    const year = element('time', 'award-year', award.year);
    year.dateTime = award.year;
    meta.append(year, element('span', 'award-grade', award.grade));
    copy.append(meta, element('h3', 'award-title', award.work || award.name));
    if (award.work) copy.append(element('p', 'award-competition', award.name));

    const count = award.files?.length || 0;
    const action = award.certificatePdf ? '查看证书' :
      count > 1 ? '查看 ' + count + ' 张证书' :
      count === 1 ? '查看证书' : award.resumeExcerpt ? '查看简历节选' : '查看详情';
    copy.append(element('span', 'award-action', action));
    card.append(copy);
    return card;
  });
  awardsList.append(...awardCards);

  const isNational = award => award.category !== 'practice' && award.grade.startsWith('全国');
  const awardGroups = [
    ['全部记录', () => true],
    ['全国赛', isNational],
    ['省级及赛区', award => award.category !== 'practice' && /省|赛区/.test(award.grade)],
    ['实践与活动', award => award.category === 'practice'],
  ];
  const awardMore = $('#award-more');
  const awardCount = $('#award-count');
  const awardPreviewLimit = 3;
  let awardGroup = 0;
  let awardsExpanded = false;
  const awardButtons = awardGroups.map(([name], index) => {
    const button = element('button', 'filter', name);
    button.type = 'button';
    button.setAttribute('aria-controls', awardsList.id);
    button.addEventListener('click', () => {
      awardGroup = index;
      awardsExpanded = false;
      filterAwards();
    });
    return button;
  });
  $('#award-filters').append(...awardButtons);
  $('#national-count').textContent = awards.filter(isNational).length;
  $('#national-awards').addEventListener('click', () => {
    awardButtons[awardGroups.findIndex(([, predicate]) => predicate === isNational)].click();
  });
  awardMore.addEventListener('click', () => {
    awardsExpanded = !awardsExpanded;
    filterAwards();
    if (!awardsExpanded && awardMore.getBoundingClientRect().top < 72) {
      awardMore.scrollIntoView({ block:'nearest' });
    }
  });

  function filterAwards(animate = true) {
    const [, includesAward] = awardGroups[awardGroup];
    const matches = awardCards.filter((card, i) => includesAward(awards[i]));
    const canExpand = awardGroup === 0 && matches.length > awardPreviewLimit;
    const visible = canExpand && !awardsExpanded ? matches.slice(0, awardPreviewLimit) : matches;
    const shown = new Set(visible);
    awardCards.forEach(card => { card.hidden = !shown.has(card); });
    awardButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === awardGroup)));
    awardCount.textContent = visible.length < matches.length ?
      '显示 ' + visible.length + ' / ' + matches.length + ' 项' : '共 ' + matches.length + ' 项';
    awardMore.hidden = !canExpand;
    awardMore.textContent = awardsExpanded ? '收起证书' : '查看全部证书';
    awardMore.setAttribute('aria-expanded', String(canExpand && awardsExpanded));
    if (animate) awardsList.dispatchEvent(new Event('portfolio:awards'));
  }
  filterAwards(false);

  const dialog = $('#detail');
  const detailBody = $('#detail-body');
  const closeButton = $('.detail-close', dialog);
  let opener = null;
  let presented = '';
  let backdropPress = false;

  function releaseVideos(scope) {
    for (const video of scope.querySelectorAll('video')) {
      video.pause();
      video.removeAttribute('src');
      video.load();
    }
  }

  function attachVideoStatus(video, caption) {
    const state = element('span', 'media-status');
    state.setAttribute('role', 'status');
    const retry = element('button', 'button secondary media-retry', '重新加载');
    retry.type = 'button';
    retry.hidden = true;
    caption.append(state, retry);

    video.addEventListener('waiting', () => { state.textContent = '正在加载视频…'; });
    const clear = () => {
      if (!video.error) state.textContent = '';
    };
    video.addEventListener('playing', clear);
    video.addEventListener('pause', clear);
    video.addEventListener('error', () => {
      state.textContent = '视频加载失败';
      retry.hidden = false;
    });
    retry.addEventListener('click', () => {
      retry.hidden = true;
      state.textContent = '正在重新加载…';
      video.focus({ preventScroll:true });
      video.load();
      void video.play().catch(clear);
    });
  }

  function gallery(items, poster) {
    const root = element('div', 'gallery');
    const screen = element('figure', 'media-display');
    screen.id = 'detail-media';
    screen.tabIndex = -1;
    let showing = -1;

    const controls = element('div', 'media-tabs');
    controls.setAttribute('role', 'group');
    controls.setAttribute('aria-label', '切换展示素材');
    const selectors = items.map(({ cap, tab = cap, type }, index) => {
      const button = element('button', 'media-tab', tab);
      button.type = 'button';
      button.setAttribute('aria-controls', screen.id);
      button.dataset.type = type;
      button.addEventListener('click', () => display(index, true));
      return button;
    });
    if (items.length > 1) {
      controls.append(...selectors);
      root.append(controls);
    }
    root.append(screen);

    function display(index, changing = false) {
      if (index === showing) return screen.firstElementChild;
      const item = items[index];
      releaseVideos(screen);
      const caption = element('figcaption', '', item.cap);
      let art;
      if (item.type === 'vid') {
        art = element('video');
        attachVideoStatus(art, caption);
        art.poster = item.poster || poster;
        art.controls = true;
        art.playsInline = true;
        art.preload = 'metadata';
        art.setAttribute('aria-label', item.cap);
        art.src = item.src;
      } else {
        art = image(item.src, item.cap);
        art.loading = 'eager';
      }
      screen.replaceChildren(art, caption);
      showing = index;
      selectors.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
      if (changing) dialog.dispatchEvent(new CustomEvent('portfolio:media', { detail: { screen, art } }));
      return art;
    }
    display(0);
    return { root, screen, display };
  }

  function renderProject(project) {
    const title = element('h2', 'detail-title', project.title);
    title.id = 'detail-title';
    const intro = element('p', 'detail-intro', project.desc);
    const tags = element('ul', 'detail-tags');
    tags.append(...project.tech.map(tool => element('li', '', tool)));
    detailBody.replaceChildren(title, intro, tags);
    $('#detail-label').textContent = project.context || '项目详情';

    const award = awards.find(item => item.project === project.id);
    const facts = element('dl', 'detail-facts');
    for (const [label, description] of [['我的分工', project.role], [award ? '团队成果' : '展示成果', project.result]]) {
      if (!description) continue;
      const fact = element('div', 'detail-fact');
      fact.append(element('dt', '', label), element('dd', '', description));
      facts.append(fact);
    }
    if (facts.hasChildNodes()) detailBody.append(facts);

    const items = project.media[0]?.src === project.cover ? project.media :
      [{type:'img',src:project.cover,cap:project.title + ' · 项目画面'}, ...project.media];
    const showcase = gallery(items, project.cover);
    const actions = element('div','detail-actions');
    const firstVideo = items.findIndex(item => item.type === 'vid');
    const previewIndex = firstVideo >= 0 ? firstVideo : items.length > 1 ? 1 : -1;
    if (previewIndex >= 0) {
      const preview = items[previewIndex];
      const video = preview.type === 'vid';
      const label = video ? (preview.previewSeconds ? '播放 ' + preview.previewSeconds + ' 秒演示' : '播放演示') :
        '查看过程图';
      const play = element('button', 'button primary detail-showcase', label);
      play.type = 'button';
      play.setAttribute('aria-controls', showcase.screen.id);
      play.addEventListener('click', () => {
        const media = showcase.display(previewIndex, true);
        (video ? media : showcase.screen).focus({ preventScroll:true });
        if (video) void media.play().catch(() => {});
        requestAnimationFrame(() => {
          if (!dialog.open || !media.isConnected) return;
          const headBottom = $('.detail-head', dialog).getBoundingClientRect().bottom;
          const screenTop = showcase.screen.getBoundingClientRect().top;
          dialog.scrollTo({
            top:dialog.scrollTop + screenTop - headBottom - 12,
            behavior:document.documentElement.dataset.motion === 'active' ? 'smooth' : 'instant',
          });
        });
      });
      actions.append(play);
    }
    if (award) {
      actions.append(linkTo('award-' + award.id, 'button secondary detail-award-link', '查看获奖证书'));
    }
    if (actions.hasChildNodes()) detailBody.append(actions);
    detailBody.append(showcase.root);

    if (project.process) {
      const process = element('section', 'detail-note');
      process.append(element('h3', '', '制作过程'), element('p', '', project.process));
      detailBody.append(process);
    }
  }

  function renderAward(award) {
    const title = element('h2', 'detail-title', award.grade);
    title.id = 'detail-title';
    const text = award.name + (award.work ? ' · ' + award.work : '');
    const certificates = award.files || [];
    const items = certificates.map(([src, cap]) => ({ type:'img', src, cap }));
    if (!items.length && award.resumeExcerpt) {
      items.push({ type:'img', src:award.resumeExcerpt, cap:'个人简历第 2 页 · 获奖记录节选' });
    }
    detailBody.replaceChildren(title, element('p', 'detail-intro', text));
    if (items.length) detailBody.append(gallery(items).root);
    const source = certificates.length ? (award.category === 'practice' ? '实践与活动' : '获奖证书') :
      award.resumeExcerpt ? '简历节选' : '奖项详情';
    $('#detail-label').textContent = award.year + ' · ' + source;

    const documentUrl = award.certificatePdf || (award.resumeExcerpt ? 'resume.pdf?v=956df14c#page=2' : '');
    if (documentUrl) {
      const original = element('a', 'text-link detail-related',
        award.certificatePdf ? '打开原始 PDF' : '查看简历第 2 页');
      original.href = documentUrl;
      original.target = '_blank';
      original.rel = 'noopener';
      detailBody.append(original);
    }
    if (award.project) detailBody.append(linkTo('project-' + award.project, 'text-link detail-related', '查看参赛项目'));
  }

  function applyRoute() {
    const fragment = location.hash.slice(1);
    const key = awardAliases.get(fragment) || fragment;
    if (key !== fragment) history.replaceState(history.state, '', '#' + key);
    const entry = entries.get(key);
    if (!entry) {
      if (dialog.open) dialog.close();
      return;
    }
    const replacing = dialog.open;
    if (replacing && key === presented) return;
    presented = key;
    releaseVideos(dialog);
    dialog.dataset.kind = entry.kind;
    dialog.dataset.id = entry.item.id;
    if (entry.kind === 'project') renderProject(entry.item);
    else renderAward(entry.item);

    if (!replacing) {
      const rect = opener?.getBoundingClientRect();
      const x = rect ? (rect.left + rect.width / 2 - innerWidth / 2) * .07 : 0;
      const y = rect ? (rect.top + rect.height / 2 - innerHeight / 2) * .07 : 0;
      dialog.style.setProperty('--origin-x', Math.max(-48, Math.min(48, x)) + 'px');
      dialog.style.setProperty('--origin-y', Math.max(-9, Math.min(47, y + 22)) + 'px');
      dialog.showModal();
    }
    dialog.scrollTop = 0;
    closeButton.focus({ preventScroll:true });
    dialog.dispatchEvent(new CustomEvent('portfolio:detail', { detail:{ replacing } }));
  }

  document.addEventListener('click', event => {
    const link = event.target.closest('a[data-detail-link]');
    if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
        !entries.has(link.hash.slice(1)) || event.defaultPrevented) return;
    event.preventDefault();
    if (dialog.open) history.replaceState(history.state, '', link.hash);
    else {
      opener = link;
      history.pushState({ portfolioEntry:true }, '', link.hash);
    }
    applyRoute();
  });

  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    releaseVideos(dialog);
    const returnLink = opener;
    const restoreFocus = () => {
      if (!dialog.open && returnLink?.isConnected) returnLink.focus({ preventScroll:true });
    };
    // Traversing back to a section anchor can reset the focus moved by close().
    if (location.hash.slice(1) === presented) {
      if (history.state?.portfolioEntry) {
        if (returnLink?.isConnected) {
          window.addEventListener('hashchange', () => requestAnimationFrame(restoreFocus), { once:true });
        }
        history.back();
      } else history.replaceState(null, '', location.pathname + location.search);
    }
    restoreFocus();
    opener = null;
    presented = '';
  });

  const outside = event => {
    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    return event.target === dialog &&
      (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom);
  };
  dialog.addEventListener('pointerdown', event => { backdropPress = outside(event); });
  dialog.addEventListener('click', event => {
    if (backdropPress && outside(event)) dialog.close();
    backdropPress = false;
  });
  window.addEventListener('hashchange', applyRoute);
  applyRoute();

  const header = $('.site-header');
  const nav = $('#navigation');
  const navLinks = [...nav.querySelectorAll('a')];
  const menu = $('#menu-toggle');
  const compact = matchMedia('(max-width: 860px)');

  function showMenu(open) {
    nav.toggleAttribute('data-open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? '收起' : '菜单';
  }
  function applyMenu() {
    menu.hidden = !compact.matches;
    showMenu(false);
  }
  applyMenu();
  compact.addEventListener('change', applyMenu);
  menu.addEventListener('click', () => showMenu(!nav.hasAttribute('data-open')));
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) showMenu(false);
  });
  document.addEventListener('pointerdown', event => {
    if (nav.hasAttribute('data-open') && !nav.contains(event.target) && !menu.contains(event.target)) showMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.hasAttribute('data-open') && !dialog.open) {
      showMenu(false);
      menu.focus();
    }
  });

  let scrollFrame = 0;
  function updateNav() {
    scrollFrame = 0;
    const start = Math.min(innerHeight * .26, 190);
    const scrollLimit = Math.max(0, document.documentElement.scrollHeight - innerHeight);
    let active;
    for (const link of navLinks) {
      if ($(link.hash).getBoundingClientRect().top <= start) active = link;
    }
    if (scrollLimit > 0 && scrollY >= scrollLimit - 2) active = navLinks.at(-1);
    for (const link of navLinks) {
      if (active === link) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
    header.classList.toggle('scrolled', scrollY > 38);
    header.style.setProperty('--page', scrollLimit > 0 ? Math.min(1, Math.max(0, scrollY / scrollLimit)) : 0);
  }
  function scheduleNav() {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(updateNav);
  }
  window.addEventListener('scroll', scheduleNav, { passive:true });
  window.addEventListener('resize', scheduleNav, { passive:true });
  featuredGrid.addEventListener('portfolio:featured', scheduleNav);
  archiveGrid.addEventListener('portfolio:archive', scheduleNav);
  awardsList.addEventListener('portfolio:awards', scheduleNav);
  updateNav();
})();
