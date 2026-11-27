/* ==========================================================================
   MAIN.JS — Abhinav Sai Madapati
   Interactive AI Chip Stage · GSAP 3.15.0 Choreography · Connected Routes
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

  var GH = 'https://github.com/abhinavsai2006/';
  var EMAIL = 'hello@abhinavsai.com';

  /* ---------- Content Data ---------- */
  var projects = [
    { n: 'LaundryHub', y: '2025', c: 'web', l: 'TypeScript', d: 'QR-based hostel laundry system on Firebase, with role-based dashboards and real-time tracking. Round 2 at GDG TechSprint \'25.', r: 'LaundryHub', v: 'qr' },
    { n: 'Sentiment Analysis', y: '2026', c: 'ai', l: 'Python', d: 'Sentiment classification with NLP and machine learning.', r: 'Sentiment-Analysis', v: 'bars' },
    { n: 'Ultimate Career AI', y: '2025', c: 'ai', l: 'JavaScript', d: 'An AI career advisor.', r: 'ultimate-career-ai', v: 'path' },
    { n: 'EduVision-X', y: '2026', c: 'web', l: 'TypeScript', d: 'An education tech platform.', r: 'EduVision-X', v: 'edu' },
    { n: 'CricketConnect Pro', y: '2025', c: 'web', l: 'TypeScript', d: 'A sports platform for cricket.', r: 'CricketConnect-Pro', v: 'pitch' },
    { n: 'Code Vision', y: '2026', c: 'tool', l: 'JavaScript', d: 'A developer tool.', r: 'Code-vision', v: 'code' }
  ];

  var jobs = [
    { t: 'Web Development Intern', o: 'Labmentix, remote', d: 'Jun 2026 to now', now: 1 },
    { t: 'AI and Prompt Engineering Intern', o: 'VaultofCodes, remote', d: 'Jun 2026 to now', now: 1 },
    { t: 'AI/ML and Data Analytics Team', o: 'Google Developer Groups, VIT-AP', d: 'Mar 2026 to now', now: 1 },
    { t: 'Event Management Team', o: 'Sanskriti Club, VIT-AP', d: 'Feb 2026 to now', now: 1 },
    { t: 'Member', o: 'IEEE VIT-AP Student Branch', d: 'Jul 2025 to Dec 2025' }
  ];

  var edu = [
    ['VIT-AP University', 'B.Tech CSE, AI and ML, 2024 to 2028'],
    ['Narayana Junior College', 'Intermediate, MPC, 2022 to 2024'],
    ['Sri Chaitanya Techno School', '10th standard, 2019 to 2020']
  ];

  var skills = [
    ['AI and ML', ['TensorFlow', 'Gemini API', 'Computer vision', 'NLP', 'Google Cloud']],
    ['Programming and backend', ['Python', 'Java', 'TypeScript', 'Node.js', 'DSA']],
    ['Web and full stack', ['React', 'Next.js', 'Firebase', 'JavaScript', 'Three.js', 'GSAP', 'HTML5', 'CSS3']],
    ['Cloud and tools', ['Google Cloud', 'Oracle Cloud', 'Docker', 'Git and GitHub', 'Data analytics']]
  ];

  var awards = [
    { p: 'Hackathon', h: 'HackAura finalist', d: 'Top 15 of 53 teams at VITaura\'25.', big: 1 },
    { p: '1st place', h: 'Git and GitHub Open Source Challenge', d: 'Top contributor at GDG On Campus VIT-AP, 30 pull requests.', wide: 1 },
    { p: 'Selected', h: 'GDG AI/ML and Data Analytics team', d: '2025 to 2026.' },
    { p: 'Round 2', h: 'GDG TechSprint \'25', d: 'Qualified with LaundryHub.' },
    { p: '2nd place', h: 'ElectroQuest, IETE', d: 'An ECE technical event.' },
    { p: '5 of 5', h: 'Gen AI Academy 2.0', d: 'All five Google Cloud tracks, via Hack2Skill.' },
    { p: 'Certified', h: 'Oracle AI Foundations Associate', d: 'Oracle Cloud Infrastructure.' },
    { p: 'Workshop', h: 'IIT Hyderabad', d: 'Two-day generative AI workshop.' }
  ];

  var certs = [
    ['Career Essentials in Generative AI', 'Microsoft and LinkedIn Learning', 'Jul 2026'],
    ['Ethics in the Age of Generative AI', 'LinkedIn Learning', 'Jul 2026'],
    ['Everyday AI Concepts', 'LinkedIn Learning', 'Jul 2026'],
    ['Hedera Certified Developer Associate', 'The Hashgraph Association', 'Jun 2026'],
    ['Hedera Certified Foundation', 'The Hashgraph Association', 'Jun 2026'],
    ['Build with AI Bootcamp', 'Google for Developers, Hack2Skill', 'Jun 2026'],
    ['Learning Microsoft 365 Copilot for Work', 'LinkedIn Learning', 'Jun 2026'],
    ['AI Literacy: Your Top AI Questions Answered', 'LinkedIn Learning', 'Jun 2026'],
    ['What Is Generative AI?', 'LinkedIn Learning', 'Jun 2026'],
    ['Gen AI Academy 2.0, five cloud tracks', 'Google Cloud, Hack2Skill', 'Jan 2026'],
    ['Introduction to Python Programming', 'University of Pennsylvania', 'Jan 2026'],
    ['TechSprint Hackathon', 'Google Developer Groups', 'Jan 2026'],
    ['Ignite India Entrepreneurship Program', 'Wadhwani Foundation', 'Nov 2025'],
    ['OCI AI Foundations Associate', 'Oracle', 'Sep 2025'],
    ['Foundations of Project Management', 'Google', 'Aug 2025'],
    ['Fundamentals of Java Programming', 'Board Infinity', 'Aug 2025'],
    ['Data Analytics Job Simulation', 'Deloitte, Forage', 'Jul 2025'],
    ['MATLAB Onramp', 'MathWorks', 'May 2025'],
    ['C Programming for Absolute Beginners', 'Udemy', 'Apr 2025']
  ];

  var posts = [
    {
      t: 'A Hybrid Multi-Domain Sentiment Analysis Framework Using Machine Learning, Deep Learning, and Transformer Models',
      k: 'Paper, in preparation',
      href: GH + 'Sentiment-Analysis',
      ext: true,
      v: 'bars'
    },
    {
      t: 'Hands-On Insights from the Google for Developers Build with AI Bootcamp',
      k: 'Hackathons and builds',
      href: 'blog/google-build-with-ai-bootcamp.html',
      ext: false,
      v: 'agent'
    },
    {
      t: 'Generative AI as infrastructure: lessons from Microsoft and LinkedIn Learning',
      k: 'AI engineering',
      href: 'blog/generative-ai-infrastructure.html',
      ext: false,
      v: 'path'
    },
    {
      t: 'Demystifying Hashgraph consensus: earning Hedera HCDA and HCF',
      k: 'Web3 and blockchain',
      href: 'blog/hedera-hashgraph-hcda-hcf.html',
      ext: false,
      v: 'code'
    }
  ];

  /* ---------- Drawn Project Visuals ---------- */
  var A = 'var(--acc)', I = 'var(--ink)', L = 'var(--line)', M = 'var(--mute)', C = 'var(--bg2)', T = 'var(--accc)';
  var vis = {
    agent: '<svg viewBox="0 0 400 250"><rect width="400" height="250" fill="var(--bg)"/>' +
      [[90, 125], [200, 125], [310, 125]].map(function (pt, i) {
        return '<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="' + (i === 1 ? 42 : 30) + '" fill="' + (i === 1 ? A : C) + '" stroke="' + (i === 1 ? 'none' : L) + '"/>';
      }).join('') +
      '<path d="M120 125H158M242 125H280" stroke="' + A + '" stroke-width="2.5" stroke-dasharray="5 6" class="dash"/>' +
      '<path d="M200 100c2 12 9 19 25 25-16 6-23 13-25 25-2-12-9-19-25-25 16-6 23-13 25-25z" fill="#fff"/></svg>',
    qr: '<svg viewBox="0 0 400 250"><rect width="400" height="250" fill="var(--bg)"/><rect x="140" y="45" width="120" height="160" rx="18" fill="' + C + '" stroke="' + L + '"/>' +
      Array.from({ length: 49 }, function (_, i) {
        var x = i % 7, y = (i / 7) | 0;
        var on = ((x * 3 + y * 5 + x * y) % 4) < 2 || (x < 2 && y < 2) || (x > 4 && y < 2) || (x < 2 && y > 4);
        return on ? '<rect x="' + (158 + x * 12) + '" y="' + (70 + y * 12) + '" width="10" height="10" rx="2" fill="' + I + '" opacity=".85"/>' : '';
      }).join('') +
      '<rect x="146" y="166" width="108" height="22" rx="11" fill="' + A + '"/><text x="200" y="181" text-anchor="middle" font-size="11" font-family="Inter,sans-serif" fill="#fff">Washer 3, ready</text></svg>',
    bars: '<svg viewBox="0 0 400 250"><rect width="400" height="250" fill="var(--bg)"/>' +
      [['Positive', 0.72], ['Neutral', 0.2], ['Negative', 0.08]].map(function (item, i) {
        return '<text x="60" y="' + (82 + i * 48) + '" font-size="14" font-family="Inter,sans-serif" fill="' + M + '">' + item[0] + '</text>' +
          '<rect x="150" y="' + (68 + i * 48) + '" width="190" height="18" rx="9" fill="' + C + '"/>' +
          '<rect x="150" y="' + (68 + i * 48) + '" width="' + (190 * item[1]) + '" height="18" rx="9" fill="' + (i ? M : A) + '" opacity="' + (i ? 0.4 : 1) + '" class="gb"/>';
      }).join('') + '</svg>',
    path: '<svg viewBox="0 0 400 250"><rect width="400" height="250" fill="var(--bg)"/><path d="M60 200C140 200 120 80 200 80S280 50 340 50" fill="none" stroke="' + L + '" stroke-width="3"/><path d="M60 200C140 200 120 80 200 80S280 50 340 50" fill="none" stroke="' + A + '" stroke-width="3" stroke-linecap="round" class="dpath"/>' +
      [[60, 200], [200, 80], [340, 50]].map(function (pt, i) {
        return '<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="9" fill="' + (i === 2 ? A : 'var(--bg)') + '" stroke="' + A + '" stroke-width="3"/>';
      }).join('') + '</svg>',
    edu: '<svg viewBox="0 0 400 250"><rect width="400" height="250" fill="var(--bg)"/><rect x="80" y="50" width="240" height="150" rx="16" fill="' + C + '" stroke="' + L + '"/><rect x="100" y="70" width="130" height="80" rx="10" fill="' + T + '"/><path d="M155 95l22 15-22 15z" fill="' + A + '"/><rect x="245" y="72" width="55" height="8" rx="4" fill="' + M + '" opacity=".4"/><rect x="245" y="90" width="40" height="8" rx="4" fill="' + M + '" opacity=".4"/><rect x="100" y="168" width="200" height="6" rx="3" fill="' + L + '"/><rect x="100" y="168" width="120" height="6" rx="3" fill="' + A + '"/></svg>',
    pitch: '<svg viewBox="0 0 400 250"><rect width="400" height="250" fill="var(--bg)"/><ellipse cx="200" cy="130" rx="160" ry="92" fill="' + C + '" stroke="' + L + '"/><rect x="186" y="92" width="28" height="76" rx="3" fill="' + I + '" opacity=".1"/>' +
      Array.from({ length: 6 }, function (_, i) {
        return '<path d="M200 130L' + (200 + Math.cos(i * 1.05) * 130) + ' ' + (130 + Math.sin(i * 1.05) * 76) + '" stroke="' + A + '" stroke-width="' + (i === 1 ? 3 : 1.5) + '" opacity="' + (i === 1 ? 1 : 0.35) + '" stroke-linecap="round"/>';
      }).join('') + '<circle cx="200" cy="130" r="6" fill="' + A + '"/></svg>',
    code: '<svg viewBox="0 0 400 250"><rect width="400" height="250" fill="var(--bg)"/><rect x="60" y="40" width="280" height="170" rx="16" fill="' + C + '" stroke="' + L + '"/>' +
      [[90, 0.5], [110, 0.7], [110, 0.35], [130, 0.55], [110, 0.3], [90, 0.45]].map(function (pt, i) {
        return '<rect x="' + pt[0] + '" y="' + (66 + i * 22) + '" width="' + (200 * pt[1]) + '" height="9" rx="4.5" fill="' + (i === 3 ? A : M) + '" opacity="' + (i === 3 ? 1 : 0.35) + '"/>';
      }).join('') + '<rect x="80" y="129" width="240" height="22" rx="6" fill="' + T + '" opacity=".6"/></svg>'
  };
  var arr = '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M1 7h12M8 2l5 5-5 5"/></svg>';

  /* ---------- DOM Render ---------- */
  var strip = ['DeepCoalSeg', 'Sentiment AI', 'Civic AI', 'EduVision-X', 'CricketConnect', 'LaundryHub'];
  $('#pmq').innerHTML = [0, 1, 2, 3].map(function () {
    return strip.map(function (n) { return '<span>' + esc(n) + '</span>'; }).join('');
  }).join('');

  $('#grid').innerHTML = projects.map(function (p) {
    return '<article class="card" data-c="' + p.c + '"><div class="vis" aria-hidden="true">' + vis[p.v] + '</div><div class="bd"><h3>' + esc(p.n) + '<span>' + esc(p.y) + '</span></h3><p>' + esc(p.d) + '</p><div class="ft"><span class="chip">' + esc(p.l) + '</span><a href="' + GH + p.r + '" target="_blank" rel="noopener noreferrer">Code ' + arr + '</a></div></div></article>';
  }).join('') + '<div class="end"><b>Fifty more repos on GitHub.</b><a href="projects/">All projects ' + arr + '</a></div>';

  $('#jobs').innerHTML = jobs.map(function (j) {
    return '<div class="job' + (j.now ? ' now' : '') + '"><h3>' + esc(j.t) + (j.now ? '<span class="live">Current</span>' : '') + '</h3><span class="org">' + esc(j.o) + '</span><time>' + esc(j.d) + '</time></div>';
  }).join('');

  $('#edu').innerHTML = edu.map(function (item) {
    return '<div><b>' + esc(item[0]) + '</b><span>' + esc(item[1]) + '</span></div>';
  }).join('');

  var skI = ['neurology', 'terminal', 'web', 'cloud'];
  $('#sk').innerHTML = skills.map(function (item, i) {
    return '<div class="skc"><h3><span class="ms" aria-hidden="true">' + skI[i] + '</span>' + esc(item[0]) + '</h3><div class="cl">' + item[1].map(function (s) { return '<span class="chip">' + esc(s) + '</span>'; }).join('') + '</div></div>';
  }).join('');

  $('#mq').innerHTML = [0, 1].map(function () {
    return ['Python', 'TensorFlow', 'Gemini', 'React', 'Next.js', 'Firebase', 'Docker', 'GSAP', 'Three.js', 'Google Cloud'].map(function (s) { return '<span>' + s + '</span>'; }).join('');
  }).join('');

  var awI = ['emoji_events', 'merge', 'groups', 'rocket_launch', 'military_tech', 'school', 'workspace_premium', 'co_present'];
  $('#bento').innerHTML = awards.map(function (a, i) {
    return '<div class="bx' + (a.big ? ' big' : '') + (a.wide ? ' wide' : '') + '"><span class="p"><span class="ms" aria-hidden="true">' + awI[i] + '</span>' + esc(a.p) + '</span><h3>' + esc(a.h) + '</h3>' + (a.big ? '<div class="huge">15<span style="font-size:.35em;letter-spacing:-.03em"> of 53</span></div>' : '') + '<p>' + esc(a.d) + '</p></div>';
  }).join('');

  $('#certl').innerHTML = certs.map(function (c, i) {
    return '<li' + (i > 7 ? ' hidden' : '') + '><b>' + esc(c[0]) + '</b><span>' + esc(c[1]) + '</span><time>' + esc(c[2]) + '</time></li>';
  }).join('');

  $('#rows').innerHTML = posts.map(function (p) {
    var rel = p.ext ? ' target="_blank" rel="noopener noreferrer"' : '';
    return '<a class="rw" data-v="' + p.v + '" href="' + esc(p.href) + '"' + rel + '><h3>' + esc(p.t) + '</h3><span>' + esc(p.k) + '</span><i class="ar" aria-hidden="true">' + arr + '</i></a>';
  }).join('');

  var pins = '';
  for (var i = 0; i < 7; i++) {
    var o = 176 + i * 35, q = 495 + i * 35;
    pins += '<rect x="' + (q - 6) + '" y="138" width="12" height="16" rx="3"/><rect x="' + (q - 6) + '" y="406" width="12" height="16" rx="3"/><rect x="458" y="' + (o - 6) + '" width="16" height="12" rx="3"/><rect x="726" y="' + (o - 6) + '" width="16" height="12" rx="3"/>';
  }
  $('#pins').innerHTML = pins;

  /* ---------- Plain Interactive Behaviour ---------- */
  var toast = $('#toast');
  var tt;
  var say = function (t) {
    toast.textContent = t;
    toast.classList.add('on');
    clearTimeout(tt);
    tt = setTimeout(function () { toast.classList.remove('on'); }, 2000);
  };

  $('#copy').addEventListener('click', function () {
    var okCopy = function () { say('Email copied'); };
    try {
      navigator.clipboard.writeText(EMAIL).then(okCopy, function () { say(EMAIL); });
    } catch (x) {
      say(EMAIL);
    }
  });

  var csv = $('#chipsvg');
  var vbr = $('#vbr');
  var vb = function (m) {
    var v = m.matches ? [360, 40, 480, 480] : [260, 0, 680, 560];
    csv.setAttribute('viewBox', v.join(' '));
    vbr.setAttribute('x', v[0]);
    vbr.setAttribute('y', v[1]);
    vbr.setAttribute('width', v[2]);
    vbr.setAttribute('height', v[3]);
  };
  var mmq = matchMedia('(max-width: 900px)');
  vb(mmq);
  mmq.addEventListener('change', vb);

  var menu = $('#menu'), sheet = $('#sheet');
  menu.addEventListener('click', function () {
    var on = sheet.classList.toggle('on');
    menu.setAttribute('aria-expanded', on);
    menu.setAttribute('aria-label', on ? 'Close menu' : 'Open menu');
  });

  var G = window.gsap;
  var has = function (n) { return typeof window[n] !== 'undefined'; };
  var ok = G && has('ScrollTrigger');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var smoother = null;

  var go = function (t) {
    sheet.classList.remove('on');
    menu.setAttribute('aria-expanded', 'false');
    if (smoother) {
      typeof t === 'number' ? smoother.scrollTo(t, !reduce) : smoother.scrollTo(t, !reduce, 'top 56px');
    } else if (t === 0) {
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    } else {
      t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    }
  };

  $$('[data-go]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var h = a.getAttribute('href');
      var el = h === '#top' ? 0 : $(h);
      if (el !== null) {
        e.preventDefault();
        go(el);
      }
    });
  });
  $('#up').addEventListener('click', function () { go(0); });

  try {
    document.fonts.load('20px "Material Symbols Rounded"').then(function (f) {
      if (f.length) document.documentElement.classList.add('msok');
    });
  } catch (x) {}

  /* Theme (defaults to light on initial open; user choice persisted in localStorage as-theme) */
  var root = document.documentElement;
  var isDark = function () {
    return root.dataset.theme === 'dark';
  };
  var syncTheme = function () {
    var d = isDark();
    var tb = $('#theme');
    tb.setAttribute('aria-label', d ? 'Switch to light mode' : 'Switch to dark mode');
    $('.ms', tb).textContent = d ? 'light_mode' : 'dark_mode';
    $('#theme2').textContent = d ? 'Light mode' : 'Dark mode';
  };
  var flipTheme = function () {
    var next = isDark() ? 'light' : 'dark';
    var apply = function () {
      root.dataset.theme = next;
      try { localStorage.setItem('as-theme', next); } catch (x) {}
      syncTheme();
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    };
    if (document.startViewTransition && !reduce) document.startViewTransition(apply);
    else apply();
  };
  $('#theme').addEventListener('click', flipTheme);
  $('#theme2').addEventListener('click', flipTheme);
  syncTheme();

  /* Contact form: submits via Web3Forms with validation and fallback */
  var cform = $('#cform');
  if (cform) {
    cform.addEventListener('submit', function (e) {
      e.preventDefault();
      var n = $('#fn').value.trim(), m = $('#fe').value.trim(), t = $('#fm').value.trim(), er = $('#ferr');
      if (!n || !t || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)) {
        er.textContent = !n ? 'Add your name.' : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m) ? 'That email address looks incomplete.' : 'Write a short message first.';
        return;
      }
      var btn = cform.querySelector('button[type="submit"]');
      if (btn) btn.disabled = true;
      er.textContent = 'Sending...';

      fetch(cform.action, { method: 'POST', body: new FormData(cform) })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          if (d.success) {
            er.textContent = 'Message sent — thank you.';
            say('Message sent');
            cform.reset();
          } else {
            er.textContent = d.message || 'Unable to send right now. Please email ' + EMAIL + '.';
          }
        })
        .catch(function () {
          er.textContent = 'Network error — please email ' + EMAIL + '.';
        })
        .finally(function () {
          if (btn) btn.disabled = false;
        });
    });
  }

  $$('.lc a').forEach(function (a) {
    a.addEventListener('pointermove', function (e) {
      var r = a.getBoundingClientRect();
      a.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      a.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  var clock = $('#clock');
  var tick = function () {
    try {
      clock.textContent = 'Amaravati ' + new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' }).format(new Date()) + ' IST';
    } catch (x) {}
  };
  tick();
  setInterval(tick, 20000);

  $$('.tag').forEach(function (t) {
    var path = $('#t' + t.dataset.t);
    var on = function () { if (path) path.classList.add('hot'); };
    var off = function () { if (path) path.classList.remove('hot'); };
    t.addEventListener('pointerenter', on);
    t.addEventListener('pointerleave', off);
    t.addEventListener('focus', on);
    t.addEventListener('blur', off);
    t.addEventListener('click', function () { go($(t.dataset.goTo)); });
  });

  /* Command palette */
  var kp = $('#kp'), kq = $('#kq'), kl = $('#kl');
  var kItems = [], kSel = 0, kPrev = null;
  var kAll = [
    ['Work', '#work', 'grid_view'],
    ['Journey', '#journey', 'timeline'],
    ['Skills', '#skills', 'neurology'],
    ['Achievements', '#awards', 'emoji_events'],
    ['Certifications', '#certs', 'workspace_premium'],
    ['Writing', '#writing', 'edit_note'],
    ['Contact', '#contact', 'mail']
  ].map(function (item) {
    return { n: item[0], i: item[2], k: 'Section', run: function () { go($(item[1])); } };
  }).concat(
    projects.map(function (p) {
      return { n: p.n, i: 'code', k: 'GitHub', run: function () { window.open(GH + p.r, '_blank', 'noopener,noreferrer'); } };
    }),
    [
      { n: 'All projects catalog', i: 'apps', k: 'Page', run: function () { window.location.href = 'projects/'; } },
      { n: 'Technical blog', i: 'article', k: 'Page', run: function () { window.location.href = 'blog/'; } },
      { n: 'Copy email address', i: 'content_copy', k: 'Action', run: function () { $('#copy').click(); } },
      { n: 'Open resume', i: 'description', k: 'Link', run: function () { window.location.href = 'assets/Resume.pdf'; } },
      { n: 'GitHub profile', i: 'terminal', k: 'Link', run: function () { window.open('https://github.com/abhinavsai2006', '_blank', 'noopener,noreferrer'); } },
      { n: 'LinkedIn profile', i: 'person', k: 'Link', run: function () { window.open('https://www.linkedin.com/in/madapati-abhinav-sai', '_blank', 'noopener,noreferrer'); } }
    ]
  );

  var kRender = function () {
    var q = kq.value.trim().toLowerCase();
    kItems = kAll.filter(function (x) { return !q || x.n.toLowerCase().includes(q) || x.k.toLowerCase().includes(q); });
    kSel = Math.min(kSel, Math.max(0, kItems.length - 1));
    kl.innerHTML = kItems.length
      ? kItems.map(function (x, i) {
          return '<li role="option" id="ko' + i + '" aria-selected="' + (i === kSel) + '" data-i="' + i + '"><span class="ms" aria-hidden="true">' + x.i + '</span>' + esc(x.n) + '<small>' + esc(x.k) + '</small></li>';
        }).join('')
      : '<li class="empty" aria-disabled="true">Nothing matches that. Try a project name.</li>';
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
    if (window.gsap && !reduce) gsap.fromTo('.kp .box', { y: -14, scale: 0.97, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.45, ease: 'expo.out' });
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
  $('#kopen').addEventListener('click', kOpen);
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

  var ct = $('.ct');
  ct.addEventListener('pointermove', function (e) {
    var r = ct.getBoundingClientRect();
    ct.style.setProperty('--x', (e.clientX - r.left) + 'px');
    ct.style.setProperty('--y', (e.clientY - r.top) + 'px');
  });

  $$('.card').forEach(function (c) {
    c.addEventListener('pointermove', function (e) {
      var r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  var cb = $('#certbtn');
  cb.addEventListener('click', function () {
    var items = $$('#certl li');
    var open = cb.getAttribute('aria-expanded') !== 'true';
    var st = ok && has('Flip') && !reduce ? window.Flip.getState(items) : null;
    items.forEach(function (li, i) { if (i > 7) li.hidden = !open; });
    cb.setAttribute('aria-expanded', open);
    cb.textContent = open ? 'Show fewer' : 'Show all 19';
    if (st) {
      window.Flip.from(st, {
        duration: 0.6,
        ease: 'expo.out',
        onEnter: function (el) { G.fromTo(el, { opacity: 0, y: 20 }, { opacity: 1, y: 0, stagger: 0.03, duration: 0.5 }); },
        onComplete: function () { window.ScrollTrigger.refresh(); }
      });
    } else if (ok) {
      window.ScrollTrigger.refresh();
    }
  });

  /* ---------- Motion (GSAP 3.15.0 + Official Plugins) ---------- */
  if (ok && !reduce) {
    var plug = ['ScrollTrigger', 'ScrollSmoother', 'SplitText', 'Flip', 'DrawSVGPlugin', 'MotionPathPlugin', 'ScrambleTextPlugin', 'CustomEase']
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

    G.to('#prog', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });

    var nav = $('#nav');
    window.ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: function (s) {
        nav.classList.toggle('sc', s.scroll() > 20);
        G.to(nav, { yPercent: s.direction === 1 && s.scroll() > 400 && !sheet.classList.contains('on') ? -100 : 0, duration: 0.45, ease: 'power3.out', overwrite: 'auto' });
      }
    });

    if (has('ScrambleTextPlugin')) {
      $$('[data-sc]').forEach(function (a) {
        var t = a.textContent;
        a.addEventListener('pointerenter', function () {
          G.to(a, { duration: 0.6, scrambleText: { text: t, chars: 'lowerCase', speed: 0.6 }, ease: 'none' });
        });
      });
    }

    var run = function () {
      var tl = G.timeline({ paused: true });
      var pre = $('.pre');
      var startIntro = function () { document.documentElement.classList.remove('ld'); tl.play(); };
      if (document.documentElement.classList.contains('ld') && pre) {
        var o = { v: 0 };
        G.timeline()
          .to(o, {
            v: 100,
            duration: 1.25,
            ease: 'power2.inOut',
            onUpdate: function () {
              $('#pcnt').textContent = Math.round(o.v);
              G.set('#pbar', { scaleX: o.v / 100 });
            }
          })
          .to(pre, { clipPath: 'inset(0 0 100% 0)', duration: 0.95, ease: 'inout', onStart: function () { tl.play(); } }, '+=.1')
          .add(function () {
            document.documentElement.classList.remove('ld');
            pre.remove();
          });
      } else {
        startIntro();
      }

      if (has('SplitText')) {
        var sp = window.SplitText.create('#h1', { type: 'lines,chars', mask: 'lines', linesClass: 'ln' });
        tl.from(sp.chars, { yPercent: 115, duration: 1.3, stagger: 0.035 }, 0);
      } else {
        tl.from('#h1', { y: 60, opacity: 0, duration: 1.2 }, 0);
      }
      tl.from('.pkg', { scale: 0.7, opacity: 0, svgOrigin: '600 280', duration: 1.6 }, 0.3)
        .from('.halo,.shad', { opacity: 0, duration: 1.4 }, 0.6);
      if (has('DrawSVGPlugin')) tl.from('.traces path', { drawSVG: '0%', duration: 1.2, stagger: 0.05, ease: 'inout' }, 0.7);
      tl.from('.ends circle', { scale: 0, svgOrigin: '600 280', opacity: 0, duration: 0.8, stagger: 0.03 }, 1.2)
        .from('.tag', { opacity: 0, duration: 0.8, stagger: 0.08 }, 1.4)
        .from('#sub,#hbtns', { y: 24, opacity: 0, duration: 1, stagger: 0.1 }, 0.75);

      /* Chip life */
      G.to('.sh1', { x: 700, duration: 3.2, repeat: -1, repeatDelay: 2.4, ease: 'inout', delay: 2 });
      G.to('.beat', { scale: 1.5, opacity: 0, svgOrigin: '600 280', duration: 1.8, repeat: -1, ease: 'power2.out' });
      G.to('.halo', { opacity: 0.6, duration: 2.4, yoyo: true, repeat: -1, ease: 'sine.inOut' });
      if (has('MotionPathPlugin')) {
        ['#t1', '#t3', '#t2', '#t4'].forEach(function (p, i) {
          G.to('#p' + (i + 1), { motionPath: { path: p, align: p, alignOrigin: [0.5, 0.5] }, duration: 2, repeat: -1, repeatDelay: 1.6, delay: 2.2 + i * 0.55, ease: 'power1.inOut' });
        });
      }

      var die = $('.die'), pkg = $('.pkg');
      var dx = G.quickTo(die, 'x', { duration: 1 }), dy = G.quickTo(die, 'y', { duration: 1 });
      var px = G.quickTo(pkg, 'x', { duration: 1.4 }), py = G.quickTo(pkg, 'y', { duration: 1.4 });
      window.addEventListener('pointermove', function (e) {
        var nx = e.clientX / window.innerWidth - 0.5, ny = e.clientY / window.innerHeight - 0.5;
        dx(nx * 14);
        dy(ny * 14);
        px(nx * 6);
        py(ny * 6);
      }, { passive: true });

      var hm = G.matchMedia();
      hm.add('(min-width: 901px)', function () {
        var z = G.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: '+=65%', pin: true, scrub: 1 } });
        z.fromTo('#stage', { scale: 1, xPercent: 0, yPercent: 0 }, { scale: 1.12, xPercent: -10, yPercent: 4, immediateRender: false, ease: 'none' }, 0)
          .fromTo('#hl', { y: 0, opacity: 1 }, { y: -90, opacity: 0, immediateRender: false, ease: 'none' }, 0)
          .fromTo('#tags', { opacity: 1 }, { opacity: 0, immediateRender: false, ease: 'none' }, 0)
          .to('.halo', { scale: 1.4, svgOrigin: '600 280', ease: 'none' }, 0);
      });
      hm.add('(max-width: 900px)', function () {
        G.to('#stage', { scale: 0.9, opacity: 0.35, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      });

      /* Numbers */
      $$('.n b').forEach(function (b) {
        var to = +b.dataset.to, preT = b.dataset.pre || '', suf = b.dataset.suf || '', obj = { v: 0 };
        b.textContent = preT + '0' + suf;
        window.ScrollTrigger.create({
          trigger: b,
          start: 'top bottom',
          once: true,
          onEnter: function () {
            G.to(obj, { v: to, duration: 1.8, ease: 'expo.out', onUpdate: function () { b.textContent = preT + Math.round(obj.v) + suf; } });
          }
        });
      });
      G.from('.n', { y: 40, opacity: 0, duration: 1.1, stagger: 0.08, scrollTrigger: { trigger: '.nums', start: 'top 85%' } });

      /* Statement */
      if (has('SplitText')) {
        var sw = window.SplitText.create('#stmt', { type: 'words' });
        G.fromTo(sw.words, { opacity: 0.14 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: '#stmt', start: 'top 80%', end: 'bottom 40%', scrub: true } });
      }

      /* Section titles */
      $$('h2.sp').forEach(function (h) {
        if (has('SplitText')) {
          window.SplitText.create(h, {
            type: 'lines',
            mask: 'lines',
            autoSplit: true,
            onSplit: function (s) {
              return G.from(s.lines, { yPercent: 110, duration: 1.2, stagger: 0.08, scrollTrigger: { trigger: h, start: 'top 88%' } });
            }
          });
        } else {
          G.from(h, { y: 40, opacity: 0, duration: 1, scrollTrigger: { trigger: h, start: 'top 88%' } });
        }
      });
      $$('.sh p').forEach(function (p) { G.from(p, { y: 24, opacity: 0, duration: 1, scrollTrigger: { trigger: p, start: 'top 92%' } }); });

      /* Project strip marquee */
      var pm = G.to('#pmq', { xPercent: -50, duration: 42, repeat: -1, ease: 'none' });
      window.ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: function (s) {
          var d = s.direction < 0 ? -1 : 1;
          G.to(pm, { timeScale: d * Math.min(6, 1 + Math.abs(s.getVelocity()) / 300), duration: 0.2, overwrite: true });
          G.to(pm, { timeScale: d, duration: 1.2, delay: 0.25 });
        }
      });

      /* Selected work */
      var wm = G.matchMedia();
      wm.add('(min-width: 1000px)', function () {
        var sec = $('#work'), track = $('#grid');
        sec.classList.add('h');
        var dist = function () { return Math.max(0, track.scrollWidth - window.innerWidth); };
        var tw = G.to(track, {
          x: function () { return -dist(); },
          ease: 'none',
          scrollTrigger: {
            id: 'reel',
            trigger: '#work .hpin',
            start: 'top top',
            end: function () { return '+=' + Math.max(1, dist()); },
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: function (s) { G.set('#reeli', { scaleX: s.progress }); }
          }
        });
        $$('#grid>*').forEach(function (c) {
          G.fromTo(c, { opacity: 0.3, scale: 0.92 }, { opacity: 1, scale: 1, ease: 'none', scrollTrigger: { trigger: c, containerAnimation: tw, start: 'left 100%', end: 'left 60%', scrub: true } });
        });
        G.from('#grid>*', { x: 240, duration: 1.4, stagger: 0.07, scrollTrigger: { trigger: '#work', start: 'top 60%' } });
        return function () { sec.classList.remove('h'); G.set(track, { clearProps: 'x' }); };
      });
      wm.add('(max-width: 999px)', function () {
        G.from('.card', { y: 70, opacity: 0, duration: 1.1, stagger: 0.08, clearProps: 'transform', scrollTrigger: { trigger: '#grid', start: 'top 85%' } });
      });

      /* What I work on */
      G.to('#workon .flood', {
        clipPath: 'circle(150% at 50% 0%)',
        ease: 'none',
        scrollTrigger: {
          trigger: '#workon',
          start: 'top 85%',
          end: 'top 15%',
          scrub: true,
          onUpdate: function (s) { $('#workon').classList.toggle('dk', s.progress > 0.35); }
        }
      });
      G.from('.wkc>div', { y: 60, opacity: 0, duration: 1.2, stagger: 0.12, scrollTrigger: { trigger: '.wkc', start: 'top 82%' } });
      G.from('.wkc li', { x: -16, opacity: 0, duration: 0.8, stagger: 0.03, scrollTrigger: { trigger: '.wkc', start: 'top 70%' } });

      /* Builder band */
      G.to('#builder .fillt', { clipPath: 'inset(0 0% 0 0)', ease: 'none', scrollTrigger: { trigger: '#builder', start: 'top 70%', end: 'center 50%', scrub: true } });
      G.fromTo('#builder .big', { xPercent: 6 }, { xPercent: -4, ease: 'none', scrollTrigger: { trigger: '#builder', start: 'top bottom', end: 'bottom top', scrub: true } });
      G.from('#builder .row>*', { y: 50, opacity: 0, duration: 1.1, stagger: 0.12, scrollTrigger: { trigger: '#builder .row', start: 'top 85%' } });

      /* Skills reveal */
      G.fromTo('#skills', { clipPath: 'circle(12% at 50% 40%)' }, { clipPath: 'circle(150% at 50% 40%)', ease: 'none', scrollTrigger: { trigger: '#skills', start: 'top bottom', end: 'top 10%', scrub: true } });

      /* Achievements 3D tilt */
      G.fromTo('#bento', { rotationX: 32, y: 120, scale: 0.9, transformPerspective: 1400, transformOrigin: '50% 100%' }, { rotationX: 0, y: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: '#awards', start: 'top 90%', end: 'top 20%', scrub: true } });

      /* Certifications pinned heading */
      var cm = G.matchMedia();
      cm.add('(min-width: 1000px)', function () {
        window.ScrollTrigger.create({ trigger: '#certh', start: 'top 110px', endTrigger: '#certl', end: 'bottom 70%', pin: true, pinSpacing: false, invalidateOnRefresh: true });
      });

      /* Writing rows wipe + skew */
      $$('.rw').forEach(function (r) {
        G.fromTo(r, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', ease: 'none', scrollTrigger: { trigger: r, start: 'top 92%', end: 'top 65%', scrub: true } });
      });
      var skew = G.quickTo('#rows', 'skewY', { duration: 0.5, ease: 'power3' });
      window.ScrollTrigger.create({
        trigger: '#writing',
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: function (s) { skew(G.utils.clamp(-4, 4, s.getVelocity() / -400)); }
      });

      /* Contact curtain */
      G.fromTo('#contact', { clipPath: 'inset(5% 4% 0% 4% round 48px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: '#contact', start: 'top bottom', end: 'top 30%', scrub: true } });

      /* Stacking section */
      var sm = G.matchMedia();
      sm.add('(min-width: 900px)', function () {
        var st = $$('.stk');
        st.forEach(function (el, i) {
          el.style.zIndex = 10 + i;
          var nx = el.nextElementSibling;
          if (!nx) return;
          nx.style.position = 'relative';
          nx.style.zIndex = 11 + i;
          G.fromTo(el, { filter: 'brightness(1)' }, {
            scale: 0.94,
            filter: 'brightness(.55)',
            borderRadius: '40px',
            transformOrigin: '50% 100%',
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'bottom bottom',
              end: '+=' + window.innerHeight,
              pin: true,
              pinSpacing: false,
              scrub: true,
              invalidateOnRefresh: true,
              onLeave: function () { G.set(el, { autoAlpha: 0 }); },
              onEnterBack: function () { G.set(el, { autoAlpha: 1 }); }
            }
          });
        });
        return function () { st.forEach(function (el) { el.style.zIndex = ''; }); };
      });

      /* Writing hover preview (#peek) & custom pointer ring (.ring) — scoped and scroll-safe */
      var pk = $('#peek');
      var rowsBox = $('#rows');
      var lx = -1, ly = -1, activeRow = null;
      var clampPeek = function (cx, cy) {
        return {
          x: Math.min(window.innerWidth - 140, Math.max(140, cx + 170)),
          y: Math.min(window.innerHeight - 95, Math.max(95, cy))
        };
      };
      var hidePeek = function (immediate) {
        activeRow = null;
        if (!pk) return;
        if (immediate) {
          G.killTweensOf(pk);
          G.set(pk, { autoAlpha: 0, scale: 0.6 });
        } else {
          G.to(pk, { autoAlpha: 0, scale: 0.6, duration: 0.22, overwrite: true });
        }
      };

      if (pk) G.set(pk, { xPercent: -50, yPercent: -50, autoAlpha: 0, scale: 0.6 });

      window.addEventListener('pointermove', function (e) { lx = e.clientX; ly = e.clientY; }, { passive: true });
      var under = function () { return lx < 0 || ly < 0 ? null : document.elementFromPoint(lx, ly); };

      window.ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: function () {
          var el = under();
          var rw = el && el.closest && el.closest('#rows .rw');
          if (!rw && (activeRow || (pk && parseFloat(G.getProperty(pk, 'opacity')) > 0))) {
            hidePeek(true);
          }
          var rg = $('#ring');
          if (rg && rg.classList.contains('big') && !(el && el.closest && el.closest('.card,.rw'))) {
            rg.classList.remove('big');
            G.to(rg, { width: 14, height: 14, margin: '-7px 0 0 -7px', duration: 0.3 });
          }
        }
      });

      window.ScrollTrigger.create({
        trigger: '#rows',
        start: 'top bottom',
        end: 'bottom top',
        onLeave: function () { hidePeek(true); },
        onLeaveBack: function () { hidePeek(true); }
      });

      if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
        var px2 = G.quickTo(pk, 'x', { duration: 0.55, ease: 'power3' });
        var py2 = G.quickTo(pk, 'y', { duration: 0.55, ease: 'power3' });
        $$('.rw').forEach(function (r) {
          r.addEventListener('pointerenter', function (e) {
            lx = e.clientX;
            ly = e.clientY;
            if (!rowsBox || !rowsBox.contains(r)) return;
            var pos = clampPeek(e.clientX, e.clientY);
            if (activeRow !== r) {
              pk.innerHTML = vis[r.dataset.v] || '';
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
          r.addEventListener('pointerleave', function () { hidePeek(false); });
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

        document.documentElement.classList.add('cur');
        var ring = $('#ring'), rt = $('#ringt'), ringShown = false;
        var rx = G.quickTo(ring, 'x', { duration: 0.35, ease: 'power3' });
        var ry = G.quickTo(ring, 'y', { duration: 0.35, ease: 'power3' });
        window.addEventListener('pointermove', function (e) {
          if (!ringShown) {
            ringShown = true;
            G.set(ring, { x: e.clientX, y: e.clientY });
            G.to(ring, { autoAlpha: 1, duration: 0.25 });
          }
          rx(e.clientX);
          ry(e.clientY);
        }, { passive: true });
        var grow = function (t) {
          rt.textContent = t;
          ring.classList.add('big');
          G.to(ring, { width: 84, height: 84, margin: '-42px 0 0 -42px', duration: 0.4 });
        };
        var shrink = function () {
          ring.classList.remove('big');
          G.to(ring, { width: 14, height: 14, margin: '-7px 0 0 -7px', duration: 0.4 });
        };
        $$('.card').forEach(function (c) {
          c.addEventListener('pointerenter', function () { grow('Code'); });
          c.addEventListener('pointerleave', shrink);
        });
        $$('.rw').forEach(function (c) {
          c.addEventListener('pointerenter', function () { grow('Read'); });
          c.addEventListener('pointerleave', shrink);
        });
        $$('a,button,.tag').forEach(function (a) {
          if (a.closest('.card') || a.classList.contains('rw')) return;
          a.addEventListener('pointerenter', function () { G.to(ring, { scale: 0.4, duration: 0.3 }); });
          a.addEventListener('pointerleave', function () { G.to(ring, { scale: 1, duration: 0.3 }); });
        });
        document.addEventListener('pointerleave', function () { ringShown = false; G.to(ring, { autoAlpha: 0, duration: 0.2 }); });
        document.addEventListener('pointerenter', function () { G.to(ring, { autoAlpha: 1, duration: 0.2 }); });

        $$('.card').forEach(function (c) {
          c.addEventListener('click', function (e) {
            if (e.target.closest('a')) return;
            var a = $('.ft a', c);
            if (a) window.open(a.href, '_blank', 'noopener,noreferrer');
          });
        });
      }

      if (has('DrawSVGPlugin')) G.from('.dpath', { drawSVG: '0%', duration: 1.6, ease: 'inout', scrollTrigger: { trigger: '#grid', start: 'top 70%' } });
      G.from('.gb', { scaleX: 0, transformOrigin: '0 50%', duration: 1.4, stagger: 0.1, scrollTrigger: { trigger: '#grid', start: 'top 75%' } });
      G.to('.dash', { strokeDashoffset: -44, duration: 1.6, repeat: -1, ease: 'none' });

      /* Journey rail */
      G.from('#rail', { scaleY: 0, ease: 'none', scrollTrigger: { trigger: '.tlw', start: 'top 70%', end: 'bottom 60%', scrub: true } });
      $$('.job').forEach(function (j) { G.from(j, { x: -24, opacity: 0, duration: 1, scrollTrigger: { trigger: j, start: 'top 85%' } }); });
      G.from('.edu>div', { y: 40, opacity: 0, stagger: 0.08, duration: 1, scrollTrigger: { trigger: '#edu', start: 'top 88%' } });

      /* Skills */
      $$('.skc').forEach(function (c) {
        G.from(c, { y: 50, opacity: 0, duration: 1.1, scrollTrigger: { trigger: c, start: 'top 88%' } });
        G.from($$('.chip', c), { scale: 0.6, opacity: 0, stagger: 0.035, duration: 0.7, ease: 'back.out(2)', clearProps: 'transform', scrollTrigger: { trigger: c, start: 'top 80%' } });
      });
      var mq = G.to('#mq', { xPercent: -50, duration: 36, repeat: -1, ease: 'none' });
      window.ScrollTrigger.create({
        trigger: '#skills',
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: function (s) {
          var v = Math.min(5, 1 + Math.abs(s.getVelocity()) / 400) * (s.direction < 0 ? -1 : 1);
          G.to(mq, { timeScale: v, duration: 0.2, overwrite: true });
          G.to(mq, { timeScale: s.direction < 0 ? -1 : 1, duration: 1.2, delay: 0.2 });
        }
      });

      /* Bento, certs, contact */
      G.from('.bx', { y: 60, opacity: 0, scale: 0.96, duration: 1.1, stagger: 0.06, scrollTrigger: { trigger: '#bento', start: 'top 85%' } });
      G.from('#certl li:not([hidden])', { y: 20, opacity: 0, duration: 0.8, stagger: 0.04, scrollTrigger: { trigger: '#certl', start: 'top 88%' } });
      G.from('.inbox,.form,.lc a', { y: 50, opacity: 0, duration: 1.1, stagger: 0.06, scrollTrigger: { trigger: '.cgrid', start: 'top 85%' } });

      /* Material ripple */
      $$('.btn,.chipbtn,.kbtn,.tbtn,.inbox .mag').forEach(function (b) {
        b.addEventListener('pointerdown', function (e) {
          var r = b.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2.4;
          var s = document.createElement('span');
          s.className = 'rip';
          s.style.left = (e.clientX - r.left) + 'px';
          s.style.top = (e.clientY - r.top) + 'px';
          s.style.width = s.style.height = d + 'px';
          b.appendChild(s);
          G.to(s, { scale: 1, duration: 0.6, ease: 'power2.out' });
          G.to(s, { opacity: 0, duration: 0.5, delay: 0.2, onComplete: function () { s.remove(); } });
        });
      });

      /* Card picture tilt */
      if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
        $$('.card').forEach(function (c) {
          var v = $('.vis', c);
          if (!v) return;
          var rx2 = G.quickTo(v, 'rotationX', { duration: 0.6 }), ry2 = G.quickTo(v, 'rotationY', { duration: 0.6 });
          G.set(v, { transformPerspective: 800 });
          c.addEventListener('pointermove', function (e) {
            var r = c.getBoundingClientRect();
            ry2(((e.clientX - r.left) / r.width - 0.5) * 8);
            rx2(-((e.clientY - r.top) / r.height - 0.5) * 8);
          });
          c.addEventListener('pointerleave', function () { rx2(0); ry2(0); });
        });
      }

      /* Hero tag hover trace pulse */
      if (has('MotionPathPlugin')) {
        $$('.tag').forEach(function (t) {
          t.addEventListener('pointerenter', function () {
            var p = '#t' + t.dataset.t;
            var c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            c.setAttribute('r', '6');
            c.setAttribute('fill', 'var(--acc)');
            $('.pulses').appendChild(c);
            G.fromTo(c, { opacity: 1 }, {
              motionPath: { path: p, align: p, alignOrigin: [0.5, 0.5], start: 1, end: 0 },
              duration: 0.9,
              ease: 'power2.inOut',
              onComplete: function () {
                G.to(c, { scale: 3, opacity: 0, svgOrigin: '600 280', duration: 0.4, onComplete: function () { c.remove(); } });
                G.fromTo('.beat', { opacity: 0.8 }, { opacity: 0, duration: 0.8 });
              }
            });
          });
        });
      }

      /* Email scramble on hover */
      if (has('ScrambleTextPlugin')) {
        var em = $('#mail');
        var et = em.textContent;
        em.addEventListener('pointerenter', function () {
          G.to(em, { duration: 0.8, scrambleText: { text: et, chars: 'abcdefghijklmnopqrstuvwxyz@.', speed: 0.5 }, ease: 'none' });
        });
      }

      G.fromTo('.ct .glow', { opacity: 0 }, { opacity: 1, duration: 1.6, scrollTrigger: { trigger: '.ct', start: 'top 70%' } });

      if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
        $$('.mag').forEach(function (b) {
          var qx = G.quickTo(b, 'x', { duration: 0.7, ease: 'elastic.out(1,.4)' });
          var qy = G.quickTo(b, 'y', { duration: 0.7, ease: 'elastic.out(1,.4)' });
          b.addEventListener('pointermove', function (e) {
            var k = b.getBoundingClientRect();
            qx((e.clientX - k.left - k.width / 2) * 0.3);
            qy((e.clientY - k.top - k.height / 2) * 0.4);
          });
          b.addEventListener('pointerleave', function () { qx(0); qy(0); });
        });
      }

      window.ScrollTrigger.refresh();
    };

    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(run).catch(run);
    window.addEventListener('load', function () { window.ScrollTrigger.refresh(); });
  }
})();
