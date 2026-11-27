/* ==========================================================================
   SUB.JS — Shared Navigation, Theme Toggle & Sheet for Inner Pages
   ========================================================================== */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var root = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  try {
    document.fonts.load('20px "Material Symbols Rounded"').then(function (f) {
      if (f.length) root.classList.add('msok');
    });
  } catch (e) {}

  var nav = $('#nav');
  if (nav) {
    var onScroll = function () { nav.classList.toggle('sc', window.scrollY > 16); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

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

  var isDark = function () {
    return root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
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
    };
    if (document.startViewTransition && !reduce) document.startViewTransition(apply);
    else apply();
  };

  var tb = $('#theme');
  var t2 = $('#theme2');
  if (tb) tb.addEventListener('click', flipTheme);
  if (t2) t2.addEventListener('click', flipTheme);
  syncTheme();
  try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', syncTheme); } catch (e) {}

  var up = $('#up');
  if (up) {
    up.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
  }
})();
