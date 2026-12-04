/* ==========================================================================
   Ashbell — language toggle, sticky nav, reveal on scroll
   ========================================================================== */
(function () {
  'use strict';

  /* ---------------------------------------------------------- language */
  var KEY = 'ashbell-lang';
  var META = {
    en: {
      title: 'Ashbell: The Endless Roll — Free Web Demo & iOS Beta | 애쉬벨 주사위 로그라이크',
      desc: 'Ashbell: The Endless Roll (애쉬벨) is a dark-fantasy dice roguelike from Studio Ashbell. Play the free web demo in your browser, join the iOS TestFlight beta, and watch the trailer. 30 floors, 14 bosses, 9 heroes — 주사위 로그라이크 웹 데모.'
    },
    ko: {
      title: '애쉬벨: The Endless Roll — 무료 웹 데모 · iOS 베타 | 주사위 로그라이크',
      desc: '스튜디오 애쉬벨의 다크판타지 주사위 로그라이크 《애쉬벨: The Endless Roll》. 브라우저에서 바로 하는 무료 웹 데모와 iOS TestFlight 베타. 30층·보스 14종·영웅 9명의 주사위 로그라이크.'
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

  /* ---------------------------------------------------------- reveal */
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && 'IntersectionObserver' in window) {
    var targets = document.querySelectorAll(
      '.sec-head, .feature, .hero-card, .press-card, .platforms li, .video, .shots, .shot, .studio__grid > *, .band__title'
    );
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });

    Array.prototype.forEach.call(targets, function (el, i) {
      el.classList.add('reveal');
      el.style.transitionDelay = Math.min(i % 4, 3) * 70 + 'ms';
      io.observe(el);
    });
  }
})();
