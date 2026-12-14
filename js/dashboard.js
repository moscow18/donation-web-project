(function () {
  'use strict';
  
  var qs = new URLSearchParams(location.search);
  var state = { role: null, name: '', screen: 'home', arg: null, f: {}, missing: false };

  /* ---------- icons ---------- */
  var P = {
    home:'<path d="M3 11 12 4l9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    gift:'<rect x="3" y="8" width="18" height="4"/><path d="M12 8v13M5 12v9h14v-9M7.5 8a2.5 2.5 0 1 1 4.5-1.5M16.5 8A2.5 2.5 0 1 0 12 6.5"/>',
    box:'<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
    users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>',
    star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    chart:'<path d="M4 20V11M10 20V4M16 20v-6M2 20h20"/>',
    id:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2.2"/><path d="M5.5 16c.6-1.8 2-2.5 3.5-2.5s2.9.7 3.5 2.5M15 10h3M15 14h3"/>',
    pin:'<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
    shield:'<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    truck:'<rect x="2" y="6" width="12" height="10" rx="1"/><path d="M14 9h4l3 3v4h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    list:'<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
    heart:'<path d="M12 21s-8-5-9.5-10A5 5 0 0 1 12 7a5 5 0 0 1 9.500 4C20 16 12 21 12 21z"/>',
    gear:'<circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.5-2-3.4-2.3.9a7 7 0 0 0-2-1.2L14.200 3h-4l-.4 2.600a7 7 0 0 0-2 1.200l-2.300-.9-2 3.400 2 1.500A7 7 0 0 0 5 12c0 .4 0 .8.1 1.200l-2 1.500 2 3.400 2.300-.9a7 7 0 0 0 2 1.200l.4 2.600h4l.4-2.600a7 7 0 0 0 2-1.200l2.300.9 2-3.400-2-1.500c.1-.4.1-.8.1-1.200z"/>',
    out:'<path d="M9 4H5v16h4M16 8l4 4-4 4M20 12H9"/>',
    search:'<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4-4"/>',
    bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0"/>',
    plus:'<path d="M12 5v14M5 12h14"/>',
    down:'<path d="M12 4v11m-5-5 5 5 5-5M5 20h14"/>',
    chev:'<path d="m15 6-6 6 6 6"/>',
    menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
    x:'<path d="m6 6 12 12M18 6 6 18"/>',
    check:'<path d="m5 12 5 5 9-10"/>',
    alert:'<path d="M12 4 2.500 20h19zM12 10v5M12 17.500h.01"/>',
    cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    hanger:'<path d="M12 4a2 2 0 0 1 2 2c0 1-1 1.600-2 2v1.500l8 5.200a1.400 1.400 0 0 1-.8 2.600H4.800a1.400 1.400 0 0 1-.8-2.600l8-5.200V8"/>',
    eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    camera:'<path d="M4 8h3l2-3h6l2 3h3v12H4z"/><circle cx="12" cy="13" r="3.500"/>',
    phone:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    flag:'<path d="M5 21V4h11l-1.500 4 1.500 4H5"/>'
  };
  function ic(n, s, w) { return '<svg width="' + (s||18) + '" height="' + (s||18) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (w||1.8) + '" stroke-linecap="round" stroke-linejoin="round">' + (P[n]||'') + '</svg>'; }
  function pill(k) { var s = D.status[k] || [k,'mut']; return '<span class="pill pill-' + s[1] + '"><i></i>' + s[0] + '</span>'; }
  function av(n, g) { return '<span class="av' + (g?' g':'') + '">' + String(n).trim().charAt(0) + '</span>'; }
  function fmt(n) { return Number(n).toLocaleString('en-US'); }
  var tints = ['#1E3B30','#896B42','#A3B5A8','#B79B6E','#5E7F6C','#C7B28A'];

  /* ---------- navigation model ---------- */
  var NAV = {
    super_admin: [
      ['', [['home','الرئيسية','home']]],
      ['العمليات', [['donations','التبرعات','gift'],['inventory','المخزون','box'],['scan','مسح القطعة','camera']]],
      ['المجتمع', [['donors','المتبرعين','users'],['families','الأسر','heart'],['ratings','التقييمات','star']]],
      ['الإدارة', [['analytics','تحليل المراكز','chart'],['staff','الموظفون','id'],['centers','المراكز','pin'],['reports','التقارير','doc'],['supervisors','المشرفون','shield']]]
    ],
    admin: [
      ['', [['home','الرئيسية','home']]],
      ['العمليات', [['needs','طلبات الاحتياجات','list'],['shipments','الشحنات','truck'],['donations','التبرعات','gift'],['inventory','المخزون','box'],['scan','مسح القطعة','camera']]],
      ['المجتمع', [['donors','المتبرعين','users'],['beneficiaries','المستفيدين','heart']]],
      ['التحليلات', [['analytics','تحليل مركزك','chart']]]
    ],
    center_head: [
      ['', [['home','الرئيسية','home']]],
      ['العمليات', [['needs','طلبات الاحتياجات','list'],['shipments','الشحنات','truck'],['donations','التبرعات','gift'],['inventory','المخزون','box'],['scan','مسح القطعة','camera']]],
      ['المجتمع', [['donors','المتبرعين','users'],['beneficiaries','المستفيدين','heart']]],
      ['التحليلات', [['analytics','تحليل مركزك','chart'],['reports','التقارير','doc']]]
    ],
    supervisor: [
      ['', [['home','الرئيسية','home']]],
      ['العمليات', [['needs','طلبات الاحتياجات','list'],['shipments','الشحنات','truck'],['donations','التبرعات','gift'],['inventory','المخزون','box'],['scan','مسح القطعة','camera']]],
      ['المجتمع', [['donors','المتبرعين','users'],['beneficiaries','المستفيدين','heart']]],
      ['التحليلات', [['analytics','تحليل مركزك','chart']]]
    ]
  };
  var TITLES = {
    home:'الرئيسية',donations:'التبرعات',donation:'تفاصيل التبرع',inventory:'المخزون',families:'الأسر',family:'ملف الأسرة',
    staff:'الموظفون',centers:'المراكز',supervisors:'المشرفون',ratings:'التقييمات',reports:'التقارير',
    needs:'طلبات الاحتياجات',scan:'مسح القطعة',shipments:'الشحنات','new-shipment':'شحنة جديدة',donors:'المتبرعين',beneficiaries:'المستفيدين',settings:'الإعدادات',analytics:'تحليل المراكز',center:'تفاصيل المركز'
  };
  var PARENT = { donation:'donations', family:'families', 'new-shipment':'shipments', center:'centers' };

  function head(title, sub, actions) {
    var parent = PARENT[state.screen];
    return '<div class="page-head"><div><div class="crumb">' + (parent ? '<b>' + TITLES[parent] + '</b>' + ic('chev',11) : '') + '<span>' + TITLES[state.screen] + '</span></div>' +
      '<h1 class="page-title">' + title + '</h1>' + (sub ? '<div class="page-sub">' + sub + '</div>' : '') + '</div>' +
      '<div class="head-actions">' + (actions||'') + '</div></div>';
  }
  function btn(t, k, i, extra) { return '<button class="btn btn-' + k + '" ' + (extra||'') + '>' + (i?ic(i,15):'') + t + '</button>'; }
  function tabs(list, on) { return '<div class="tabs">' + list.map(function (t,i) { return '<button class="tab' + (i===(on||0)?' active':'') + '">' + t + '</button>'; }).join('') + '</div>'; }
  function pager(n, total) { return '<div class="pager"><button>›</button><button class="active">1</button><button>2</button><button>3</button><button>‹</button><span class="count">عرض ' + n + ' من ' + total + '</span></div>'; }
  function table(heads, rows) {
    return '<div class="tbl-wrap"><table class="tbl"><thead><tr>' + heads.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  }
  function kpis(items) {
    return '<div class="kpis">' + items.map(function (k) {
      return '<div class="kpi"><div class="top"><span class="ic">' + ic(k[3]||'gift',14) + '</span>' + k[0] + '</div><div class="v num">' + k[1] + '</div><div class="d ' + (k[4]||'') + '">' + k[2] + '</div></div>';
    }).join('') + '</div>';
  }
  function card(title, body, sub, end) {
    return '<section class="card"><div class="card-head"><h3>' + title + '</h3>' + (sub?'<span class="sub">' + sub + '</span>':'') + (end?'<div class="end">' + end + '</div>':'') + '</div><div class="card-pad" style="padding-top:2px">' + body + '</div></section>';
  }
  /* ===================== LIVE DATA LAYER (Supabase) ===================== */
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function withTimeout(pr, ms) {
    return Promise.race([pr, new Promise(function (r) { setTimeout(function () { r({ __timeout: true }); }, ms); })]);
  }
  var SC = {
    'قيد المراجعة': 'mut', 'تم الاستلام': 'info', 'في المخزون': 'ok', 'محجوزة': 'gold', 'تم التسليم': 'ok', 'مرفوض': 'red', 'مرفوضة': 'red',
    'موثّقة': 'ok', 'قيد التحقق': 'warn', 'مفتوح': 'warn', 'تمت التلبية': 'ok', 'مسودة': 'mut', 'جاهزة للشحن': 'warn', 'في الطريق': 'info',
    'نشط': 'ok', 'موقوف': 'mut'
  };
  function pill(k) { return '<span class="pill pill-' + (SC[k] || 'mut') + '"><i></i>' + esc(k || '—') + '</span>'; }
  var sb = null;
  var ROLE_AR = { super_admin: 'مشرف عام', supervisor: 'مشرف', admin: 'مسؤول مخزن', center_head: 'كبير مركز', warehouse_admin: 'مسؤول مخزن', employee: 'موظف', donor: 'متبرع', beneficiary: 'مستفيد' };
  var DAYS_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

  function isMissing(e) { return e && (e.code === 'PGRST205' || e.code === '42P01' || /schema cache|does not exist|Could not find/i.test(e.message || '')); }
  async function sel(table, o) {
    o = o || {};
    var q = sb.from(table).select(o.cols || '*');
    (o.eq || []).forEach(function (f) { q = q.eq(f[0], f[1]); });
    if (o.in) q = q.in(o.in[0], o.in[1]);
    if (o.order) q = q.order(o.order, { ascending: !!o.asc });
    if (o.limit) q = q.limit(o.limit);
    var r = await withTimeout(q, 10000);
    if (!r || r.__timeout) throw new Error('انتهت مهلة الاتصال بقاعدة البيانات');
    if (r.error) { if (isMissing(r.error)) { state.missing = true; return []; } throw new Error(r.error.message); }
    return r.data || [];
  }
  async function safeSel(table, o) { try { return await sel(table, o); } catch (e) { return []; } }
  async function one(table, id) {
    var r = await withTimeout(sb.from(table).select('*').eq('id', id).maybeSingle(), 10000);
    if (!r || r.__timeout) throw new Error('انتهت مهلة الاتصال بقاعدة البيانات');
    if (r.error) { if (isMissing(r.error)) { state.missing = true; return null; } throw new Error(r.error.message); }
    return r.data || null;
  }
  async function mut(builder) {
    var r = await withTimeout(builder, 12000);
    if (!r || r.__timeout) throw new Error('انتهت مهلة الاتصال');
    if (r.error) throw new Error(r.error.message);
    return r.data;
  }
  function toast(m) { if (window.showKiswahToast) window.showKiswahToast(m); }
  function fmt(n) { return Number(n || 0).toLocaleString('en-US'); }
  function day(v) { if (!v) return '—'; var d = new Date(v); return isNaN(d) ? esc(v) : d.getDate() + ' ' + DAYS_AR[d.getMonth()] + ' ' + d.getFullYear(); }
  var PLACEHOLDER_NAME = /^\s*بانتظار/;
  var AUTO_NAME = /^[A-Za-z0-9._-]+_[0-9a-f]{4}$/;
  function realName(p) { var n = ((p && (p.full_name || p.name)) || '').trim(); if (!n || PLACEHOLDER_NAME.test(n) || AUTO_NAME.test(n)) return ''; return n; }
  function pname(p) { return realName(p); }
  function plabel(p) { return realName(p) || ((p && p.email) ? p.email : ''); }

  var dcat = function (d) { return d.confirmed_category || d.suggested_category || 'غير محدد'; };
  var dpieces = function (d) { return Number(d.actual_pieces_count || d.pieces_count || 0); };
  var dcode = function (d) { return 'KS-' + String(d.id).slice(0, 4).toUpperCase(); };
  function profMap(list) { var m = {}; list.forEach(function (p) { m[p.id] = p; }); return m; }
  function dname(d, pm) { return d.donor_name || pname(pm[d.donor_id] || pm[d.user_id]) || 'متبرع'; }
  function by(list, f) { var m = {}; list.forEach(function (x) { var k = f(x); m[k] = (m[k] || 0) + 1; }); return m; }

  function empty(msg, sub) {
    return '<div class="empty-state"><div style="color:var(--gold);margin-bottom:10px">' + ic('box', 30, 1.4) + '</div><div class="strong" style="font-size:14px">' + msg + '</div>' + (sub ? '<div class="page-sub" style="margin-top:4px">' + sub + '</div>' : '') + '</div>';
  }
  function missingNote() {
    return '<div class="warn-box" style="margin:0 0 14px;background:var(--warn-bg);border-color:#EBDFCB;color:#7A5A22">' + ic('alert', 14) + '<span>بعض جداول قاعدة البيانات لم تُنشأ بعد. شغّل ملف kiswah_schema.sql في Supabase SQL Editor ثم أعد تحميل الصفحة.</span></div>';
  }
  function table(heads, rows, hrefs) {
    return '<div class="tbl-wrap"><table class="tbl"><thead><tr>' + heads.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r, i) { return '<tr' + (hrefs && hrefs[i] ? ' data-href="' + esc(hrefs[i]) + '" style="cursor:pointer"' : '') + '>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  }
  function pager(n, total) { return '<div class="pager"><span class="count">عرض ' + fmt(n) + ' من ' + fmt(total) + '</span></div>'; }
  function tabsF(list, on, key) {
    return '<div class="tabs">' + list.map(function (t) { return '<button class="tab' + (t === on ? ' active' : '') + '" data-act="filter" data-key="' + key + '" data-val="' + esc(t) + '">' + esc(t) + '</button>'; }).join('') + '</div>';
  }

  function donut(parts, size, centerV, centerL) {
    var r = 46, c = 2 * Math.PI * r, off = 0, total = parts.reduce(function (a, b) { return a + b.c; }, 0) || 1;
    var segs = parts.map(function (p) {
      var len = c * p.c / total, s = '<circle cx="60" cy="60" r="' + r + '" fill="none" stroke="' + p.v + '" stroke-width="14" stroke-dasharray="' + Math.max(len - 2, 0) + ' ' + (c - len + 2) + '" stroke-dashoffset="' + (-off) + '" transform="rotate(-90 60 60)"/>';
      off += len; return s;
    }).join('');
    return '<div class="donut-wrap"><svg width="' + (size || 150) + '" height="' + (size || 150) + '" viewBox="0 0 120 120"><circle cx="60" cy="60" r="46" fill="none" stroke="#F0EDE6" stroke-width="14"/>' + segs + '</svg><div class="donut-center"><div class="v num">' + fmt(centerV) + '</div><div class="l">' + (centerL || '') + '</div></div></div>';
  }
  function legend(parts) {
    var total = parts.reduce(function (a, b) { return a + b.c; }, 0) || 1;
    return '<div class="legend">' + parts.map(function (c) { return '<div class="row"><span class="sw" style="background:' + c.v + '"></span>' + esc(c.n) + '<span class="pc num">' + Math.round(c.c * 100 / total) + '%</span></div>'; }).join('') + '</div>';
  }
  var PAL = ['#1E3B30', '#896B42', '#A3B5A8', '#D9C7A5'];
  function catParts(donations) {
    var m = {}; donations.forEach(function (d) { var k = dcat(d); m[k] = (m[k] || 0) + (dpieces(d) || 1); });
    var arr = Object.keys(m).map(function (k) { return { n: k, c: m[k] }; }).sort(function (a, b) { return b.c - a.c; });
    var top = arr.slice(0, 3), rest = arr.slice(3).reduce(function (a, b) { return a + b.c; }, 0);
    if (rest) top.push({ n: 'أخرى', c: rest });
    return top.map(function (p, i) { p.v = PAL[i]; return p; });
  }
  function monthBars(donations) {
    var now = new Date(), keys = [], i;
    for (i = 11; i >= 0; i--) { var d = new Date(now.getFullYear(), now.getMonth() - i, 1); keys.push({ y: d.getFullYear(), m: d.getMonth(), a: 0, b: 0 }); }
    donations.forEach(function (x) {
      var d = new Date(x.created_at); keys.forEach(function (k) { if (k.y === d.getFullYear() && k.m === d.getMonth()) { k.a++; if (x.status === 'تم التسليم') k.b++; } });
    });
    var max = Math.max.apply(null, keys.map(function (k) { return k.a; }).concat([1]));
    return '<div class="bars">' + keys.map(function (k) { return '<div class="bar-g"><span style="height:' + Math.max(k.a * 100 / max, k.a ? 4 : 0) + '%;background:#1E3B30"></span><span style="height:' + Math.max(k.b * 100 / max, k.b ? 4 : 0) + '%;background:#A3B5A8"></span></div>'; }).join('') +
      '</div><div class="bar-x">' + keys.map(function (k) { return '<span>' + DAYS_AR[k.m].slice(0, 3) + '</span>'; }).join('') + '</div>';
  }

  function donationRows(list, pm) {
    return list.map(function (d) {
      var nm = dname(d, pm);
      return ['<div class="cell-main">' + av(nm) + '<div><div class="t">' + esc(nm) + '</div><div class="s num">' + dcode(d) + '</div></div></div>', esc(d.pickup_mode || '—'), '<span class="num">' + fmt(dpieces(d)) + '</span> ' + arLabel(dpieces(d), 'pieces'), esc(dcat(d)), pill(d.status), '<span class="muted tiny">' + day(d.created_at) + '</span>'];
    });
  }
  var DH = ['المتبرع', 'طريقة التسليم', 'الكمية', 'الفئة', 'الحالة', 'التاريخ'];
  // A donation is "reviewing" before a decision, "rejected" if refused, and "arrived"
  // for every post-decision state. Anything that is neither is counted as arrived so the
  // three groups always add up to the total shown on the center card.
  var ARRIVED = ['تم الاستلام', 'في المخزون', 'محجوزة', 'تم التسليم'];
  function donGroups(list) {
    var g = { review: [], arrived: [], rejected: [], all: list || [] };
    (list || []).forEach(function (d) {
      if (d.status === 'قيد المراجعة') g.review.push(d);
      else if (d.status === 'مرفوض' || d.status === 'مرفوضة') g.rejected.push(d);
      else g.arrived.push(d);
    });
    return g;
  }

  /* ---------- shell ---------- */
  function shell() {
    var sa = allCenters();
    var active = PARENT[state.screen] || state.screen;
    var nav = NAV[state.role].map(function (g) {
      return (g[0] ? '<div class="nav-label">' + g[0] + '</div>' : '') + g[1].map(function (i) {
        return '<button class="nav-item' + (active === i[0] ? ' active' : '') + '" data-go="' + i[0] + '">' + ic(i[2]) + '<span>' + i[1] + '</span></button>';
      }).join('');
    }).join('');
    document.getElementById('sidebar').innerHTML =
      '<div class="brand"><span class="mark">' + ic('hanger', 20, 1.7) + '</span><span class="name">Sotra</span></div>' +
      '<div class="role-pill"><i></i>' + esc(ROLE_AR[state.role] || 'مشرف') + '</div>' +
      '<nav class="nav">' + nav + '</nav>' +
      '<div class="foot"><button class="nav-item" data-go="settings">' + ic('gear') + '<span>الإعدادات</span></button>' +
      '<button class="nav-item" id="logout">' + ic('out') + '<span>تسجيل الخروج</span></button>' +
      '<div class="user-card"><span class="av">' + esc((state.hasName ? state.name : (state.email || '؟')).charAt(0)) + '</span><div><div class="nm">' + esc(state.hasName ? state.name : (state.email || 'بدون اسم')) + '</div><div class="sb">' + esc(sa ? 'كل المراكز' : (state.centerName || (state.role === 'center_head' ? 'بدون مركز' : 'مركز واحد'))) + '</div></div></div></div>';
    var now = new Date();
    document.getElementById('topbar').innerHTML =
      '<button class="tb-icon menu-btn" id="menu-btn" aria-label="القائمة">' + ic('menu', 18) + '</button><div class="tb-spacer"></div>' +
      '<span class="tb-pill">' + ic('cal', 14) + DAYS_AR[now.getMonth()] + ' ' + now.getFullYear() + '</span>' +
      '<button class="tb-icon" id="bell-btn" aria-label="الإشعارات" style="position:relative">' + ic('bell', 16) + (state.unread ? '<span class="dot"></span>' : '') + '</button><div id="notif-panel"></div>';
  }

  /* ---------- modal ---------- */
  function fld(id, label, type, ph, val) { return '<div class="field"><label for="' + id + '">' + label + '</label><input class="input" id="' + id + '" type="' + (type || 'text') + '" placeholder="' + esc(ph || '') + '" value="' + esc(val == null ? '' : val) + '"' + (type === 'email' || type === 'tel' ? ' dir="ltr"' : '') + '></div>'; }
  function sfld(id, label, opts, val) { return '<div class="field"><label for="' + id + '">' + label + '</label><select class="input" id="' + id + '">' + opts.map(function (o) { var v = Array.isArray(o) ? o[0] : o, l = Array.isArray(o) ? o[1] : o; return '<option value="' + esc(v) + '"' + (String(v) === String(val) ? ' selected' : '') + '>' + esc(l) + '</option>'; }).join('') + '</select></div>'; }
  function openModal(title, bodyHtml, label, onSubmit) {
    document.getElementById('modal-root').innerHTML = '<div class="overlay" id="ov"><div class="modal"><div class="mh"><h3>' + title + '</h3><button class="x" id="mx">' + ic('x', 14) + '</button></div><div class="mb">' + bodyHtml + '</div><div class="mf"><button class="btn btn-primary" id="msave">' + label + '</button><button class="btn btn-ghost" id="mx2">إلغاء</button></div></div></div>';
    var close = function () { document.getElementById('modal-root').innerHTML = ''; };
    document.getElementById('mx').onclick = close; document.getElementById('mx2').onclick = close;
    document.getElementById('ov').onclick = function (e) { if (e.target.id === 'ov') close(); };
    document.getElementById('msave').onclick = async function () {
      var b = this; b.disabled = true; b.textContent = 'جاري الحفظ...';
      try { await onSubmit(); close(); await render(); } catch (e) { b.disabled = false; b.textContent = label; toast('تعذر الحفظ: ' + e.message); }
    };
  }
  var V = function (id) { var e = document.getElementById(id); return e ? e.value.trim() : ''; };
  async function centerOpts(withNone) { var c = await safeSel('centers', { order: 'name', asc: true }); return [['', withNone || 'بدون مركز']].concat(c.map(function (x) { return [x.id, x.name]; })); }

  /* ---------- csv ---------- */
  function csv(name, heads, rows) {
    var line = function (a) { return a.map(function (v) { v = v == null ? '' : String(v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(','); };
    var blob = new Blob(['\ufeff' + [line(heads)].concat(rows.map(line)).join('\n')], { type: 'text/csv;charset=utf-8' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name + '.csv'; document.body.appendChild(a); a.click(); a.remove();
  }

  function ageFromBirth(d) { if (!d) return null; var b = new Date(d), n = new Date(); var a = n.getFullYear() - b.getFullYear(); var m = n.getMonth() - b.getMonth(); if (m < 0 || (m === 0 && n.getDate() < b.getDate())) a--; return a >= 0 ? a : null; }
  function ageLabel(k) { var a = k.birth_date ? ageFromBirth(k.birth_date) : (k.age_years == null ? null : Number(k.age_years)); if (a == null) return 'العمر غير مسجل'; return a + ' سنة' + (k.birth_date ? ' · ' + day(k.birth_date) : ''); }

  var PLURAL = {
    kids: { one: 'طفل واحد', two: 'طفلان', few: 'أطفال', many: 'طفلاً', labels: ['طفل', 'طفلان', 'أطفال', 'طفلاً'] },
    members: { one: 'فرد واحد', two: 'فردان', few: 'أفراد', many: 'فرداً', labels: ['فرد', 'فردان', 'أفراد', 'فرداً'] },
    pieces: { one: 'قطعة واحدة', two: 'قطعتان', few: 'قطع', many: 'قطعة', labels: ['قطعة', 'قطعتان', 'قطع', 'قطعة'] },
    donations: { one: 'تبرع واحد', two: 'تبرعان', few: 'تبرعات', many: 'تبرعاً', labels: ['تبرع', 'تبرعان', 'تبرعات', 'تبرعاً'] }
  };
  function pluralSlot(n) { n = Math.abs(Number(n) || 0); if (n === 1) return 0; if (n === 2) return 1; if (n >= 3 && n <= 10) return 2; return 3; }
  function arCount(n, kind) {
    n = Number(n) || 0; var f = PLURAL[kind]; if (!f) return fmt(n);
    if (n === 0) return 'لا يوجد ' + f.few;
    if (n === 1) return f.one;
    if (n === 2) return f.two;
    return fmt(n) + ' ' + (n <= 10 ? f.few : f.many);
  }
  function arLabel(n, kind) { var f = PLURAL[kind]; if (!f) return ''; return Number(n) === 0 ? f.few : f.labels[pluralSlot(n)]; }
  function arVerb(n, one, many) { return Number(n) === 1 ? one : many; }
  function allCenters() { return state.role === 'super_admin'; }

  /* ===================== SCREENS ===================== */
  var S = {};
  var LOW = 20;

  S.home = async function () {
    var sa = state.role === 'super_admin';
    var all = allCenters();
    var noCenter = state.role === 'center_head' && !state.center;
    var r = await Promise.all([sel('donations', { order: 'created_at', limit: 1000 }), sel('families'), sel('centers'), sel('ratings'), sel('inventory'), sel('needs_requests'), sel('profiles')]);
    var don = r[0], fam = r[1], cen = r[2], rat = r[3], inv = r[4], needs = r[5], pm = profMap(r[6]);
    var pieces = don.reduce(function (a, d) { return a + dpieces(d); }, 0);
    var delivered = don.filter(function (d) { return d.status === 'تم التسليم'; }).reduce(function (a, d) { return a + dpieces(d); }, 0);
    var famOk = fam.filter(function (f) { return f.status === 'موثّقة'; }).length;
    var cenOk = cen.filter(function (c) { return c.active !== false; }).length;
    var scopeLine = noCenter ? 'لم يتم ربط حسابك بمركز بعد — تواصل مع المشرف العام' : (all ? 'ملخص كل المراكز' : ((state.role === 'supervisor' || state.role === 'center_head') ? 'ملخص المركز' : 'ملخص المخزن'));
    var greet = '<div class="page-head"><div><div class="page-title">' + (state.hasName ? 'صباح الخير، ' + esc(state.name.split(' ')[0]) : 'صباح الخير') + '</div><div class="page-sub">' + scopeLine + '</div></div><div class="head-actions">' +
      (all ? btn('تصدير التقرير', 'ghost', 'down', 'data-go="reports"') : btn('شحنة جديدة', 'primary', 'plus', 'data-go="new-shipment"')) + '</div></div>';
    var hero = '<div class="hero"><div class="hero-top"><div><h2>أثر يكبر مع كل دائرة</h2><p>إجمالي أثر Sotra</p></div></div><div class="hero-stats">' +
      [[fmt(pieces), 'قطعة تم التبرع بها'], [fmt(delivered), 'قطعة وصلت لأسر'], [fmt(famOk), 'أسرة موثّقة'], [fmt(cenOk), 'مراكز نشطة']].map(function (x) { return '<div class="hero-stat"><div class="v num">' + x[0] + '</div><div class="l">' + x[1] + '</div></div>'; }).join('') + '</div></div>';
    var stages = [['قيد المراجعة', 'قيد المراجعة'], ['تم الاستلام', 'استلام في المركز'], ['في المخزون', 'في المخزون'], ['محجوزة', 'محجوزة لأسرة'], ['تم التسليم', 'تم التسليم']];
    var cnt = by(don, function (d) { return d.status; });
    var journey = card('رحلة القطعة الآن', '<div class="pipe pipe-j" style="margin:0">' + stages.map(function (s) { return '<div class="st" style="background:#F7F5F1;border-color:#EFEBE2"><div class="v num">' + fmt(cnt[s[0]] || 0) + '</div><div class="l" style="color:var(--muted)">' + s[1] + '</div></div>'; }).join('') + '</div>');
    var parts = catParts(don);
    var catBody = parts.length ? '<div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap;justify-content:center">' + donut(parts, 150, pieces, 'قطعة') + legend(parts) + '</div>' : empty('لا توجد تبرعات بعد');
    var row2 = '<div class="split" style="margin-top:14px">' + card('حسب الفئة', catBody, 'كل التبرعات') +
      card('التبرعات على مدار 12 شهر', monthBars(don), '', '<span class="tiny muted">● تبرعات &nbsp; <span style="color:#A3B5A8">●</span> تسليمات</span>') + '</div>';
    var al = [];
    var low = inv.filter(function (x) { return Number(x.quantity) < Number(x.min_quantity || LOW); });
    if (low.length) al.push(['box', 'مخزون منخفض: ' + esc((low[0].subcategory || low[0].category) + ' ' + (low[0].age_group || '')), 'متبقي ' + arCount(low[0].quantity, 'pieces') + (low.length > 1 ? ' و' + (low.length - 1) + ' أصناف أخرى' : ''), '', 'inventory']);
    var pf = fam.filter(function (f) { return f.status === 'قيد التحقق'; }).length;
    if (pf && sa) al.push(['clock', pf + ' أسر في انتظار التوثيق', 'تحتاج مراجعة', 'warn', 'families']);
    var pd = don.filter(function (d) { return d.status === 'قيد المراجعة'; }).length;
    if (pd) al.push(['gift', pd + ' تبرعات قيد المراجعة', 'تحتاج قراراً', 'warn', 'donations']);
    var lr = rat.filter(function (x) { return Number(x.stars) <= 2; }).length;
    if (lr && sa) al.push(['star', lr + ' تقييمات منخفضة', 'تحتاج متابعة', 'info', 'ratings']);
    var on = needs.filter(function (n) { return n.status === 'مفتوح'; }).length;
    if (on && !sa) al.push(['list', on + ' طلبات احتياج مفتوحة', 'تحتاج شحنة', 'warn', 'needs']);
    var alerts = '<div class="alert-card"><h3>' + ic('alert', 16) + 'تحتاج انتباهك</h3>' + (al.length ? al.map(function (a) { return '<div class="alert-item ' + a[3] + '" data-go="' + a[4] + '" style="cursor:pointer"><span class="ic">' + ic(a[0], 13) + '</span><div><div class="t">' + a[1] + '</div><div class="s">' + a[2] + '</div></div><span class="go">' + ic('chev', 14) + '</span></div>'; }).join('') : '<div class="page-sub" style="margin-top:8px">لا توجد تنبيهات الآن.</div>') + '</div>';
    var latest = card('أحدث التبرعات', don.length ? table(DH, donationRows(don.slice(0, 5), pm), don.slice(0, 5).map(function (d) { return '#/donation/' + d.id; })) : empty('لا توجد تبرعات بعد'), '', btn('عرض الكل', 'ghost', '', 'data-go="donations"'));
    return greet + hero + journey + row2 + '<div class="split split-wide" style="margin-top:14px">' + latest + '<div>' + alerts + '</div></div>';
  };

  S.donations = async function () {
    var r = await Promise.all([sel('donations', { order: 'created_at', limit: 1000 }), sel('profiles')]);
    var don = r[0], pm = profMap(r[1]);
    var tabs = ['الكل', 'قيد المراجعة', 'في المخزون', 'محجوزة', 'تم التسليم', 'مرفوض'];
    var f = state.f.donations || 'الكل';
    var list = f === 'الكل' ? don : don.filter(function (d) { return d.status === f; });
    var c = by(don, function (d) { return d.status; });
    return head('التبرعات', 'كل التبرعات الواردة وحالة كل قطعة', btn('تصدير', 'ghost', 'down', 'data-act="export" data-what="donations"')) +
      kpis([['كل التبرعات', fmt(don.length), '', 'gift'], ['قيد المراجعة', fmt(c['قيد المراجعة'] || 0), 'تحتاج قراراً', 'clock'], ['في المخزون', fmt(c['في المخزون'] || 0), 'جاهزة', 'box'], ['تم التسليم', fmt(c['تم التسليم'] || 0), 'وصلت لأسر', 'truck']]) +
      card('كل التبرعات', '<div style="margin-bottom:12px">' + tabsF(tabs, f, 'donations') + '</div>' + (list.length ? table(DH, donationRows(list, pm), list.map(function (d) { return '#/donation/' + d.id; })) + pager(list.length, don.length) : empty('لا توجد تبرعات في هذه الحالة')));
  };

  var STEPS = ['قيد المراجعة', 'تم الاستلام', 'في المخزون', 'محجوزة', 'تم التسليم'];
  var NEXT = { 'قيد المراجعة': 'في المخزون', 'تم الاستلام': 'في المخزون', 'في المخزون': 'محجوزة', 'محجوزة': 'تم التسليم' };
  S.donation = async function () {
    var d = await one('donations', state.arg);
    if (!d) return head('تفاصيل التبرع', '', '') + empty('لم يتم العثور على التبرع');
    var r = await Promise.all([safeSel('donation_items', { eq: [['donation_id', d.id]] }), safeSel('donation_photos', { eq: [['donation_id', d.id]] }), d.donor_id || d.user_id ? one('profiles', d.donor_id || d.user_id).catch(function () { return null; }) : null]);
    var items = r[0], photos = r[1], donor = r[2] || {};
    var idx = STEPS.indexOf(d.status), rej = d.status === 'مرفوض' || d.status === 'مرفوضة';
    var tl = '<div class="timeline">' + STEPS.map(function (s, i) {
      var cls = rej ? '' : (i < idx ? 'done' : (i === idx ? 'now' : ''));
      var when = i === 0 ? day(d.created_at) : (i === idx && d.verified_at ? day(d.verified_at) : '');
      return '<div class="tl-item ' + cls + '"><span class="tl-dot">' + (cls === 'done' ? ic('check', 11, 2.4) : '') + '</span><div><div class="tl-t">' + s + '</div><div class="tl-s">' + when + '</div></div></div>';
    }).join('') + (rej ? '<div class="tl-item now"><span class="tl-dot" style="background:var(--red)"></span><div><div class="tl-t">مرفوض</div></div></div>' : '') + '</div>';
    var itemsHtml = items.length ? '<div class="items-grid">' + items.map(function (it, i) { return '<div class="item-tile"><div class="ph" style="background:' + tints[i % 6] + '">' + ic('hanger', 26, 1.5) + '</div><div class="b"><span class="nm">' + esc(it.item_name || it.name || it.category || it.type || 'قطعة') + '</span><span class="q num">× ' + esc(it.quantity || it.qty || 1) + '</span></div></div>'; }).join('') + '</div>' : '<div class="page-sub">' + fmt(dpieces(d)) + ' قطعة · ' + esc(dcat(d)) + '</div>';
    var pics = photos.map(function (p) { return p.photo_url || p.url || p.image_url; }).concat([d.image_url]).filter(function (u) { return u && /^https?:/.test(u); });
    var picHtml = pics.length ? card('الصور', '<div class="items-grid">' + pics.map(function (u) { return '<img src="' + esc(u) + '" alt="" style="width:100%;height:110px;object-fit:cover;border-radius:12px">'; }).join('') + '</div>') : '';
    var nm = d.donor_name || pname(donor) || 'متبرع';
    var info = '<section class="card profile-card"><div class="profile-top"><span class="av">' + esc(nm.charAt(0)) + '</span><div><div class="strong">' + esc(nm) + '</div><div class="tiny muted">' + esc(donor.email || '') + '</div></div></div>' +
      '<div class="info-list"><div class="row"><span class="k">الهاتف</span><span class="v num" dir="ltr">' + esc(d.phone || donor.phone || '—') + '</span></div><div class="row"><span class="k">العنوان</span><span class="v">' + esc(d.address || '—') + '</span></div><div class="row"><span class="k">التسليم</span><span class="v">' + esc(d.pickup_mode || '—') + '</span></div><div class="row"><span class="k">الموعد</span><span class="v">' + day(d.pickup_date) + '</span></div><div class="row"><span class="k">الحملة</span><span class="v">' + esc(d.campaign_name || '—') + '</span></div></div></section>';
    var notes = (d.condition_description || d.employee_notes) ? card('ملاحظات', '<div class="page-sub" style="color:var(--ink-2)">' + esc([d.condition_description, d.employee_notes].filter(Boolean).join(' · ')) + '</div>') : '';
    var acts = '';
    if (!rej && d.status !== 'تم التسليم') {
      acts = (d.status === 'قيد المراجعة' || d.status === 'تم الاستلام' ? btn('رفض', 'ghost', 'x', 'data-act="don-status" data-id="' + d.id + '" data-status="مرفوض"') : '') + btn(d.status === 'قيد المراجعة' || d.status === 'تم الاستلام' ? 'قبول وإضافة للمخزون' : 'نقل إلى: ' + NEXT[d.status], 'primary', 'check', 'data-act="don-status" data-id="' + d.id + '" data-status="' + (NEXT[d.status] || '') + '"');
    }
    return head('تبرع ' + dcode(d), esc(dcat(d)) + ' · ' + day(d.created_at), acts) +
      '<div class="detail-grid"><div class="side-col">' + info + '</div><div class="side-col">' + card('رحلة التبرع', tl) + card('القطع في التبرع', itemsHtml, fmt(dpieces(d)) + ' ' + arLabel(dpieces(d), 'pieces')) + picHtml + notes + '</div></div>';
  };

  var AGES = ['0-2', '3-5', '6-8', '9-12', '13-16'];
  S.inventory = async function () {
    var r = await Promise.all([sel('inventory', { order: 'updated_at' }), sel('centers')]);
    var inv = r[0], cm = {}; r[1].forEach(function (c) { cm[c.id] = c.name; });
    var total = inv.reduce(function (a, x) { return a + Number(x.quantity || 0); }, 0);
    var lowL = inv.filter(function (x) { return Number(x.quantity) < Number(x.min_quantity || LOW); });
    var cats = {}; inv.forEach(function (x) { cats[x.category || 'أخرى'] = (cats[x.category || 'أخرى'] || 0) + Number(x.quantity || 0); });
    var ck = Object.keys(cats).sort(function (a, b) { return cats[b] - cats[a]; }), mx = Math.max.apply(null, ck.map(function (k) { return cats[k]; }).concat([1]));
    var cc = ck.length ? '<div class="cats">' + ck.slice(0, 5).map(function (k, i) { return '<div class="cat"><div class="thumb" style="background:' + tints[i] + '">' + ic('hanger', 30, 1.4) + '<span class="cnt num">' + fmt(cats[k]) + '</span></div><div class="body"><div class="nm">' + esc(k) + '</div><div class="sub">متاح</div><div class="track"><i style="width:' + Math.round(cats[k] * 100 / mx) + '%"></i></div></div></div>'; }).join('') + '</div>' : empty('لا توجد أصناف في المخزون', 'أضف أول صنف من الزر أعلاه');
    var shades = ['#F4EFE5', '#E7DCC4', '#D3C09A', '#B79B6E', '#896B42'];
    var subs = {}; inv.forEach(function (x) { var s = x.subcategory || x.category || '—'; subs[s] = subs[s] || {}; subs[s][x.age_group] = (subs[s][x.age_group] || 0) + Number(x.quantity || 0); });
    var sk = Object.keys(subs), hmax = Math.max.apply(null, [1].concat(sk.map(function (s) { return Math.max.apply(null, AGES.map(function (a) { return subs[s][a] || 0; })); })));
    var heat = sk.length ? '<table class="hm"><thead><tr><th></th>' + AGES.map(function (a) { return '<th>' + a + ' سنة</th>'; }).join('') + '</tr></thead><tbody>' + sk.map(function (s) {
      return '<tr><td class="lab">' + esc(s) + '</td>' + AGES.map(function (a) { var v = subs[s][a] || 0, k = v ? Math.min(4, Math.floor(v * 5 / (hmax + 1))) : 0; return '<td class="num" style="background:' + shades[k] + ';color:' + (k >= 3 ? '#fff' : '#33403A') + '">' + fmt(v) + '</td>'; }).join('') + '</tr>';
    }).join('') + '</tbody></table>' : empty('لا توجد بيانات');
    var lowT = lowL.length ? table(['الصنف', 'المتاح', 'الحد الأدنى'], lowL.map(function (x) { return [esc((x.subcategory || x.category) + ' ' + (x.age_group || '')), '<span class="pill pill-' + (Number(x.quantity) < 10 ? 'red' : 'warn') + ' num">' + fmt(x.quantity) + '</span>', '<span class="num">' + fmt(x.min_quantity || LOW) + '</span>']; })) : '<div class="page-sub">كل الأصناف فوق الحد الأدنى.</div>';
    var all = inv.length ? table(['الصنف', 'الفئة', 'العمر', 'المركز', 'الكمية', ''], inv.map(function (x) { return [esc(x.subcategory || '—'), esc(x.category || '—'), esc(x.age_group || '—'), esc(cm[x.center_id] || '—'), '<b class="num">' + fmt(x.quantity) + '</b>', '<button class="btn btn-sm btn-ghost" data-act="inv-edit" data-id="' + x.id + '">تعديل</button>']; })) : empty('المخزون فارغ');
    return head('المخزون', 'الكميات المتاحة حسب الفئة والعمر', btn('تصدير', 'ghost', 'down', 'data-act="export" data-what="inventory"') + btn('إضافة / تعديل صنف', 'primary', 'plus', 'data-act="inv-add"')) +
      kpis([['إجمالي القطع', fmt(total), 'في كل المراكز', 'box'], ['عدد الأصناف', fmt(inv.length), '', 'list'], ['منخفضة المخزون', fmt(lowL.length), 'أصناف تحتاج توريد', 'alert', lowL.length ? 'dn' : ''], ['مراكز', fmt(r[1].length), '', 'pin']]) +
      card('الفئات', cc) + '<div style="height:14px"></div><div class="split">' + card('خريطة المخزون حسب العمر', heat, 'عدد القطع') + card('أصناف منخفضة', lowT) + '</div><div style="height:14px"></div>' + card('كل الأصناف', all);
  };

  S.families = async function () {
    var fam = await sel('families', { order: 'created_at' });
    var f = state.f.families || 'الكل';
    var list = f === 'الكل' ? fam : fam.filter(function (x) { return x.status === f; });
    var c = by(fam, function (x) { return x.status; });
    return head('الأسر', 'الأسر المسجلة وحالة التوثيق', btn('تصدير', 'ghost', 'down', 'data-act="export" data-what="families"') + btn('إضافة أسرة', 'primary', 'plus', 'data-act="fam-add"')) +
      kpis([['أسر مسجلة', fmt(fam.length), '', 'heart'], ['موثّقة', fmt(c['موثّقة'] || 0), '', 'shield'], ['قيد التحقق', fmt(c['قيد التحقق'] || 0), 'تحتاج مراجعة', 'clock'], ['أفراد', fmt(fam.reduce(function (a, x) { return a + Number(x.members_count || 0); }, 0)), 'إجمالي', 'users']]) +
      card('كل الأسر', '<div style="margin-bottom:12px">' + tabsF(['الكل', 'موثّقة', 'قيد التحقق', 'مرفوضة'], f, 'families') + '</div>' + (list.length ? table(['الأسرة', 'المنطقة', 'الأفراد', 'الدخل', 'الحالة', 'تاريخ التسجيل'], list.map(function (x) { return ['<div class="cell-main">' + av(x.head_name || 'أ') + '<div><div class="t">' + esc(x.head_name || 'أسرة') + '</div><div class="s num">' + esc(x.code || String(x.id).slice(0, 4).toUpperCase()) + '</div></div></div>', esc(x.area || '—'), '<span class="num">' + (x.members_count == null ? '—' : fmt(x.members_count)) + '</span>', '<span class="pill pill-' + (x.income_level === 'منخفض' ? 'red' : x.income_level === 'محدود' ? 'warn' : 'mut') + '"><i></i>' + esc(x.income_level || '—') + '</span>', pill(x.status), '<span class="muted tiny">' + day(x.created_at) + '</span>']; }), list.map(function (x) { return '#/family/' + x.id; })) + pager(list.length, fam.length) : empty('لا توجد أسر مسجلة', 'أضف أسرة من الزر أعلاه')));
  };

  var CHECKS = [['doc_id', 'صورة بطاقة الهوية'], ['doc_residence', 'إثبات السكن'], ['doc_birth', 'شهادات ميلاد الأطفال'], ['social_research', 'بحث اجتماعي'], ['field_visit', 'زيارة ميدانية']];
  S.family = async function () {
    var x = await one('families', state.arg);
    if (!x) return head('ملف الأسرة', '', '') + empty('لم يتم العثور على الأسرة');
    var kids = await safeSel('family_children', { eq: [['family_id', x.id]] });
    var done = CHECKS.filter(function (c) { return x[c[0]]; }).length;
    var kc = kids.length ? '<div class="kids">' + kids.map(function (k) {
      return '<div class="kid"><div class="hd">' + av(k.name || 'ط') + '<div><div class="t strong">' + esc(k.name) + '</div><div class="tiny muted">' + esc(ageLabel(k)) + '</div></div></div>' +
        '<div class="kv"><span>الجنس</span><b>' + esc(k.gender || '—') + '</b></div>' +
        '<div class="kv"><span>المقاس</span><b>' + esc(k.size_label || '—') + '</b></div>' +
        '<div class="kv"><span>شهادة الميلاد</span><b>' + (k.birth_certificate ? 'مسجلة' : 'غير مسجلة') + '</b></div>' +
        '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">' +
          '<button class="btn btn-sm btn-ghost" data-act="child-cert" data-id="' + k.id + '" data-val="' + (k.birth_certificate ? '0' : '1') + '">' + (k.birth_certificate ? 'إلغاء الشهادة' : 'تسجيل الشهادة') + '</button>' +
          '<button class="btn btn-sm btn-ghost" data-act="child-edit" data-id="' + k.id + '" data-family="' + x.id + '">تعديل</button>' +
          '<button class="btn btn-sm btn-ghost" data-act="child-del" data-id="' + k.id + '">حذف</button>' +
        '</div></div>';
    }).join('') + '</div>' : '<div class="page-sub">لا توجد بيانات أطفال مسجلة لهذه الأسرة.</div>';
    var cl = '<div class="checklist">' + CHECKS.map(function (c) { return '<div class="check' + (x[c[0]] ? ' done' : '') + '" data-act="fam-check" data-id="' + x.id + '" data-field="' + c[0] + '" data-val="' + (x[c[0]] ? '0' : '1') + '" style="cursor:pointer"><span class="bx">' + (x[c[0]] ? ic('check', 10, 3) : '') + '</span>' + c[1] + '</div>'; }).join('') + '</div>';
    var acts = x.status === 'موثّقة' ? '' : btn('رفض', 'ghost', 'x', 'data-act="fam-status" data-id="' + x.id + '" data-status="مرفوضة"') + btn('توثيق الأسرة', 'primary', 'shield', 'data-act="fam-status" data-id="' + x.id + '" data-status="موثّقة"');
    return head(esc(x.head_name || 'أسرة'), esc((x.code || '') + ' · ' + (x.area || '')), acts) +
      '<div class="detail-grid"><div class="side-col"><section class="card profile-card"><div class="profile-top"><span class="av">' + esc((x.head_name || 'أ').charAt(0)) + '</span><div><div class="strong">' + esc(x.head_name) + '</div><div class="tiny muted">ربّ/ة الأسرة</div></div></div>' +
      '<div class="profile-stats"><div><div class="v num">' + (x.members_count == null ? '—' : fmt(x.members_count)) + '</div><div class="l">' + arLabel(x.members_count, 'members') + '</div></div><div><div class="v num">' + kids.length + '</div><div class="l">' + arLabel(kids.length, 'kids') + '</div></div><div><div class="v num">' + done + '/5</div><div class="l">توثيق</div></div></div>' +
      '<div class="info-list"><div class="row"><span class="k">الهاتف</span><span class="v num" dir="ltr">' + esc(x.phone || '—') + '</span></div><div class="row"><span class="k">البريد</span><span class="v" dir="ltr">' + esc(x.email || '—') + '</span></div><div class="row"><span class="k">العنوان</span><span class="v">' + esc(x.address || x.area || '—') + '</span></div><div class="row"><span class="k">مستوى الدخل</span><span class="v">' + esc(x.income_level || '—') + '</span></div><div class="row"><span class="k">الحالة</span>' + pill(x.status) + '</div></div></section>' +
      '<div class="privacy-card"><h4>' + ic('shield', 14) + 'خصوصية الأسرة</h4><p>بيانات الأسرة لا تظهر للمتبرعين. تُستخدم فقط للتوثيق وتحديد المقاسات.</p></div></div>' +
      '<div class="side-col">' + card('الأطفال', kc, kids.length ? arCount(kids.length, 'kids') : 'لم تُسجل بيانات', btn('إضافة طفل', 'ghost', 'plus', 'data-act="child-add" data-family="' + x.id + '"')) + card('قائمة التوثيق', cl, done + ' من 5') + '</div></div>';
  };

  S.staff = async function () {
    var r = await Promise.all([sel('profiles'), sel('centers')]);
    var cm = {}; r[1].forEach(function (c) { cm[c.id] = c.name; });
    var st = r[0].filter(function (p) { return p.role === 'employee' || p.role === 'admin' || p.role === 'super_admin' || p.role === 'supervisor' || p.role === 'center_head'; });
    var f = state.f.staff || 'الكل', map = { 'مشرفون': ['supervisor'], 'مسؤولو مخازن': ['admin'], 'موظفون': ['employee'], 'كبار المراكز': ['center_head'] };
    var list = f === 'الكل' ? st : st.filter(function (p) { return map[f].indexOf(p.role) > -1; });
    return head('الموظفون', 'فريق المراكز والمخازن', btn('تصدير', 'ghost', 'down', 'data-act="export" data-what="staff"') + btn('إضافة موظف', 'primary', 'plus', 'data-act="role-add" data-title="إضافة موظف" data-role="employee"')) +
      kpis([['كل الفريق', fmt(st.length), '', 'id'], ['نشطون', fmt(st.filter(function (p) { return p.is_active !== false; }).length), '', 'check'], ['موظفون', fmt(st.filter(function (p) { return p.role === 'employee'; }).length), '', 'box'], ['مشرفون', fmt(st.filter(function (p) { return p.role === 'supervisor'; }).length), '', 'shield']]) +
      card('قائمة الفريق', '<div style="margin-bottom:12px">' + tabsF(['الكل', 'مشرفون', 'مسؤولو مخازن', 'موظفون', 'كبار المراكز'], f, 'staff') + '</div>' + (list.length ? table(['الاسم', 'الدور', 'المركز', 'الحالة', 'الهاتف', ''], list.map(function (p) { var nm = pname(p) || 'بدون اسم'; return ['<div class="cell-main">' + av(nm, 1) + '<div><div class="t">' + esc(nm) + '</div><div class="s" dir="ltr">' + esc(p.email || '') + '</div></div></div>', esc(ROLE_AR[p.role] || p.role), esc(cm[p.center_id] || '—'), pill(p.is_active === false ? 'موقوف' : 'نشط'), '<span class="num" dir="ltr">' + esc(p.phone || '—') + '</span>', state.role === 'super_admin' && p.id !== state.uid ? '<button class="btn btn-sm btn-ghost" data-act="toggle-active" data-id="' + p.id + '" data-val="' + (p.is_active === false ? '1' : '0') + '">' + (p.is_active === false ? 'تفعيل' : 'إيقاف') + '</button>' : ''];
      })) + pager(list.length, st.length) : empty('لا يوجد أعضاء فريق')));
  };

  S.centers = async function () {
    var r = await Promise.all([sel('centers', { order: 'created_at' }), sel('inventory'), sel('profiles'), safeSel('warehouses'), sel('donations', { order: 'created_at', limit: 1000 })]);
    var cen = r[0], inv = r[1], pr = r[2], wh = r[3], don = r[4];
    var cards = cen.length ? '<div class="centers">' + cen.map(function (c) {
      var q = inv.filter(function (x) { return x.center_id === c.id; }).reduce(function (a, x) { return a + Number(x.quantity || 0); }, 0);
      var staff = pr.filter(function (p) { return p.center_id === c.id; }).length;
      var w = wh.filter(function (x) { return x.center_id === c.id; })[0] || null;
      var mgr = w && w.manager_id ? plabel(pr.filter(function (p) { return p.id === w.manager_id; })[0]) : '';
      var sup = pr.filter(function (p) { return p.center_id === c.id && p.role === 'supervisor'; })[0];
      var cap = Number(c.capacity || 0), pc = cap ? Math.min(100, Math.round(q * 100 / cap)) : 0, k = pc > 85 ? 'red' : pc > 70 ? 'warn' : '';
      var cg = donGroups(don.filter(function (d) { return d.center_id === c.id; }));
      return '<div class="center" data-go="center/' + c.id + '" style="cursor:pointer"><div class="hd">' + av(c.name, 1) + '<span class="nm">' + esc(c.name) + '</span>' + (c.active === false ? '<span class="pill pill-mut">موقوف</span>' : (pc > 85 ? '<span class="pill pill-red">شبه ممتلئ</span>' : '<span class="pill pill-ok">متاح</span>')) + '</div>' +
        '<div class="st"><div><div class="v num">' + fmt(q) + '</div><div class="l">قطعة</div></div><div><div class="v num">' + staff + '</div><div class="l">موظفين</div></div><div><div class="v num">' + fmt(cap) + '</div><div class="l">السعة</div></div></div>' +
        '<div class="cap"><span>الإشغال</span><b class="num">' + pc + '%</b></div><div class="track"><i class="' + k + '" style="width:' + pc + '%"></i></div><div class="tiny muted" style="margin-top:9px">' + esc(c.area || c.address || '') + '</div>' +
        '<div class="info-list" style="margin-top:8px;border-top:1px solid var(--line);padding-top:8px">' +
          '<div class="row"><span class="k">المخزن</span><span class="v">' + esc(w ? w.name : '—') + '</span></div>' +
          '<div class="row"><span class="k">مسؤول المخزن</span><span class="v">' + esc(mgr || 'لم يُحدد') + '</span></div>' +
          '<div class="row"><span class="k">المشرف</span><span class="v">' + esc(plabel(sup) || 'لم يُحدد') + '</span></div>' +
        '</div>' +
        (state.role === 'super_admin' ? '<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:8px;flex-wrap:wrap">' +
          '<button class="btn btn-sm btn-ghost" data-act="mgr-set" data-center="' + c.id + '">' + (mgr ? 'تغيير مسؤول المخزن' : 'تعيين مسؤول المخزن') + '</button>' +
          (mgr ? '<button class="btn btn-sm btn-ghost" data-act="mgr-clear" data-center="' + c.id + '">إلغاء مسؤول المخزن</button>' : '') +
          '<button class="btn btn-sm btn-ghost" data-act="sup-set" data-center="' + c.id + '">' + (sup ? 'تغيير المشرف' : 'تعيين المشرف') + '</button>' +
          (sup ? '<button class="btn btn-sm btn-ghost" data-act="sup-clear" data-center="' + c.id + '">إلغاء المشرف</button>' : '') +
        '</div>' : '') +
        '<div class="st" style="border-top:1px solid var(--line);padding-top:10px;margin-top:2px">' +
          '<div><div class="v num">' + fmt(cg.review.length) + '</div><div class="l">قيد المراجعة</div></div>' +
          '<div><div class="v num">' + fmt(cg.arrived.length) + '</div><div class="l">وصل</div></div>' +
          '<div><div class="v num">' + fmt(cg.rejected.length) + '</div><div class="l">مرفوض</div></div>' +
        '</div></div>';
    }).join('') + '</div>' : empty('لا توجد مراكز', 'أضف أول مركز من الزر أعلاه');
    var none = don.filter(function (d) { return !d.center_id; });
    var note = none.length ? '<div style="margin-top:14px">' + card('تبرعات بدون مركز', '<div class="page-sub" style="margin:0">' + fmt(none.length) + ' تبرع لم يُربط بمركز بعد، ولا يظهر داخل أي مركز حتى يستلمه أحدهم.</div>', '', btn('عرضها', 'ghost', '', 'data-go="donations"')) + '</div>' : '';
    return head('المراكز', 'مراكز الاستلام والتوزيع', btn('إضافة مركز', 'primary', 'plus', 'data-act="center-add"')) +
      kpis([['مراكز', fmt(cen.length), '', 'pin'], ['نشطة', fmt(cen.filter(function (c) { return c.active !== false; }).length), '', 'check'], ['إجمالي القطع', fmt(inv.reduce(function (a, x) { return a + Number(x.quantity || 0); }, 0)), '', 'box'], ['السعة الكلية', fmt(cen.reduce(function (a, c) { return a + Number(c.capacity || 0); }, 0)), '', 'list']]) + cards + note;
  };

  S.center = async function () {
    var id = state.arg;
    var r = await Promise.all([sel('centers'), sel('donations', { order: 'created_at', limit: 1000 }), sel('profiles'), safeSel('warehouses')]);
    var cen = r[0], don = r[1], pr = r[2], wh = r[3];
    var c = cen.filter(function (x) { return x.id === id; })[0];
    if (!c) throw new Error('المركز غير موجود');
    var mine = don.filter(function (d) { return d.center_id === id; });
    var g = donGroups(mine);
    var pcs = mine.reduce(function (a, d) { return a + dpieces(d); }, 0);
    var w = wh.filter(function (x) { return x.center_id === c.id; })[0] || null;
    var mgr = w && w.manager_id ? plabel(pr.filter(function (p) { return p.id === w.manager_id; })[0]) : '';
    var sup = pr.filter(function (p) { return p.center_id === c.id && p.role === 'supervisor'; })[0];
    var f = state.f.center || 'الكل';
    var map = { 'الكل': g.all, 'قيد المراجعة': g.review, 'وصل': g.arrived, 'مرفوض': g.rejected };
    var list = map[f] || g.all;
    var sub = [c.area || c.address, w ? 'المخزن: ' + w.name : null, mgr ? 'مسؤول المخزن: ' + mgr : null, sup ? 'المشرف: ' + plabel(sup) : null].filter(Boolean).join(' · ');
    var brk = ARRIVED.map(function (st) { var n = g.arrived.filter(function (d) { return d.status === st; }).length; return n ? st + ' ' + fmt(n) : null; }).filter(Boolean).join(' · ') || 'لا يوجد واصل بعد';
    return head(c.name, sub, btn('تحليل المركز', 'ghost', 'chart', 'data-go="analytics/' + c.id + '"')) +
      kpis([['كل التبرعات', fmt(g.all.length), fmt(pcs) + ' قطعة', 'gift'], ['قيد المراجعة', fmt(g.review.length), 'تحتاج قراراً', 'clock'], ['وصل', fmt(g.arrived.length), brk, 'check'], ['مرفوض', fmt(g.rejected.length), 'تبرعات مرفوضة', 'x']]) +
      card('تبرعات المركز', '<div style="margin-bottom:12px">' + tabsF(['الكل', 'قيد المراجعة', 'وصل', 'مرفوض'], f, 'center') + '</div>' + (list.length ? table(DH, donationRows(list, profMap(pr)), list.map(function (d) { return '#/donation/' + d.id; })) + pager(list.length, g.all.length) : empty('لا توجد تبرعات في هذا التصنيف')), f);
  };

  S.supervisors = async function () {
    var r = await Promise.all([sel('profiles'), sel('centers')]);
    var cm = {}; r[1].forEach(function (c) { cm[c.id] = c.name; });
    var sup = r[0].filter(function (p) { return p.role === 'supervisor' || p.role === 'admin' || p.role === 'super_admin' || p.role === 'center_head'; });
    return head('المشرفون', 'حسابات المشرفين وصلاحياتهم', btn('إضافة مشرف', 'primary', 'plus', 'data-act="role-add" data-title="إضافة مشرف جديد" data-role="admin"')) +
      kpis([['مشرفو المراكز', fmt(sup.filter(function (p) { return p.role === 'supervisor'; }).length), '', 'shield'], ['مشرف عام', fmt(sup.filter(function (p) { return p.role === 'super_admin'; }).length), '', 'star'], ['مسؤولو مخازن', fmt(sup.filter(function (p) { return p.role === 'admin'; }).length), '', 'box'], ['موقوفون', fmt(sup.filter(function (p) { return p.is_active === false; }).length), '', 'x']]) +
      card('كل المشرفين', sup.length ? table(['المشرف', 'البريد', 'المركز', 'الصلاحية', 'الحالة'], sup.map(function (p) { var nm = pname(p) || 'بدون اسم'; return ['<div class="cell-main">' + av(nm, 1) + '<div class="t">' + esc(nm) + '</div></div>', '<span dir="ltr">' + esc(p.email || '—') + '</span>', esc(cm[p.center_id] || 'كل المراكز'), p.role === 'super_admin' ? '<span class="pill pill-gold">مشرف عام</span>' : (p.role === 'center_head' ? '<span class="pill pill-gold">كبير مركز</span>' : p.role === 'supervisor' ? '<span class="pill pill-info">مشرف مركز</span>' : '<span class="pill pill-info">مسؤول مخزن</span>'), pill(p.is_active === false ? 'موقوف' : 'نشط')]; })) : empty('لا يوجد مشرفون'));
  };

  S.analytics = async function () {
    var arg = state.arg || null;
    var res = await sb.rpc('center_analytics', { p_center: arg });
    if (res && res.error) throw new Error(res.error.message);
    var d = (res && res.data) || {};
    var k = d.kpis || {}, tr = d.trend || [], stt = d.statuses || {}, cmp = d.centers || null;
    var isSuper = allCenters();
    var title = d.center ? ('تحليل ' + d.center.name) : 'تحليل المراكز';
    var sub = d.center ? [d.center.warehouse, d.center.supervisor ? 'المشرف: ' + d.center.supervisor : null, d.center.manager ? 'مسؤول المخزن: ' + d.center.manager : null].filter(Boolean).join(' · ') : 'كل المراكز في شاشة واحدة';
    var switcher = '';
    if (isSuper && cmp && cmp.length) {
      var chips = [['', 'كل المراكز']].concat(cmp.map(function (c) { return [c.id, c.name]; }));
      switcher = '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px">' + chips.map(function (c) {
        return '<button class="btn btn-sm ' + ((arg || '') === c[0] ? 'btn-primary' : 'btn-ghost') + '" data-go="analytics' + (c[0] ? '/' + c[0] : '') + '">' + esc(c[1]) + '</button>';
      }).join('') + '</div>';
    }
    var maxP = 1; tr.forEach(function (t) { if (Number(t.pieces) > maxP) maxP = Number(t.pieces); });
    var bars = tr.length ? '<div style="display:flex;gap:10px;align-items:flex-end;padding-top:6px">' + tr.map(function (t) {
      var h = Math.max(3, Math.round(Number(t.pieces) * 110 / maxP));
      return '<div style="flex:1;text-align:center"><div class="num" style="font-size:11px;font-weight:800;margin-bottom:5px">' + fmt(t.pieces) + '</div>' +
        '<div style="height:110px;display:flex;align-items:flex-end"><div style="width:100%;height:' + h + 'px;background:var(--accent);opacity:.85;border-radius:8px 8px 2px 2px"></div></div>' +
        '<div style="font-size:10.5px;color:var(--muted);margin-top:7px">' + esc(DAYS_AR[Number(String(t.m).slice(5, 7)) - 1] || t.m) + '</div></div>';
    }).join('') + '</div>' : empty('لا توجد بيانات بعد');
    var keys = Object.keys(stt);
    var stHtml = keys.length ? '<div style="display:flex;gap:8px;flex-wrap:wrap">' + keys.map(function (key) {
      return '<span class="pill pill-' + (SC[key] || 'mut') + '"><i></i>' + esc(key) + ' · ' + fmt(stt[key]) + '</span>';
    }).join('') + '</div>' : '<div class="page-sub">لا توجد تبرعات في هذا النطاق بعد</div>';
    var cmpHtml = (isSuper && cmp && cmp.length) ? card('مقارنة المراكز', table(['المركز', 'المخزن', 'تبرعات', 'قطع', 'متبرعون', 'أسر', 'دخل المخزن', 'خرج', 'رصيد'],
      cmp.map(function (c) { return [esc(c.name), esc(c.warehouse || '—'), '<span class="num">' + fmt(c.donations) + '</span>', '<span class="num">' + fmt(c.pieces) + '</span>', '<span class="num">' + fmt(c.donors) + '</span>', '<span class="num">' + fmt(c.families) + '</span>', '<span class="num">' + fmt(c.in_pieces) + '</span>', '<span class="num">' + fmt(c.out_pieces) + '</span>', '<span class="num">' + fmt(c.stock) + '</span>']; }))) : '';
    return head(title, sub, '') + switcher +
      kpis([['تبرعات', fmt(k.donations || 0), 'في هذا النطاق', 'gift'], ['قطع', fmt(k.pieces || 0), 'إجمالي القطع', 'box'], ['متبرعون', fmt(k.donors || 0), 'مختلفون', 'users'], ['أسر', fmt(k.families_verified || 0) + ' / ' + fmt(k.families || 0), 'موثّقة / الكل', 'heart']]) +
      kpis([['دخل المخزن', fmt(k.in_pieces || 0), 'قطعة مقبولة', 'down'], ['خرج من المخزن', fmt(k.out_pieces || 0), 'شحنات مسلّمة', 'truck'], ['رصيد المخزن', fmt(k.stock || 0), 'قطعة متاحة', 'box'], ['تم توزيعها', fmt(k.distributed || 0), 'سجل توزيع', 'check']]) +
      card('الحركة خلال 6 شهور', bars, 'قطع') +
      card('حالات التبرعات', stHtml) +
      cmpHtml;
  };

  S.ratings = async function () {
    var r = await Promise.all([sel('ratings', { order: 'created_at', limit: 500 }), sel('centers')]);
    var rt = r[0], cm = {}; r[1].forEach(function (c) { cm[c.id] = c.name; });
    var avg = rt.length ? (rt.reduce(function (a, x) { return a + Number(x.stars || 0); }, 0) / rt.length) : 0;
    var dist = [5, 4, 3, 2, 1].map(function (s) { var n = rt.filter(function (x) { return Number(x.stars) === s; }).length; return [s, rt.length ? Math.round(n * 100 / rt.length) : 0]; });
    var star = function (n) { return '★'.repeat(n) + '☆'.repeat(5 - n); };
    var rb = '<div class="rating-box"><div class="big num">' + (rt.length ? avg.toFixed(1) : '—') + '</div><div class="stars">' + star(Math.round(avg)) + '</div><div class="cnt">من ' + fmt(rt.length) + ' تقييم</div>' + dist.map(function (x) { return '<div class="rrow"><span class="num">' + x[0] + '★</span><span class="bar"><i style="width:' + x[1] + '%"></i></span><span class="n num">' + x[1] + '%</span></div>'; }).join('') + '</div>';
    var f = state.f.ratings || 'الكل', list = f === 'منخفضة' ? rt.filter(function (x) { return Number(x.stars) <= 2; }) : rt;
    var rv = list.length ? list.slice(0, 30).map(function (x) { var low = Number(x.stars) <= 2; return '<div class="review' + (low ? ' flag' : '') + '"><div class="hd">' + av('م') + '<span class="nm">' + esc(cm[x.center_id] || 'تقييم') + '</span><span class="stars">' + star(Number(x.stars)) + '</span></div>' + (x.comment ? '<p>' + esc(x.comment) + '</p>' : '') + '<div class="meta"><span>' + day(x.created_at) + '</span>' + (low ? '<span class="pill pill-red">يحتاج متابعة</span>' : '') + '</div></div>'; }).join('') : empty('لا توجد تقييمات بعد');
    return head('التقييمات', 'آراء المتبرعين والأسر عن التجربة', btn('تصدير', 'ghost', 'down', 'data-act="export" data-what="ratings"')) +
      '<div class="split split-rate"><div>' + rb + '</div>' + card('أحدث التقييمات', '<div style="margin-bottom:6px">' + tabsF(['الكل', 'منخفضة'], f, 'ratings') + '</div>' + rv) + '</div>';
  };

  S.reports = async function () {
    var don = await sel('donations', { order: 'created_at', limit: 1000 });
    var parts = catParts(don), pieces = don.reduce(function (a, d) { return a + dpieces(d); }, 0);
    var rows = [['donations', 'تقرير التبرعات', 'كل التبرعات وحالتها'], ['inventory', 'حركة المخزون', 'الكميات الحالية لكل صنف'], ['families', 'الأسر المسجلة', 'الأسر وحالة التوثيق'], ['shipments', 'الشحنات', 'كل الشحنات الصادرة'], ['ratings', 'تقييمات الخدمة', 'كل التقييمات'], ['staff', 'الفريق', 'الموظفون والمشرفون']];
    return head('التقارير', 'تصدير بيانات المنصة بصيغة CSV يفتح في Excel', '') +
      '<div class="split">' + card('تقارير جاهزة', rows.map(function (r) { return '<div class="report-row"><span class="ic">' + ic('doc', 13) + '</span><div><div class="t">' + r[1] + '</div><div class="s">' + r[2] + '</div></div><div class="btns"><button class="btn btn-sm btn-ghost xl" data-act="export" data-what="' + r[0] + '">تصدير CSV</button></div></div>'; }).join('')) +
      card('ملخص التبرعات', don.length ? '<div style="display:flex;gap:18px;align-items:center;justify-content:center;flex-wrap:wrap">' + donut(parts, 150, pieces, 'قطعة') + legend(parts) + '</div>' : empty('لا توجد بيانات')) + '</div>' +
      '<div style="height:14px"></div>' + card('التبرعات على مدار 12 شهر', monthBars(don));
  };

  S.needs = async function () {
    var nd = await sel('needs_requests', { order: 'created_at' });
    var f = state.f.needs || 'الكل', list = f === 'الكل' ? nd : nd.filter(function (n) { return n.status === f; });
    var open = nd.filter(function (n) { return n.status === 'مفتوح'; });
    return head('طلبات الاحتياجات', 'طلبات الجمعيات والمراكز', btn('طلب جديد', 'ghost', 'plus', 'data-act="need-add"') + btn('شحنة جديدة', 'primary', 'truck', 'data-go="new-shipment"')) +
      kpis([['طلبات مفتوحة', fmt(open.length), 'تحتاج شحنة', 'list', open.length ? 'dn' : ''], ['تمت تلبيتها', fmt(nd.filter(function (n) { return n.status === 'تمت التلبية'; }).length), '', 'check', 'up'], ['قطع مطلوبة', fmt(open.reduce(function (a, n) { return a + Number(n.quantity || 0); }, 0)), '', 'box'], ['إجمالي الطلبات', fmt(nd.length), '', 'gift']]) +
      card('كل الطلبات', '<div style="margin-bottom:12px">' + tabsF(['الكل', 'مفتوح', 'تمت التلبية'], f, 'needs') + '</div>' + (list.length ? table(['الطلب', 'الجهة', 'المطلوب', 'الكمية', 'الموعد', 'الحالة', ''], list.map(function (n) { return ['<span class="num strong">' + esc(n.code || String(n.id).slice(0, 4).toUpperCase()) + '</span>', esc(n.org_name), esc(n.item_desc || '—'), '<span class="num">' + fmt(n.quantity) + '</span>', '<span class="num">' + day(n.due_date) + '</span>', pill(n.status), n.status === 'مفتوح' ? '<button class="btn btn-sm btn-primary" data-go="new-shipment/' + n.id + '">تجهيز شحنة</button>' : '']; })) : empty('لا توجد طلبات احتياج', 'أضف طلباً من الزر أعلاه')));
  };

  var picks = {};
  S['new-shipment'] = async function () {
    var r = await Promise.all([sel('inventory'), sel('needs_requests'), sel('centers')]);
    var inv = r[0].filter(function (x) { return Number(x.quantity) > 0; }), nd = r[1].filter(function (n) { return n.status === 'مفتوح'; });
    var need = state.arg ? r[1].filter(function (n) { return n.id === state.arg; })[0] : null;
    picks = {};
    var groups = {}; inv.forEach(function (x) { var g = x.age_group || 'بدون عمر'; (groups[g] = groups[g] || []).push(x); });
    var gk = Object.keys(groups);
    var blocks = gk.length ? gk.map(function (g) {
      return '<div class="age-block"><div class="hd"><h4>' + esc(g) + (g.indexOf('-') > -1 ? ' سنة' : '') + '</h4><span class="s">اختر الأصناف والكميات</span></div>' + groups[g].map(function (x, i) {
        return '<div class="pick-row" data-pick="' + x.id + '"><span class="ph" style="background:' + tints[i % 6] + '">' + ic('hanger', 18, 1.5) + '</span><div><div class="nm">' + esc(x.subcategory || x.category) + '</div><div class="s">' + fmt(x.quantity) + ' متاح</div></div><input class="input pick-qty" type="number" min="1" max="' + x.quantity + '" placeholder="الكمية" style="width:84px;margin-inline-start:auto" data-qty="' + x.id + '"></div>';
      }).join('') + '</div>';
    }).join('') : empty('لا يوجد مخزون متاح للشحن', 'أضف أصنافاً من شاشة المخزون أولاً');
    var form = card('تفاصيل التسليم', fld('sh-org', 'الجهة المستلمة', 'text', 'اسم الجهة', need ? need.org_name : '') + sfld('sh-need', 'طلب الاحتياج', [['', 'بدون طلب']].concat(nd.map(function (n) { return [n.id, n.org_name + ' · ' + (n.item_desc || '')]; })), state.arg || '') +
      '<div class="two">' + fld('sh-date', 'موعد التسليم', 'date', '', need && need.due_date ? need.due_date : '') + sfld('sh-slot', 'الوقت', ['10 ص', '1 م', '4 م']) + '</div>' + fld('sh-driver', 'المندوب', 'text', 'اسم المندوب') + sfld('sh-center', 'المركز', [['', 'بدون مركز']].concat(r[2].map(function (c) { return [c.id, c.name]; }))));
    return head('شحنة جديدة', need ? 'لطلب ' + esc(need.org_name) : 'جهّز شحنة من المخزون', btn('حفظ كمسودة', 'ghost', '', 'data-act="ship-save" data-status="مسودة"') + btn('تأكيد الشحنة', 'primary', 'truck', 'data-act="ship-save" data-status="جاهزة للشحن"')) +
      '<div class="ship-grid"><div>' + blocks + '</div><div class="side-col">' + form + '<div class="dark-card"><div class="row"><span>الأصناف</span><b class="num" id="sum-items">0</b></div><div class="row"><span>إجمالي القطع</span><b class="num" id="sum-pcs">0</b></div></div></div></div>';
  };

  S.shipments = async function () {
    var sh = await sel('shipments', { order: 'created_at' });
    var f = state.f.shipments || 'الكل', list = f === 'الكل' ? sh : sh.filter(function (x) { return x.status === f; });
    var c = by(sh, function (x) { return x.status; }), NX = { 'مسودة': 'جاهزة للشحن', 'جاهزة للشحن': 'في الطريق', 'في الطريق': 'تم التسليم' };
    return head('الشحنات', 'الشحنات الصادرة للجمعيات', btn('تصدير', 'ghost', 'down', 'data-act="export" data-what="shipments"') + btn('شحنة جديدة', 'primary', 'plus', 'data-go="new-shipment"')) +
      kpis([['كل الشحنات', fmt(sh.length), '', 'truck'], ['جاهزة للشحن', fmt(c['جاهزة للشحن'] || 0), '', 'box'], ['في الطريق', fmt(c['في الطريق'] || 0), '', 'clock'], ['تم التسليم', fmt(c['تم التسليم'] || 0), '', 'check', 'up']]) +
      card('كل الشحنات', '<div style="margin-bottom:12px">' + tabsF(['الكل', 'مسودة', 'جاهزة للشحن', 'في الطريق', 'تم التسليم'], f, 'shipments') + '</div>' + (list.length ? table(['الشحنة', 'الجهة', 'الكمية', 'الموعد', 'المندوب', 'الحالة', ''], list.map(function (x) { return ['<span class="num strong">' + esc(x.code || String(x.id).slice(0, 4).toUpperCase()) + '</span>', esc(x.org_name), '<span class="num">' + fmt(x.pieces) + '</span> قطعة', '<span class="num">' + day(x.scheduled_date) + '</span>', esc(x.driver_name || '—'), pill(x.status), NX[x.status] ? '<button class="btn btn-sm btn-ghost" data-act="ship-next" data-id="' + x.id + '" data-status="' + NX[x.status] + '">' + NX[x.status] + '</button>' : '']; })) + pager(list.length, sh.length) : empty('لا توجد شحنات')));
  };

  S.donors = async function () {
    var r = await Promise.all([sel('profiles'), sel('donations', { order: 'created_at', limit: 2000 })]);
    var pm = profMap(r[0]), don = r[1], agg = {};
    don.forEach(function (d) {
      var k = d.donor_id || d.user_id || ('name:' + (d.donor_name || ''));
      agg[k] = agg[k] || { n: 0, p: 0, last: null };
      agg[k].n++; agg[k].p += dpieces(d);
      if (!agg[k].last || String(d.created_at) > String(agg[k].last)) agg[k].last = d.created_at;
    });
    var list = r[0].filter(function (p) { return p.role === 'donor'; }).map(function (p) {
      var a = agg[p.id] || { n: 0, p: 0, last: null };
      return { p: p, n: a.n, pcs: a.p, last: a.last };
    });
    Object.keys(agg).forEach(function (k) {
      if (pm[k] || k.indexOf('name:') !== 0) return;
      list.push({ p: { full_name: k.slice(5), email: '', phone: '', city: '' }, n: agg[k].n, pcs: agg[k].p, last: agg[k].last });
    });
    list.sort(function (a, b) { return b.pcs - a.pcs; });
    var withDon = list.filter(function (x) { return x.n > 0; }).length;
    var active = list.filter(function (x) { return x.p.is_active !== false; }).length;
    return head('المتبرعون', 'كل من سجّل كمتبرع، ومن تبرع فعلًا', btn('تصدير', 'ghost', 'down', 'data-act="export" data-what="donors"')) +
      kpis([['المتبرعون', fmt(list.length), '', 'users'], ['نشطون', fmt(active), '', 'check'], ['تبرعوا فعلًا', fmt(withDon), '', 'gift'], [arVerb(list.length - withDon, 'لم يتبرع بعد', 'لم يتبرعوا بعد'), fmt(list.length - withDon), 'بانتظار أول تبرع', 'clock']]) +
      card('قائمة المتبرعين', list.length ? table(['المتبرع', 'البريد', 'الهاتف', 'المدينة', 'التبرعات', 'القطع', 'آخر تبرع'], list.map(function (x) {
        var nm = pname(x.p) || 'متبرع';
        return ['<div class="cell-main">' + av(nm) + '<div><div class="t">' + esc(nm) + '</div>' + (x.p.is_active === false ? '<div class="s">موقوف</div>' : '') + '</div></div>',
          '<span class="muted tiny" dir="ltr">' + esc(x.p.email || '—') + '</span>',
          '<span class="num" dir="ltr">' + esc(x.p.phone || '—') + '</span>',
          esc(x.p.city || '—'),
          '<span class="num">' + fmt(x.n) + '</span>',
          '<span class="num">' + fmt(x.pcs) + '</span>',
          '<span class="muted tiny">' + (x.last ? day(x.last) : '—') + '</span>'];
      })) + pager(list.length, list.length) : empty('لا يوجد متبرعون بعد'));
  };

  S.beneficiaries = async function () {
    var fam = (await sel('families', { order: 'created_at' })).filter(function (x) { return x.status === 'موثّقة'; });
    return head('المستفيدين', 'الأسر الموثّقة المستفيدة', btn('تصدير', 'ghost', 'down', 'data-act="export" data-what="families"')) +
      kpis([['أسر موثّقة', fmt(fam.length), '', 'heart'], ['أفراد', fmt(fam.reduce(function (a, x) { return a + Number(x.members_count || 0); }, 0)), '', 'users']]) +
      card('الأسر المستفيدة', fam.length ? table(['الأسرة', 'المنطقة', 'الأفراد', 'تاريخ التوثيق'], fam.map(function (x) { return ['<div class="cell-main">' + av(x.head_name || 'أ') + '<div class="t">' + esc(x.head_name) + '</div></div>', esc(x.area || '—'), '<span class="num">' + (x.members_count == null ? '—' : fmt(x.members_count)) + '</span>', '<span class="muted tiny">' + day(x.verified_at || x.created_at) + '</span>']; }), fam.map(function (x) { return '#/family/' + x.id; })) + pager(fam.length, fam.length) : empty('لا توجد أسر موثّقة بعد'));
  };

  S.settings = async function () {
    var roleName = ROLE_AR[state.role] || 'مشرف';
    var profile =
      '<div class="profile-card card" style="max-width:560px">' +
        '<div class="profile-top"><span class="av" style="width:52px;height:52px;font-size:17px">' + esc((state.name || 'S').charAt(0)) + '</span>' +
          '<div><div class="strong" style="font-size:15px">' + esc(state.name) + '</div>' +
          '<div class="muted tiny" dir="ltr" style="text-align:right">' + esc(state.email || '—') + '</div></div>' +
          '<span class="pill pill-gold" style="margin-inline-start:auto"><i></i>' + roleName + '</span>' +
        '</div>' +
        '<div class="info-list" style="border-top:1px solid var(--line);padding-top:16px;margin-top:18px">' +
          '<div class="row"><span class="k">الاسم بالكامل</span><span class="v">' + esc(state.name) + '</span></div>' +
          '<div class="row"><span class="k">البريد الإلكتروني</span><span class="v" dir="ltr">' + esc(state.email || '—') + '</span></div>' +
          '<div class="row"><span class="k">الصلاحية</span><span class="v">' + roleName + '</span></div>' +
          '<div class="row"><span class="k">نطاق الوصول</span><span class="v">' + (allCenters() ? 'كل المراكز' : esc(state.centerName || 'لم يُحدد بعد')) + '</span></div>' +
        '</div>' +
      '</div>';
    var security =
      '<div class="card card-pad" style="max-width:560px;margin-top:16px">' +
        '<div class="strong" style="font-size:13.5px;margin-bottom:6px">الأمان</div>' +
        '<p class="page-sub" style="margin:0;line-height:1.9">كلمة المرور تُدار من حسابك. لو نسيتها استخدم «نسيت كلمة المرور؟» في صفحة الدخول ليوصلك رابط إعادة التعيين على بريدك. لتغيير صلاحية حساب، تواصل مع المشرف العام.</p>' +
      '</div>';
    return head('الإعدادات', 'بيانات حسابك وصلاحياتك', '') + profile + security;
  };

  /* ---------- actions ---------- */
  var ACT = {};
  ACT.filter = async function (el) { state.f[el.dataset.key] = el.dataset.val; await render(); };
  ACT['don-status'] = async function (el) {
    var st = el.dataset.status; if (!st) return;
    var patch = { status: st };
    if (st === 'في المخزون' || st === 'مرفوض') { patch.verified_by = state.uid; patch.verified_at = new Date().toISOString(); }
    await mut(sb.from('donations').update(patch).eq('id', el.dataset.id)); toast('تم تحديث الحالة'); await render();
  };
  ACT['fam-check'] = async function (el) { var p = {}; p[el.dataset.field] = el.dataset.val === '1'; await mut(sb.from('families').update(p).eq('id', el.dataset.id)); await render(); };
  ACT['fam-status'] = async function (el) {
    var p = { status: el.dataset.status }; if (p.status === 'موثّقة') { p.verified_by = state.uid; p.verified_at = new Date().toISOString(); }
    await mut(sb.from('families').update(p).eq('id', el.dataset.id)); toast('تم تحديث حالة الأسرة'); await render();
  };
  function childForm(familyId, child) {
    var c = child || {};
    openModal(child ? 'تعديل بيانات الطفل' : 'إضافة طفل',
      fld('c-name', 'اسم الطفل', 'text', 'الاسم', c.name) +
      '<div class="two">' + fld('c-birth', 'تاريخ الميلاد', 'date', '', c.birth_date) + sfld('c-gender', 'الجنس', [['ولد', 'ولد'], ['بنت', 'بنت']], c.gender) + '</div>' +
      '<div class="two">' + fld('c-size', 'المقاس', 'text', 'مثال: 4 سنوات', c.size_label) + sfld('c-cert', 'شهادة الميلاد', [['0', 'غير مسجلة'], ['1', 'مسجلة']], c.birth_certificate ? '1' : '0') + '</div>',
      child ? 'حفظ' : 'إضافة', async function () {
        var name = V('c-name'); if (!name) throw new Error('اكتب اسم الطفل');
        var bd = V('c-birth') || null;
        var rec = { name: name, birth_date: bd, age_years: bd ? ageFromBirth(bd) : null, gender: V('c-gender') || null, size_label: V('c-size') || null, birth_certificate: V('c-cert') === '1' };
        if (child) {
          await mut(sb.from('family_children').update(rec).eq('id', child.id));
          toast('تم حفظ بيانات الطفل');
        } else {
          rec.family_id = familyId;
          await mut(sb.from('family_children').insert(rec));
          var kids = await safeSel('family_children', { eq: [['family_id', familyId]] });
          var fam = await one('families', familyId);
          var need = kids.length + 1;
          if (fam && (fam.members_count == null || Number(fam.members_count) < need)) {
            await mut(sb.from('families').update({ members_count: need }).eq('id', familyId));
          }
          toast('تمت إضافة الطفل');
        }
      });
  }
  ACT['child-add'] = function (el) { childForm(el.dataset.family, null); };
  ACT['child-edit'] = async function (el) {
    var r = await sb.from('family_children').select('*').eq('id', el.dataset.id).maybeSingle();
    if (r && r.data) childForm(el.dataset.family, r.data);
  };
  ACT['child-cert'] = async function (el) {
    await mut(sb.from('family_children').update({ birth_certificate: el.dataset.val === '1' }).eq('id', el.dataset.id));
    toast('تم تحديث شهادة الميلاد'); await render();
  };
  ACT['child-del'] = function (el) {
    openModal('حذف طفل', '<p class="page-sub">سيتم حذف بيانات هذا الطفل من الأسرة، ولا يمكن الرجوع بعد الحفظ.</p>', 'حذف', async function () {
      await mut(sb.from('family_children').delete().eq('id', el.dataset.id));
      toast('تم حذف الطفل');
    });
  };
  ACT['notif-read'] = async function (el) {
    var id = el.dataset.id; if (!id) return;
    await mut(sb.from('notifications').update({ is_read: true }).eq('id', id));
    await loadNotifs(); await render();
  };
  ACT['toggle-active'] = async function (el) { await mut(sb.from('profiles').update({ is_active: el.dataset.val === '1' }).eq('id', el.dataset.id)); await render(); };
  ACT['ship-next'] = async function (el) { await mut(sb.from('shipments').update({ status: el.dataset.status }).eq('id', el.dataset.id)); toast('تم تحديث الشحنة'); await render(); };
  ACT.export = async function (el) {
    var w = el.dataset.what, pr = await safeSel('profiles'), pm = profMap(pr);
    if (w === 'donations') { var d = await sel('donations', { order: 'created_at' }); csv('sotra-donations', ['الكود', 'المتبرع', 'الفئة', 'القطع', 'طريقة التسليم', 'الحالة', 'التاريخ'], d.map(function (x) { return [dcode(x), dname(x, pm), dcat(x), dpieces(x), x.pickup_mode, x.status, x.created_at]; })); }
    else if (w === 'inventory') { var i = await sel('inventory'); csv('sotra-inventory', ['الفئة', 'الصنف', 'العمر', 'الكمية', 'الحد الأدنى'], i.map(function (x) { return [x.category, x.subcategory, x.age_group, x.quantity, x.min_quantity]; })); }
    else if (w === 'families') { var f = await sel('families'); csv('sotra-families', ['الأسرة', 'المنطقة', 'الأفراد', 'الحالة'], f.map(function (x) { return [x.head_name, x.area, x.members_count, x.status]; })); }
    else if (w === 'shipments') { var s = await sel('shipments'); csv('sotra-shipments', ['الجهة', 'القطع', 'الموعد', 'المندوب', 'الحالة'], s.map(function (x) { return [x.org_name, x.pieces, x.scheduled_date, x.driver_name, x.status]; })); }
    else if (w === 'ratings') { var r = await sel('ratings'); csv('sotra-ratings', ['النجوم', 'التعليق', 'التاريخ'], r.map(function (x) { return [x.stars, x.comment, x.created_at]; })); }
    else if (w === 'staff') { csv('sotra-staff', ['الاسم', 'البريد', 'الدور'], pr.filter(function (p) { return p.role !== 'donor'; }).map(function (p) { return [pname(p), p.email, ROLE_AR[p.role] || p.role]; })); }
    else if (w === 'donors') { var dd = await sel('donations'); var g = {}; dd.forEach(function (x) { var n = dname(x, pm); g[n] = (g[n] || 0) + dpieces(x); }); csv('sotra-donors', ['المتبرع', 'القطع'], Object.keys(g).map(function (k) { return [k, g[k]]; })); }
  };
  ACT['fam-add'] = async function () {
    var kidRow = function () {
      return '<div class="kid-row" style="border:1px solid var(--line);border-radius:var(--r-in);padding:10px;margin-bottom:8px">' +
        '<div class="two">' +
          '<div class="field"><label>اسم الطفل</label><input class="input kid-name" type="text" placeholder="الاسم"></div>' +
          '<div class="field"><label>تاريخ الميلاد</label><input class="input kid-birth" type="date"></div>' +
        '</div>' +
        '<div class="two">' +
          '<div class="field"><label>الجنس</label><select class="input kid-gender"><option value="">غير محدد</option><option value="ولد">ولد</option><option value="بنت">بنت</option></select></div>' +
          '<div class="field"><label>المقاس</label><input class="input kid-size" type="text" placeholder="مثال: 4 سنوات"></div>' +
        '</div>' +
        '<div style="display:flex;justify-content:flex-end"><button type="button" class="btn btn-sm btn-ghost kid-del">حذف الطفل</button></div>' +
      '</div>';
    };
    openModal('إضافة أسرة',
      fld('f-name', 'اسم رب/ة الأسرة', 'text', 'الاسم') +
      '<div class="two">' + fld('f-phone', 'الهاتف', 'tel', '+20') + fld('f-email', 'البريد الإلكتروني', 'email', 'name@example.com') + '</div>' +
      '<div class="two">' + fld('f-area', 'المنطقة', 'text', 'المنطقة') + fld('f-addr', 'العنوان', 'text', 'العنوان') + '</div>' +
      sfld('f-income', 'مستوى الدخل', [['منخفض', 'منخفض'], ['محدود', 'محدود'], ['متوسط', 'متوسط'], ['جيد', 'جيد']]) +
      '<div style="margin-top:14px;border-top:1px solid var(--line);padding-top:12px">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">' +
          '<div class="strong" style="font-size:13px">الأطفال</div>' +
          '<button type="button" class="btn btn-sm btn-ghost" id="f-kid-add">إضافة طفل</button>' +
        '</div>' +
        '<div id="f-kids"></div>' +
        '<div class="tiny muted" id="f-kid-sum">عدد الأفراد: 1 (رب/ة الأسرة فقط)</div>' +
        '<div class="tiny muted" style="margin-top:4px">اتركه فاضياً لو الأطفال غير معروفين الآن، وتقدر تضيفهم بعدين من ملف الأسرة.</div>' +
      '</div>',
      'إضافة الأسرة', async function () {
        if (!V('f-name')) throw new Error('اكتب اسم الأسرة');
        var rows = [].slice.call(document.querySelectorAll('#f-kids .kid-row'));
        var kids = rows.map(function (row) {
          var g = function (cls) { var el = row.querySelector('.' + cls); return el ? el.value.trim() : ''; };
          var name = g('kid-name');
          if (!name) return null;
          var bd = g('kid-birth') || null;
          return { name: name, birth_date: bd, age_years: bd ? ageFromBirth(bd) : null, gender: g('kid-gender') || null, size_label: g('kid-size') || null, birth_certificate: false };
        }).filter(Boolean);
        var members = kids.length + 1;
        var fam = await mut(sb.from('families').insert({ head_name: V('f-name'), phone: V('f-phone') || null, email: V('f-email') || null, members_count: members, area: V('f-area'), address: V('f-addr'), status: 'قيد التحقق', income_level: V('f-income') }).select().single());
        if (kids.length && fam && fam.id) {
          await mut(sb.from('family_children').insert(kids.map(function (k) { var o = { family_id: fam.id }; for (var key in k) o[key] = k[key]; return o; })));
        }
        toast(kids.length ? 'تمت إضافة الأسرة و' + arCount(kids.length, 'kids') : 'تمت إضافة الأسرة');
      });
    var box = document.getElementById('f-kids');
    var sum = document.getElementById('f-kid-sum');
    var refresh = function () {
      var n = [].slice.call(box.querySelectorAll('.kid-row')).filter(function (r) { var i = r.querySelector('.kid-name'); return i && i.value.trim(); }).length;
      sum.textContent = 'عدد الأفراد: ' + (n + 1) + (n ? ' (رب/ة الأسرة + ' + arCount(n, 'kids') + ')' : ' (رب/ة الأسرة فقط)');
    };
    var addRow = function () {
      box.insertAdjacentHTML('beforeend', kidRow());
      var row = box.lastElementChild;
      row.querySelector('.kid-name').addEventListener('input', refresh);
      row.querySelector('.kid-del').onclick = function () { row.remove(); refresh(); };
      refresh();
    };
    document.getElementById('f-kid-add').onclick = addRow;
    addRow();
  };
  ACT['center-add'] = async function () {
    openModal('إضافة مركز', fld('c-name', 'اسم المركز', 'text', 'مركز ...') + fld('c-area', 'المنطقة', 'text', 'المنطقة') + fld('c-cap', 'السعة (عدد القطع)', 'number', '1000'), 'إضافة المركز', async function () {
      if (!V('c-name')) throw new Error('اكتب اسم المركز');
      await mut(sb.from('centers').insert({ name: V('c-name'), area: V('c-area'), capacity: Number(V('c-cap')) || 0, active: true }));
    });
  };
  ACT['need-add'] = async function () {
    openModal('طلب احتياج جديد', fld('n-org', 'الجهة', 'text', 'اسم الجمعية') + fld('n-item', 'المطلوب', 'text', 'كسوة شتوية') + '<div class="two">' + fld('n-qty', 'الكمية', 'number', '50') + fld('n-due', 'الموعد', 'date') + '</div>', 'إضافة الطلب', async function () {
      if (!V('n-org') || !V('n-item')) throw new Error('أكمل الحقول');
      await mut(sb.from('needs_requests').insert({ org_name: V('n-org'), item_desc: V('n-item'), quantity: Number(V('n-qty')) || 0, due_date: V('n-due') || null, status: 'مفتوح' }));
    });
  };
  ACT['inv-add'] = async function (el) {
    var row = null;
    if (el && el.dataset && el.dataset.id) row = (await safeSel('inventory')).filter(function (x) { return x.id === el.dataset.id; })[0] || null;
    var co = await centerOpts();
    openModal(row ? 'تعديل صنف' : 'إضافة / تعديل صنف', sfld('i-cat', 'الفئة', ['ملابس', 'أحذية', 'ألعاب', 'أدوات مدرسية', 'بطاطين', 'أخرى'], row && row.category) + fld('i-sub', 'الصنف', 'text', 'قمصان', row && row.subcategory) + '<div class="two">' + sfld('i-age', 'العمر', AGES, row && row.age_group) + sfld('i-center', 'المركز', co, row && row.center_id) + '</div><div class="two">' + fld('i-qty', 'الكمية الحالية', 'number', '0', row ? row.quantity : '') + fld('i-min', 'الحد الأدنى', 'number', '20', row ? row.min_quantity : 20) + '</div>', 'حفظ', async function () {
      if (!V('i-sub')) throw new Error('اكتب اسم الصنف');
      var rec = { category: V('i-cat'), subcategory: V('i-sub'), age_group: V('i-age'), center_id: V('i-center') || null, quantity: Number(V('i-qty')) || 0, min_quantity: Number(V('i-min')) || LOW, updated_at: new Date().toISOString() };
      if (row) { await mut(sb.from('inventory').update(rec).eq('id', row.id)); return; }
      var ex = (await safeSel('inventory')).filter(function (x) { return x.category === rec.category && x.subcategory === rec.subcategory && x.age_group === rec.age_group && (x.center_id || null) === rec.center_id; })[0];
      if (ex) await mut(sb.from('inventory').update(rec).eq('id', ex.id)); else await mut(sb.from('inventory').insert(rec));
    });
  };
  ACT['inv-edit'] = ACT['inv-add'];
  ACT['role-add'] = async function (el) {
    var co = await centerOpts('كل المراكز');
    openModal(el.dataset.title, '<p class="page-sub" style="margin-bottom:12px">يجب أن يكون الحساب مسجّلاً في التطبيق أولاً. اكتب بريده لتحديد صلاحيته.</p>' + fld('r-email', 'البريد الإلكتروني', 'email', 'name@sotra.org') + '<div class="two">' + sfld('r-role', 'الصلاحية', [['employee', 'موظف'], ['admin', 'مسؤول مخزن'], ['supervisor', 'مشرف مركز'], ['center_head', 'كبير مركز'], ['super_admin', 'مشرف عام']], el.dataset.role) + sfld('r-center', 'المركز', co) + '</div>', 'حفظ الصلاحية', async function () {
      if (!V('r-email')) throw new Error('اكتب البريد الإلكتروني');
      await mut(sb.rpc('set_user_role', { p_email: V('r-email'), p_role: V('r-role'), p_center: V('r-center') || null })); toast('تم تحديث الصلاحية');
    });
  };
  ACT['mgr-set'] = async function (el) {
    var center = el.dataset.center;
    var r = await Promise.all([sel('profiles'), sel('centers'), safeSel('warehouses')]);
    var pr = r[0], cm = {}, wh = r[2] || [];
    r[1].forEach(function (c) { cm[c.id] = c.name; });
    var mgrOf = {};
    wh.forEach(function (w) { if (w.manager_id) mgrOf[w.manager_id] = cm[w.center_id] || ''; });
    var admins = pr.filter(function (p) { return p.role === 'admin' && p.is_active !== false; });
    if (!admins.length) { toast('لا يوجد حساب بدور مسؤول مخزن لتعيينه'); return; }
    var opts = admins.map(function (p) {
      var nm = pname(p) || p.email || 'بدون اسم';
      var where = mgrOf[p.id] ? ' — مسؤول ' + mgrOf[p.id] : (p.center_id ? ' — ' + (cm[p.center_id] || '') : ' — بدون مركز');
      return [p.id, nm + where];
    });
    openModal('تعيين مسؤول المخزن', '<p class="page-sub" style="margin-bottom:12px">' + esc(cm[center] || '') + '</p>' + sfld('m-user', 'مسؤول المخزن', opts, ''), 'تعيين', async function () {
      var uid = V('m-user');
      if (!uid) throw new Error('اختر حساباً');
      var res = await sb.rpc('assign_center_manager', { p_center: center, p_user: uid });
      if (res && res.error) throw new Error(res.error.message);
      toast('تم تعيين ' + ((res && res.data && res.data.manager) || 'المسؤول'));
    });
  };

  ACT['sup-set'] = async function (el) {
    var center = el.dataset.center;
    var r = await Promise.all([sel('profiles'), sel('centers')]);
    var pr = r[0], cm = {};
    r[1].forEach(function (c) { cm[c.id] = c.name; });
    var sups = pr.filter(function (p) { return p.role === 'supervisor' && p.is_active !== false; });
    if (!sups.length) { toast('لا يوجد حساب بدور مشرف. أضف مشرفاً من شاشة المشرفين أولاً'); return; }
    var opts = sups.map(function (p) {
      var nm = pname(p) || p.email || 'بدون اسم';
      return [p.id, nm + (p.center_id ? ' — مشرف ' + (cm[p.center_id] || '') : ' — بدون مركز')];
    });
    openModal('تعيين المشرف', '<p class="page-sub" style="margin-bottom:12px">' + esc(cm[center] || '') + '</p>' + sfld('s-user', 'المشرف', opts, ''), 'تعيين', async function () {
      var uid = V('s-user');
      if (!uid) throw new Error('اختر حساباً');
      var res = await sb.rpc('assign_center_supervisor', { p_center: center, p_user: uid });
      if (res && res.error) throw new Error(res.error.message);
      toast('تم تعيين ' + ((res && res.data && res.data.supervisor) || 'المشرف'));
    });
  };

  ACT['sup-clear'] = async function (el) {
    var res = await sb.rpc('assign_center_supervisor', { p_center: el.dataset.center, p_user: null });
    if (res && res.error) { toast('تعذر إلغاء التعيين: ' + res.error.message); return; }
    toast('تم إلغاء تعيين المشرف');
    await render();
  };

  ACT['mgr-clear'] = async function (el) {
    var center = el.dataset.center;
    var res = await sb.rpc('assign_center_manager', { p_center: center, p_user: null });
    if (res && res.error) { toast('تعذر إلغاء التعيين: ' + res.error.message); return; }
    toast('تم إلغاء تعيين مسؤول المخزن');
    await render();
  };

  ACT['ship-save'] = async function (el) {
    var sel_ = document.querySelectorAll('.pick-qty'), items = [];
    sel_.forEach(function (i) { var q = Number(i.value); if (q > 0) items.push({ id: i.dataset.qty, q: q, max: Number(i.max) }); });
    if (!V('sh-org')) { toast('اكتب الجهة المستلمة'); return; }
    if (!items.length) { toast('اختر صنفاً واحداً على الأقل'); return; }
    if (items.some(function (i) { return i.q > i.max; })) { toast('الكمية أكبر من المتاح'); return; }
    var status = el.dataset.status, inv = await sel('inventory'), im = {}; inv.forEach(function (x) { im[x.id] = x; });
    var total = items.reduce(function (a, i) { return a + i.q; }, 0);
    var row = await mut(sb.from('shipments').insert({ org_name: V('sh-org'), need_id: V('sh-need') || null, pieces: total, scheduled_date: V('sh-date') || null, time_slot: V('sh-slot'), driver_name: V('sh-driver'), center_id: V('sh-center') || null, status: status, created_by: state.uid }).select().single());
    await mut(sb.from('shipment_items').insert(items.map(function (i) { return { shipment_id: row.id, inventory_id: i.id, label: (im[i.id].subcategory || im[i.id].category) + ' ' + (im[i.id].age_group || ''), quantity: i.q }; })));
    if (status !== 'مسودة') { for (var k = 0; k < items.length; k++) { await mut(sb.from('inventory').update({ quantity: Number(im[items[k].id].quantity) - items[k].q, updated_at: new Date().toISOString() }).eq('id', items[k].id)); } }
    if (V('sh-need') && status !== 'مسودة') await mut(sb.from('needs_requests').update({ status: 'تمت التلبية' }).eq('id', V('sh-need')));
    toast(status === 'مسودة' ? 'تم حفظ المسودة' : 'تم تأكيد الشحنة وخصم الكميات'); go('shipments');
  };

  /* ---------- scan: Pasma garment suggestion, confirmed by the employee ---------- */
  var SCAN_CAT = { TOP: 'ملابس', BOTTOM: 'ملابس', OUTERWEAR: 'ملابس', FULL_BODY: 'ملابس', FOOTWEAR: 'أحذية', ACCESSORY: 'أخرى' };

  S.scan = function () {
    return head('مسح القطعة', 'صوّر القطعة، والموديل يقترح نوعها، وأنت اللي تعتمد') +
      card('صورة القطعة',
        '<div id="scan-drop" style="border:2px dashed var(--line);border-radius:var(--r-in);padding:26px;text-align:center;cursor:pointer;background:#FBFAF7">' +
          '<div class="strong" style="font-size:13.5px">اضغط لتصوير القطعة أو اختيار صورة</div>' +
          '<div class="tiny muted" style="margin-top:6px">الصورة تتحلل على الجهاز نفسه ولا تترفع لأي مكان</div>' +
        '</div>' +
        '<input id="scan-file" type="file" accept="image/*" capture="environment" style="display:none">' +
        '<div id="scan-eng" class="tiny muted" style="margin-top:10px"></div>' +
        '<div id="scan-preview" style="margin-top:14px"></div>') +
      '<div id="scan-out"></div>';
  };

  function scanForm(top, r, co) {
    var cat = SCAN_CAT[top.coarse] || 'أخرى';
    var chips = r.top.map(function (t, i) {
      var on = i === 0;
      return '<div style="display:flex;align-items:center;gap:8px;padding:7px 13px;border:1px solid ' + (on ? 'var(--sage)' : 'var(--line)') + ';border-radius:var(--r-pill);background:' + (on ? 'var(--accent-soft)' : '#fff') + '">' +
        '<b style="font-size:12.5px">' + esc(t.ar) + '</b><span class="num tiny muted">' + (t.score < 0.005 ? '<1' : Math.round(t.score * 100)) + '%</span></div>';
    }).join('');
    var ages = AGES.map(function (a) { return [a, a]; });
    return card('اقتراح الموديل',
      '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">' + chips + '</div>' +
      '<div class="tiny" style="margin-top:10px;color:var(--warn)">اقتراح آلي من صورة واحدة، ومش بيتحفظ لوحده. راجعه وعدّل اللي تحبه وبعدين احفظ.</div>',
      (r.ms >= 1000 ? (r.ms / 1000).toFixed(1) + ' ث' : r.ms + ' م.ث')) +
      card('تأكيد الإدخال',
        '<div class="two">' + sfld('s-cat', 'الفئة', ['ملابس', 'أحذية', 'ألعاب', 'أدوات مدرسية', 'بطاطين', 'أخرى'], cat) + fld('s-sub', 'الصنف', 'text', 'قميص', top.ar) + '</div>' +
        '<div class="two">' + sfld('s-age', 'العمر', [['', 'غير محدد']].concat(ages), '') + sfld('s-center', 'المركز', co, state.center || '') + '</div>' +
        '<div class="two">' + fld('s-qty', 'الكمية', 'number', '1', '1') + '<div class="field" style="justify-content:flex-end"><button class="btn btn-primary" id="scan-save">حفظ في المخزون</button></div></div>' +
        '<div class="tiny muted" style="margin-top:8px">لو الصنف موجود بنفس الفئة والعمر والمركز، الكمية بتتضاف عليه.</div>',
        '', btn('صورة تانية', 'ghost', 'camera', 'id="scan-again"'));
  }

  function bindScan() {
    var drop = document.getElementById('scan-drop'), file = document.getElementById('scan-file');
    if (!drop || !file) return;
    var eng = document.getElementById('scan-eng');
    if (eng && window.Pasma) {
      eng.textContent = 'جاري تجهيز الموديل… أول مرة بيحمّل حوالي 21 ميجا وبيتخزن على الجهاز بعد كده.';
      window.Pasma.ready().then(function () { eng.textContent = 'الموديل جاهز.'; })
        .catch(function (e) { eng.textContent = 'تعذر تجهيز الموديل: ' + (e && e.message ? e.message : 'خطأ'); });
    }
    drop.onclick = function () { file.click(); };
    var again = document.getElementById('scan-again');
    file.onchange = async function () {
      var f = file.files && file.files[0];
      if (!f) return;
      var out = document.getElementById('scan-out');
      var prev = document.getElementById('scan-preview');
      var url = URL.createObjectURL(f);
      prev.innerHTML = '<img id="scan-img" src="' + url + '" style="max-width:100%;max-height:320px;border-radius:var(--r-in);display:block;margin:0 auto">';
      out.innerHTML = '<div class="card card-pad" style="margin-top:14px"><span class="muted" style="font-size:13px">جاري تحليل الصورة…</span></div>';
      try {
        var img = document.getElementById('scan-img');
        if (img.decode) { try { await img.decode(); } catch (e) {} }
        var r = await window.Pasma.classify(img);
        var top = r.top[0];
        var co = await centerOpts();
        out.innerHTML = scanForm(top, r, co);
        bindScanSave();
      } catch (e) {
        out.innerHTML = '<div class="card card-pad" style="margin-top:14px"><div class="strong" style="font-size:13.5px">تعذر تحليل الصورة</div><div class="page-sub" style="margin-top:6px">' + esc(e && e.message ? e.message : 'خطأ غير متوقع') + '</div></div>';
      }
    };
  }

  function bindScanSave() {
    var b = document.getElementById('scan-save');
    var again = document.getElementById('scan-again');
    if (again) again.onclick = function () { render(); };
    if (!b) return;
    b.onclick = async function () {
      var cat = V('s-cat'), sub = V('s-sub'), age = V('s-age'), center = V('s-center') || null, qty = Number(V('s-qty')) || 1;
      if (!sub) { toast('اكتب اسم الصنف'); return; }
      b.disabled = true; b.textContent = 'جاري الحفظ...';
      try {
        var inv = await safeSel('inventory');
        var ex = inv.filter(function (x) { return x.category === cat && x.subcategory === sub && (x.age_group || '') === age && (x.center_id || null) === center; })[0];
        if (ex) await mut(sb.from('inventory').update({ quantity: Number(ex.quantity || 0) + qty, updated_at: new Date().toISOString() }).eq('id', ex.id));
        else await mut(sb.from('inventory').insert({ category: cat, subcategory: sub, age_group: age || 'غير محدد', center_id: center, quantity: qty, min_quantity: LOW }));
        toast('تمت إضافة ' + qty + ' إلى المخزون');
        go('inventory');
      } catch (e) {
        b.disabled = false; b.textContent = 'حفظ في المخزون';
        toast('تعذر الحفظ: ' + (e && e.message ? e.message : 'خطأ'));
      }
    };
  }

  /* ---------- router ---------- */
  function allowed(s) {
    if (s === 'settings') return true;
    var base = PARENT[s] || s;
    var groups = NAV[state.role] || [];
    var has = function (key) { return groups.some(function (g) { return g[1].some(function (i) { return i[0] === key; }); }); };
    // a family file opens from the beneficiaries screen too
    return has(base) || has(s) || (base === 'families' && has('beneficiaries'));
  }
  var renderSeq = 0;
  function skLine(w, h, extra) { return '<div class="sk sk-line ' + (w || '') + (h ? ' ' + h : '') + '"' + (extra ? ' style="' + extra + '"' : '') + '></div>'; }
  function skRows(n) {
    var out = '';
    for (var i = 0; i < (n || 6); i++) {
      out += '<div class="sk-row"><div class="sk sk-av"></div><div style="flex:1">' +
        skLine('w55', '', 'margin:0 0 7px') + skLine('w30', '', 'margin:0;height:9px') + '</div>' +
        '<div class="sk sk-line" style="width:72px;margin:0"></div>' +
        '<div class="sk sk-line" style="width:44px;margin:0"></div></div>';
    }
    return out;
  }
  function skeleton(screen) {
    var head = '<div style="margin:6px 0 22px">' + skLine('w30', '', 'height:11px;margin-bottom:12px') +
      '<div class="sk sk-line h26 w40" style="margin:0 0 8px"></div>' + skLine('w55', '', 'height:10px;margin:0') + '</div>';
    if (screen === 'home') {
      return '<div class="sk-wrap">' + head +
        '<div class="sk sk-hero"></div>' +
        '<div class="sk-kpis">' + [1,2,3,4].map(function () { return '<div class="sk-kpi">' + skLine('w40', '', 'height:9px') + skLine('w70', 'h18', 'margin:14px 0 8px') + skLine('w30', '', 'height:9px;margin:0') + '</div>'; }).join('') + '</div>' +
        '<div class="sk-grid" style="grid-template-columns:1.45fr 1fr">' +
          '<div class="sk-card">' + skLine('w30', '', 'height:11px;margin-bottom:18px') + '<div class="sk sk-block" style="height:170px"></div></div>' +
          '<div class="sk-card">' + skLine('w40', '', 'height:11px;margin-bottom:18px') + skRows(4) + '</div>' +
        '</div></div>';
    }
    if (state.arg) {
      return '<div class="sk-wrap">' + head +
        '<div class="sk-grid" style="grid-template-columns:310px 1fr">' +
          '<div class="sk-card">' + '<div style="display:flex;gap:12px;align-items:center;margin-bottom:18px"><div class="sk sk-av" style="width:46px;height:46px;flex:0 0 46px"></div><div style="flex:1">' + skLine('w70','','margin:0 0 7px') + skLine('w40','','margin:0;height:9px') + '</div></div>' + skLine('w85') + skLine('w70') + skLine('w55','','margin:0') + '</div>' +
          '<div class="sk-card">' + skLine('w30', '', 'height:11px;margin-bottom:16px') + '<div class="sk sk-block" style="height:220px;margin-bottom:16px"></div>' + skRows(3) + '</div>' +
        '</div></div>';
    }
    return '<div class="sk-wrap">' + head +
      '<div class="sk-kpis">' + [1,2,3,4].map(function () { return '<div class="sk-kpi">' + skLine('w40', '', 'height:9px') + skLine('w70', 'h18', 'margin:14px 0 8px') + skLine('w30', '', 'height:9px;margin:0') + '</div>'; }).join('') + '</div>' +
      '<div class="sk-card"><div style="display:flex;gap:8px;margin-bottom:16px">' + skLine('w30','','width:90px;margin:0') + skLine('','','width:70px;margin:0') + skLine('','','width:80px;margin:0') + '</div>' + skRows(7) + '</div></div>';
  }
  async function render() {
    var my = ++renderSeq;
    if (!S[state.screen] || !allowed(state.screen)) state.screen = 'home';
    shell();
    var page = document.getElementById('page');
    document.getElementById('app').classList.remove('drawer-open'); document.getElementById('sidebar').classList.remove('open');
    page.innerHTML = skeleton(state.screen);
    state.missing = false;
    var html;
    try { html = await S[state.screen](); }
    catch (e) { html = '<div class="card card-pad" style="max-width:520px;margin:30px auto;text-align:center"><h3 style="font-size:16px;font-weight:800;margin-bottom:6px">تعذر تحميل البيانات</h3><p class="page-sub">' + esc(e.message) + '</p><button class="btn btn-primary" style="margin-top:14px" data-act="reload">إعادة المحاولة</button></div>'; }
    if (my !== renderSeq) return;
    page.innerHTML = (state.missing ? missingNote() : '') + html;
    window.scrollTo(0, 0);
    if (state.screen === 'new-shipment') bindShip();
    if (state.screen === 'scan') bindScan();
  }
  function bindShip() {
    var upd = function () { var n = 0, p = 0; document.querySelectorAll('.pick-qty').forEach(function (i) { var q = Number(i.value); if (q > 0) { n++; p += q; } }); var a = document.getElementById('sum-items'), b = document.getElementById('sum-pcs'); if (a) a.textContent = n; if (b) b.textContent = p; };
    document.querySelectorAll('.pick-qty').forEach(function (i) { i.addEventListener('input', function () { i.closest('.pick-row').classList.toggle('on', Number(i.value) > 0); upd(); }); });
  }
  function go(s) { location.hash = '#/' + s; }
  function fromHash() { var h = (location.hash || '').replace(/^#\//, '').split('/'); state.screen = h[0] || 'home'; state.arg = h[1] || null; return render(); }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-act]');
    if (a) {
      if (a.dataset.act === 'reload') { render(); return; }
      var fn = ACT[a.dataset.act];
      if (fn) { Promise.resolve(fn(a)).catch(function (err) { toast('تعذر تنفيذ الإجراء: ' + err.message); }); return; }
    }
    var t = e.target.closest('[data-go]'); if (t) { go(t.getAttribute('data-go')); return; }
    var r = e.target.closest('tr[data-href]'); if (r) { location.hash = r.getAttribute('data-href'); return; }
    if (e.target.closest('#bell-btn')) { var pnl = document.getElementById('notif-panel'); if (pnl) pnl.innerHTML = pnl.innerHTML ? '' : notifPanel(); return; }
    if (e.target.closest('#menu-btn')) { document.getElementById('sidebar').classList.toggle('open'); document.getElementById('app').classList.toggle('drawer-open'); return; }
    if (e.target.closest('#logout')) { (sb ? withTimeout(sb.auth.signOut(), 5000) : Promise.resolve()).then(function () { location.href = 'login.html'; }); return; }
    if (document.getElementById('app').classList.contains('drawer-open') && !e.target.closest('#sidebar')) { document.getElementById('sidebar').classList.remove('open'); document.getElementById('app').classList.remove('drawer-open'); }
  });
  window.addEventListener('hashchange', fromHash);

  /* ---------- notifications ---------- */
  async function loadNotifs() {
    try {
      var q = sb.from('notifications').select('*').order('created_at', { ascending: false }).limit(40);
      if (state.role !== 'super_admin') q = q.eq('user_id', state.uid);
      var r = await withTimeout(q, 8000);
      state.notifs = r && !r.__timeout && r.data ? r.data : [];
      state.unread = state.notifs.filter(function (n) { return !n.is_read; }).length;
    } catch (e) { state.notifs = []; state.unread = 0; }
  }
  function notifPanel() {
    var list = state.notifs || [];
    var body = list.length ? list.map(function (n) {
      return '<div data-act="notif-read" data-id="' + n.id + '" style="padding:11px 13px;border-bottom:1px solid var(--line);cursor:pointer' + (n.is_read ? ';opacity:.6' : '') + '">' +
        '<div style="font-size:12.5px;font-weight:800;margin-bottom:3px">' + esc(n.title || '') + '</div>' +
        '<div style="font-size:11.5px;color:var(--ink-2);line-height:1.7">' + esc(n.message || '') + '</div>' +
        '<div style="font-size:10.5px;color:var(--muted);margin-top:5px">' + esc(day(n.created_at)) + '</div></div>';
    }).join('') : '<div style="padding:24px 14px;text-align:center;color:var(--muted);font-size:12px">لا توجد إشعارات</div>';
    return '<div style="position:absolute;top:58px;left:18px;width:340px;max-height:430px;overflow:auto;background:var(--card);border:1px solid var(--line);border-radius:16px;box-shadow:0 18px 44px rgba(24,38,32,.16);z-index:80;text-align:right" dir="rtl">' +
      '<div style="padding:12px 14px;border-bottom:1px solid var(--line);font-size:12.5px;font-weight:800">الإشعارات' + (state.unread ? ' · ' + state.unread + ' جديد' : '') + '</div>' + body + '</div>';
  }

  /* ---------- boot: real Supabase session only ---------- */
  async function boot() {
    try {
      try { sb = window.KiswahRealtime.getClient(); } catch (e) {}
      if (sb && typeof sb.then === 'function') { sb = await withTimeout(sb, 8000); if (sb && sb.__timeout) sb = null; }
      if (!sb) { location.href = 'login.html'; return; }
      var sres = await withTimeout(sb.auth.getSession(), 8000);
      var session = sres && !sres.__timeout && sres.data ? sres.data.session : null;
      if (!session) { location.href = 'login.html'; return; }
      var res = await withTimeout(sb.from('profiles').select('*').eq('id', session.user.id).maybeSingle(), 8000);
      var row = res && !res.__timeout ? res.data : null;
      var role = row && row.role ? row.role : null;
      // The role comes only from the profiles table. Signup metadata is user-writable,
      // so it must never be trusted as a source of privileges.
      if (role !== 'admin' && role !== 'super_admin' && role !== 'supervisor' && role !== 'center_head') {
        try { await withTimeout(sb.auth.signOut(), 6000); } catch (e) {}
        location.href = 'login.html?err=role'; return;
      }
      state.role = role; state.uid = session.user.id; state.email = session.user.email;
      state.center = row && row.center_id ? row.center_id : null;
      state.name = ((row && (row.full_name || row.name)) || session.user.email || '').trim() || 'مشرف';
      state.hasName = !!realName(row);
      if (state.center) {
        try { var cq = await withTimeout(sb.from('centers').select('name').eq('id', state.center).maybeSingle(), 8000); state.centerName = cq && !cq.__timeout && cq.data ? cq.data.name : ''; } catch (e) {}
      }
      try { await withTimeout(sb.rpc('generate_notifications'), 8000); } catch (e) {}
      await loadNotifs();
      await fromHash();
    } catch (err) {
      document.getElementById('page').innerHTML = '<div class="card card-pad" style="max-width:520px;margin:40px auto;text-align:center"><h3 style="font-size:16px;font-weight:800;margin-bottom:6px">تعذر تحميل لوحة التحكم</h3><p class="page-sub">' + esc(err && err.message ? err.message : 'خطأ غير متوقع') + '</p><a class="btn btn-primary" href="login.html" style="margin-top:14px">العودة لتسجيل الدخول</a></div>';
    } finally {
      if (window.KiswahLoader) window.KiswahLoader.hide();
    }
  }
  boot();
})();
