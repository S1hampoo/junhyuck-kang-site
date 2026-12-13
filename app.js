(function () {
  var S = null;
  var state = { cat: 'all', sub: 'all' };
  var $ = function (s) { return document.querySelector(s); };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  function ytId(v) {
    if (!v) return '';
    var m = String(v).match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
    return m ? m[1] : (/^[\w-]{11}$/.test(v) ? v : '');
  }

  function renderTabs() {
    $('.tabs').innerHTML = S.cats.map(function (c) {
      return '<button role="tab" data-cat="' + c.id + '" class="' + (state.cat === c.id ? 'on' : '') + '">' + esc(c.label) + '</button>';
    }).join('');
    var subs = S.subMap[state.cat] || [];
    $('.subtabs').innerHTML = subs.map(function (c) {
      return '<button data-sub="' + c.id + '" class="' + (state.sub === c.id ? 'on' : '') + '">' + esc(c.label) + '</button>';
    }).join('');
  }

  function card(w) {
    var h = '<article class="card">' +
      '<a class="thumb" href="#/work/' + w.slug + '"><img src="' + w.img + '" alt="' + esc(w.title) + '" loading="lazy"></a>' +
      '<div><div class="row"><h2><a href="#/work/' + w.slug + '">' + esc(w.title) + '</a></h2><span class="yr">' + esc(w.year) + '</span></div>' +
      '<p class="meta">' + esc(w.kind) + '</p><p class="meta">' + esc(w.material) + '</p>';
    if (w.link) h += '<a class="ext" href="' + esc(w.link) + '" target="_blank" rel="noopener">' + esc(w.linkLabel || 'Link') + ' ↗</a>';
    if (w.isDownload) {
      h += '<div class="btns">' + (w.download
        ? '<a class="btn" href="' + esc(w.download) + '">Download ' + esc(w.platform) + '</a>'
        : '<span class="btn off">Download 준비 중</span>');
      if (w.web) h += '<a class="btn" style="background:#fff;color:#111" href="' + esc(w.web) + '">Play on web</a>';
      h += '</div>';
    }
    return h + '</div></article>';
  }

  function renderWorks() {
    renderTabs();
    var list = S.works.filter(function (w) {
      return (state.cat === 'all' || w.cat === state.cat) && (state.sub === 'all' || w.sub === state.sub);
    });
    $('.grid').innerHTML = list.map(card).join('');
  }

  function media(m, title) {
    if (m.t === 'img') return '<figure><img src="' + m.src + '" alt="' + esc(title) + '" loading="lazy"></figure>';
    if (m.t === 'gif') return '<figure><video src="' + m.src + '" autoplay muted loop playsinline preload="metadata"></video></figure>';
    if (m.t === 'vid') return '<figure><video src="' + m.src + '" controls playsinline preload="metadata"></video></figure>';
    if (m.t === 'yt') {
      var id = ytId(m.yt);
      return id ? '<figure class="yt"><iframe src="https://www.youtube-nocookie.com/embed/' + id + '" title="' + esc(title) + '" loading="lazy" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></figure>' : '';
    }
    return '';
  }

  function renderDetail(sl) {
    var w = S.works.filter(function (x) { return x.slug === sl; })[0];
    if (!w) { location.hash = '#/'; return; }
    var cat = (S.cats.filter(function (c) { return c.id === w.cat; })[0] || { label: 'Works' }).label;
    var secs = S.gallery[w.gid] || [];
    var h = '<a class="back" href="#/" data-back="' + w.cat + '">← ' + esc(cat) + '</a>' +
      '<div class="dhead"><h1>' + esc(w.title) + '</h1><span class="yr">' + esc(w.year) + '</span></div>' +
      '<div class="dmeta"><span>' + esc(w.kind) + '</span><span>' + esc(w.material) + '</span>' +
      (w.credit ? '<span>' + esc(w.credit) + '</span>' : '') +
      (w.link ? '<a class="mono" href="' + esc(w.link) + '" target="_blank" rel="noopener">' + esc(w.linkLabel || 'Link') + ' ↗</a>' : '') + '</div>';
    if (w.desc) h += '<div class="desc">' + w.desc.split(/\n\s*\n/).map(function (p) { return '<p>' + esc(p.trim()) + '</p>'; }).join('') + '</div>';
    secs.forEach(function (s) {
      var items = s.items.map(function (m) { return media(m, w.title); }).filter(Boolean);
      if (!items.length) return;
      h += '<section class="sec">' + (s.label ? '<h2>' + esc(s.label) + ' <span>· ' + items.length + '</span></h2>' : '') +
        '<div class="masonry">' + items.join('') + '</div></section>';
    });
    $('#detail').innerHTML = h;
    document.title = w.title + ' — Junhyuck Kang';
  }

  function route() {
    var hsh = location.hash.replace(/^#\/?/, '');
    var parts = hsh.split('/');
    ['works', 'detail', 'about'].forEach(function (id) { document.getElementById(id).hidden = true; });
    var view = parts[0] === 'work' ? 'detail' : parts[0] === 'about' ? 'about' : 'works';
    document.getElementById(view).hidden = false;
    document.querySelectorAll('[data-nav]').forEach(function (a) { a.classList.toggle('on', a.dataset.nav === (view === 'about' ? 'about' : 'works')); });
    if (view === 'detail') renderDetail(decodeURIComponent(parts[1] || ''));
    else { document.title = 'Junhyuck Kang'; if (view === 'works') renderWorks(); }
    window.scrollTo(0, 0);
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-cat],[data-sub],[data-back]');
    if (!t) return;
    if (t.dataset.cat) { state.cat = t.dataset.cat; state.sub = 'all'; renderWorks(); }
    else if (t.dataset.sub) { state.sub = t.dataset.sub; renderWorks(); }
    else if (t.dataset.back) { state.cat = t.dataset.back; state.sub = 'all'; }
  });
  window.addEventListener('hashchange', route);
  document.getElementById('yr').textContent = new Date().getFullYear();

  // ---- content.xlsx 읽기 ----
  var str = function (v) { return v == null ? '' : String(v).trim(); };
  var num = function (v) { var n = parseFloat(v); return isNaN(n) ? 0 : n; };
  var TYPE = { '사진': 'img', '영상': 'vid', '루프': 'gif', '유튜브': 'yt' };

  function fromWorkbook(wb) {
    var rows = function (name) { return XLSX.utils.sheet_to_json(wb.Sheets[name], { defval: '' }); };
    var cats = rows('카테고리').filter(function (r) { return str(r['id']); });
    var top = cats.filter(function (r) { return !str(r['상위 카테고리']); }).sort(function (a, b) { return num(a['순서']) - num(b['순서']); });
    var subMap = {};
    cats.filter(function (r) { return str(r['상위 카테고리']); }).sort(function (a, b) { return num(a['순서']) - num(b['순서']); }).forEach(function (r) {
      var p = str(r['상위 카테고리']);
      (subMap[p] = subMap[p] || [{ id: 'all', label: 'All' }]).push({ id: str(r['id']), label: str(r['이름']) });
    });
    var works = rows('작업').filter(function (r) { return str(r['id']) && str(r['표시']).toUpperCase() !== 'N'; })
      .sort(function (a, b) { return num(a['순서']) - num(b['순서']); })
      .map(function (r) {
        return { slug: str(r['id']), gid: str(r['미디어 id']) || str(r['id']), cat: str(r['카테고리']), sub: str(r['하위분류']), title: str(r['제목']), year: str(r['연도']),
          kind: str(r['종류']), material: str(r['재료/설명']), credit: str(r['크레딧']), img: str(r['썸네일']), link: str(r['링크']), linkLabel: str(r['링크 이름']),
          download: str(r['다운로드 링크']), platform: str(r['플랫폼']), web: str(r['웹플레이 링크']), desc: str(r['작품 설명']), isDownload: str(r['카테고리']) === 'download' };
      });
    var gal = {};
    rows('미디어').filter(function (r) { return str(r['미디어 id']) && str(r['표시']).toUpperCase() !== 'N'; }).forEach(function (r) {
      var k = str(r['미디어 id']), sec = str(r['섹션']), t = TYPE[str(r['종류'])] || 'img', v = str(r['파일 경로 / 유튜브 링크']);
      if (!v) return;
      var g = gal[k] = gal[k] || {};
      var s = g[sec] = g[sec] || { label: sec, min: Infinity, items: [] };
      s.min = Math.min(s.min, num(r['순서']));
      s.items.push({ o: num(r['순서']), t: t, src: t === 'yt' ? '' : v, yt: t === 'yt' ? v : '' });
    });
    var gallery = {};
    Object.keys(gal).forEach(function (k) {
      gallery[k] = Object.keys(gal[k]).map(function (n) { return gal[k][n]; }).sort(function (a, b) { return a.min - b.min; })
        .map(function (s) { return { label: s.label, items: s.items.sort(function (a, b) { return a.o - b.o; }) }; });
    });
    return { works: works, cats: top.map(function (r) { return { id: str(r['id']), label: str(r['이름']) }; }), subMap: subMap, gallery: gallery };
  }

  function start(data, note) {
    S = data;
    if (note) { var b = document.createElement('p'); b.className = 'note'; b.textContent = note; document.body.insertBefore(b, document.body.firstChild); }
    route();
  }

  fetch('content.xlsx', { cache: 'no-cache' })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
    .then(function (buf) { start(fromWorkbook(XLSX.read(buf, { type: 'array' }))); })
    .catch(function (e) {
      console.warn('content.xlsx를 읽지 못해 data.js로 표시해요:', e);
      if (window.SITE) start(window.SITE, location.protocol === 'file:' ? '내 컴퓨터에서 연 미리보기라 data.js 기준으로 보여요. 엑셀 수정 내용은 GitHub에 올린 사이트에서 반영돼요.' : '');
    });
})();
