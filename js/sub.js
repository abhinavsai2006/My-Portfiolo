/* ==========================================================================
   SUB.JS — Shared Subpage UI, Command Palette, Theme & GSAP 3.15.0 Choreography
   Matches index.html feel across /blog/, articles, and /projects/
   ========================================================================== */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  var root = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var EMAIL = 'hello@abhinavsai.com';

  try {
    document.fonts.load('20px "Material Symbols Rounded"').then(function (f) {
      if (f.length) root.classList.add('msok');
    });
  } catch (e) {}

  /* ---------- Drawn Visuals (for #blog-rows #peek preview) ---------- */
  var A = 'var(--acc)', I = 'var(--ink)', L = 'var(--line)', M = 'var(--mute)', C = 'var(--bg2)', T = 'var(--accc)';
  var vis = {
    agent: '<svg viewBox="0 0 400 250"><rect width="400" height="250" fill="var(--bg)"/>' +
      [[90, 125], [200, 125], [310, 125]].map(function (pt, i) {
        return '<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="' + (i === 1 ? 42 : 30) + '" fill="' + (i === 1 ? A : C) + '" stroke="' + (i === 1 ? 'none' : L) + '"/>';
      }).join('') +
      '<path d="M120 125H158M242 125H280" stroke="' + A + '" stroke-width="2.5" stroke-dasharray="5 6" class="dash"/>' +
      '<path d="M200 100c2 12 9 19 25 25-16 6-23 13-25 25-2-12-9-19-25-25 16-6 23-13 25-25z" fill="#fff"/></svg>',
    path: '<svg viewBox="0 0 400 250"><rect width="400" height="250" fill="var(--bg)"/><path d="M60 200C140 200 120 80 200 80S280 50 340 50" fill="none" stroke="' + L + '" stroke-width="3"/><path d="M60 200C140 200 120 80 200 80S280 50 340 50" fill="none" stroke="' + A + '" stroke-width="3" stroke-linecap="round"/>' +
      [[60, 200], [200, 80], [340, 50]].map(function (pt, i) {
        return '<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="9" fill="' + (i === 2 ? A : 'var(--bg)') + '" stroke="' + A + '" stroke-width="3"/>';
      }).join('') + '</svg>',
    code: '<svg viewBox="0 0 400 250"><rect width="400" height="250" fill="var(--bg)"/><rect x="60" y="40" width="280" height="170" rx="16" fill="' + C + '" stroke="' + L + '"/>' +
      [[90, 0.5], [110, 0.7], [110, 0.35], [130, 0.55], [110, 0.3], [90, 0.45]].map(function (pt, i) {
        return '<rect x="' + pt[0] + '" y="' + (66 + i * 22) + '" width="' + (200 * pt[1]) + '" height="9" rx="4.5" fill="' + (i === 3 ? A : M) + '" opacity="' + (i === 3 ? 1 : 0.35) + '"/>';
      }).join('') + '<rect x="80" y="129" width="240" height="22" rx="6" fill="' + T + '" opacity=".6"/></svg>'
  };

  /* ---------- Toast & Mobile Menu ---------- */
  var toast = $('#toast');
  var tt;
  var say = function (t) {
    if (!toast) return;
    toast.textContent = t;
    toast.classList.add('on');
    clearTimeout(tt);
    tt = setTimeout(function () { toast.classList.remove('on'); }, 2000);
  };

  var menu = $('#menu');
  var sheet = $('#sheet');
  if (menu && sheet) {
    menu.addEventListener('click', function () {
      var on = sheet.classList.toggle('on');
      menu.setAttribute('aria-expanded', on);
      menu.setAttribute('aria-label', on ? 'Close menu' : 'Open menu');
    });
    sheet.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        sheet.classList.remove('on');
        menu.setAttribute('aria-expanded', 'false');
        menu.setAttribute('aria-label', 'Open menu');
      });
    });
  }

  /* ---------- Theme (light by default; user choice in as-theme) ---------- */
  var isDark = function () {
    return root.dataset.theme === 'dark';
  };
  var syncTheme = function () {
    var d = isDark();
    var tb = $('#theme');
    if (tb) {
      tb.setAttribute('aria-label', d ? 'Switch to light mode' : 'Switch to dark mode');
      var ms = tb.querySelector('.ms');
      if (ms) ms.textContent = d ? 'light_mode' : 'dark_mode';
    }
    var t2 = $('#theme2');
    if (t2) t2.textContent = d ? 'Light mode' : 'Dark mode';
  };
  var flipTheme = function () {
    var next = isDark() ? 'light' : 'dark';
    var apply = function () {
      root.dataset.theme = next;
      try { localStorage.setItem('as-theme', next); } catch (e) {}
      syncTheme();
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    };
    if (document.startViewTransition && !reduce) document.startViewTransition(apply);
    else apply();
  };

  var tb = $('#theme');
  var t2 = $('#theme2');
  if (tb) tb.addEventListener('click', flipTheme);
  if (t2) t2.addEventListener('click', flipTheme);
  syncTheme();

  /* ---------- Prefix helper for relative routes (/projects/ vs /blog/) ---------- */
  var isBlog = window.location.pathname.indexOf('/blog/') !== -1 || !!$('#blog-rows') || !!$('.art-shell');
  var base = '../';
  var blogPrefix = isBlog ? '' : '../blog/';
  var projHref = isBlog ? '../projects/' : 'index.html';
  var blogHref = isBlog ? 'index.html' : '../blog/';

  /* ---------- Ctrl K Command Palette ---------- */
  var kp = $('#kp'), kq = $('#kq'), kl = $('#kl');
  if (kp && kq && kl) {
    var kItems = [], kSel = 0, kPrev = null;
    var kAll = [
      { n: 'Home overview', i: 'home', k: 'Page', run: function () { window.location.href = base + 'index.html'; } },
      { n: 'All projects catalog', i: 'apps', k: 'Page', run: function () { window.location.href = projHref; } },
      { n: 'Technical blog', i: 'article', k: 'Page', run: function () { window.location.href = blogHref; } },
      { n: 'Generative AI as Infrastructure', i: 'edit_note', k: 'Article', run: function () { window.location.href = blogPrefix + 'generative-ai-infrastructure.html'; } },
      { n: 'Demystifying Hashgraph Consensus', i: 'edit_note', k: 'Article', run: function () { window.location.href = blogPrefix + 'hedera-hashgraph-hcda-hcf.html'; } },
      { n: 'Google Build with AI Bootcamp', i: 'edit_note', k: 'Article', run: function () { window.location.href = blogPrefix + 'google-build-with-ai-bootcamp.html'; } },
      { n: 'Selected work', i: 'grid_view', k: 'Home Section', run: function () { window.location.href = base + 'index.html#work'; } },
      { n: 'Journey', i: 'timeline', k: 'Home Section', run: function () { window.location.href = base + 'index.html#journey'; } },
      { n: 'Skills', i: 'neurology', k: 'Home Section', run: function () { window.location.href = base + 'index.html#skills'; } },
      { n: 'Achievements', i: 'emoji_events', k: 'Home Section', run: function () { window.location.href = base + 'index.html#awards'; } },
      { n: 'Contact', i: 'mail', k: 'Home Section', run: function () { window.location.href = base + 'index.html#contact'; } },
      { n: 'Copy email address', i: 'content_copy', k: 'Action', run: function () {
        try { navigator.clipboard.writeText(EMAIL).then(function () { say('Email copied'); }, function () { say(EMAIL); }); } catch (e) { say(EMAIL); }
      } },
      { n: 'Open resume', i: 'description', k: 'Link', run: function () { window.location.href = base + 'assets/Resume.pdf'; } },
      { n: 'GitHub profile', i: 'terminal', k: 'Link', run: function () { window.open('https://github.com/abhinavsai2006', '_blank', 'noopener,noreferrer'); } },
      { n: 'LinkedIn profile', i: 'person', k: 'Link', run: function () { window.open('https://www.linkedin.com/in/madapati-abhinav-sai', '_blank', 'noopener,noreferrer'); } }
    ];

    var kRender = function () {
      var q = kq.value.trim().toLowerCase();
      kItems = kAll.filter(function (x) { return !q || x.n.toLowerCase().includes(q) || x.k.toLowerCase().includes(q); });
      kSel = Math.min(kSel, Math.max(0, kItems.length - 1));
      kl.innerHTML = kItems.length
        ? kItems.map(function (x, i) {
            return '<li role="option" id="ko' + i + '" aria-selected="' + (i === kSel) + '" data-i="' + i + '"><span class="ms" aria-hidden="true">' + x.i + '</span>' + esc(x.n) + '<small>' + esc(x.k) + '</small></li>';
          }).join('')
        : '<li class="empty" aria-disabled="true">Nothing matches that.</li>';
      kq.setAttribute('aria-activedescendant', kItems.length ? 'ko' + kSel : '');
      var el = $('#ko' + kSel);
      if (el) el.scrollIntoView({ block: 'nearest' });
    };

    var kOpen = function () {
      kPrev = document.activeElement;
      kp.classList.add('on');
      kq.value = '';
      kSel = 0;
      kRender();
      kq.focus();
      if (window.gsap && !reduce) window.gsap.fromTo('.kp .box', { y: -14, scale: 0.97, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.45, ease: 'expo.out' });
    };
    var kClose = function () {
      kp.classList.remove('on');
      if (kPrev && kPrev.focus) kPrev.focus();
    };
    var kRun = function (i) {
      var x = kItems[i];
      if (!x) return;
      kClose();
      x.run();
    };

    var kopen = $('#kopen');
    if (kopen) kopen.addEventListener('click', kOpen);
    kq.addEventListener('input', function () { kSel = 0; kRender(); });
    kl.addEventListener('click', function (e) {
      var li = e.target.closest('li[data-i]');
      if (li) kRun(+li.dataset.i);
    });
    kp.addEventListener('click', function (e) { if (e.target === kp) kClose(); });
    window.addEventListener('keydown', function (e) {
      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        kp.classList.contains('on') ? kClose() : kOpen();
        return;
      }
      if (e.key === '/' && !kp.classList.contains('on') && !/input|textarea/i.test(document.activeElement.tagName)) {
        e.preventDefault();
        kOpen();
        return;
      }
      if (!kp.classList.contains('on')) return;
      if (e.key === 'Escape') { kClose(); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); kSel = (kSel + 1) % Math.max(1, kItems.length); kRender(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); kSel = (kSel - 1 + kItems.length) % Math.max(1, kItems.length); kRender(); }
      else if (e.key === 'Enter') { e.preventDefault(); kRun(kSel); }
      else if (e.key === 'Tab') { e.preventDefault(); kq.focus(); }
    });
  }

  /* ---------- Fallback scroll state & back-to-top when GSAP/ScrollSmoother absent ---------- */
  var G = window.gsap;
  var has = function (n) { return typeof window[n] !== 'undefined'; };
  var ok = !!(G && has('ScrollTrigger') && !reduce);
  var smoother = null;
  var nav = $('#nav');
  var upBtn = $('#up');

  if (!ok) {
    if (nav) {
      var onScrollPlain = function () { nav.classList.toggle('sc', window.scrollY > 16); };
      window.addEventListener('scroll', onScrollPlain, { passive: true });
      onScrollPlain();
    }
    if (upBtn) {
      upBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
      });
    }
    window.__subUI = {
      refreshInteractive: function () {},
      animateStats: function () {},
      onFilter: function () {}
    };
    return;
  }

  /* ---------- GSAP 3.15.0 Setup ---------- */
  var plug = ['ScrollTrigger', 'ScrollSmoother', 'SplitText', 'Flip', 'DrawSVGPlugin', 'ScrambleTextPlugin', 'CustomEase']
    .filter(has)
    .map(function (n) { return window[n]; });
  G.registerPlugin.apply(G, plug);

  if (has('CustomEase')) {
    window.CustomEase.create('out', '0.16,1,0.3,1');
    window.CustomEase.create('inout', '0.76,0,0.24,1');
  }
  var OUT = has('CustomEase') ? 'out' : 'expo.out';
  G.defaults({ ease: OUT });

  if (has('ScrollSmoother')) {
    smoother = window.ScrollSmoother.create({
      wrapper: '#smooth-wrapper',
      content: '#smooth-content',
      smooth: 1.15,
      effects: true,
      normalizeScroll: false
    });
  }

  if (upBtn) {
    upBtn.addEventListener('click', function () {
      if (smoother) smoother.scrollTo(0, true);
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* Progress bar & hide-on-scroll-down navbar */
  if ($('#prog')) {
    G.to('#prog', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
  }
  if (nav) {
    window.ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: function (s) {
        nav.classList.toggle('sc', s.scroll() > 20);
        G.to(nav, {
          yPercent: s.direction === 1 && s.scroll() > 280 && !(sheet && sheet.classList.contains('on')) ? -100 : 0,
          duration: 0.45,
          ease: 'power3.out',
          overwrite: 'auto'
        });
      }
    });
  }

  /* Nav ScrambleText hover */
  if (has('ScrambleTextPlugin')) {
    $$('[data-sc]').forEach(function (a) {
      var t = a.textContent;
      a.addEventListener('pointerenter', function () {
        G.to(a, { duration: 0.6, scrambleText: { text: t, chars: 'lowerCase', speed: 0.6 }, ease: 'none' });
      });
    });
  }

  /* Material ripples (works for initial & dynamically created .pill/.btn) */
  document.addEventListener('pointerdown', function (e) {
    var b = e.target.closest('.btn, .chipbtn, .kbtn, .tbtn, .pill');
    if (!b) return;
    var r = b.getBoundingClientRect();
    var d = Math.max(r.width, r.height) * 2.4;
    var s = document.createElement('span');
    s.className = 'rip';
    s.style.left = (e.clientX - r.left) + 'px';
    s.style.top = (e.clientY - r.top) + 'px';
    s.style.width = s.style.height = d + 'px';
    b.appendChild(s);
    G.to(s, { scale: 1, duration: 0.6, ease: 'power2.out' });
    G.to(s, { opacity: 0, duration: 0.5, delay: 0.2, onComplete: function () { s.remove(); } });
  });

  /* Custom cursor ring & writing #peek preview (fine pointers only) */
  var fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  var ring = $('#ring'), rt = $('#ringt'), pk = $('#peek');
  var lx = -1, ly = -1, activeRow = null;
  var growRing = function () {};
  var shrinkRing = function () {};
  var hidePeek = function () {};

  if (pk) G.set(pk, { xPercent: -50, yPercent: -50, autoAlpha: 0, scale: 0.6 });

  if (fine && ring && rt) {
    document.documentElement.classList.add('cur');
    var ringShown = false;
    var rx = G.quickTo(ring, 'x', { duration: 0.35, ease: 'power3' });
    var ry = G.quickTo(ring, 'y', { duration: 0.35, ease: 'power3' });

    window.addEventListener('pointermove', function (e) {
      lx = e.clientX;
      ly = e.clientY;
      if (!ringShown) {
        ringShown = true;
        G.set(ring, { x: lx, y: ly });
        G.to(ring, { autoAlpha: 1, duration: 0.25 });
      }
      rx(lx);
      ry(ly);
    }, { passive: true });

    growRing = function (label) {
      rt.textContent = label;
      ring.classList.add('big');
      G.to(ring, { width: 84, height: 84, margin: '-42px 0 0 -42px', duration: 0.4 });
    };
    shrinkRing = function () {
      ring.classList.remove('big');
      G.to(ring, { width: 14, height: 14, margin: '-7px 0 0 -7px', duration: 0.4 });
    };

    document.addEventListener('pointerenter', function (e) {
      if (e.target && e.target.closest) {
        var card = e.target.closest('.card');
        var rw = e.target.closest('.rw');
        if (card && e.target === card) { growRing('Code'); return; }
        if (rw && e.target === rw) { growRing('Read'); return; }
      }
    }, true);

    document.addEventListener('pointerleave', function () {
      ringShown = false;
      shrinkRing();
      G.to(ring, { autoAlpha: 0, duration: 0.2 });
    });

    $$('a, button, .pill').forEach(function (a) {
      if (a.closest('.card') || a.classList.contains('rw')) return;
      a.addEventListener('pointerenter', function () { G.to(ring, { scale: 0.4, duration: 0.3 }); });
      a.addEventListener('pointerleave', function () { G.to(ring, { scale: 1, duration: 0.3 }); });
    });
  }

  /* Scoped floating SVG preview for blog index rows */
  if (fine && pk && $('#blog-rows')) {
    var rowsBox = $('#blog-rows');
    var px2 = G.quickTo(pk, 'x', { duration: 0.55, ease: 'power3' });
    var py2 = G.quickTo(pk, 'y', { duration: 0.55, ease: 'power3' });

    var clampPeek = function (cx, cy) {
      return {
        x: Math.min(window.innerWidth - 140, Math.max(140, cx + 170)),
        y: Math.min(window.innerHeight - 95, Math.max(95, cy))
      };
    };
    hidePeek = function (immediate) {
      activeRow = null;
      if (!pk) return;
      if (immediate) {
        G.killTweensOf(pk);
        G.set(pk, { autoAlpha: 0, scale: 0.6 });
      } else {
        G.to(pk, { autoAlpha: 0, scale: 0.6, duration: 0.22, overwrite: true });
      }
    };

    $$('#blog-rows .rw').forEach(function (r) {
      r.addEventListener('pointerenter', function (e) {
        lx = e.clientX;
        ly = e.clientY;
        growRing('Read');
        if (!rowsBox.contains(r)) return;
        var pos = clampPeek(e.clientX, e.clientY);
        var key = r.dataset.v || 'code';
        if (activeRow !== r) {
          pk.innerHTML = vis[key] || vis.code;
          activeRow = r;
        }
        if (parseFloat(G.getProperty(pk, 'opacity')) < 0.05) {
          G.set(pk, { x: pos.x, y: pos.y });
          px2(pos.x);
          py2(pos.y);
          if (px2.tween) px2.tween.progress(1);
          if (py2.tween) py2.tween.progress(1);
        }
        G.to(pk, { autoAlpha: 1, scale: 1, duration: 0.35, overwrite: 'auto' });
      });
      r.addEventListener('pointerleave', function () {
        shrinkRing();
        hidePeek(false);
      });
      r.addEventListener('pointermove', function (e) {
        lx = e.clientX;
        ly = e.clientY;
        var pos = clampPeek(e.clientX, e.clientY);
        px2(pos.x);
        py2(pos.y);
      });
    });

    document.addEventListener('mouseleave', function () { hidePeek(true); });
    window.addEventListener('blur', function () { hidePeek(true); });

    window.ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: function () {
        var el = lx < 0 || ly < 0 ? null : document.elementFromPoint(lx, ly);
        var rw = el && el.closest && el.closest('#blog-rows .rw');
        if (!rw && (activeRow || parseFloat(G.getProperty(pk, 'opacity')) > 0)) hidePeek(true);
        if (ring && ring.classList.contains('big') && !(el && el.closest && el.closest('.card, .rw'))) shrinkRing();
      }
    });
  } else if (fine && ring) {
    window.ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: function () {
        var el = lx < 0 || ly < 0 ? null : document.elementFromPoint(lx, ly);
        if (ring.classList.contains('big') && !(el && el.closest && el.closest('.card, .rw'))) shrinkRing();
      }
    });
  }

  /* ---------- Interactive Card Binding (spotlight, 3D tilt, ring, SVG loops) ---------- */
  function bindCards() {
    $$('#projects-grid .card').forEach(function (c) {
      if (c.dataset.subBound) return;
      c.dataset.subBound = '1';

      c.addEventListener('pointermove', function (e) {
        var r = c.getBoundingClientRect();
        c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        c.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });

      if (fine) {
        c.addEventListener('pointerenter', function () { growRing('Code'); });
        c.addEventListener('pointerleave', function () { shrinkRing(); });

        var v = $('.vis', c);
        if (v) {
          var rx2 = G.quickTo(v, 'rotationX', { duration: 0.6 });
          var ry2 = G.quickTo(v, 'rotationY', { duration: 0.6 });
          G.set(v, { transformPerspective: 800 });
          c.addEventListener('pointermove', function (e) {
            var r = c.getBoundingClientRect();
            ry2(((e.clientX - r.left) / r.width - 0.5) * 8);
            rx2(-((e.clientY - r.top) / r.height - 0.5) * 8);
          });
          c.addEventListener('pointerleave', function () { rx2(0); ry2(0); });
        }

        c.addEventListener('click', function (e) {
          if (e.target.closest('a')) return;
          var a = $('.card-link', c);
          if (a) window.open(a.href, '_blank', 'noopener,noreferrer');
        });
      }
    });

    /* Animate SVG internals in project cards */
    $$('#projects-grid .dash').forEach(function (d) {
      if (d.dataset.anim) return;
      d.dataset.anim = '1';
      G.to(d, { strokeDashoffset: -44, duration: 1.6, repeat: -1, ease: 'none' });
    });
    $$('#projects-grid .scan-line').forEach(function (line) {
      if (line.dataset.anim) return;
      line.dataset.anim = '1';
      G.fromTo(line, { attr: { y1: 48, y2: 48 } }, { attr: { y1: 205, y2: 205 }, duration: 2.6, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    });
    $$('#projects-grid .gb').forEach(function (b) {
      if (b.dataset.anim) return;
      b.dataset.anim = '1';
      G.fromTo(b, { scaleX: 0, transformOrigin: '0 50%' }, { scaleX: 1, duration: 1.1, ease: 'expo.out' });
    });
    if (has('DrawSVGPlugin')) {
      $$('#projects-grid .dpath').forEach(function (p) {
        if (p.dataset.anim) return;
        p.dataset.anim = '1';
        G.from(p, { drawSVG: '0%', duration: 1.4, ease: 'inout' });
      });
    }
  }

  /* ---------- Stats Count-Up Animation ---------- */
  function animateStats() {
    $$('.sub-stats b').forEach(function (b) {
      var target = parseInt(b.textContent, 10);
      if (isNaN(target) || target <= 0) return;
      var obj = { v: 0 };
      b.textContent = '0';
      G.to(obj, {
        v: target,
        duration: 1.2,
        ease: 'expo.out',
        onUpdate: function () { b.textContent = String(Math.round(obj.v)); }
      });
    });
  }

  /* ---------- Page Intro Choreography ---------- */
  var run = function () {
    var tl = G.timeline({ defaults: { ease: OUT } });
    var headH1 = $('.sub-head h1, .art-head h1');

    if (headH1) {
      if (has('SplitText')) {
        var sp = window.SplitText.create(headH1, { type: 'lines,chars', mask: 'lines', linesClass: 'ln' });
        tl.from(sp.chars, { yPercent: 115, duration: 0.85, stagger: 0.012 }, 0);
      } else {
        tl.from(headH1, { y: 32, opacity: 0, duration: 0.8 }, 0);
      }
    }

    var metaItems = $$('.sub-head .kicker, .sub-head p, .sub-stats > div, .art-back, .art-meta');
    if (metaItems.length) tl.from(metaItems, { y: 20, opacity: 0, duration: 0.8, stagger: 0.05 }, 0.12);

    var toolItems = $$('.toolbar > *, .pills, .sub-status');
    if (toolItems.length) tl.from(toolItems, { y: 18, opacity: 0, duration: 0.75, stagger: 0.05 }, 0.25);

    var artTags = $$('.art-head .tags li');
    if (artTags.length) tl.from(artTags, { scale: 0.75, opacity: 0, duration: 0.6, stagger: 0.04, ease: 'back.out(1.8)', clearProps: 'transform' }, 0.28);

    /* Article body + navigation scroll cadence */
    var artBodyEls = $$('.art-body > *, .art-nav');
    if (artBodyEls.length) {
      G.from(artBodyEls, { y: 26, opacity: 0, duration: 0.85, stagger: 0.08, delay: 0.35, clearProps: 'transform,opacity' });
    }

    /* Blog rows wipe + velocity skew */
    if ($('#blog-rows')) {
      $$('#blog-rows .rw').forEach(function (r, idx) {
        G.fromTo(r, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.9, delay: 0.25 + idx * 0.08, ease: 'power3.out' });
      });
      var skew = G.quickTo('#blog-rows', 'skewY', { duration: 0.5, ease: 'power3' });
      window.ScrollTrigger.create({
        trigger: '#blog-rows',
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: function (s) { skew(G.utils.clamp(-3, 3, s.getVelocity() / -450)); }
      });
    }

    /* Projects cards entrance */
    var initCards = $$('#projects-grid .card');
    if (initCards.length) {
      G.from(initCards, { y: 40, opacity: 0, duration: 0.9, stagger: 0.06, delay: 0.28, clearProps: 'transform,opacity' });
    }

    bindCards();
    animateStats();
    window.ScrollTrigger.refresh();
  };

  window.__subUI = {
    refreshInteractive: function (animateNewCards) {
      bindCards();
      if (animateNewCards) {
        var cards = $$('#projects-grid .card');
        if (cards.length) {
          G.fromTo(cards, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, stagger: { amount: 0.25 }, ease: 'power3.out', overwrite: true, clearProps: 'transform,opacity' });
        }
      }
      window.ScrollTrigger.refresh();
    },
    animateStats: animateStats,
    onFilter: function (selector, updateFn) {
      var els = $$(selector);
      var state = has('Flip') && els.length ? window.Flip.getState(els) : null;
      updateFn();
      if (state) {
        window.Flip.from(state, {
          duration: 0.55,
          ease: 'expo.out',
          absolute: false,
          onEnter: function (e) { return G.fromTo(e, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.4 }); },
          onComplete: function () { window.ScrollTrigger.refresh(); }
        });
      } else {
        window.ScrollTrigger.refresh();
      }
    }
  };

  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(run).catch(run);
  window.addEventListener('load', function () { window.ScrollTrigger.refresh(); });
})();
