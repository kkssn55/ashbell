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
      overview: 'Ashbell: The Endless Roll — 애쉬벨 주사위 로그라이크 | iOS·Android',
      heroes: 'Heroes — Ashbell: The Endless Roll',
      enemies: 'Enemies & Bosses — Ashbell: The Endless Roll',
      world: 'Six Zones, Thirty Floors — Ashbell: The Endless Roll',
      play: 'Play & Press — Ashbell: The Endless Roll'
    },
    ko: {
      overview: '애쉬벨: The Endless Roll — 무료 주사위 로그라이크 | iOS·Android',
      heroes: '영웅 — 애쉬벨: The Endless Roll',
      enemies: '적과 보스 — 애쉬벨: The Endless Roll',
      world: '여섯 구역, 서른 층 — 애쉬벨: The Endless Roll',
      play: '플레이와 소식 — 애쉬벨: The Endless Roll'
    },
    ja: {
      overview: 'アッシュベル: The Endless Roll — 無料ダイスローグライク | iOS・Android',
      heroes: '英雄 — アッシュベル: The Endless Roll',
      enemies: '敵とボス — アッシュベル: The Endless Roll',
      world: '六つの区域、三十層 — アッシュベル: The Endless Roll',
      play: 'プレイとお知らせ — アッシュベル: The Endless Roll'
    },
    zh: {
      overview: '艾什贝尔: The Endless Roll — 免费骰子 Roguelike | iOS·Android',
      heroes: '英雄 — 艾什贝尔: The Endless Roll',
      enemies: '敌人与首领 — 艾什贝尔: The Endless Roll',
      world: '六个区域，三十层 — 艾什贝尔: The Endless Roll',
      play: '游玩与消息 — 艾什贝尔: The Endless Roll'
    }
  };

  var DESCS = {
    en: 'Ashbell, a dark-fantasy dice roguelike. Roll two d12, climb 30 floors, face 14 bosses. Five floors free in your browser, or the App Store and Google Play.',
    ko: '스튜디오 애쉬벨의 다크 판타지 주사위 로그라이크. 마이작에서 무료로, iPhone은 App Store, Android는 Google Play에서. 30층·14보스·9영웅·61유물.',
    ja: 'Studio Ashbell のダークファンタジー・ダイスローグライク。ブラウザで5階まで無料、iOS は App Store、Android は Google Play で配信中。六つの区域、30階、ボス14体、英雄9人、遺物61。',
    zh: 'Studio Ashbell 出品的暗黑幻想骰子 Roguelike。浏览器中可免费试玩前五层，iOS 在 App Store、Android 在 Google Play 上架。六个区域、30 层、14 位首领、9 位英雄、61 件遗物。'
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
      'Floors': 'Floors',
      'In-game screenshots': 'In-game screenshots'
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
      'Floors': '층',
      'In-game screenshots': '인게임 화면'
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
      'Floors': '階',
      'In-game screenshots': 'ゲーム内画面'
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
      'Floors': '层',
      'In-game screenshots': '游戏内画面'
    }
  };

  var ALT = {
    hero: { en: ' — Ashbell hero art', ko: ' — 애쉬벨 영웅 원화', ja: ' — アッシュベル 英雄イラスト', zh: ' — 艾什贝尔 英雄原画' },
    boss: { en: ' — Ashbell boss art', ko: ' — 애쉬벨 보스 원화', ja: ' — アッシュベル ボスイラスト', zh: ' — 艾什贝尔 首领原画' },
    floor: { en: 'Ashbell floor art — ', ko: '애쉬벨 층 원화 — ', ja: 'アッシュベル 階イラスト — ', zh: '艾什贝尔 层原画 — ' },
    shot: { en: 'In-game screenshot ', ko: '인게임 화면 ', ja: 'ゲーム内画面 ', zh: '游戏内画面 ' }
  };

  /* the launch trailer each language gets, with the running time the player
     itself shows (YouTube rounds a 45.6s cut down to 0:45) */
  var TRAILERS = {
    en: { id: 'F3OeuwKuyJU', dur: '0:34' },
    ko: { id: 'msRau-tAbpg', dur: '0:45' },
    ja: { id: 'TW7lZmHyfsU', dur: '0:46' },
    zh: { id: 'i1ISdiUOrtA', dur: '0:45' }
  };

  /* the six store screenshots, same order in every language */
  var SHOTS = ['01_dice', '02_boss', '03_heroes', '04_ult', '05_boon', '06_story'];

  var SHOT_TITLE = {
    en: 'In-game screens',
    ko: '인게임 화면',
    ja: 'ゲーム内画面',
    zh: '游戏内画面'
  };

  var TRAILER_TITLE = {
    en: 'Ashbell: The Endless Roll — Official launch trailer',
    ko: '애쉬벨: The Endless Roll — 공식 런치 트레일러',
    ja: 'アッシュベル: The Endless Roll — 公式ローンチトレーラー',
    zh: '艾什贝尔: The Endless Roll — 官方上线预告片'
  };

  /* ------------------------------------------------------------ language */
  var KEY = 'ashbell-lang';

  /* where the play buttons send the reader: the Korean page on Myzak (where
     the build was registered), the web demo for English, Japanese and Chinese */
  var MYZAK_URL = 'https://myzak.ai/p/cmxfejjai0001l908xxth73d5';
  var DEMO_URL = 'https://ashbellglobaldemo.vercel.app';

  /* the GameMeca article exists in four language editions; the press card
     opens the one in the reader's language */
  var PRESS_URL = {
    en: 'https://www.gamemeca.com/en/view.php?gid=1785218',
    ko: 'https://www.gamemeca.com/view.php?gid=1785218',
    ja: 'https://www.gamemeca.com/ja/view.php?gid=1785218',
    zh: 'https://www.gamemeca.com/zh/view.php?gid=1785218'
  };

  /* Mad Fox Games ran its mobile strategy round-up in English and Russian
     only, so that card keeps one address whatever the page language */
  var PRESS_FIXED = {
    madfox: 'https://madfox.dev/indie_en/indie-strategy-games-mobile-crownfall'
  };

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
  var pressLinks = Array.prototype.slice.call(document.querySelectorAll('[data-press]'));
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

    /* Korean readers get the Myzak page; the other three languages go to the
       web demo, which speaks the same four languages: pass the reader's along */
    demoLinks.forEach(function (a) {
      a.href = lang === 'ko' ? MYZAK_URL : DEMO_URL + (lang === 'en' ? '' : '/?lang=' + lang);
    });

    /* the press cards follow the language as well, unless the outlet
       published the story in a single edition */
    pressLinks.forEach(function (a) {
      var fixed = PRESS_FIXED[a.getAttribute('data-press')];
      if (fixed) { a.href = fixed; return; }
      a.href = PRESS_URL[lang] || PRESS_URL.en;
    });

    if (descTag) descTag.setAttribute('content', DESCS[lang]);
    document.title = TITLES[lang][viewFromHash()];
    applyLabels();
    applyTrailer();
    applyShots();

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
  var bossMeta = document.querySelector('.bossmeta');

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
    if (bossNo) bossNo.textContent = ('0' + (bossTabs.indexOf(tab) + 1)).slice(-2) + ' / ' + ('0' + bossTabs.length).slice(-2);
    setSprite(bossSprite, tab.getAttribute('data-spr'), tab.getAttribute('data-ratio'));
    setSprite(bossSpriteMobile, tab.getAttribute('data-spr'), tab.getAttribute('data-ratio'));
    /* the zone bosses drawn for this page have no battle sprite in assets/img/mob;
       the plate is left out rather than showing an empty frame */
    if (bossMeta) bossMeta.classList.toggle('is-nospr', !tab.getAttribute('data-spr'));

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

  /* ------------------------------------------------------------ trailer
     Each language plays its own launch trailer: Korean, Japanese and Chinese
     have a 46-second vertical cut, English a 33-second one. */
  function trailerFor() {
    return TRAILERS[lang] || TRAILERS.en;
  }

  function posterFor() {
    return 'assets/img/trailer/' + (TRAILERS[lang] ? lang : 'en') + '.webp';
  }

  var trailer = document.getElementById('trailerPhone');
  var inlineScreen = trailer ? trailer.querySelector('.trailer__screen') : null;
  var inlineScreenHTML = inlineScreen ? inlineScreen.innerHTML : '';

  /* the restored markup carries its English labels, so run the same swap over
     the subtree that setLang runs over the page */
  function localize(root) {
    Array.prototype.forEach.call(root.querySelectorAll('[data-ko]'), function (el) {
      if (!el.hasAttribute('data-en')) el.setAttribute('data-en', el.innerHTML);
      var v = lang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-' + lang);
      if (v === null) v = el.getAttribute('data-en');
      if (v !== null && el.innerHTML !== v) el.innerHTML = v;
    });
  }

  function bindInlinePlay() {
    if (!inlineScreen) return;
    var btn = inlineScreen.querySelector('.trailer__play');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var t = trailerFor();
      var frame = document.createElement('iframe');
      frame.src = 'https://www.youtube-nocookie.com/embed/' + t.id + '?autoplay=1&rel=0&modestbranding=1&playsinline=1';
      frame.title = TRAILER_TITLE[lang];
      frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      frame.allowFullscreen = true;
      inlineScreen.classList.add('is-playing');
      inlineScreen.innerHTML = '';
      inlineScreen.appendChild(frame);
    });
  }

  function applyTrailer() {
    var t = trailerFor();
    /* a trailer already playing is put back to its poster so the language
       switch does not leave the wrong cut sitting in the frame */
    if (inlineScreen && inlineScreen.classList.contains('is-playing')) {
      inlineScreen.classList.remove('is-playing');
      inlineScreen.innerHTML = inlineScreenHTML;
      bindInlinePlay();
      localize(inlineScreen);
    }
    Array.prototype.forEach.call(document.querySelectorAll('[data-trailer-poster]'), function (img) {
      img.src = posterFor();
      if (img.hasAttribute('data-alt-title')) img.alt = TRAILER_TITLE[lang];
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-trailer-dur]'), function (el) {
      el.textContent = t.dur;
    });
    if (lbMode === 'video') lbTitle.textContent = TRAILER_TITLE[lang];
  }

  /* ------------------------------------------------------------ screenshots */
  function shotSrc(n) {
    return 'assets/img/screens/' + (TRAILERS[lang] ? lang : 'en') + '-' + SHOTS[n - 1] + '.webp';
  }

  var shotButtons = Array.prototype.slice.call(document.querySelectorAll('[data-shot]'));

  function applyShots() {
    shotButtons.forEach(function (btn) {
      var n = parseInt(btn.getAttribute('data-shot'), 10);
      var img = btn.querySelector('img');
      var label = ALT.shot[lang] + n;
      if (img) {
        img.src = shotSrc(n);
        img.alt = label;
      }
      btn.setAttribute('aria-label', label);
    });
    if (lbMode === 'shot') {
      lbTitle.textContent = SHOT_TITLE[lang];
      renderShot();
    }
  }

  /* ------------------------------------------------------------ lightbox */
  var lb = document.getElementById('lightbox');
  var lbStage = document.getElementById('lbStage');
  var lbTitle = document.getElementById('lbTitle');
  var lbBar = document.getElementById('lbBar');
  var lbCount = document.getElementById('lbCount');
  var lbClose = lb ? lb.querySelector('.lb__close') : null;
  var lbMode = null;
  var shotIndex = 1;
  var lastFocus = null;

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  }

  function openLb() {
    if (!lb) return;
    lb.hidden = false;
    document.body.classList.add('lb-open');
    if (lbClose) lbClose.focus();
  }

  function closeLb() {
    if (!lb || lb.hidden) return;
    lbStage.innerHTML = '';
    lb.hidden = true;
    lbMode = null;
    document.body.classList.remove('lb-open');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function openTrailerModal(trigger) {
    if (!lb) return;
    var t = trailerFor();
    lastFocus = trigger || document.activeElement;
    lbMode = 'video';
    lb.classList.add('is-video');
    lbBar.hidden = true;
    lbTitle.textContent = TRAILER_TITLE[lang];
    lbStage.innerHTML =
      '<div class="lb__video"><iframe src="https://www.youtube-nocookie.com/embed/' + t.id +
      '?autoplay=1&rel=0&modestbranding=1&playsinline=1" title="' + esc(TRAILER_TITLE[lang]) +
      '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"' +
      ' referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>';
    openLb();
  }

  function renderShot() {
    lbStage.innerHTML = '<img class="lb__img" src="' + shotSrc(shotIndex) + '" width="720" height="1564" alt="' +
      esc(ALT.shot[lang] + shotIndex) + '">';
    lbCount.textContent = ('0' + shotIndex) + ' / 0' + SHOTS.length;
    [shotIndex + 1, shotIndex - 1].forEach(function (n) {
      var j = ((n - 1 + SHOTS.length) % SHOTS.length) + 1;
      var i = new Image();
      i.src = shotSrc(j);
    });
  }

  function openShot(n, trigger) {
    if (!lb) return;
    lastFocus = trigger || document.activeElement;
    lbMode = 'shot';
    lb.classList.remove('is-video');
    lbBar.hidden = false;
    lbTitle.textContent = SHOT_TITLE[lang];
    shotIndex = Math.min(Math.max(n, 1), SHOTS.length);
    renderShot();
    openLb();
  }

  function stepShot(d) {
    shotIndex = ((shotIndex - 1 + d + SHOTS.length) % SHOTS.length) + 1;
    renderShot();
  }

  if (lb) {
    Array.prototype.forEach.call(lb.querySelectorAll('[data-lb-close]'), function (el) {
      el.addEventListener('click', closeLb);
    });
    Array.prototype.forEach.call(lb.querySelectorAll('[data-lb-step]'), function (btn) {
      btn.addEventListener('click', function () {
        if (lbMode === 'shot') stepShot(parseInt(btn.getAttribute('data-lb-step'), 10));
      });
    });
    document.addEventListener('keydown', function (e) {
      if (lb.hidden) return;
      if (e.key === 'Escape') { e.preventDefault(); closeLb(); }
      else if (lbMode === 'shot' && e.key === 'ArrowLeft') { e.preventDefault(); stepShot(-1); }
      else if (lbMode === 'shot' && e.key === 'ArrowRight') { e.preventDefault(); stepShot(1); }
    });
    /* swipe between screenshots on a phone */
    var swX = null, swY = null;
    lbStage.addEventListener('touchstart', function (e) {
      if (lbMode !== 'shot' || !e.touches.length) return;
      swX = e.touches[0].clientX; swY = e.touches[0].clientY;
    }, { passive: true });
    lbStage.addEventListener('touchend', function (e) {
      if (lbMode !== 'shot' || swX === null || !e.changedTouches.length) return;
      var dx = e.changedTouches[0].clientX - swX;
      var dy = e.changedTouches[0].clientY - swY;
      swX = null; swY = null;
      if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy)) stepShot(dx < 0 ? 1 : -1);
    }, { passive: true });
  }

  shotButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      openShot(parseInt(btn.getAttribute('data-shot'), 10), btn);
    });
  });

  Array.prototype.forEach.call(document.querySelectorAll('[data-trailer-open]'), function (btn) {
    btn.addEventListener('click', function () { openTrailerModal(btn); });
  });

  bindInlinePlay();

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

  /* ------------------------------------------------------------ reveal
     Sections rise into place once, as they come up the screen. Only the
     blocks the CSS marks as pre-hidden are touched, and the whole thing is
     skipped where the reader asked for less motion. */
  function reveal() {
    var targets = Array.prototype.slice.call(document.querySelectorAll(
      '.vhead, .gate, .shots, .party, .foes, .bossindex, .bestiary, .zones, .creed, .world, .play'
    ));
    if (!('IntersectionObserver' in window) ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.04 });
    targets.forEach(function (el) { io.observe(el); });
    /* if the observer never fires for some reason, nothing is left invisible */
    setTimeout(function () {
      targets.forEach(function (el) { el.classList.add('is-in'); });
    }, 4000);
  }
  reveal();
  window.addEventListener('hashchange', function () {
    /* a view that opens below the fold still has to show its first block */
    setTimeout(function () {
      var v = document.getElementById(viewFromHash());
      if (!v) return;
      Array.prototype.forEach.call(v.querySelectorAll('.vhead, .party, .foes, .play'), function (el) {
        el.classList.add('is-in');
      });
    }, 40);
  });

  /* ------------------------------------------------------------ boot */
  showView();
  activeHeroTab = firstOn(heroTabs);
  activeBossTab = firstOn(bossTabs);
  activeFloorTab = firstOn(floorTabs);
  setLang(initialStateLang(), false);
  onScroll();
})();
