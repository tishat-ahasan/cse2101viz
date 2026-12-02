/* =====================================================================
   CSE2101 Visualizations — shared site script
   - applies the saved light/dark theme before first paint
   - injects the top site bar and the prev/next footer
   To add a new visualization: add it to TOPICS below, give its page
   <body data-topic="id">, and add a card + topic color to index.html/site.css.
   ===================================================================== */
(function () {
  var TOPICS = [
    { id: 'search', n: '01', title: 'Binary Search',        href: 'binary_search_suite.html' },
    { id: 'bounds', n: '02', title: 'Lower & Upper Bound',  href: 'binary_search_lower-upper-bounds.html' },
    { id: 'sort',   n: '03', title: 'Sorting Algorithms',   href: 'sorting.html' },
    { id: 'queue',  n: '04', title: 'Circular Queue',       href: 'circular_queue.html' },
    { id: 'heap',   n: '05', title: 'Heap: Insert & Delete', href: 'heap_simulator.html' },
    { id: 'huff',   n: '06', title: 'Huffman Coding',       href: 'huffman_coding.html' }
  ];

  var root = document.documentElement;
  try { var saved = localStorage.getItem('theme'); if (saved) root.dataset.theme = saved; } catch (e) {}

  function isDark() {
    return root.dataset.theme ? root.dataset.theme === 'dark'
      : window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  var ICON = {
    logo: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="9" width="5" height="6" rx="1.2"/><rect x="9.5" y="9" width="5" height="6" rx="1.2" fill="#fff"/><rect x="16" y="9" width="5" height="6" rx="1.2"/><path d="M12 4v3M12 17v3"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    sun: '<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>'
  };

  function build() {
    var body = document.body;
    var id = body.getAttribute('data-topic');
    var i = -1;
    for (var k = 0; k < TOPICS.length; k++) if (TOPICS[k].id === id) i = k;
    var cur = TOPICS[i], prev = TOPICS[i - 1], next = TOPICS[i + 1];

    /* --- top bar --- */
    var bar = document.createElement('header');
    bar.className = 'site-bar';
    var h = '<div class="site-bar-in">' +
      '<a class="sb-brand" href="index.html" title="All visualizations"><span class="logo">' + ICON.logo + '</span>' +
      '<span><b>CSE2101</b> <span class="t">Visualizations</span></span></a>';
    if (cur) {
      h += '<span class="sb-sep">/</span><span class="sb-pill"><span class="n">' + cur.n + '</span>' + esc(cur.title) + '</span>';
    }
    h += '<div class="sb-right">';
    if (cur) {
      h += '<a class="sb-btn" href="' + (prev ? prev.href : '#') + '"' + (prev ? ' title="Previous: ' + esc(prev.title) + '"' : ' aria-disabled="true"') + ' aria-label="Previous visualization">' + ICON.prev + '</a>' +
           '<a class="sb-btn" href="' + (next ? next.href : '#') + '"' + (next ? ' title="Next: ' + esc(next.title) + '"' : ' aria-disabled="true"') + ' aria-label="Next visualization">' + ICON.next + '</a>' +
           '<a class="sb-btn" href="index.html" title="All visualizations">' + ICON.grid + '<span class="sb-all-label">All topics</span></a>';
    }
    h += '<button type="button" class="sb-btn sb-theme" aria-label="Toggle light or dark theme" title="Toggle light / dark">' + ICON.sun + ICON.moon + '</button>';
    h += '</div></div>';
    bar.innerHTML = h;
    body.insertBefore(bar, body.firstChild);

    bar.querySelector('.sb-theme').addEventListener('click', function () {
      root.dataset.theme = isDark() ? 'light' : 'dark';
      try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
    });

    /* --- footer (topic pages only) --- */
    if (!cur) return;
    function card(t, cls, label) {
      if (!t) return '<span class="sf-card ' + cls + ' empty"></span>';
      return '<a class="sf-card ' + cls + '" href="' + t.href + '" style="--c:var(--' + t.id + ')">' +
        '<span class="d">' + label + '</span><span class="ttl">' + esc(t.title) + '</span></a>';
    }
    var foot = document.createElement('footer');
    foot.className = 'site-foot';
    foot.innerHTML = '<div class="site-foot-in"><div class="sf-nav">' +
      card(prev, 'prev', '← Previous') + card(next, 'next', 'Next →') + '</div>' +
      '<div class="sf-meta">CSE2101 Data Structures · <a href="index.html">All visualizations</a></div></div>';
    body.appendChild(foot);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
