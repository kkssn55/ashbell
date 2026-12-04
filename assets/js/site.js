/* ==========================================================================
   Ashbell — language toggle, nav, hero parallax, hero roster, trailer
   ========================================================================== */
(function () {
  'use strict';

  /* ---------------------------------------------------------- language */
  var KEY = 'ashbell-lang';
  var META = {
    en: {
      title: 'Ashbell: The Endless Roll — Free Web Demo & iOS Beta | 애쉬벨 주사위 로그라이크',
      desc: 'Ashbell: The Endless Roll (애쉬벨) is a dark-fantasy dice roguelike from Studio Ashbell. Play the free web demo in your browser, join the iOS TestFlight beta, and watch the trailer. 30 floors, 14 bosses, 9 heroes, 61 relics — 주사위 로그라이크 웹 데모.'
    },
    ko: {
      title: '애쉬벨: The Endless Roll — 무료 웹 데모 · iOS 베타 | 주사위 로그라이크',
      desc: '스튜디오 애쉬벨의 다크판타지 주사위 로그라이크 《애쉬벨: The Endless Roll》. 브라우저에서 바로 하는 무료 웹 데모와 iOS TestFlight 베타. 30층·보스 14종·영웅 9명·유물 61종의 주사위 로그라이크.'
    }
  };

  var nodes = Array.prototype.slice.call(document.querySelectorAll('[data-ko]'));
  var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-lang]'));
  var descTag = document.querySelector('meta[name="description"]');

  function setLang(lang, persist) {
    lang = lang === 'ko' ? 'ko' : 'en';
    document.documentElement.lang = lang;

    nodes.forEach(function (el) {
      if (!el.hasAttribute('data-en')) el.setAttribute('data-en', el.innerHTML);
      var next = lang === 'ko' ? el.getAttribute('data-ko') : el.getAttribute('data-en');
      if (next !== null && el.innerHTML !== next) el.innerHTML = next;
    });

    buttons.forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    document.title = META[lang].title;
    if (descTag) descTag.setAttribute('content', META[lang].desc);

    if (persist) {
      try { localStorage.setItem(KEY, lang); } catch (e) {}
    }
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang'), true); });
  });

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  // Default is English; a Korean reader who chose KO keeps that choice.
  setLang(saved === 'ko' ? 'ko' : 'en', false);

  /* ---------------------------------------------------------- sticky nav */
  var nav = document.getElementById('nav');
  var lastStuck = false;
  function onScroll() {
    var stuck = window.pageYOffset > 24;
    if (stuck !== lastStuck) {
      lastStuck = stuck;
      nav.classList.toggle('is-stuck', stuck);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------------------------------------------------- nav active */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav__links a'));
  var sections = navLinks.map(function (a) {
    return document.querySelector(a.getAttribute('href'));
  });
  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a, i) {
          a.classList.toggle('is-active', sections[i] === entry.target);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    sections.forEach(function (s) { if (s) spy.observe(s); });
  }

  /* ---------------------------------------------------------- hero parallax */
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var heroArt = document.querySelector('.hero__art');
  var hero = document.querySelector('.hero');
  if (heroArt && hero && !reduce) {
    var ticking = false;
    var paint = function () {
      ticking = false;
      var y = window.pageYOffset;
      if (y > window.innerHeight * 1.2) return;
      heroArt.style.transform = 'translate3d(0,' + (y * 0.07).toFixed(1) + 'px,0) scale(' + (1 + y * 0.00006).toFixed(4) + ')';
    };
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(paint); }
    }, { passive: true });
  }

  /* ---------------------------------------------------------- hero roster */
  var showcase = document.getElementById('showcase');
  if (showcase) {
    var tabs = Array.prototype.slice.call(showcase.querySelectorAll('[data-hero-tab]'));
    var frames = Array.prototype.slice.call(showcase.querySelectorAll('.showcase__frame'));
    var texts = Array.prototype.slice.call(showcase.querySelectorAll('.showcase__text'));
    var counter = document.getElementById('showcaseIndex');
    var current = 0;

    function find(list, key) {
      for (var i = 0; i < list.length; i++) {
        if (list[i].getAttribute('data-hero') === key) return list[i];
      }
      return null;
    }

    function select(i, focus) {
      if (i < 0) i = tabs.length - 1;
      if (i >= tabs.length) i = 0;
      current = i;
      var key = tabs[i].getAttribute('data-hero-tab');

      tabs.forEach(function (t, idx) {
        var on = idx === i;
        t.classList.toggle('is-on', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.setAttribute('tabindex', on ? '0' : '-1');
      });
      frames.forEach(function (f) { f.classList.toggle('is-on', f.getAttribute('data-hero') === key); });
      texts.forEach(function (t) { t.classList.toggle('is-on', t.getAttribute('data-hero') === key); });
      if (counter) counter.textContent = ('0' + (i + 1)).slice(-2);
      if (focus) tabs[i].focus();

      // pull the "next" portrait in early so the swap never flashes
      var nextKey = tabs[(i + 1) % tabs.length].getAttribute('data-hero-tab');
      var nextFrame = find(frames, nextKey);
      if (nextFrame) {
        var img = nextFrame.querySelector('img');
        if (img && img.loading === 'lazy') img.loading = 'eager';
      }
      var prevKey = tabs[(i - 1 + tabs.length) % tabs.length].getAttribute('data-hero-tab');
      var prevFrame = find(frames, prevKey);
      if (prevFrame) {
        var pimg = prevFrame.querySelector('img');
        if (pimg && pimg.loading === 'lazy') pimg.loading = 'eager';
      }
    }

    tabs.forEach(function (tab, idx) {
      tab.addEventListener('click', function () { select(idx); });
      tab.addEventListener('mouseenter', function () {
        if (window.matchMedia('(hover: hover)').matches) select(idx);
      });
      tab.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); select(current + 1, true); }
        else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); select(current - 1, true); }
        else if (e.key === 'Home') { e.preventDefault(); select(0, true); }
        else if (e.key === 'End') { e.preventDefault(); select(tabs.length - 1, true); }
      });
    });
  }

  /* ---------------------------------------------------------- trailer */
  var phone = document.getElementById('trailerPhone');
  if (phone) {
    var play = phone.querySelector('.phone__play');
    if (play) {
      play.addEventListener('click', function () {
        var id = phone.getAttribute('data-yt');
        var screen = phone.querySelector('.phone__screen');
        var frame = document.createElement('iframe');
        frame.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&modestbranding=1&playsinline=1';
        frame.title = 'Ashbell: The Endless Roll — Official Gameplay Trailer';
        frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
        frame.referrerPolicy = 'strict-origin-when-cross-origin';
        frame.allowFullscreen = true;
        screen.innerHTML = '';
        screen.appendChild(frame);
      });
    }
  }

  /* ---------------------------------------------------------- reveal */
  if (!reduce && 'IntersectionObserver' in window) {
    var targets = document.querySelectorAll(
      '.sec-head, .tile, .press-card, .platforms li, .phone, .shots, .shot, .showcase__stage, .roster, .studio__grid > *, .band__title, .hero__facts'
    );
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.06 });

    Array.prototype.forEach.call(targets, function (el, i) {
      el.classList.add('reveal');
      el.style.transitionDelay = Math.min(i % 4, 3) * 70 + 'ms';
      io.observe(el);
    });
  }
})();
