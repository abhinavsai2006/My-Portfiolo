/* ==========================================================================
   PROJECTS.JS — GitHub Repository Catalog (ETag + 1hr TTL Cache + SVG Visuals)
   ========================================================================== */
(function () {
  'use strict';

  var GITHUB_USERNAME = 'abhinavsai2006';
  var API_URL = 'https://api.github.com/users/' + GITHUB_USERNAME + '/repos?sort=updated&per_page=100';
  var CACHE_KEY = 'abhinav_github_repos_v3';
  var CACHE_TTL_MS = 60 * 60 * 1000;

  var FALLBACK_REPOS = [
    { name: 'DeepCoalSeg', description: 'Deep learning model for coal petrography image segmentation and microscopic feature analysis.', html_url: 'https://github.com/abhinavsai2006/DeepCoalSeg', stargazers_count: 0, language: 'Python', updated_at: '2026-07-25T19:16:06Z', topics: ['deep-learning', 'computer-vision', 'python'], fork: false, archived: false },
    { name: 'INSURECORE', description: 'AI-powered core insurance platform for modern policy management and automated claims processing.', html_url: 'https://github.com/abhinavsai2006/INSURECORE', stargazers_count: 0, language: 'TypeScript', updated_at: '2026-07-22T20:13:41Z', topics: ['ai', 'typescript', 'fullstack'], fork: false, archived: false },
    { name: 'Syntactic-Intelligence', description: 'NLP and syntactic structure analysis engine for automated code and text parsing.', html_url: 'https://github.com/abhinavsai2006/Syntactic-Intelligence', stargazers_count: 0, language: 'Python', updated_at: '2026-07-19T17:41:20Z', topics: ['nlp', 'python', 'machine-learning'], fork: false, archived: false },
    { name: 'AI-Code-reviewer', description: 'AI-assisted automated code review application providing instant feedback and quality checks.', html_url: 'https://github.com/abhinavsai2006/AI-Code-reviewer', stargazers_count: 0, language: 'HTML', updated_at: '2026-07-17T17:37:16Z', topics: ['ai', 'code-review', 'javascript'], fork: false, archived: false },
    { name: 'SmartERP', description: 'Enterprise resource planning web application for resource management and analytics.', html_url: 'https://github.com/abhinavsai2006/SmartERP', stargazers_count: 0, language: 'TypeScript', updated_at: '2026-07-04T08:11:59Z', topics: ['typescript', 'erp', 'web-app'], fork: false, archived: false },
    { name: 'SignFlow', description: 'Sign language recognition and real-time gesture translation tool powered by computer vision.', html_url: 'https://github.com/abhinavsai2006/SignFlow', stargazers_count: 0, language: 'Python', updated_at: '2026-06-19T13:17:25Z', topics: ['computer-vision', 'sign-language', 'python'], fork: false, archived: false },
    { name: 'fitpulse', description: 'Fitness tracking and health analytics application with activity monitoring dashboards.', html_url: 'https://github.com/abhinavsai2006/fitpulse', stargazers_count: 0, language: 'JavaScript', updated_at: '2026-04-14T18:27:39Z', topics: ['health', 'javascript', 'web-app'], fork: false, archived: false },
    { name: 'Civic-AI', description: 'Automated citizen issue sorting using OpenCV and NLP classification to route complaints to city dashboards.', html_url: 'https://github.com/abhinavsai2006/Civic-AI', stargazers_count: 0, language: 'Python', updated_at: '2026-04-09T06:23:18Z', topics: ['civic-tech', 'fastapi', 'opencv'], fork: false, archived: false },
    { name: 'LaundryHub', description: 'Real-time QR order tracking SaaS built with Firebase and role-based portal flows.', html_url: 'https://github.com/abhinavsai2006/LaundryHub', stargazers_count: 0, language: 'TypeScript', updated_at: '2026-03-22T15:14:36Z', topics: ['typescript', 'firebase', 'saas'], fork: false, archived: false },
    { name: 'EduVision-X', description: 'Simulation environment and presentation tool with AI workflows, coding lab and type-safe REST APIs.', html_url: 'https://github.com/abhinavsai2006/EduVision-X', stargazers_count: 0, language: 'TypeScript', updated_at: '2026-03-05T15:49:00Z', topics: ['education', 'nextjs', 'typescript'], fork: false, archived: false },
    { name: 'Code-vision', description: 'Code analysis, visual AST exploration, and automated refactoring recommendations.', html_url: 'https://github.com/abhinavsai2006/Code-vision', stargazers_count: 0, language: 'JavaScript', updated_at: '2026-03-05T16:15:17Z', topics: ['developer-tools', 'javascript', 'ai'], fork: false, archived: false },
    { name: 'Sentiment-Analysis', description: 'Hybrid multi-domain sentiment analysis framework using ML, deep learning and Transformers.', html_url: 'https://github.com/abhinavsai2006/Sentiment-Analysis', stargazers_count: 0, language: 'Python', updated_at: '2026-02-20T16:08:53Z', topics: ['python', 'nlp', 'transformers'], fork: false, archived: false },
    { name: 'Legal-Guard', description: 'AI legal document analyzer and risk mitigation assistant for contract review.', html_url: 'https://github.com/abhinavsai2006/Legal-Guard', stargazers_count: 0, language: 'Python', updated_at: '2026-02-15T16:29:29Z', topics: ['python', 'legal-tech', 'ai'], fork: false, archived: false },
    { name: 'Maya-AI', description: 'Voice-based personal AI assistant with real-time speech and modular architecture.', html_url: 'https://github.com/abhinavsai2006/Maya-AI', stargazers_count: 0, language: 'Python', updated_at: '2026-01-17T20:58:27Z', topics: ['voice-ai', 'python', 'assistant'], fork: false, archived: false },
    { name: 'CricketConnect-Pro', description: 'Venue booking and tournament management application with role-based access controls.', html_url: 'https://github.com/abhinavsai2006/CricketConnect-Pro', stargazers_count: 0, language: 'TypeScript', updated_at: '2025-11-12T10:00:00Z', topics: ['typescript', 'react', 'postgresql'], fork: false, archived: false },
    { name: 'ultimate-career-ai', description: 'AI career planning, resume optimization, and skill guidance platform.', html_url: 'https://github.com/abhinavsai2006/ultimate-career-ai', stargazers_count: 0, language: 'JavaScript', updated_at: '2025-09-17T14:52:29Z', topics: ['career', 'ai', 'javascript'], fork: false, archived: false }
  ];

  var A = 'var(--acc)', I = 'var(--ink)', L = 'var(--line)', M = 'var(--mute)', C = 'var(--bg2)', T = 'var(--accc)';
  var VIS = {
    coal: '<svg viewBox="0 0 400 250"><rect width="400" height="250" fill="var(--bg)"/><rect x="70" y="42" width="260" height="166" rx="14" fill="' + C + '" stroke="' + L + '"/><polygon points="130,90 190,74 224,132 165,164 118,136" fill="' + T + '" stroke="' + A + '" stroke-width="2"/><rect x="220" y="102" width="76" height="62" rx="6" fill="none" stroke="' + M + '" stroke-dasharray="4 4"/><line x1="74" y1="80" x2="326" y2="80" stroke="' + A + '" stroke-width="1.5" stroke-opacity=".65" class="scan-line"/></svg>',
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
      '<rect x="146" y="166" width="108" height="22" rx="11" fill="' + A + '"/><text x="200" y="181" text-anchor="middle" font-size="11" font-family="Inter,sans-serif" fill="#fff">QR active</text></svg>',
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
      }).join('') + '<rect x="80" y="129" width="240" height="22" rx="6" fill="' + T + '" opacity=".6"/></svg>',
    wave: '<svg viewBox="0 0 400 250"><rect width="400" height="250" fill="var(--bg)"/><path d="M40 125Q90 45 140 125T240 125T360 125" fill="none" stroke="' + A + '" stroke-width="3" class="dpath"/>' +
      [75, 115, 165, 200, 235, 285, 325].map(function (x, i) {
        var h = [36, 72, 110, 140, 96, 62, 40][i];
        return '<rect x="' + (x - 4) + '" y="' + (125 - h / 2) + '" width="8" height="' + h + '" rx="4" fill="' + (i === 3 ? A : M) + '" opacity="' + (i === 3 ? 0.95 : 0.25) + '"/>';
      }).join('') + '</svg>',
    grid: '<svg viewBox="0 0 400 250"><rect width="400" height="250" fill="var(--bg)"/><rect x="66" y="42" width="124" height="74" rx="12" fill="' + T + '"/><rect x="206" y="42" width="128" height="74" rx="12" fill="' + C + '" stroke="' + L + '"/><rect x="66" y="132" width="180" height="74" rx="12" fill="' + C + '" stroke="' + L + '"/><rect x="262" y="132" width="72" height="74" rx="12" fill="' + A + '"/></svg>'
  };

  function visForRepo(repo) {
    var n = (repo.name || '').toLowerCase();
    if (n.indexOf('coal') !== -1 || n.indexOf('sign') !== -1) return VIS.coal;
    if (n.indexOf('sentiment') !== -1 || n.indexOf('syntactic') !== -1) return VIS.bars;
    if (n.indexOf('career') !== -1 || n.indexOf('pulse') !== -1) return VIS.path;
    if (n.indexOf('edu') !== -1) return VIS.edu;
    if (n.indexOf('cricket') !== -1) return VIS.pitch;
    if (n.indexOf('laundry') !== -1) return VIS.qr;
    if (n.indexOf('civic') !== -1 || n.indexOf('legal') !== -1 || n.indexOf('insure') !== -1) return VIS.agent;
    if (n.indexOf('maya') !== -1) return VIS.wave;
    if (n.indexOf('code') !== -1) return VIS.code;
    if ((repo.language || '').toLowerCase() === 'python') return VIS.bars;
    if ((repo.language || '').toLowerCase() === 'typescript') return VIS.grid;
    return VIS.code;
  }

  var allRepos = FALLBACK_REPOS.slice();
  var currentLanguage = 'all';
  var currentSort = 'updated';
  var searchQuery = '';

  var gridEl = document.getElementById('projects-grid');
  var searchInput = document.getElementById('projects-search-input');
  var sortSelect = document.getElementById('projects-sort-select');
  var filtersEl = document.getElementById('projects-filters');
  var statusEl = document.getElementById('projects-status');
  var noticeEl = document.getElementById('projects-notice');
  var noticeTextEl = document.getElementById('projects-notice-text');
  var refreshBtn = document.getElementById('projects-refresh-btn');
  var reposNum = document.getElementById('stat-repos-num');
  var starsNum = document.getElementById('stat-stars-num');
  var langsNum = document.getElementById('stat-langs-num');

  function esc(s) {
    if (!s) return '';
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function formatDate(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    return isNaN(d.getTime()) ? '' : d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  }

  function readCache() {
    try {
      var raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      var p = JSON.parse(raw);
      return p && Array.isArray(p.data) && p.data.length ? p : null;
    } catch (e) {
      return null;
    }
  }

  function writeCache(payload) {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
    } catch (e) {}
  }

  function updateStats(repos, shouldAnimate) {
    if (reposNum) reposNum.textContent = repos.length;
    if (starsNum) {
      starsNum.textContent = repos.reduce(function (acc, r) {
        return acc + (r.stargazers_count || 0);
      }, 0);
    }
    if (langsNum) {
      langsNum.textContent = new Set(repos.map(function (r) { return r.language; }).filter(Boolean)).size;
    }
    if (shouldAnimate && window.__subUI && window.__subUI.animateStats) {
      window.__subUI.animateStats();
    }
  }

  function buildLanguagePills(repos) {
    if (!filtersEl) return;
    var counts = {};
    repos.forEach(function (r) {
      if (r.language) counts[r.language] = (counts[r.language] || 0) + 1;
    });
    var langs = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; });

    var html =
      '<button type="button" class="pill" data-lang="all" aria-pressed="' +
      (currentLanguage === 'all') +
      '">All (' +
      repos.length +
      ')</button>';

    langs.forEach(function (lang) {
      html +=
        '<button type="button" class="pill" data-lang="' +
        esc(lang) +
        '" aria-pressed="' +
        (currentLanguage === lang) +
        '">' +
        esc(lang) +
        ' (' +
        counts[lang] +
        ')</button>';
    });

    filtersEl.innerHTML = html;
    filtersEl.querySelectorAll('.pill').forEach(function (btn) {
      btn.addEventListener('click', function () {
        filtersEl.querySelectorAll('.pill').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
        btn.setAttribute('aria-pressed', 'true');
        currentLanguage = btn.getAttribute('data-lang') || 'all';
        applyFilters(true);
      });
    });
  }

  function renderRepos(list, animateNew) {
    if (!gridEl) return;
    if (statusEl) {
      statusEl.textContent = 'Showing ' + list.length + ' of ' + allRepos.length + ' repositories';
    }

    if (list.length === 0) {
      gridEl.innerHTML = '<div style="padding:36px 0;color:var(--mute);">No repositories match your current search or filter.</div>';
      if (window.__subUI && window.__subUI.refreshInteractive) window.__subUI.refreshInteractive(false);
      return;
    }

    gridEl.innerHTML = list
      .map(function (repo) {
        var lang = repo.language || 'Code';
        var updated = formatDate(repo.updated_at);
        var desc = repo.description || 'Repository source code and documentation.';
        var topics = Array.isArray(repo.topics) ? repo.topics.slice(0, 3) : [];
        return (
          '<article class="card">' +
          '<div class="vis" aria-hidden="true">' + visForRepo(repo) + '</div>' +
          '<div class="bd">' +
          '<h3>' + esc(repo.name) + '<span>' + esc(updated) + '</span></h3>' +
          '<p>' + esc(desc) + '</p>' +
          '<div class="card-foot">' +
          '<ul class="tags"><li>' + esc(lang) + '</li>' +
          (repo.stargazers_count > 0 ? '<li>&#9733; ' + repo.stargazers_count + '</li>' : '') +
          topics.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') +
          '</ul>' +
          '<a class="card-link" href="' + esc(repo.html_url) + '" target="_blank" rel="noopener noreferrer">GitHub &#8599;</a>' +
          '</div></div></article>'
        );
      })
      .join('');

    if (window.__subUI && window.__subUI.refreshInteractive) {
      window.__subUI.refreshInteractive(!!animateNew);
    }
  }

  function applyFilters(animateNew) {
    var result = allRepos.slice();

    if (searchQuery.trim() !== '') {
      var q = searchQuery.toLowerCase().trim();
      result = result.filter(function (repo) {
        return (
          repo.name.toLowerCase().indexOf(q) !== -1 ||
          (repo.description && repo.description.toLowerCase().indexOf(q) !== -1) ||
          (repo.language && repo.language.toLowerCase().indexOf(q) !== -1) ||
          (Array.isArray(repo.topics) && repo.topics.some(function (t) { return t.toLowerCase().indexOf(q) !== -1; }))
        );
      });
    }

    if (currentLanguage !== 'all') {
      result = result.filter(function (repo) { return repo.language === currentLanguage; });
    }

    if (currentSort === 'updated') {
      result.sort(function (a, b) { return new Date(b.updated_at) - new Date(a.updated_at); });
    } else if (currentSort === 'stars') {
      result.sort(function (a, b) { return (b.stargazers_count || 0) - (a.stargazers_count || 0); });
    } else if (currentSort === 'name') {
      result.sort(function (a, b) { return a.name.localeCompare(b.name); });
    }

    renderRepos(result, animateNew);
  }

  function renderAll(repos, animateStats) {
    allRepos = repos;
    updateStats(repos, animateStats);
    buildLanguagePills(repos);
    applyFilters(false);
  }

  async function sync(force) {
    var cached = readCache();
    var now = Date.now();
    renderAll(cached ? cached.data : FALLBACK_REPOS, false);

    if (!force && cached && now - cached.timestamp < CACHE_TTL_MS) {
      if (noticeEl) noticeEl.hidden = true;
      return;
    }

    var headers = { Accept: 'application/vnd.github.v3+json' };
    if (cached && cached.etag) headers['If-None-Match'] = cached.etag;

    try {
      var res = await fetch(API_URL, { headers: headers });
      if (res.status === 304 && cached) {
        writeCache({ timestamp: now, etag: cached.etag, data: cached.data });
        if (noticeEl) noticeEl.hidden = true;
        return;
      }
      if (!res.ok) throw new Error('Status ' + res.status);

      var raw = await res.json();
      var repos = raw.filter(function (r) { return !r.fork && !r.archived && !/quall?ium/i.test(r.name); });
      writeCache({ timestamp: now, etag: res.headers.get('ETag') || null, data: repos });
      if (noticeEl) noticeEl.hidden = true;
      renderAll(repos, true);
    } catch (e) {
      if (noticeEl && noticeTextEl) {
        noticeTextEl.textContent = cached
          ? 'Showing cached GitHub data.'
          : 'Showing verified offline repository snapshot (GitHub API unavailable).';
        noticeEl.hidden = false;
      }
    }
  }

  function init() {
    if (searchInput) {
      searchInput.addEventListener('input', function (e) {
        searchQuery = e.target.value;
        applyFilters(false);
      });
    }
    if (sortSelect) {
      sortSelect.addEventListener('change', function (e) {
        currentSort = e.target.value;
        applyFilters(true);
      });
    }
    if (refreshBtn) {
      refreshBtn.addEventListener('click', function () {
        sync(true);
      });
    }
    sync(false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
