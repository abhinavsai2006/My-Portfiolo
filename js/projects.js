/* ==========================================================================
   PROJECTS.JS — GitHub Repository Catalog (ETag + 1hr TTL Cache + Fallback)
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
    { name: 'Quallium-Ai', description: 'AI document synthesis and municipal triage agent built with Gemini API.', html_url: 'https://github.com/abhinavsai2006/Quallium-Ai', stargazers_count: 0, language: 'CSS', updated_at: '2026-03-06T18:40:14Z', topics: ['ai', 'nlp', 'gemini-api'], fork: false, archived: false },
    { name: 'EduVision-X', description: 'Simulation environment and presentation tool with AI workflows, coding lab and type-safe REST APIs.', html_url: 'https://github.com/abhinavsai2006/EduVision-X', stargazers_count: 0, language: 'TypeScript', updated_at: '2026-03-05T15:49:00Z', topics: ['education', 'nextjs', 'typescript'], fork: false, archived: false },
    { name: 'Code-vision', description: 'Code analysis, visual AST exploration, and automated refactoring recommendations.', html_url: 'https://github.com/abhinavsai2006/Code-vision', stargazers_count: 0, language: 'JavaScript', updated_at: '2026-03-05T16:15:17Z', topics: ['developer-tools', 'javascript', 'ai'], fork: false, archived: false },
    { name: 'Sentiment-Analysis', description: 'Hybrid multi-domain sentiment analysis framework using ML, deep learning and Transformers.', html_url: 'https://github.com/abhinavsai2006/Sentiment-Analysis', stargazers_count: 0, language: 'Python', updated_at: '2026-02-20T16:08:53Z', topics: ['python', 'nlp', 'transformers'], fork: false, archived: false },
    { name: 'Legal-Guard', description: 'AI legal document analyzer and risk mitigation assistant for contract review.', html_url: 'https://github.com/abhinavsai2006/Legal-Guard', stargazers_count: 0, language: 'Python', updated_at: '2026-02-15T16:29:29Z', topics: ['python', 'legal-tech', 'ai'], fork: false, archived: false },
    { name: 'Maya-AI', description: 'Voice-based personal AI assistant with real-time speech and modular architecture.', html_url: 'https://github.com/abhinavsai2006/Maya-AI', stargazers_count: 0, language: 'Python', updated_at: '2026-01-17T20:58:27Z', topics: ['voice-ai', 'python', 'assistant'], fork: false, archived: false },
    { name: 'CricketConnect-Pro', description: 'Venue booking and tournament management application with role-based access controls.', html_url: 'https://github.com/abhinavsai2006/CricketConnect-Pro', stargazers_count: 0, language: 'TypeScript', updated_at: '2025-11-12T10:00:00Z', topics: ['typescript', 'react', 'postgresql'], fork: false, archived: false },
    { name: 'ultimate-career-ai', description: 'AI career planning, resume optimization, and skill guidance platform.', html_url: 'https://github.com/abhinavsai2006/ultimate-career-ai', stargazers_count: 0, language: 'JavaScript', updated_at: '2025-09-17T14:52:29Z', topics: ['career', 'ai', 'javascript'], fork: false, archived: false },
  ];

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

  function updateStats(repos) {
    if (reposNum) reposNum.textContent = repos.length;
    if (starsNum) {
      starsNum.textContent = repos.reduce(function (acc, r) {
        return acc + (r.stargazers_count || 0);
      }, 0);
    }
    if (langsNum) {
      langsNum.textContent = new Set(repos.map(function (r) { return r.language; }).filter(Boolean)).size;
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
        applyFilters();
      });
    });
  }

  function renderRepos(list) {
    if (!gridEl) return;
    if (statusEl) {
      statusEl.textContent = 'Showing ' + list.length + ' of ' + allRepos.length + ' repositories';
    }

    if (list.length === 0) {
      gridEl.innerHTML = '<div style="padding:36px 0;color:var(--mute);">No repositories match your current search or filter.</div>';
      return;
    }

    gridEl.innerHTML = list
      .map(function (repo) {
        var lang = repo.language || 'Code';
        var updated = formatDate(repo.updated_at);
        var desc = repo.description || 'Repository source code and documentation.';
        var topics = Array.isArray(repo.topics) ? repo.topics.slice(0, 4) : [];
        return (
          '<article class="card"><div class="bd">' +
          '<h3>' +
          esc(repo.name) +
          '<span>' +
          esc(updated) +
          '</span></h3>' +
          '<p>' +
          esc(desc) +
          '</p>' +
          '<div class="card-foot">' +
          '<ul class="tags"><li>' +
          esc(lang) +
          '</li>' +
          (repo.stargazers_count > 0 ? '<li>&#9733; ' + repo.stargazers_count + '</li>' : '') +
          topics.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') +
          '</ul>' +
          '<a class="card-link" href="' +
          esc(repo.html_url) +
          '" target="_blank" rel="noopener noreferrer">GitHub &#8599;</a>' +
          '</div></div></article>'
        );
      })
      .join('');
  }

  function applyFilters() {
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

    renderRepos(result);
  }

  function renderAll(repos) {
    allRepos = repos;
    updateStats(repos);
    buildLanguagePills(repos);
    applyFilters();
  }

  async function sync(force) {
    var cached = readCache();
    var now = Date.now();
    renderAll(cached ? cached.data : FALLBACK_REPOS);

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
      var repos = raw.filter(function (r) { return !r.fork && !r.archived; });
      writeCache({ timestamp: now, etag: res.headers.get('ETag') || null, data: repos });
      if (noticeEl) noticeEl.hidden = true;
      renderAll(repos);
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
        applyFilters();
      });
    }
    if (sortSelect) {
      sortSelect.addEventListener('change', function (e) {
        currentSort = e.target.value;
        applyFilters();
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
