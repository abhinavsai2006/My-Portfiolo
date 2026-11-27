/* ==========================================================================
   BLOG.JS — Progressive Filter & Search with GSAP Flip integration
   ========================================================================== */
(function () {
  'use strict';

  function initBlog() {
    var rowsWrap = document.getElementById('blog-rows');
    var searchInput = document.getElementById('blog-search-input');
    var filters = document.getElementById('blog-filters');
    var statusEl = document.getElementById('blog-status');
    var emptyEl = document.getElementById('blog-empty');
    if (!rowsWrap) return;

    var rows = Array.prototype.slice.call(rowsWrap.querySelectorAll('.rw'));
    var currentCategory = 'all';
    var searchQuery = '';

    function updateDom() {
      var q = searchQuery.toLowerCase().trim();
      var count = 0;

      rows.forEach(function (row) {
        var cat = (row.getAttribute('data-category') || '').toLowerCase();
        var tags = (row.getAttribute('data-tags') || '').toLowerCase();
        var text = (row.textContent || '').toLowerCase();

        var matchCat = currentCategory === 'all' || cat === currentCategory;
        var matchQuery = q === '' || text.indexOf(q) !== -1 || tags.indexOf(q) !== -1;
        var show = matchCat && matchQuery;

        row.hidden = !show;
        if (show) count++;
      });

      if (emptyEl) emptyEl.hidden = count !== 0;
      if (statusEl) statusEl.textContent = 'Showing ' + count + ' of ' + rows.length + ' articles';
    }

    function applyFilter(animate) {
      if (animate && window.__subUI && window.__subUI.onFilter) {
        window.__subUI.onFilter('#blog-rows .rw', updateDom);
      } else {
        updateDom();
      }
    }

    if (searchInput) {
      searchInput.addEventListener('input', function (e) {
        searchQuery = e.target.value;
        applyFilter(false);
      });
    }

    if (filters) {
      filters.querySelectorAll('.pill').forEach(function (btn) {
        btn.addEventListener('click', function () {
          filters.querySelectorAll('.pill').forEach(function (b) {
            b.setAttribute('aria-pressed', 'false');
          });
          btn.setAttribute('aria-pressed', 'true');
          currentCategory = (btn.getAttribute('data-category') || 'all').toLowerCase();
          applyFilter(true);
        });
      });
    }

    applyFilter(false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBlog);
  } else {
    initBlog();
  }
})();
