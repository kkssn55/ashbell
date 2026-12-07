/* ==========================================================================
   Ashbell: The Endless Roll — promo site
   Hash routing between five views, language toggle, hero / boss / floor
   pickers, the trailer, and the in-game sprite pickers.
   ========================================================================== */
(function () {
  'use strict';

  var VIEWS = ['overview', 'heroes', 'enemies', 'world', 'play'];
  var LANGS = ['en', 'ko', 'ja', 'zh'];
  var HTML_LANG = { en: 'en', ko: 'ko', ja: 'ja', zh: 'zh-Hans' };
  var lang = 'en';

  var TITLES = {
    en: {
      overview: 'Ashbell: The Endless Roll — 애쉬벨 주사위 로그라이크 | 무료 웹 데모 & iOS App Store',
      heroes: 'Heroes — Ashbell: The Endless Roll',
      enemies: 'Enemies & Bosses — Ashbell: The Endless Roll',
      world: 'Six Zones, Thirty Floors — Ashbell: The Endless Roll',
      play: 'Play & Press — Ashbell: The Endless Roll'
    },
    ko: {
      overview: '애쉬벨: The Endless Roll — 주사위 로그라이크 무료 웹 데모 & iOS App Store | 스튜디오 애쉬벨',
      heroes: '영웅 — 애쉬벨: The Endless Roll',
      enemies: '적과 보스 — 애쉬벨: The Endless Roll',
      world: '여섯 구역, 서른 층 — 애쉬벨: The Endless Roll',
      play: '플레이와 소식 — 애쉬벨: The Endless Roll'
    },
    ja: {
      overview: 'アッシュベル: The Endless Roll — ダイスローグライク | 無料ウェブ体験版・iOS配信中 | Studio Ashbell',
      heroes: '英雄 — アッシュベル: The Endless Roll',
      enemies: '敵とボス — アッシュベル: The Endless Roll',
      world: '六つの区域、三十層 — アッシュベル: The Endless Roll',
      play: 'プレイとお知らせ — アッシュベル: The Endless Roll'
    },
    zh: {
      overview: '艾什贝尔: The Endless Roll — 骰子 Roguelike | 免费网页试玩・iOS 已上架 | Studio Ashbell',
      heroes: '英雄 — 艾什贝尔: The Endless Roll',
      enemies: '敌人与首领 — 艾什贝尔: The Endless Roll',
      world: '六个区域，三十层 — 艾什贝尔: The Endless Roll',
      play: '游玩与消息 — 艾什贝尔: The Endless Roll'
    }
  };

  var DESCS = {
    en: 'Ashbell: The Endless Roll is a dark-fantasy dice roguelike from Studio Ashbell. Play the first five floors free in your browser, or get it on the App Store for iPhone. Six zones, 30 floors, 14 bosses, 9 heroes, 61 relics.',
    ko: '스튜디오 애쉬벨의 다크 판타지 주사위 로그라이크 게임 《애쉬벨: The Endless Roll》. 브라우저에서 5층까지 무료 웹 데모, iPhone은 App Store에서. 여섯 구역 30층, 보스 14종, 영웅 9명, 유물 61종.',
    ja: 'Studio Ashbell のダークファンタジー・ダイスローグライク『アッシュベル: The Endless Roll』。ブラウザで5階まで無料、iPhoneはApp Storeで配信中。六つの区域、30階、ボス14体、英雄9人、遺物61。',
    zh: 'Studio Ashbell 出品的暗黑幻想骰子 Roguelike《艾什贝尔: The Endless Roll》。浏览器中可免费试玩前五层，iPhone 已在 App Store 上架。六个区域、30 层、14 位首领、9 位英雄、61 件遗物。'
  };

  /* aria-labels: the same elements in each language */
  var ALABELS = {
    en: {
      'Ashbell — overview': 'Ashbell — overview',
      'Sections': 'Sections',
      'Language': 'Language',
      'Overview': 'Overview',
      'Heroes': 'Heroes',
      'Enemies and bosses': 'Enemies and bosses',
      'World and visual effects': 'World and visual effects',
      'Play and press': 'Play and press',
      'Nine heroes': 'Nine heroes',
      'Bosses': 'Bosses',
      'Floors': 'Floors'
    },
    ko: {
      'Ashbell — overview': '애쉬벨 — 개요',
      'Sections': '섹션',
      'Language': '언어',
      'Overview': '개요',
      'Heroes': '영웅',
      'Enemies and bosses': '적과 보스',
      'World and visual effects': '세계와 전투 효과',
      'Play and press': '플레이와 소식',
      'Nine heroes': '영웅 아홉',
      'Bosses': '보스',
      'Floors': '층'
    },
    ja: {
      'Ashbell — overview': 'アッシュベル — 概要',
      'Sections': 'セクション',
      'Language': '言語',
      'Overview': '概要',
      'Heroes': '英雄',
      'Enemies and bosses': '敵とボス',
      'World and visual effects': '世界と戦闘エフェクト',
      'Play and press': 'プレイとお知らせ',
      'Nine heroes': '九人の英雄',
      'Bosses': 'ボス',
      'Floors': '階'
    },
    zh: {
      'Ashbell — overview': '艾什贝尔 — 概览',
      'Sections': '栏目',
      'Language': '语言',
      'Overview': '概览',
      'Heroes': '英雄',
      'Enemies and bosses': '敌人与首领',
      'World and visual effects': '世界与战斗特效',
      'Play and press': '游玩与消息',
      'Nine heroes': '九位英雄',
      'Bosses': '首领',
      'Floors': '层'
    }
  };

  var ALT = {
    hero: { en: ' — Ashbell hero art', ko: ' — 애쉬벨 영웅 원화', ja: ' — アッシュベル 英雄イラスト', zh: ' — 艾什贝尔 英雄原画' },
    boss: { en: ' — Ashbell boss art', ko: ' — 애쉬벨 보스 원화', ja: ' — アッシュベル ボスイラスト', zh: ' — 艾什贝尔 首领原画' },
    floor: { en: 'Ashbell floor art — ', ko: '애쉬벨 층 원화 — ', ja: 'アッシュベル 階イラスト — ', zh: '艾什贝尔 层原画 — ' }
  };

  var TRAILER_TITLE = {
    en: 'Ashbell: The Endless Roll — Official Gameplay Trailer',
    ko: '애쉬벨: The Endless Roll — 공식 게임플레이 트레일러',
    ja: 'アッシュベル: The Endless Roll — 公式ゲームプレイトレーラー',
    zh: '艾什贝尔: The Endless Roll — 官方玩法预告片'
  };

  /* ------------------------------------------------------------ language */
  var KEY = 'ashbell-lang';

  /* Which language the page opens in: an explicit ?lang= first, then the
     reader's own toggle from an earlier visit, then the system language —
     a Korean, Japanese or Chinese browser lands on that language, every
     other language on English. */
  function urlLang() {
    var m = /[?&]lang=(ko|en|ja|zh)(?:[&#]|$)/i.exec(window.location.search || '');
    return m ? m[1].toLowerCase() : null;
  }

  function storedLang() {
    try {
      var v = localStorage.getItem(KEY);
      if (LANGS.indexOf(v) > -1) return v;
    } catch (e) {}
    return null;
  }

  function systemLang() {
    var primary = (navigator.languages && navigator.languages.length)
      ? navigator.languages[0]
      : (navigator.language || '');
    var p = String(primary).toLowerCase();
    if (/^ko(-|$)/.test(p)) return 'ko';
    if (/^ja(-|$)/.test(p)) return 'ja';
    if (/^zh(-|$)/.test(p)) return 'zh';
    return 'en';
  }

  function initialStateLang() {
    return urlLang() || storedLang() || systemLang();
  }

  /* ?lang= in the address bar is a one-visit override; once the reader picks
     a language by hand, keep the address in step with that choice */
  function setUrlLang(next) {
    if (!urlLang()) return;
    try {
      var url = new URL(window.location.href);
      url.searchParams.set('lang', next);
      history.replaceState(null, '', url.pathname + url.search + url.hash);
    } catch (e) {}
  }

  var nodes = Array.prototype.slice.call(document.querySelectorAll('[data-ko]'));
  var langButtons = Array.prototype.slice.call(document.querySelectorAll('[data-lang]'));
  var alabelNodes = Array.prototype.slice.call(document.querySelectorAll('[data-alabel]'));
  var demoLinks = Array.prototype.slice.call(document.querySelectorAll('[data-demo]'));
  var descTag = document.querySelector('meta[name="description"]');

  function setLang(next, persist) {
    lang = LANGS.indexOf(next) > -1 ? next : 'en';
    document.documentElement.lang = HTML_LANG[lang];

    nodes.forEach(function (el) {
      if (!el.hasAttribute('data-en')) el.setAttribute('data-en', el.innerHTML);
      var value = lang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-' + lang);
      if (value === null) value = el.getAttribute('data-en');
      if (value !== null && el.innerHTML !== value) el.innerHTML = value;
    });

    langButtons.forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    alabelNodes.forEach(function (el) {
      var v = ALABELS[lang][el.getAttribute('data-alabel')];
      if (v) el.setAttribute('aria-label', v);
    });

    /* the web demo speaks the same four languages: pass the reader's along */
    demoLinks.forEach(function (a) {
      a.href = 'https://ashbellglobaldemo.vercel.app' + (lang === 'en' ? '' : '/?lang=' + lang);
    });

    if (descTag) descTag.setAttribute('content', DESCS[lang]);
    document.title = TITLES[lang][viewFromHash()];
    applyLabels();

    if (persist) {
      try { localStorage.setItem(KEY, lang); } catch (e) {}
    }
  }

  langButtons.forEach(function (b) {
    b.addEventListener('click', function () {
      var next = b.getAttribute('data-lang');
      setLang(next, true);
      setUrlLang(next);
    });
  });

  /* ------------------------------------------------- names on the pickers
     The boss, hero and floor captions are built from their tab's data
     attributes, so they are rebuilt here whenever the language changes
     rather than being swapped through data-ko. */
  var activeHeroTab = null;
  var activeBossTab = null;
  var activeFloorTab = null;

  function pickName(tab) {
    if (!tab) return '';
    var v = lang === 'en' ? null : tab.getAttribute('data-name-' + lang);
    return v !== null ? v : (tab.getAttribute('data-name') || '');
  }

  function heroAlt(tab) {
    return pickName(tab) + ALT.hero[lang];
  }

  function bossAlt(tab) {
    return lang === 'en' ? 'Key art of ' + pickName(tab) : pickName(tab) + ALT.boss[lang];
  }

  function floorNoLabel(tab) {
    if (!tab) return '';
    var v = lang === 'en' ? null : tab.getAttribute('data-no-' + lang);
    return v !== null ? v : (tab.getAttribute('data-no') || '');
  }

  function floorAlt(tab) {
    return ALT.floor[lang] + floorNoLabel(tab);
  }

  function applyLabels() {
    if (activeHeroTab && heroStage) heroStage.alt = heroAlt(activeHeroTab);
    if (activeBossTab) {
      if (bossName) bossName.textContent = pickName(activeBossTab);
      if (bossArt) bossArt.alt = bossAlt(activeBossTab);
    }
    if (activeFloorTab) {
      if (floorNo) floorNo.textContent = floorNoLabel(activeFloorTab);
      if (floorArt) floorArt.alt = floorAlt(activeFloorTab);
    }
    applyFloorLabel();
  }

  function firstOn(list) {
    for (var i = 0; i < list.length; i++) {
      if (list[i].classList.contains('is-on')) return list[i];
    }
    return list[0] || null;
  }

  /* ------------------------------------------------------------ router */
  function viewFromHash() {
    var h = (window.location.hash || '').replace(/^#\/?/, '').split('?')[0];
    return VIEWS.indexOf(h) > -1 ? h : 'overview';
  }

  var current = null;

  function showView() {
    var target = viewFromHash();
    var changed = target !== current;

    VIEWS.forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      var on = id === target;
      el.hidden = !on;
      el.classList.toggle('is-on', on);
    });

    Array.prototype.forEach.call(document.querySelectorAll('[data-tab]'), function (a) {
      var on = a.getAttribute('data-tab') === target;
      a.classList.toggle('is-on', on);
      if (on) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });

    document.body.setAttribute('data-view', target);
    document.title = TITLES[lang][target];

    if (changed) {
      current = target;
      var el = document.getElementById(target);
      if (el) {
        try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); }
      }
      /* focusing a section can pull the page past the header on iOS Safari,
         so settle at the top after the focus has been applied */
      window.scrollTo(0, 0);
      requestAnimationFrame(function () { window.scrollTo(0, 0); });
    }
  }

  if (!window.location.hash) {
    try { history.replaceState(null, '', '#overview'); } catch (e) { window.location.hash = 'overview'; }
  }
  window.addEventListener('hashchange', showView);

  /* a deep link (#heroes and so on) also makes the browser jump to the section
     id after our own scroll, so settle at the top once the page has laid out */
  function settleTop() { window.scrollTo(0, 0); }
  window.addEventListener('load', function () {
    settleTop();
    setTimeout(settleTop, 80);
  });

  /* ------------------------------------------------------------ sticky bar */
  var lastStuck = null;
  function onScroll() {
    var stuck = window.pageYOffset > 12;
    if (stuck !== lastStuck) {
      lastStuck = stuck;
      document.body.classList.toggle('is-stuck', stuck);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ------------------------------------------------------------ hero picker */
  var heroTabs = Array.prototype.slice.call(document.querySelectorAll('[data-hero-tab]'));
  var heroStage = document.getElementById('heroStage');
  var heroBios = Array.prototype.slice.call(document.querySelectorAll('.hero-bio'));

  function selectHero(tab) {
    var key = tab.getAttribute('data-hero-tab');
    heroTabs.forEach(function (t) {
      var on = t === tab;
      t.classList.toggle('is-on', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    activeHeroTab = tab;
    if (heroStage && tab.getAttribute('data-art')) {
      heroStage.src = tab.getAttribute('data-art');
      heroStage.alt = heroAlt(tab);
    }
    var stageArt = heroStage ? heroStage.parentNode : null;
    if (stageArt) stageArt.classList.toggle('is-mystery', tab.hasAttribute('data-mystery'));
    heroBios.forEach(function (b) {
      b.classList.toggle('is-on', b.getAttribute('data-hero') === key);
    });

    // pull the neighbours in early so the swap never flashes
    var i = heroTabs.indexOf(tab);
    [i + 1, i - 1].forEach(function (j) {
      var t = heroTabs[(j + heroTabs.length) % heroTabs.length];
      if (!t) return;
      var art = t.getAttribute('data-art');
      if (art) { var img = new Image(); img.src = art; }
    });
  }

  heroTabs.forEach(function (tab, idx) {
    tab.addEventListener('click', function () { selectHero(tab); });
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = heroTabs[(idx + 1) % heroTabs.length];
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = heroTabs[(idx - 1 + heroTabs.length) % heroTabs.length];
      else if (e.key === 'Home') next = heroTabs[0];
      else if (e.key === 'End') next = heroTabs[heroTabs.length - 1];
      if (next) { e.preventDefault(); selectHero(next); next.focus(); }
    });
  });

  /* ------------------------------------------------------------ boss picker */
  var bossTabs = Array.prototype.slice.call(document.querySelectorAll('[data-boss]'));
  var bossArt = document.getElementById('bossArt');
  var bossName = document.getElementById('bossName');
  var bossNo = document.getElementById('bossNo');
  var bossSprite = document.getElementById('bossSprite');
  var bossSpriteMobile = document.getElementById('bossSpriteMobile');

  function setSprite(el, src, ratio) {
    if (!el || !src) return;
    el.style.backgroundImage = 'url("' + src + '")';
    el.style.setProperty('--ratio', ratio);
  }

  function selectBoss(tab) {
    bossTabs.forEach(function (t) {
      var on = t === tab;
      t.classList.toggle('is-on', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    activeBossTab = tab;
    if (bossArt) {
      bossArt.src = tab.getAttribute('data-art');
      bossArt.alt = bossAlt(tab);
    }
    if (bossName) bossName.textContent = pickName(tab);
    if (bossNo) bossNo.textContent = ('0' + (bossTabs.indexOf(tab) + 1)).slice(-2) + ' / 08';
    setSprite(bossSprite, tab.getAttribute('data-spr'), tab.getAttribute('data-ratio'));
    setSprite(bossSpriteMobile, tab.getAttribute('data-spr'), tab.getAttribute('data-ratio'));

    var art = tab.getAttribute('data-art');
    if (art) { var img = new Image(); img.src = art; }
  }

  bossTabs.forEach(function (tab) {
    tab.addEventListener('click', function () { selectBoss(tab); });
    tab.addEventListener('pointerenter', function () {
      var art = tab.getAttribute('data-art');
      var spr = tab.getAttribute('data-spr');
      if (art) { var a = new Image(); a.src = art; }
      if (spr) { var s = new Image(); s.src = spr; }
    });
  });

  /* ------------------------------------------------------------ floors */
  var floorTabs = Array.prototype.slice.call(document.querySelectorAll('[data-floor]'));
  var floorArt = document.getElementById('floorArt');
  var floorNo = document.getElementById('floorNo');
  var floorName = document.getElementById('floorName');
  var activeFloorKey = 'floor1';

  function applyFloorLabel() {
    if (!floorName) return;
    var src = document.querySelector('[data-floor-label="' + activeFloorKey + '"]');
    if (src) floorName.textContent = src.textContent.trim();
  }

  function selectFloor(tab) {
    floorTabs.forEach(function (t) {
      var on = t === tab;
      t.classList.toggle('is-on', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    activeFloorTab = tab;
    if (floorArt) {
      floorArt.src = tab.getAttribute('data-art');
      floorArt.alt = floorAlt(tab);
    }
    if (floorNo) floorNo.textContent = floorNoLabel(tab);
    activeFloorKey = tab.getAttribute('data-label-key') || activeFloorKey;
    applyFloorLabel();
  }

  floorTabs.forEach(function (tab) {
    tab.addEventListener('click', function () { selectFloor(tab); });
  });

  /* ------------------------------------------------------------ trailer */
  var trailer = document.getElementById('trailerPhone');
  if (trailer) {
    var playBtn = trailer.querySelector('.trailer__play');
    if (playBtn) {
      playBtn.addEventListener('click', function () {
        var id = trailer.getAttribute('data-yt');
        var screen = trailer.querySelector('.trailer__screen');
        var frame = document.createElement('iframe');
        frame.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&modestbranding=1&playsinline=1';
        frame.title = TRAILER_TITLE[lang];
        frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
        frame.referrerPolicy = 'strict-origin-when-cross-origin';
        frame.allowFullscreen = true;
        screen.innerHTML = '';
        screen.appendChild(frame);
      });
    }
  }

  /* ------------------------------------------------------------ warm the pickers
     Images inside hidden views start loading only when the view opens, so the
     first switch to Heroes or Enemies shows empty tiles for a beat. Fetch the
     small thumbnails (and the two art pieces each view opens on) once the page
     is idle, so switching tabs is instant. */
  function warmCache() {
    var urls = [];
    Array.prototype.forEach.call(
      document.querySelectorAll('.roster__thumb img, .bosslist__thumb img, .floors__thumb img, .qcard__thumb img'),
      function (img) { if (img.getAttribute('src')) urls.push(img.getAttribute('src')); }
    );
    if (heroStage) urls.push(heroStage.getAttribute('src'));
    if (bossArt) urls.push(bossArt.getAttribute('src'));
    if (floorArt) urls.push(floorArt.getAttribute('src'));
    urls.forEach(function (u) { var i = new Image(); i.src = u; });
  }

  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(warmCache, { timeout: 3000 });
  } else {
    window.addEventListener('load', function () { setTimeout(warmCache, 800); });
  }

  /* ------------------------------------------------------------ boot */
  showView();
  activeHeroTab = firstOn(heroTabs);
  activeBossTab = firstOn(bossTabs);
  activeFloorTab = firstOn(floorTabs);
  setLang(initialStateLang(), false);
  onScroll();
})();
