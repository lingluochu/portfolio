(() => {
  const { projects, featured, journeys, awards } = window.portfolio;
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

  const media = window.portfolioMedia;
  const thumbnails = {
    "img/u-053dac7d40a9964fa7d4b870.webp": "assets/lite-4b258feaffe5.webp",
    "img/u-5a651aa52f83606cc11ce329.webp": "assets/lite-645e5bb7c203.webp",
    "img/glucose-cover.webp": "assets/lite-f76f79b524a7.webp",
    "img/shenyang-platform.webp": "assets/lite-95dd509c74af.webp",
    "img/junhuo-12.jpg": "assets/lite-f78ce7211250.webp",
    "img/tea-gallery.webp": "assets/lite-737eec4488ca.webp",
    "img/pbr-deng.jpg": "assets/lite-c7f174758610.webp",
    "img/postprocess-ref.jpg": "assets/lite-e9383f07c902.webp",
    "img/character-rigging.jpg": "assets/lite-ae4e91bc50f2.webp",
    "img/pbr-dao.jpg": "assets/lite-0fb3940f05fc.webp",
    "img/render-shoe.jpg": "assets/lite-501bd0fe2eda.webp",
    "img/vid-zhanshu.jpg": "assets/lite-df816dfdb0af.webp",
    "img/vid-tigan.jpg": "assets/lite-76252a0293a5.webp",
    "img/vid-caigu.jpg": "assets/lite-3717c00d1dbc.webp",
    "img/cg-kframe.jpg": "assets/lite-05ff8f7ba174.webp",
    "img/ai-workflow.jpg": "assets/lite-b3a68f5590a4.webp",
    "img/ai-poster1.jpg": "assets/lite-7cacc00b6ee2.webp",
    "img/chenqianyu.jpg": "assets/lite-2eef8c51b972.webp",
    "img/mr-arm1.jpg": "assets/lite-87c0c4a7c0cd.webp",
    "img/ai-poster2.jpg": "assets/lite-989d349b0f44.webp"
  };

  // Only list thumbnails are downscaled. Galleries keep the uploaded originals.
  function loadThumbnail(img) {
    const src = img.dataset.thumb;
    delete img.dataset.thumb;
    media.load(img, (media.lite && thumbnails[src]) || src, src);
  }
  const nearView = media.lite && 'IntersectionObserver' in window
    ? new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          nearView.unobserve(entry.target);
          if (entry.target.isConnected && entry.target.dataset.thumb) loadThumbnail(entry.target);
        }
      }, { rootMargin:'140px 0px' })
    : null;

  function image(src, alt = '', full = false) {
    const img = element('img');
    img.alt = alt;
    img.decoding = 'async';
    if (full) {
      img.src = src;
    } else {
      img.dataset.thumb = src;
      img.fetchPriority = 'low';
      if (nearView) {
        nearView.observe(img);
      } else {
        img.loading = 'lazy';
        loadThumbnail(img);
      }
    }
    return img;
  }

  const hero = $('.hero');
  const pictures = [...hero.querySelectorAll('.hero-image')];
  const backgrounds = [...hero.querySelectorAll('#scene-tabs button')];
  const teaser = $('#scene-link');
  const film = $('#hero-film');
  const choices = {
  "unity": [
    [
      "jinggangshan",
      "井冈山 · VR 场景复现"
    ],
    [
      "under-the-fuze",
      "VR 毕业设计 · 全国三等奖"
    ],
    [
      "spatial-puzzle",
      "Unity · 交互原型"
    ]
  ],
  "art": [
    [
      "industrial-robot",
      "Maya 建模 · PBR 材质"
    ],
    [
      "tea-exhibition",
      "三维建模 · 空间设计"
    ],
    [
      "fire-animation",
      "三维动画 · 场景制作"
    ]
  ]
};
  let current = 0;
  let direction = featured.find(f => f.id === new URLSearchParams(location.search).get('focus')) || featured[0];

  function showPreview() {
    const [id, note] = choices[direction.id][current];
    const item = byId.get(id);
    const video = item.media.find(m => m.type === 'vid');
    const poster = $('#hero-poster');
    const src = video?.src || '';
    if (film.dataset.src !== src) {
      film.pause();
      film.classList.remove('ready');
      film.removeAttribute('src');
      film.load();
      film.dataset.src = src;
    }
    media.poster(poster, item.cover);
    teaser.hash = 'project-' + item.id;
    teaser.toggleAttribute('data-demo', !!video);
    teaser.setAttribute('aria-label', (video ? '播放演示，' : '查看项目，') + item.title);
    $('.teaser-play use').setAttribute('href', video ? '#play' : '#diagonal');
    $('#teaser-title').textContent = item.title;
    $('#teaser-meta').textContent = video ? '项目实录' : '作品推荐';
    $('#teaser-note').textContent = note;
    hero.dispatchEvent(new Event('portfolio:preview'));
  }
  function revealScene(index) {
    const picture = pictures[index];
    if (current !== index || !picture.complete || !picture.naturalWidth) return;
    const previous = pictures.findIndex(img => img.classList.contains('is-visible'));
    if (index === previous) return;
    hero.dataset.world = picture.dataset.art;
    pictures.forEach((img, i) => img.classList.toggle('is-visible', i === index));
    hero.dispatchEvent(new CustomEvent('refract:world', {detail:{ index, previous }}));
  }
  pictures.forEach((img, i) => img.addEventListener('load', () => revealScene(i)));

  function changeScene(index) {
    if (current === index) return;
    current = index;
    backgrounds.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    showPreview();
    // Keep the last complete scene visible through slow loads and quick tab changes.
    media.scene(pictures[index]);
    revealScene(index);
  }
  backgrounds.forEach((button, i) => {
    button.addEventListener('click', () => changeScene(i));
    button.addEventListener('keydown', event => {
      const n = backgrounds.length;
      const next = { ArrowLeft:(i+n-1)%n, ArrowRight:(i+1)%n, Home:0, End:n-1 }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      backgrounds[next].focus({preventScroll:true});
      changeScene(next);
    });
  });

  function icon(id) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    const use = document.createElementNS(ns, 'use');
    use.setAttribute('href', '#' + id);
    svg.setAttribute('class','icon');
    svg.setAttribute('aria-hidden','true');
    svg.append(use);
    return svg;
  }

  function card(project, expandedCopy = false) {
    const article = element('article', 'project-card reveal');
    article.dataset.id = project.id;
    const link = linkTo('project-' + project.id, 'project-link');
    const art = element('div', 'card-art');
    const cover = image(project.cover);
    art.append(cover);
    if ((project.id === 'industrial-robot' || project.id === 'spring-poster') && project.media[1]?.type === 'img' && project.media[1].src !== project.cover) {
      art.classList.add('paired-art');
      art.append(image(project.media[1].src));
    }
    const copy = element('div', 'card-copy');
    const tags = element('div', 'card-meta');
    tags.append(...project.tech.slice(0, 3).map(tool => element('span', '', tool)));
    const title = element('h3', 'card-title', project.title);
    title.append(icon('diagonal'));
    copy.append(tags, title);
    if (expandedCopy) copy.append(element('p', 'card-summary', project.desc));
    link.append(art, copy);
    article.append(link);
    const video = project.media.find(m => m.type === 'vid');
    if (video) {
      const direct = linkTo('project-' + project.id, 'quick-play');
      direct.dataset.demo = '';
      direct.setAttribute('aria-label', '播放' + project.title + '演示视频');
      direct.append(icon('play'), element('span','', video.previewSeconds ? '00:' + String(video.previewSeconds).padStart(2, '0') : '播放演示'));
      article.append(direct);
    }
    return article;
  }

  const groupSets = [
    ['精选', []], ['全部', []], ['Unity', ['unity']], ['VR / MR', ['vr']], ['三维美术', ['3d']],
    ['动画', ['animation']], ['其他实践', ['ai','other']],
  ];
  const featuredGrid = $('#selected-grid');
  const archiveGrid = $('#archive-grid');
  const more = $('#archive-more');
  const filters = $('#filters');
  let group = 0;
  const perPage = direction.ids.length;
  const matches = (project, i) => i === 0 ? direction.ids.includes(project.id) : i === 1 || project.groups.some(key => groupSets[i][1].includes(key));
  const directionButtons = featured.map(item => {
    const button = element('button', 'role-button', item.name);
    button.type = 'button';
    button.setAttribute('aria-controls','selected-grid archive-grid');
    button.addEventListener('click', () => {
      if (direction === item && !group) return;
      direction = item;
      group = 0;
      const url = new URL(location.href);
      url.searchParams.set('focus', item.id);
      try { history.replaceState(history.state, '', url); } catch { /* Local files may restrict URL changes. */ }
      showDirection();
    });
    return button;
  });
  $('#featured-filters').append(...directionButtons);
  const filterButtons = groupSets.map(([name], index) => {
    const button = element('button', 'filter', name);
    button.type = 'button';
    button.setAttribute('aria-controls','selected-grid archive-grid');
    button.append(element('span','filter-count', String(projects.filter(p => matches(p, index)).length)));
    button.addEventListener('click', () => {
      if (group === index) return;
      group = index;
      renderWorks();
    });
    return button;
  });
  filters.append(...filterButtons);

  function renderWorks(animate = true, keepFirst = false) {
    const order = [...direction.ids.map(id => byId.get(id)), ...projects.filter(p => !direction.ids.includes(p.id))];
    const results = order.filter(p => matches(p, group));
    const count = results.length;
    const showAll = group === 1;
    if (nearView) {
      const scope = keepFirst ? archiveGrid : $('#work');
      for (const img of scope.querySelectorAll('[data-thumb]')) nearView.unobserve(img);
    }
    if (!keepFirst) featuredGrid.replaceChildren(...results.slice(0, perPage).map(p => card(p, true)));
    archiveGrid.replaceChildren(...results.slice(perPage).map(p => card(p)));
    filterButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === group)));
    $('#archive-count').textContent = group ? '共 ' + count + ' 件作品' : '精选 ' + perPage + ' / ' + projects.length;
    more.hidden = group > 1;
    more.textContent = showAll ? '收起作品' : '查看全部 ' + projects.length + ' 件作品';
    more.setAttribute('aria-expanded', String(showAll));
    if (animate) (keepFirst ? archiveGrid : featuredGrid).dispatchEvent(new Event(keepFirst ? 'portfolio:archive' : 'portfolio:featured'));
  }

  more.addEventListener('click', () => {
    group = group === 1 ? 0 : 1;
    renderWorks(true, true);
    if (group === 0) {
      more.scrollIntoView({block:'center', behavior:'instant'});
    } else {
      const first = $('a', archiveGrid);
      first?.focus({preventScroll:true});
      first?.scrollIntoView({block:'nearest'});
    }
  });
  function showDirection(animate = true) {
    const art = direction.id === 'art';
    $('#role-title').textContent = art ? "三维建模" : "Unity 交互开发";
    $('#role-subtitle').textContent = art ? "与场景设计" : "与三维美术";
    $('#intro-focus').textContent = art ? "用 Maya 和 Blender 建模，在 Unity 中完成场景搭建。" : "我用 Unity 开发 VR 交互，用 Maya 和 Blender 制作三维模型。";
    directionButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(featured[i] === direction)));
    backgrounds.forEach((button, i) => {
      const [id] = choices[direction.id][i];
      $('b', button).textContent = byId.get(id).title;
      button.setAttribute('aria-controls', teaser.id);
    });
    if (current) changeScene(0);
    else showPreview();
    renderWorks(animate);
  }
  showDirection(false);

  const copyEmail = $('#copy-mail');
  let resetCopy;
  copyEmail.addEventListener('click', async () => {
    const address = $('.contact-line strong');
    try {
      await navigator.clipboard.writeText(address.textContent);
      copyEmail.textContent = '已复制';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(address);
      const selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      let copied = false;
      try { copied = document.execCommand('copy'); } catch {}
      copyEmail.textContent = copied ? '已复制' : '请手动复制';
      if (copied) selection.removeAllRanges();
    }
    clearTimeout(resetCopy);
    resetCopy = setTimeout(() => { copyEmail.textContent = '复制邮箱'; }, 2500);
  });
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
  const awardPreviewLimit = 4;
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
        art = image(item.src, item.cap, true);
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
    for (const [label, description] of [['我的分工', project.role], [award ? '获奖情况' : '展示成果', project.result]]) {
      if (!description) continue;
      const fact = element('div', 'detail-fact');
      fact.append(element('dt', '', label), element('dd', '', description));
      facts.append(fact);
    }
    if (facts.hasChildNodes()) detailBody.append(facts);

    const items = project.media.some(m => m.src === project.cover) ? project.media :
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

    const documentUrl = award.certificatePdf || (award.resumeExcerpt ? 'resume.pdf?v=1ac45bd1b33d#page=2' : '');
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
    if (link.hasAttribute('data-demo')) {
      $('#detail-label').textContent = $('#detail-title').textContent + ' · 项目实录';
      $('.detail-showcase', dialog)?.click();
    }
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
