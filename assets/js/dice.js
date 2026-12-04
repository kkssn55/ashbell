/* ==========================================================================
   Ashbell — d12 renderer + scroll engine
   A twelve-sided die (dodecahedron) drawn on canvas, driven by scroll.
   No libraries, no external assets.
   ========================================================================== */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var PHI = (1 + Math.sqrt(5)) / 2;

  /* ---------------------------------------------------------- geometry */
  function buildDodecahedron() {
    var V = [], sx, sy, sz, a, b;
    for (sx = -1; sx <= 1; sx += 2)
      for (sy = -1; sy <= 1; sy += 2)
        for (sz = -1; sz <= 1; sz += 2) V.push([sx, sy, sz]);
    for (a = -1; a <= 1; a += 2)
      for (b = -1; b <= 1; b += 2) {
        V.push([0, a / PHI, b * PHI]);
        V.push([a / PHI, b * PHI, 0]);
        V.push([b * PHI, 0, a / PHI]);
      }
    var verts = V.map(function (v) {
      var l = Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]);
      return [v[0] / l, v[1] / l, v[2] / l];
    });

    var dirs = [];
    for (a = -1; a <= 1; a += 2)
      for (b = -1; b <= 1; b += 2) {
        dirs.push([0, a, b * PHI]);
        dirs.push([a, b * PHI, 0]);
        dirs.push([b * PHI, 0, a]);
      }
    var centers = dirs.map(function (c) {
      var l = Math.sqrt(c[0] * c[0] + c[1] * c[1] + c[2] * c[2]);
      return [c[0] / l, c[1] / l, c[2] / l];
    });

    return centers.map(function (c, index) {
      var dots = verts.map(function (v) { return v[0] * c[0] + v[1] * c[1] + v[2] * c[2]; });
      var max = Math.max.apply(null, dots);
      var idxs = [];
      dots.forEach(function (d, i) { if (d > max - 1e-6) idxs.push(i); });

      var p0 = verts[idxs[0]];
      var proj = p0[0] * c[0] + p0[1] * c[1] + p0[2] * c[2];
      var u = [p0[0] - proj * c[0], p0[1] - proj * c[1], p0[2] - proj * c[2]];
      var ul = Math.sqrt(u[0] * u[0] + u[1] * u[1] + u[2] * u[2]);
      u = [u[0] / ul, u[1] / ul, u[2] / ul];
      var w = [
        c[1] * u[2] - c[2] * u[1],
        c[2] * u[0] - c[0] * u[2],
        c[0] * u[1] - c[1] * u[0]
      ];
      var ang = function (v) {
        return Math.atan2(
          v[0] * w[0] + v[1] * w[1] + v[2] * w[2],
          v[0] * u[0] + v[1] * u[1] + v[2] * u[2]
        );
      };
      idxs.sort(function (i, j) { return ang(verts[i]) - ang(verts[j]); });

      return {
        center: c,
        verts: idxs.map(function (i) { return verts[i]; }),
        n: index + 1
      };
    });
  }

  var FACES = buildDodecahedron();

  /* ---------------------------------------------------------- matrices */
  function rotMatrix(rx, ry, rz) {
    var cx = Math.cos(rx), sx = Math.sin(rx);
    var cy = Math.cos(ry), sy = Math.sin(ry);
    var cz = Math.cos(rz), sz = Math.sin(rz);
    // Rz * Ry * Rx
    return [
      cz * cy, cz * sy * sx - sz * cx, cz * sy * cx + sz * sx,
      sz * cy, sz * sy * sx + cz * cx, sz * sy * cx - cz * sx,
      -sy, cy * sx, cy * cx
    ];
  }
  function apply(m, v) {
    return [
      m[0] * v[0] + m[1] * v[1] + m[2] * v[2],
      m[3] * v[0] + m[4] * v[1] + m[5] * v[2],
      m[6] * v[0] + m[7] * v[1] + m[8] * v[2]
    ];
  }

  var LIGHT = (function () {
    var l = [-0.42, 0.72, -1];
    var n = Math.sqrt(l[0] * l[0] + l[1] * l[1] + l[2] * l[2]);
    return [l[0] / n, l[1] / n, l[2] / n];
  })();

  var CAM_DIST = 5.2;

  function frontNumber(m) {
    var best = -2, num = 1;
    for (var i = 0; i < FACES.length; i++) {
      var c = apply(m, FACES[i].center);
      if (-c[2] > best) { best = -c[2]; num = FACES[i].n; }
    }
    return num;
  }

  /* ---------------------------------------------------------- render */
  function drawDie(ctx, size, rot, scale, offsetX, offsetY) {
    var m = rotMatrix(rot[0], rot[1], rot[2]);
    var cx = size / 2 + offsetX * size;
    var cy = size / 2 + offsetY * size;
    var R = size * 0.34 * scale;
    var focal = 2.6;

    var faces = FACES.map(function (f) {
      var n = apply(m, f.center);
      var pts = f.verts.map(function (v) {
        var p = apply(m, v);
        var d = CAM_DIST + p[2];
        var s = focal / d;
        return [cx + p[0] * s * R, cy - p[1] * s * R, p[2]];
      });
      var depth = 0;
      pts.forEach(function (p) { depth += p[2]; });
      return { n: n, pts: pts, depth: depth / pts.length, num: f.n };
    }).sort(function (a, b) { return b.depth - a.depth; });

    for (var i = 0; i < faces.length; i++) {
      var f = faces[i];
      var nrm = f.n;
      // visible only when the normal points towards the camera
      if (nrm[2] > -0.02) continue;

      var light = Math.max(0, nrm[0] * LIGHT[0] + nrm[1] * LIGHT[1] + nrm[2] * LIGHT[2]);
      var t = 0.22 + 0.78 * Math.pow(light, 0.85);

      var r = Math.round(56 + (247 - 56) * t);
      var g = Math.round(34 + (226 - 34) * t);
      var b = Math.round(18 + (183 - 18) * t);

      ctx.beginPath();
      ctx.moveTo(f.pts[0][0], f.pts[0][1]);
      for (var k = 1; k < f.pts.length; k++) ctx.lineTo(f.pts[k][0], f.pts[k][1]);
      ctx.closePath();
      ctx.fillStyle = 'rgb(' + r + ',' + g + ',' + b + ')';
      ctx.fill();
      ctx.lineWidth = Math.max(0.6, size * 0.0018);
      ctx.strokeStyle = 'rgba(24,13,5,.85)';
      ctx.stroke();

      // bevel highlight on the lit edge
      if (light > 0.55) {
        ctx.lineWidth = Math.max(0.5, size * 0.0012);
        ctx.strokeStyle = 'rgba(255,240,205,' + (0.10 + light * 0.18).toFixed(3) + ')';
        ctx.stroke();
      }

      if (light < 0.14) continue;

      // face number
      var px = 0, py = 0, rad = 0;
      for (var j = 0; j < f.pts.length; j++) { px += f.pts[j][0]; py += f.pts[j][1]; }
      px /= f.pts.length; py /= f.pts.length;
      for (var j2 = 0; j2 < f.pts.length; j2++) {
        var dx = f.pts[j2][0] - px, dy = f.pts[j2][1] - py;
        rad += Math.sqrt(dx * dx + dy * dy);
      }
      rad /= f.pts.length;

      var fs = rad * 1.02;
      if (fs < 4) continue;
      ctx.save();
      ctx.font = '600 ' + fs.toFixed(1) + 'px "Cormorant Garamond", Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      var ink = Math.min(0.92, 0.45 + t * 0.55);
      ctx.fillStyle = 'rgba(38,20,6,' + ink.toFixed(2) + ')';
      ctx.fillText(String(f.num), px, py + fs * 0.04);
      ctx.restore();
    }
  }

  function drawGround(ctx, size, w, h) {
    var g = ctx.createRadialGradient(w / 2, h * 0.78, 0, w / 2, h * 0.78, w * 0.55);
    g.addColorStop(0, 'rgba(0,0,0,.55)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }

  /* ---------------------------------------------------------- canvases */
  function fitCanvas(canvas) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = canvas.clientWidth || canvas.width;
    var h = canvas.clientHeight || canvas.height;
    if (!w || !h) return null;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    var ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx: ctx, w: w, h: h };
  }

  /* ---------------------------------------------------------- embers */
  function initEmbers(host) {
    if (reduceMotion) return null;
    var canvas = document.createElement('canvas');
    canvas.className = 'hero__embers';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = 'position:absolute;inset:0;z-index:2;pointer-events:none;opacity:.85';
    host.appendChild(canvas);

    var state = fitCanvas(canvas);
    if (!state) return null;
    var motes = [];
    var count = window.innerWidth < 760 ? 22 : 40;
    for (var i = 0; i < count; i++) {
      motes.push({
        x: Math.random(),
        y: Math.random(),
        r: 0.6 + Math.random() * 1.7,
        vy: 0.012 + Math.random() * 0.03,
        vx: (Math.random() - 0.5) * 0.006,
        ph: Math.random() * Math.PI * 2,
        warm: Math.random() > 0.72
      });
    }
    return {
      canvas: canvas,
      motes: motes,
      draw: function (t, dt) {
        var ctx = state.ctx, w = state.w, h = state.h;
        ctx.clearRect(0, 0, w, h);
        for (var i = 0; i < motes.length; i++) {
          var m = motes[i];
          m.y -= m.vy * dt * 0.06;
          m.x += (m.vx + Math.sin(t * 0.6 + m.ph) * 0.0006) * dt * 0.06;
          if (m.y < -0.05) { m.y = 1.05; m.x = Math.random(); }
          if (m.x < -0.05) m.x = 1.05;
          if (m.x > 1.05) m.x = -0.05;
          var a = 0.15 + 0.5 * Math.abs(Math.sin(t * 0.9 + m.ph));
          var rad = m.r * (1 + 0.25 * Math.sin(t * 1.7 + m.ph));
          var g = ctx.createRadialGradient(m.x * w, m.y * h, 0, m.x * w, m.y * h, rad * 6);
          var col = m.warm ? '201,168,106' : '142,27,43';
          g.addColorStop(0, 'rgba(' + col + ',' + (a * 0.9).toFixed(3) + ')');
          g.addColorStop(1, 'rgba(' + col + ',0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(m.x * w, m.y * h, rad * 6, 0, Math.PI * 2);
          ctx.fill();
        }
      },
      resize: function () { state = fitCanvas(canvas); }
    };
  }

  /* ---------------------------------------------------------- boot */
  function boot() {
    var hero = document.querySelector('.hero');
    var heroDie = document.getElementById('heroDie');
    var rollDie = document.getElementById('rollDie');
    var rollSection = document.getElementById('roll');
    var steps = Array.prototype.slice.call(document.querySelectorAll('.step'));
    var fateValue = document.getElementById('fateValue');

    var heroState = heroDie ? fitCanvas(heroDie) : null;
    var rollState = rollDie ? fitCanvas(rollDie) : null;
    var embers = hero ? initEmbers(hero) : null;

    var heroVisible = true, rollVisible = false;

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { heroVisible = e.isIntersecting; });
      }, { rootMargin: '120px' }).observe(hero);

      new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { rollVisible = e.isIntersecting; });
      }, { rootMargin: '140px' }).observe(rollSection);
    } else {
      rollVisible = true;
    }

    function progress() {
      if (!rollSection) return 0;
      var rect = rollSection.getBoundingClientRect();
      var total = rollSection.offsetHeight - window.innerHeight;
      if (total <= 0) return 0;
      return Math.max(0, Math.min(1, -rect.top / total));
    }

    var currentStep = -1;
    var currentFate = -1;

    function setStep(i) {
      if (i === currentStep) return;
      currentStep = i;
      steps.forEach(function (el, idx) {
        el.classList.toggle('is-on', idx === i);
      });
    }

    var t0 = performance.now();
    var prev = t0;
    var lastFitW = 0;

    function frame(now) {
      var t = (now - t0) / 1000;
      var dt = Math.min(50, now - prev);
      prev = now;
      var sy = window.pageYOffset || document.documentElement.scrollTop;

      if (heroVisible && heroState) {
        var hx = reduceMotion ? -0.4 : -0.45 + sy * 0.0018 + Math.sin(t * 0.5) * 0.05;
        var hy = reduceMotion ? 0.6 : 0.55 + sy * 0.0046 + t * 0.14;
        drawGround(heroState.ctx, heroState.w, heroState.w, heroState.h);
        drawDie(heroState.ctx, heroState.w, [hx, hy, 0.12], 1, 0, 0);
      }
      if (embers && heroVisible) embers.draw(t, dt);

      if (rollVisible && rollState) {
        var p = reduceMotion ? 0.55 : progress();
        var ctx = rollState.ctx, S = rollState.w;

        var rx = -0.7 + p * Math.PI * 2.4 + Math.sin(t * 0.55) * 0.035;
        var ry = 0.3 + p * Math.PI * 3.9 + t * 0.09;
        var rz = 0.16 + p * 0.9;

        var bob = Math.sin(p * Math.PI) * S * 0.012;

        ctx.clearRect(0, 0, S, rollState.h);
        drawGround(ctx, S, rollState.w, rollState.h);
        drawDie(ctx, S, [0.9 + p * Math.PI * 1.6, 1.5 + p * Math.PI * 2.8, 0.4], 0.78, 0.19, -0.12);
        var front = frontNumber(rotMatrix(rx, ry, rz));
        drawDie(ctx, S, [rx, ry, rz], 1, -0.02, bob / S);

        if (front !== currentFate) {
          currentFate = front;
          if (fateValue) fateValue.textContent = String(front);
        }

        setStep(p < 0.34 ? 0 : p < 0.69 ? 1 : 2);
      }

      requestAnimationFrame(frame);
    }

    function refit() {
      var w = window.innerWidth;
      if (Math.abs(w - lastFitW) < 2) return;
      lastFitW = w;
      heroState = heroDie ? fitCanvas(heroDie) : null;
      rollState = rollDie ? fitCanvas(rollDie) : null;
      if (embers) embers.resize();
    }

    window.addEventListener('resize', refit, { passive: true });
    refit();
    requestAnimationFrame(frame);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
