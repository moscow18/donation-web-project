(function () {
  'use strict';
  var D = window.KD;
  var qs = new URLSearchParams(location.search);
  var state = { role: 'super_admin', name: 'سيف سكر', demo: false, screen: 'home', arg: null };

  /* ---------- icons ---------- */
  var P = {
    home:'<path d="M3 11 12 4l9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    gift:'<rect x="3" y="8" width="18" height="4"/><path d="M12 8v13M5 12v9h14v-9M7.5 8a2.5 2.5 0 1 1 4.5-1.5M16.5 8A2.5 2.5 0 1 0 12 6.5"/>',
    box:'<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
    users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>',
    star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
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
      ['العمليات', [['donations','التبرعات','gift'],['inventory','المخزون','box']]],
      ['المجتمع', [['families','الأسر','heart'],['ratings','التقييمات','star']]],
      ['الإدارة', [['staff','الموظفون','id'],['centers','المراكز','pin'],['reports','التقارير','doc'],['supervisors','المشرفون','shield']]]
    ],
    admin: [
      ['', [['home','الرئيسية','home']]],
      ['العمليات', [['needs','طلبات الاحتياجات','list'],['shipments','الشحنات','truck'],['donations','التبرعات','gift'],['inventory','المخزون','box']]],
      ['المجتمع', [['donors','المتبرعين','users'],['beneficiaries','المستفيدين','heart']]]
    ]
  };
  var TITLES = {
    home:'الرئيسية',donations:'التبرعات',donation:'تفاصيل التبرع',inventory:'المخزون',families:'الأسر',family:'ملف الأسرة',
    staff:'الموظفون',centers:'المراكز',supervisors:'المشرفون',ratings:'التقييمات',reports:'التقارير',
    needs:'طلبات الاحتياجات',shipments:'الشحنات','new-shipment':'شحنة جديدة',donors:'المتبرعين',beneficiaries:'المستفيدين'
  };
  var PARENT = { donation:'donations', family:'families', 'new-shipment':'shipments' };

  /* ---------- shell ---------- */
  function shell() {
    var sa = state.role === 'super_admin';
    var active = PARENT[state.screen] || state.screen;
    var nav = NAV[state.role].map(function (g) {
      return (g[0] ? '<div class="nav-label">' + g[0] + '</div>' : '') + g[1].map(function (i) {
        var badge = (i[0]==='needs' ? '<span class="badge">3</span>' : '');
        return '<button class="nav-item' + (active===i[0]?' active':'') + '" data-go="' + i[0] + '">' + ic(i[2]) + '<span>' + i[1] + '</span>' + badge + '</button>';
      }).join('');
    }).join('');
    document.getElementById('sidebar').innerHTML =
      '<div class="brand"><span class="mark">' + ic('hanger',20,1.7) + '</span><span class="name">كسوة</span></div>' +
      '<div class="role-pill"><i></i>' + (sa ? 'المشرف العام' : 'مسؤول المخزن') + '</div>' +
      '<nav class="nav">' + nav + '</nav>' +
      '<div class="foot"><button class="nav-item" data-go="settings">' + ic('gear') + '<span>الإعدادات</span></button>' +
      '<button class="nav-item" id="logout">' + ic('out') + '<span>تسجيل الخروج</span></button>' +
      '<div class="user-card"><span class="av">' + state.name.charAt(0) + '</span><div><div class="nm">' + state.name + '</div><div class="sb">' + (sa ? 'كل المراكز' : 'مخزن مدينة نصر') + '</div></div></div></div>';
    document.getElementById('topbar').innerHTML =
      '<button class="tb-icon menu-btn" id="menu-btn" aria-label="القائمة">' + ic('menu',18) + '</button>' +
      '<div class="tb-search">' + ic('search',15) + '<input placeholder="ابحث عن تبرع، أسرة، أو موظف…"></div><div class="tb-spacer"></div>' +
      (state.demo ? '<span class="demo-tag">عرض تجريبي</span>' : '') +
      '<span class="tb-pill">' + ic('cal',14) + 'نوفمبر 2026</span>' +
      (sa ? '<span class="tb-pill">' + ic('pin',14) + 'كل المراكز</span>' : '') +
      '<span class="tb-icon">' + ic('bell',16) + '<span class="dot"></span></span>';
  }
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
  function donut(parts, size) {
    var r = 46, c = 2*Math.PI*r, off = 0, total = parts.reduce(function (a,b) { return a+b.c; },0);
    var segs = parts.map(function (p) {
      var len = c * p.c / total, s = '<circle cx="60" cy="60" r="' + r + '" fill="none" stroke="' + p.v + '" stroke-width="14" stroke-dasharray="' + (len-2) + ' ' + (c-len+2) + '" stroke-dashoffset="' + (-off) + '" transform="rotate(-90 60 60)"/>';
      off += len; return s;
    }).join('');
    return '<div class="donut-wrap"><svg width="' + (size||150) + '" height="' + (size||150) + '" viewBox="0 0 120 120">' + segs + '</svg><div class="donut-center"><div class="v num">3,412</div><div class="l">قطعة</div></div></div>';
  }
  function legend() {
    return '<div class="legend">' + D.cats.map(function (c) { return '<div class="row"><span class="sw" style="background:' + c.v + '"></span>' + c.n + '<span class="pc num">' + c.c + '%</span></div>'; }).join('') + '</div>';
  }
  function bars() {
    return '<div class="bars">' + D.bars.map(function (b) {
      return '<div class="bar-g"><span style="height:' + b[0] + '%;background:#1E3B30"></span><span style="height:' + b[1] + '%;background:#A3B5A8"></span></div>';
    }).join('') + '</div><div class="bar-x">' + D.months.map(function (m) { return '<span>' + m + '</span>'; }).join('') + '</div>';
  }
  function donationsRows(n) {
    return D.donations.slice(0, n).map(function (r) {
      return ['<div class="cell-main">' + av(r[1]) + '<div><div class="t">' + r[1] + '</div><div class="s num">' + r[0] + '</div></div></div>', r[2], r[3], r[4], pill(r[5]), '<span class="dots">•••</span>'];
    });
  }
  var DH = ['المتبرع','المنطقة','الكمية','الفئة','الحالة',''];

  /* ---------- screens ---------- */
  var S = {};

  S.home = function () {
    var sa = state.role === 'super_admin';
    var greet = '<div class="page-head"><div><div class="page-title">صباح الخير، ' + state.name.split(' ')[0] + '</div><div class="page-sub">' + (sa ? 'ملخص كل المراكز اليوم' : 'ملخص مخزن مدينة نصر اليوم') + '</div></div><div class="head-actions">' +
      (sa ? btn('تصدير التقرير','ghost','down') + btn('تسجيل تبرع يدوي','primary','plus') : btn('شحنة جديدة','primary','plus','data-go="new-shipment"')) + '</div></div>';
    var hero = '<div class="hero"><div class="hero-top"><div><h2>أثر يكبر مع كل دائرة</h2><p>' + (sa ? 'إجمالي أثر كسوة على كل المراكز' : 'أثر مخزن مدينة نصر هذا الشهر') + '</p></div></div>' +
      '<div class="hero-stats"><div class="hero-stat"><div class="v num">12,480+</div><div class="l">قطعة تم التبرع بها</div></div><div class="hero-stat"><div class="v num">9,316</div><div class="l">قطعة وصلت لأسر</div></div><div class="hero-stat"><div class="v num">1,284</div><div class="l">أسرة مستفيدة</div></div><div class="hero-stat"><div class="v num">6</div><div class="l">مراكز نشطة</div></div></div></div>';
    var journey = card('رحلة القطعة الآن', '<div class="pipe pipe-j" style="margin:0"><div class="st" style="background:#F7F5F1;border-color:#EFEBE2"><div class="v num">184</div><div class="l" style="color:var(--muted)">تم التصوير</div></div><div class="st" style="background:#F7F5F1;border-color:#EFEBE2"><div class="v num">62</div><div class="l" style="color:var(--muted)">استلام في المركز</div></div><div class="st" style="background:#F7F5F1;border-color:#EFEBE2"><div class="v num">3,412</div><div class="l" style="color:var(--muted)">في المخزون</div></div><div class="st" style="background:#F7F5F1;border-color:#EFEBE2"><div class="v num">128</div><div class="l" style="color:var(--muted)">محجوزة لأسرة</div></div><div class="st" style="background:#F7F5F1;border-color:#EFEBE2"><div class="v num">9,316</div><div class="l" style="color:var(--muted)">تم التسليم</div></div></div>');
    var row2 = '<div class="split" style="margin-top:14px">' + card('حسب الفئة', '<div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap;justify-content:center">' + donut(D.cats,150) + legend() + '</div>','المخزون الحالي') +
      card('التبرعات على مدار 12 شهر', bars(), '', '<span class="tiny muted">● تبرعات &nbsp; <span style="color:#A3B5A8">●</span> تسليمات</span>') + '</div>';
    var alerts = '<div class="alert-card"><h3>' + ic('alert',16) + 'تحتاج انتباهك</h3>' +
      '<div class="alert-item"><span class="ic">' + ic('box',13) + '</span><div><div class="t">مخزون منخفض: جاكيتات 9-12</div><div class="s">متبقي 14 قطعة فقط</div></div><span class="go">' + ic('chev',14) + '</span></div>' +
      '<div class="alert-item warn"><span class="ic">' + ic('clock',13) + '</span><div><div class="t">' + (sa ? '4 أسر في انتظار التوثيق' : '3 طلبات احتياج مفتوحة') + '</div><div class="s">' + (sa ? 'أقدمها منذ 5 أيام' : 'أقربها موعد 4 ديسمبر') + '</div></div><span class="go">' + ic('chev',14) + '</span></div>' +
      '<div class="alert-item info"><span class="ic">' + ic('star',13) + '</span><div><div class="t">تقييم منخفض من مركز شبرا</div><div class="s">تقييم 1 من 5</div></div><span class="go">' + ic('chev',14) + '</span></div></div>';
    var latest = card('أحدث التبرعات', table(DH, donationsRows(5)), '', btn('عرض الكل','ghost','', 'data-go="donations"'));
    var tail = '<div class="split split-wide" style="margin-top:14px">' + latest + '<div>' + alerts + '</div></div>';
    return greet + hero + journey + row2 + tail;
  };

  S.donations = function () {
    var sa = state.role === 'super_admin';
    return head('التبرعات', 'كل التبرعات الواردة وحالة كل قطعة', btn('تصدير','ghost','down') + (sa ? btn('تسجيل تبرع يدوي','primary','plus') : '')) +
      (state.live ? kpis([['كل التبرعات',fmt(D.donations.length),'من قاعدة البيانات','gift'],['قيد المراجعة',fmt(D.donations.filter(function(x){return x[5]==='pending'}).length),'تحتاج قراراً','clock'],['في المخزون',fmt(D.donations.filter(function(x){return x[5]==='in_stock'}).length),'جاهزة','box'],['تم التسليم',fmt(D.donations.filter(function(x){return x[5]==='delivered'}).length),'وصلت لأسر','truck']]) : kpis([['كل التبرعات','2,841','+12% عن الشهر الماضي','gift','up'],['قيد المراجعة','62','تحتاج قراراً','clock'],['في المخزون','3,412','قطعة جاهزة','box'],['تم التسليم','9,316','قطعة وصلت لأسر','truck','up']])) +
      card('كل التبرعات', '<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:12px">' + tabs(['الكل','قيد المراجعة','في المخزون','محجوزة','تم التسليم','مرفوضة']) + '<span class="tb-search" style="margin-inline-start:auto;max-width:240px;padding:5px 12px">' + ic('search',14) + '<input placeholder="بحث"></span></div>' +
        '<div data-go-row="donation">' + table(['المتبرع','المنطقة','الكمية','الفئة','الحالة',''], donationsRows(8)) + '</div>' + pager(Math.min(8, D.donations.length), state.live ? D.donations.length : 2841));
  };

  S.donation = function () {
    var steps = [['تم التصوير','10 نوفمبر، 9:12 ص','done'],['استلام في المركز','10 نوفمبر، 1:40 م','done'],['مراجعة الجودة','11 نوفمبر، 11:05 ص','done'],['في المخزون','12 نوفمبر، 10:00 ص','now'],['محجوزة لأسرة','في انتظار الحجز',''],['تم التسليم','',''] ];
    var tl = '<div class="timeline">' + steps.map(function (s) { return '<div class="tl-item ' + s[2] + '"><span class="tl-dot">' + (s[2]==='done'?ic('check',11,2.4):'') + '</span><div><div class="tl-t">' + s[0] + '</div><div class="tl-s">' + s[1] + '</div></div></div>'; }).join('') + '</div>';
    var items = '<div class="items-grid">' + [['قميص قطن','4','#1E3B30'],['بنطلون جينز','3','#896B42'],['جاكيت شتوي','2','#A3B5A8'],['حذاء رياضي','2','#B79B6E'],['كنزة صوف','1','#5E7F6C']].map(function (i) {
      return '<div class="item-tile"><div class="ph" style="background:' + i[2] + '">' + ic('hanger',26,1.5) + '</div><div class="b"><span class="nm">' + i[0] + '</span><span class="q num">× ' + i[1] + '</span></div></div>'; }).join('') + '</div>';
    return head('تبرع KS-2841', 'مدينة نصر · 10 نوفمبر 2026', btn('رفض','ghost','x') + btn('قبول وإضافة للمخزون','primary','check')) +
      '<div class="detail-grid"><div class="side-col">' +
        '<section class="card profile-card"><div class="profile-top"><span class="av" style="width:44px;height:44px;border-radius:14px;background:#EFE6D7;color:#896B42;display:grid;place-items:center;font-weight:800">س</span><div><div class="strong">سيف سكر</div><div class="tiny muted">متبرع منذ 2025</div></div></div>' +
        '<div class="profile-stats"><div><div class="v num">14</div><div class="l">تبرعاً</div></div><div><div class="v num">186</div><div class="l">قطعة</div></div><div><div class="v num">4.9</div><div class="l">تقييم</div></div></div>' +
        '<div class="info-list"><div class="row"><span class="k">الهاتف</span><span class="v num" dir="ltr">+20 100 123 4567</span></div><div class="row"><span class="k">العنوان</span><span class="v">مدينة نصر، القاهرة</span></div><div class="row"><span class="k">طريقة التسليم</span><span class="v">استلام من المنزل</span></div></div></section>' +
        '<div class="code-card"><div class="l">رمز الاستلام</div><div class="c num">48 29 17</div><div class="s">يُعرض للمندوب عند الاستلام</div></div></div>' +
      '<div class="side-col">' +
        card('رحلة التبرع', tl) +
        card('القطع في التبرع', items, '12 قطعة') +
        '<div class="ai-card"><h4>' + ic('camera',15) + 'تحليل الصور بالذكاء الاصطناعي</h4><p>تم التعرف على 12 قطعة من 3 صور. الحالة العامة جيدة والمقاسات مطابقة للفئات العمرية.</p><div class="ai-stats"><div><div class="v num">96%</div><div class="l">دقة التعرف</div></div><div><div class="v num">12</div><div class="l">قطعة</div></div><div><div class="v">جيدة</div><div class="l">الحالة</div></div></div></div>' +
      '</div></div>';
  };

  S.inventory = function () {
    var sa = state.role === 'super_admin';
    var cats = ['ملابس','ألعاب','أحذية','أدوات مدرسية','بطاطين'];
    var cc = '<div class="cats">' + cats.map(function (c,i) { return '<div class="cat"><div class="thumb" style="background:' + tints[i] + '">' + ic(i===2?'box':'hanger',30,1.4) + '<span class="cnt num">' + fmt([1480,820,580,512,230][i]) + '</span></div><div class="body"><div class="nm">' + c + '</div><div class="sub">متاح للحجز</div><div class="track"><i style="width:' + [82,64,48,55,30][i] + '%"></i></div></div></div>'; }).join('') + '</div>';
    var shades = ['#F4EFE5','#E7DCC4','#D3C09A','#B79B6E','#896B42'];
    var heat = '<table class="hm"><thead><tr><th></th>' + D.ages.map(function (a) { return '<th>' + a + ' سنة</th>'; }).join('') + '</tr></thead><tbody>' + D.heat.map(function (r) {
      return '<tr><td class="lab">' + r[0] + '</td>' + r[1].map(function (v) { var s = Math.min(4, Math.floor(v/10)); return '<td class="num" style="background:' + shades[s] + ';color:' + (s>=3?'#fff':'#33403A') + '">' + v + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>' +
      '<div class="hm-legend">أقل<i style="background:#F4EFE5"></i><i style="background:#D3C09A"></i><i style="background:#896B42"></i>أكثر</div>';
    return head('المخزون', 'الكميات المتاحة حسب الفئة والعمر', btn('تصدير','ghost','down') + btn('تعديل كمية','primary','plus')) +
      kpis([['إجمالي القطع','3,412','في كل المراكز','box'],['محجوزة','128','لأسر موثّقة','heart'],['منخفضة المخزون','7','أصناف تحتاج توريد','alert','dn'],['أُضيف هذا الأسبوع','214','+8%','gift','up']]) +
      card('الفئات', cc) + '<div style="height:14px"></div>' +
      '<div class="split">' + card('خريطة المخزون حسب العمر', heat, 'عدد القطع') +
      card('أصناف منخفضة', table(['الصنف','المتاح','الحد الأدنى'], [['جاكيتات 9-12','<span class="pill pill-red num">14</span>','40'],['أحذية 3-5','<span class="pill pill-warn num">22</span>','40'],['بناطيل 13-16','<span class="pill pill-warn num">26</span>','40'],['بطاطين','<span class="pill pill-red num">9</span>','30']])) + '</div>';
  };

  S.families = function () {
    return head('الأسر', 'الأسر المسجلة وحالة التوثيق', btn('تصدير','ghost','down')) +
      kpis([['أسر مسجلة','1,284','+36 هذا الشهر','heart','up'],['موثّقة','1,198','93%','shield'],['قيد التحقق','86','تحتاج مراجعة','clock'],['استلمت هذا الشهر','412','أسرة','gift']]) +
      card('كل الأسر', '<div style="margin-bottom:12px">' + tabs(['الكل','موثّقة','قيد التحقق']) + '</div><div data-go-row="family">' +
        table(['الأسرة','المنطقة','الأفراد','الحالة','تبرعات مستلمة',''], D.families.map(function (f) { return ['<div class="cell-main">' + av(f[0].replace('أسرة ','')) + '<div><div class="t">' + f[0] + '</div><div class="s num">' + f[1] + '</div></div></div>', f[2], '<span class="num">' + f[3] + '</span>', pill(f[4]), '<span class="num">' + f[5] + '</span>', '<span class="dots">•••</span>']; })) + '</div>' + pager(6,1284));
  };

  S.family = function () {
    var kids = [['يوسف','8 سنوات','ذكر','مقاس 8'],['مريم','5 سنوات','أنثى','مقاس 5'],['آدم','11 سنة','ذكر','مقاس 11'],['ليلى','3 سنوات','أنثى','مقاس 3']];
    var kc = '<div class="kids">' + kids.map(function (k) { return '<div class="kid"><div class="hd">' + av(k[0]) + '<div><div class="t strong">' + k[0] + '</div><div class="tiny muted">' + k[1] + '</div></div></div><div class="kv"><span>الجنس</span><b>' + k[2] + '</b></div><div class="kv"><span>المقاس</span><b>' + k[3] + '</b></div></div>'; }).join('') + '</div>';
    var checks = [['صورة بطاقة الهوية',1],['إثبات السكن',1],['شهادة ميلاد الأطفال',1],['بحث اجتماعي',0],['زيارة ميدانية',0]];
    var cl = '<div class="checklist">' + checks.map(function (c) { return '<div class="check' + (c[1]?' done':'') + '"><span class="bx">' + (c[1]?ic('check',10,3):'') + '</span>' + c[0] + '</div>'; }).join('') + '</div>';
    var docs = '<div class="docs">' + ['بطاقة الهوية','إثبات السكن','شهادات الميلاد'].map(function (d) { return '<div class="doc"><span class="ic">' + ic('doc',14) + '</span><div><div class="strong">' + d + '</div><div class="tiny muted">PDF · 1.2 MB</div></div></div>'; }).join('') + '</div>';
    return head('أسرة آمنة سعيد', 'F-1041 · شبرا', btn('رفض','ghost','x') + btn('توثيق الأسرة','primary','shield')) +
      '<div class="detail-grid"><div class="side-col"><section class="card profile-card"><div class="profile-top"><span class="av" style="width:44px;height:44px;border-radius:14px;background:#EFE6D7;color:#896B42;display:grid;place-items:center;font-weight:800">آ</span><div><div class="strong">آمنة سعيد</div><div class="tiny muted">ربة الأسرة</div></div></div>' +
      '<div class="profile-stats"><div><div class="v num">4</div><div class="l">أفراد</div></div><div><div class="v num">3</div><div class="l">أطفال</div></div><div><div class="v num">0</div><div class="l">استلام</div></div></div>' +
      '<div class="info-list"><div class="row"><span class="k">الهاتف</span><span class="v num" dir="ltr">+20 111 555 0182</span></div><div class="row"><span class="k">العنوان</span><span class="v">شبرا، القاهرة</span></div><div class="row"><span class="k">الحالة</span>' + pill('review') + '</div></div></section>' +
      '<div class="privacy-card"><h4>' + ic('shield',14) + 'خصوصية الأسرة</h4><p>بيانات الأسرة لا تظهر للمتبرعين. تُستخدم فقط للتوثيق وتحديد المقاسات.</p></div></div>' +
      '<div class="side-col">' + card('الأطفال', kc, '4 أطفال') + '<div class="split split-eq">' + card('قائمة التوثيق', cl, '3 من 5') + card('المستندات', docs) + '</div></div></div>';
  };

  S.staff = function () {
    return head('الموظفون', 'فريق المراكز والمخازن', btn('تصدير','ghost','down') + btn('إضافة موظف','primary','plus')) +
      kpis([['كل الموظفين','48','في 6 مراكز','id'],['نشطون الآن','31','','check','up'],['أمناء مخازن','12','','box'],['مناديب توصيل','18','','truck']]) +
      card('قائمة الموظفين', '<div style="margin-bottom:12px">' + tabs(['الكل','مديرو مراكز','أمناء مخازن','مناديب']) + '</div>' + table(['الموظف','الدور','المركز','الحالة','آخر نشاط',''], D.staff.map(function (s) { return ['<div class="cell-main">' + av(s[0],1) + '<div class="t">' + s[0] + '</div></div>', s[1], s[2], pill(s[3]), s[4], '<span class="dots">•••</span>']; })) + pager(6,48));
  };

  S.centers = function () {
    return head('المراكز', 'مراكز الاستلام والتوزيع', btn('إضافة مركز','primary','plus')) +
      kpis([['مراكز نشطة','6','من 6','pin'],['متوسط الإشغال','69%','','box'],['استلام اليوم','94','قطعة','gift','up'],['تسليم اليوم','61','قطعة','truck','up']]) +
      '<div class="centers">' + D.centers.map(function (c) {
        var k = c[1] > 85 ? 'red' : c[1] > 70 ? 'warn' : '';
        return '<div class="center"><div class="hd">' + av(c[0].replace('مركز ',''),1) + '<span class="nm">' + c[0] + '</span>' + (c[1]>85 ? '<span class="pill pill-red">شبه ممتلئ</span>' : '<span class="pill pill-ok">متاح</span>') + '</div>' +
          '<div class="st"><div><div class="v num">' + c[2] + '</div><div class="l">قطعة</div></div><div><div class="v num">' + Math.round(c[1]/9) + '</div><div class="l">موظفين</div></div><div><div class="v num">' + Math.round(c[1]*1.4) + '</div><div class="l">تسليم/أسبوع</div></div></div>' +
          '<div class="cap"><span>السعة</span><b class="num">' + c[1] + '%</b></div><div class="track"><i class="' + k + '" style="width:' + c[1] + '%"></i></div><div class="tiny muted" style="margin-top:9px">المدير: ' + c[3] + '</div></div>'; }).join('') + '</div>';
  };

  S.supervisors = function () {
    return head('المشرفون', 'حسابات المشرفين وصلاحياتهم', btn('إضافة مشرف','primary','plus','id="add-sup"')) +
      kpis([['المشرفون','4','','shield'],['مشرف عام','1','','star'],['مسؤولو مخازن','3','','box'],['موقوفون','1','','x']]) +
      card('كل المشرفين', table(['المشرف','البريد','النطاق','الصلاحية','الحالة',''], D.supervisors.map(function (s) { return ['<div class="cell-main">' + av(s[0],1) + '<div class="t">' + s[0] + '</div></div>', '<span dir="ltr">' + s[1] + '</span>', s[2], s[3]==='super' ? '<span class="pill pill-gold">مشرف عام</span>' : '<span class="pill pill-info">مسؤول مخزن</span>', pill(s[4]), '<span class="dots">•••</span>']; })));
  };

  S.ratings = function () {
    var rb = '<div class="rating-box"><div class="big num">4.7</div><div class="stars">★★★★★</div><div class="cnt">من 1,082 تقييم</div>' + [[5,78],[4,15],[3,4],[2,2],[1,1]].map(function (r) { return '<div class="rrow"><span class="num">' + r[0] + '★</span><span class="bar"><i style="width:' + r[1] + '%"></i></span><span class="n num">' + r[1] + '%</span></div>'; }).join('') + '</div>';
    var rv = D.reviews.map(function (r) { return '<div class="review' + (r[4]?' flag':'') + '"><div class="hd">' + av(r[0]) + '<span class="nm">' + r[0] + '</span><span class="stars">' + '★'.repeat(r[1]) + '☆'.repeat(5-r[1]) + '</span></div><p>' + r[2] + '</p><div class="meta"><span>' + r[3] + '</span>' + (r[4] ? '<span class="pill pill-red">يحتاج متابعة</span>' : '') + '</div></div>'; }).join('');
    return head('التقييمات', 'آراء المتبرعين والأسر عن التجربة', btn('تصدير','ghost','down')) +
      '<div class="split split-rate">' + '<div>' + rb + '<div style="height:14px"></div>' + card('حسب المركز', table(['المركز','التقييم'], D.centers.map(function (c,i) { return [c[0], '<b class="num">' + [4.9,4.8,4.7,4.6,4.2,4.8][i] + '</b> ★']; }))) + '</div>' +
      card('أحدث التقييمات', '<div style="margin-bottom:6px">' + tabs(['الكل','منخفضة','الأعلى']) + '</div>' + rv);
  };

  S.reports = function () {
    var rows = [['تقرير التبرعات الشهري','نوفمبر 2026'],['حركة المخزون','آخر 30 يوم'],['أداء المراكز','ربع سنوي'],['الأسر المستفيدة','نوفمبر 2026'],['تقييمات الخدمة','نوفمبر 2026']];
    return head('التقارير', 'تصدير بيانات المنصة', btn('إنشاء تقرير','primary','plus')) +
      '<div class="split">' + card('تقارير جاهزة', rows.map(function (r) { return '<div class="report-row"><span class="ic">' + ic('doc',13) + '</span><div><div class="t">' + r[0] + '</div><div class="s">' + r[1] + '</div></div><div class="btns"><button class="btn btn-sm btn-ghost xl">Excel</button><button class="btn btn-sm btn-ghost pdf">PDF</button></div></div>'; }).join('')) +
      card('تقرير مخصص', '<div class="field"><label>نوع التقرير</label><select class="input"><option>التبرعات</option><option>المخزون</option><option>الأسر</option></select></div><div class="two"><div class="field"><label>من</label><input class="input" value="2026-11-01" dir="ltr"></div><div class="field"><label>إلى</label><input class="input" value="2026-11-30" dir="ltr"></div></div><div class="field"><label>المركز</label><select class="input"><option>كل المراكز</option></select></div>' + btn('تصدير','primary','down')) + '</div>' +
      '<div style="height:14px"></div>' + card('ملخص الشهر', '<div class="two" style="gap:18px"><div>' + bars() + '</div><div style="display:flex;gap:18px;align-items:center;justify-content:center;flex-wrap:wrap">' + donut(D.cats,140) + legend() + '</div></div>');
  };

  S.needs = function () {
    return head('طلبات الاحتياجات', 'طلبات الجمعيات والمراكز', btn('شحنة جديدة','primary','plus','data-go="new-shipment"')) +
      kpis([['طلبات مفتوحة','3','تحتاج شحنة','list','dn'],['تمت تلبيتها','2','هذا الأسبوع','check','up'],['قطع مطلوبة','255','','box'],['أقرب موعد','4 ديسمبر','','cal']]) +
      card('كل الطلبات', '<div style="margin-bottom:12px">' + tabs(['الكل','مفتوحة','تمت تلبيتها']) + '</div>' + table(['الطلب','الجهة','المطلوب','الكمية','الموعد','الحالة',''], D.needs.map(function (n) { return ['<span class="num strong">' + n[0] + '</span>', n[1], n[2], n[3], '<span class="num">' + n[4] + '</span>', pill(n[5]), n[5]==='open' ? '<button class="btn btn-sm btn-primary" data-go="new-shipment">تجهيز شحنة</button>' : '<span class="dots">•••</span>']; })));
  };

  S['new-shipment'] = function () {
    var picks = [['قمصان قطن','1,120 متاح','#1E3B30',1],['بناطيل','840 متاح','#896B42',1],['جاكيتات شتوي','14 متاح','#A3B5A8',0]];
    var blk = function (age, list) { return '<div class="age-block"><div class="hd"><h4>' + age + '</h4><span class="s">اختر الأصناف والكميات</span></div>' + list.map(function (p) { return '<div class="pick-row' + (p[3]?' on':'') + '"><span class="ph" style="background:' + p[2] + '">' + ic('hanger',18,1.5) + '</span><div><div class="nm">' + p[0] + '</div><div class="s">' + p[1] + '</div></div><span class="chk">' + (p[3]?ic('check',10,3):'') + '</span></div>'; }).join('') + '</div>'; };
    return head('شحنة جديدة', 'جهّز شحنة لطلب REQ-310 · دار الأمل', btn('حفظ كمسودة','ghost') + btn('تأكيد الشحنة','primary','truck')) +
      '<div class="ship-grid"><div>' + blk('0-5 سنوات', picks) + blk('6-12 سنة', picks.slice(0,2)) +
        '<div class="warn-box">' + ic('alert',14) + '<span>جاكيتات الأطفال (0-5) متاحة بكمية 14 فقط. الطلب يحتاج 20.</span></div></div>' +
      '<div class="side-col">' + card('تفاصيل التسليم', '<div class="field"><label>الجهة المستلمة</label><input class="input" value="دار الأمل"></div><div class="field"><label>موعد التسليم</label><div class="slots"><button class="slot on">4 ديسمبر</button><button class="slot">5 ديسمبر</button><button class="slot">6 ديسمبر</button></div></div><div class="field"><label>وقت الاستلام</label><div class="slots"><button class="slot on">10 ص</button><button class="slot">1 م</button><button class="slot">4 م</button></div></div>') +
      '<div class="dark-card"><div class="row"><span>الأصناف</span><b class="num">5</b></div><div class="row"><span>إجمالي القطع</span><b class="num">60</b></div><div class="row"><span>المندوب</span><b>ياسر عوض</b></div><div class="sep"></div><div class="row"><span>الحالة</span><b>مسودة</b></div></div></div></div>';
  };

  S.shipments = function () {
    return head('الشحنات', 'الشحنات الصادرة للجمعيات', btn('شحنة جديدة','primary','plus','data-go="new-shipment"')) +
      kpis([['كل الشحنات','128','','truck'],['جاهزة للشحن','1','','box'],['في الطريق','1','','clock'],['تم التسليم','126','','check','up']]) +
      card('كل الشحنات', '<div style="margin-bottom:12px">' + tabs(['الكل','جاهزة','في الطريق','تم التسليم']) + '</div>' + table(['الشحنة','الجهة','الكمية','الموعد','الحالة',''], D.shipments.map(function (s) { return ['<span class="num strong">' + s[0] + '</span>', s[1], s[2], '<span class="num">' + s[3] + '</span>', pill(s[4]), '<span class="dots">•••</span>']; })));
  };

  S.donors = function () {
    return head('المتبرعين', 'كل من تبرع عبر كسوة', btn('تصدير','ghost','down')) +
      kpis([['كل المتبرعين','3,904','+142 هذا الشهر','users','up'],['نشطون','1,216','تبرعوا آخر 90 يوم','heart'],['متبرعون متكررون','782','20%','star'],['متوسط القطع','7.4','لكل تبرع','gift']]) +
      card('قائمة المتبرعين', table(['المتبرع','المنطقة','التبرعات','القطع','آخر تبرع',''], D.donors.slice(0,7).map(function (d,i) { return ['<div class="cell-main">' + av(d) + '<div class="t">' + d + '</div></div>', ['مدينة نصر','المعادي','الجيزة','التجمع','شبرا','الهرم','الزمالك'][i], '<span class="num">' + [14,9,7,6,5,5,3][i] + '</span>', '<span class="num">' + [186,102,88,60,64,41,30][i] + '</span>', '<span class="num">2026-11-' + (28-i*2) + '</span>', '<span class="dots">•••</span>']; })) + pager(7,3904));
  };

  S.beneficiaries = function () {
    return head('المستفيدين', 'الأسر المستلمة لمخزنك', btn('تصدير','ghost','down')) +
      kpis([['أسر مستفيدة','412','هذا الشهر','heart','up'],['قطع مُسلّمة','3,126','','truck'],['أسر جديدة','36','','plus'],['متوسط القطع','7.6','للأسرة','gift']]) +
      card('الأسر المستفيدة', table(['الأسرة','المنطقة','الأفراد','آخر استلام',''], D.beneficiaries.map(function (b) { return ['<div class="cell-main">' + av(b[0].replace('أسرة ','')) + '<div><div class="t">' + b[0] + '</div><div class="s num">' + b[1] + '</div></div></div>', b[2], '<span class="num">' + b[3] + '</span>', b[4], '<span class="dots">•••</span>']; })) + pager(4,412));
  };

  S.settings = function () { return head('الإعدادات', 'تفضيلات الحساب', '') + card('الحساب', '<div class="two"><div class="field"><label>الاسم</label><input class="input" value="' + state.name + '"></div><div class="field"><label>البريد</label><input class="input" dir="ltr" value="admin@kiswah.org"></div></div>' + btn('حفظ','primary','check')); };

  /* ---------- modal ---------- */
  function openModal() {
    document.getElementById('modal-root').innerHTML = '<div class="overlay" id="ov"><div class="modal"><div class="mh"><h3>إضافة مشرف جديد</h3><button class="x" id="mx">' + ic('x',14) + '</button></div><div class="mb">' +
      '<p class="page-sub" style="margin-bottom:12px">سيصل للمشرف رابط لتعيين كلمة المرور على بريده.</p>' +
      '<div class="two"><div class="field"><label>الاسم الكامل</label><input class="input" placeholder="الاسم"></div><div class="field"><label>رقم الهاتف</label><input class="input" dir="ltr" placeholder="+20"></div></div>' +
      '<div class="field"><label>البريد الإلكتروني</label><input class="input" dir="ltr" placeholder="name@kiswah.org"></div>' +
      '<div class="two"><div class="field"><label>الصلاحية</label><select class="input"><option>مسؤول مخزن</option><option>مشرف عام</option></select></div><div class="field"><label>المركز</label><select class="input"><option>مدينة نصر</option><option>المعادي</option><option>الجيزة</option></select></div></div>' +
      '</div><div class="mf"><button class="btn btn-primary" id="msave">إضافة المشرف</button><button class="btn btn-ghost" id="mx2">إلغاء</button></div></div></div>';
    var close = function () { document.getElementById('modal-root').innerHTML = ''; };
    ['mx','mx2','msave','ov'].forEach(function (id) { var e = document.getElementById(id); if (e) e.onclick = function (ev) { if (id!=='ov' || ev.target===e) close(); }; });
  }

  /* ---------- router ---------- */
  function allowed(s) {
    var base = PARENT[s] || s;
    if (s === 'settings') return true;
    return NAV[state.role].some(function (g) { return g[1].some(function (i) { return i[0] === base || i[0] === s; }); }) || (s==='new-shipment' && state.role==='admin');
  }
  function render() {
    if (!allowed(state.screen)) state.screen = 'home';
    shell();
    var LIVE_SCREENS = { donations:1, settings:1 };
    var note = (state.live && !LIVE_SCREENS[state.screen]) ? '<div class="warn-box" style="margin:0 0 14px;background:var(--warn-bg);border-color:#EBDFCB;color:#7A5A22">' + ic('alert',14) + '<span>' + (state.screen === 'home' ? 'جدول أحدث التبرعات حقيقي. باقي الأرقام والرسوم تجريبية حتى تُنشأ جداولها.' : 'هذه الشاشة تعرض بيانات تجريبية. الجدول الخاص بها لم يُنشأ في قاعدة البيانات بعد.') + '</span></div>' : '';
    document.getElementById('page').innerHTML = note + S[state.screen]();
    document.getElementById('app').classList.remove('drawer-open');
    document.getElementById('sidebar').classList.remove('open');
    window.scrollTo(0, 0);
    var add = document.getElementById('add-sup'); if (add) add.onclick = openModal;
    if (qs.get('modal') === 'supervisor' && state.screen === 'supervisors') openModal();
  }
  function go(s) { location.hash = '#/' + s; }
  function fromHash() { var h = (location.hash || '').replace(/^#\//, ''); state.screen = S[h] ? h : 'home'; render(); }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-go]'); if (t) { go(t.getAttribute('data-go')); return; }
    var r = e.target.closest('[data-go-row]'); if (r && e.target.closest('tbody tr')) { go(r.getAttribute('data-go-row')); return; }
    if (e.target.closest('#menu-btn')) { document.getElementById('sidebar').classList.toggle('open'); document.getElementById('app').classList.toggle('drawer-open'); return; }
    if (e.target.closest('#logout')) {
      var sb = window.KiswahRealtime && window.KiswahRealtime.getClient && window.KiswahRealtime.getClient();
      (sb && !state.demo ? sb.auth.signOut() : Promise.resolve()).finally(function () { location.href = 'login.html'; });
    }
    if (document.getElementById('app').classList.contains('drawer-open') && !e.target.closest('#sidebar')) { document.getElementById('sidebar').classList.remove('open'); document.getElementById('app').classList.remove('drawer-open'); }
  });
  window.addEventListener('hashchange', fromHash);

  /* ---------- boot: real session first, demo only via ?demo= with no session ---------- */
  var SMAP = { 'قيد المراجعة':'pending','تم الاستلام':'received','في المخزون':'in_stock','محجوزة':'reserved','تم التسليم':'delivered','مرفوض':'rejected','مرفوضة':'rejected','مقبول':'approved' };
  async function loadLive(sb) {
    var r = await withTimeout(sb.from('donations').select('*').order('created_at', { ascending: false }).limit(200), 10000);
    if (!r || r.__timeout || r.error || !r.data) return false;
    state.live = true;
    state.total = r.data.length;
    D.donations = r.data.map(function (x) {
      var d = new Date(x.created_at);
      return ['KS-' + String(x.id).slice(0, 4).toUpperCase(), x.donor_name || 'متبرع', x.pickup_mode || '—', (x.actual_pieces_count || x.pieces_count || 0) + ' قطعة',
        x.confirmed_category || x.suggested_category || '—', SMAP[x.status] || 'pending'];
    });
    return true;
  }
  function withTimeout(pr, ms) {
    return Promise.race([pr, new Promise(function (r) { setTimeout(function () { r({ __timeout: true }); }, ms); })]);
  }

  async function boot() {
    try {
      var demo = qs.get('demo');
      var sb = null;
      try { sb = window.KiswahRealtime.getClient(); } catch (e) {}
      if (sb && typeof sb.then === 'function') { sb = await withTimeout(sb, 8000); if (sb && sb.__timeout) sb = null; }

      var session = null;
      if (sb) {
        var sres = await withTimeout(sb.auth.getSession(), 8000);
        session = sres && !sres.__timeout && sres.data ? sres.data.session : null;
      }

      if (session) {
        var res = await withTimeout(sb.from('profiles').select('*').eq('id', session.user.id).maybeSingle(), 8000);
        var row = res && !res.__timeout ? res.data : null;
        var role = row && row.role ? row.role : null;
        if (!role) {
          var u = await withTimeout(sb.auth.getUser(), 8000);
          var user = u && !u.__timeout && u.data ? u.data.user : null;
          var meta = (user && user.user_metadata) || {};
          role = meta.role || meta.user_role || null;
        }
        if (role !== 'admin' && role !== 'super_admin') {
          try { await withTimeout(sb.auth.signOut(), 6000); } catch (e) {}
          location.href = 'login.html?err=role';
          return;
        }
        state.role = role;
        try { await loadLive(sb); } catch (e) {}
        state.name = ((row && (row.full_name || row.name)) || session.user.email || '').trim() || state.name;
      } else if (demo === 'admin' || demo === 'super_admin') {
        state.demo = true; state.role = demo; state.name = demo === 'admin' ? 'هبة جمال' : 'سيف سكر';
      } else {
        location.href = 'login.html';
        return;
      }

      fromHash();
    } catch (err) {
      document.getElementById('page').innerHTML = '<div class="card card-pad" style="max-width:520px;margin:40px auto;text-align:center">' +
        '<h3 style="font-size:16px;font-weight:800;margin-bottom:6px">تعذر تحميل لوحة التحكم</h3>' +
        '<p class="page-sub">' + (err && err.message ? err.message : 'خطأ غير متوقع') + '</p>' +
        '<a class="btn btn-primary" href="login.html" style="margin-top:14px">العودة لتسجيل الدخول</a></div>';
    } finally {
      if (window.KiswahLoader) window.KiswahLoader.hide();
    }
  }

  boot();
})();
