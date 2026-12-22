/*!
 * bao-gia-tracker.js — ghi hành vi khách xem trang báo giá.
 *
 * Cách dùng trên trang báo giá cho khách:
 *
 *   <script src="bao-gia-tracker.js"></script>
 *   <script>
 *     const tracker = BaoGiaTracker.start({
 *       endpoint: 'https://<project>.supabase.co/functions/v1/track',
 *       token: '<public_token của bản báo giá>',
 *       scrollEl: document.getElementById('q') || null, // null = cả trang (window)
 *       viewMode: matchMedia('(max-width: 900px)').matches ? 'phone' : 'web',
 *       sectionName: id => '...'                         // tên hiển thị của phần, dùng trong mô tả sự kiện
 *     });
 *     // Các phần cần đo gắn data-sec: data-sec="head", data-sec="i<item_id>", data-sec="total"
 *     // Thao tác do trang tự báo:
 *     tracker.event('pick', 'Đổi phương án · Tủ bếp: Melamine → Acrylic (+2.025.000đ)', 'i<item_id>', {from, to, diff});
 *     tracker.setChoices({options:{...}, removed:[...]}, customerTotal, baseTotal);
 *     tracker.setModalOpen(true/false);  // khi mở/đóng album ảnh: tạm dừng tính giờ
 *   </script>
 *
 * Tự động ghi: open, close, pause/resume, cuộn sâu nhất, thời gian từng phần (theo hệ số vị trí),
 * cuộn ngược (back), lần đầu xem tổng tiền (total), sao chép (copy), phóng to (zoom),
 * rê chuột lâu (hover, máy tính), phím PrintScreen (shot), thiết bị và mã máy.
 * Dữ liệu được ghi tạm vào localStorage trước khi gửi, gửi bù ở lần mở sau nếu bị mất.
 */
(function (global) {
  'use strict';

  var ZONES = [[0, 0.5, 1.0], [0.5, 0.667, 0.7], [0.667, 1, 0.3]]; // [từ, đến, hệ số] theo chiều cao màn hình
  var IDLE_MS = 30000, TICK_MS = 250;
  var IPHONES = {
    '375x667@2': 'iPhone 6/7/8/SE', '414x736@3': 'iPhone 6/7/8 Plus', '375x812@3': 'iPhone X/XS/11 Pro/12 mini/13 mini',
    '414x896@2': 'iPhone XR/11', '414x896@3': 'iPhone XS Max/11 Pro Max', '390x844@3': 'iPhone 12/13/14',
    '428x926@3': 'iPhone 12/13 Pro Max, 14 Plus', '393x852@3': 'iPhone 14 Pro/15/15 Pro/16',
    '430x932@3': 'iPhone 14 Pro Max/15 Plus/15 Pro Max/16 Plus', '402x874@3': 'iPhone 16 Pro', '440x956@3': 'iPhone 16 Pro Max'
  };

  function ls(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null'); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }
  function uuid() { return (global.crypto && crypto.randomUUID) ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) { var r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); }); }

  function deviceCode() {
    var id = ls('bg_device_id');
    if (!id) { id = 'TB-' + Math.random().toString(36).slice(2, 6).toUpperCase(); ls('bg_device_id', id); }
    return id;
  }

  function readDevice() {
    var ua = navigator.userAgent, d = {}, m;
    var w = Math.min(screen.width, screen.height), h = Math.max(screen.width, screen.height), dpr = Math.round(global.devicePixelRatio || 1);
    d.man_hinh = w + '×' + h; d.ty_le_diem_anh = global.devicePixelRatio || 1;
    if (/iPhone|iPad|iPod/.test(ua)) {
      d.loai = /iPad/.test(ua) ? 'iPad' : 'iPhone';
      m = ua.match(/OS (\d+)[_.](\d+)/); d.he_dieu_hanh = 'iOS ' + (m ? m[1] + '.' + m[2] : '?');
      d.mau_may = d.loai === 'iPhone' ? (IPHONES[w + 'x' + h + '@' + dpr] || 'iPhone màn hình ' + w + '×' + h) : 'iPad';
      d.mau_may_uoc_doan = true;
    } else if (/Android/.test(ua)) {
      d.loai = 'Android'; m = ua.match(/Android ([\d.]+);\s*([^;)]+)/);
      var hidden = !m || m[2] === 'K';
      d.he_dieu_hanh = hidden ? 'Android (trình duyệt ẩn phiên bản)' : 'Android ' + m[1];
      d.mau_may = hidden ? '' : m[2].replace(/ Build.*/, '');
    } else if (/Windows/.test(ua)) { d.loai = 'Máy tính'; d.he_dieu_hanh = 'Windows'; d.mau_may = 'Máy tính Windows'; }
    else if (/Macintosh/.test(ua)) { d.loai = 'Máy tính'; d.he_dieu_hanh = 'macOS'; d.mau_may = 'Máy Mac'; }
    else { d.loai = 'Khác'; d.he_dieu_hanh = ''; d.mau_may = ''; }
    d.trinh_duyet = /Zalo/i.test(ua) ? 'Trong ứng dụng Zalo' : /FBAN|FBAV|FB_IAB/.test(ua) ? 'Trong ứng dụng Facebook/Messenger'
      : /coc_coc/i.test(ua) ? 'Cốc Cốc' : /SamsungBrowser/.test(ua) ? 'Samsung Internet' : /EdgA?\//.test(ua) ? 'Edge'
      : /CriOS|Chrome\//.test(ua) ? 'Chrome' : /Firefox|FxiOS/.test(ua) ? 'Firefox' : /Safari/.test(ua) ? 'Safari' : 'Khác';
    d.ngon_ngu = navigator.language || '';
    try { d.mui_gio = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) {}
    d.user_agent = ua;
    return d;
  }

  function start(opts) {
    if (!opts || !(opts.endpoint || opts.transport) || !opts.token) throw new Error('BaoGiaTracker: thiếu endpoint hoặc token');
    var scrollEl = opts.scrollEl || null;
    var secName = opts.sectionName || function (id) { return id; };
    var QKEY = 'bg_pending_' + opts.token;

    var S = {
      id: uuid(), device_code: deviceCode(), device: readDevice(), view_mode: opts.viewMode || 'phone',
      started_at: new Date().toISOString(), ended_at: null, active_ms: 0, max_depth: 0,
      section_ms: {}, segments: [], final_choices: null, customer_total: null, base_total: null
    };
    var startT = Date.now(), seq = 0, events = [], sentSeq = 0;
    var lastAct = Date.now(), lastTick = Date.now(), paused = false, modalOpen = false;
    var lastSeg = null, sawTotal = false, lastTop = 0, upFrom = null, scrollStop = null;
    var hov = null, hovT = 0, hovLogged = false, zoomed = false, closed = false;

    // ---------- tiện ích vị trí ----------
    function viewRect() {
      if (scrollEl) return scrollEl.getBoundingClientRect();
      return { top: 0, bottom: global.innerHeight, height: global.innerHeight };
    }
    function scrollTop() { return scrollEl ? scrollEl.scrollTop : (global.scrollY || document.documentElement.scrollTop); }
    function scrollH() { return scrollEl ? scrollEl.scrollHeight : document.documentElement.scrollHeight; }
    function clientH() { return scrollEl ? scrollEl.clientHeight : global.innerHeight; }
    function root() { return scrollEl || document; }
    function centerSec() {
      var r = viewRect(), y = r.top + r.height * 0.35, best = 'head';
      root().querySelectorAll('[data-sec]').forEach(function (el) { var b = el.getBoundingClientRect(); if (b.top <= y && b.bottom >= y) best = el.getAttribute('data-sec'); });
      return best;
    }

    // ---------- sự kiện ----------
    function ev(type, label, sec, payload) {
      if (closed && type !== 'close') return;
      events.push({ seq: ++seq, t: Date.now() - startT, type: type, label: label, sec: sec || null, payload: payload || null });
      save();
      if (type === 'open' || type === 'pick' || type === 'remove') flush(false);
    }
    function touch() { lastAct = Date.now(); }

    // ---------- lưu tạm & gửi ----------
    function save() {
      var all = ls(QKEY) || {};
      all[S.id] = { session: S, events: events.filter(function (e) { return e.seq > sentSeq; }), saved_at: Date.now() };
      ls(QKEY, all);
    }
    function payloadFor(sess, evs, final) { return JSON.stringify({ token: opts.token, session: sess, events: evs, final: !!final }); }
    function send(body, beacon) {
      if (opts.transport) { try { return Promise.resolve(opts.transport(body, beacon)).then(function (ok) { return ok !== false; }); } catch (e) { return Promise.resolve(false); } }
      if (beacon && navigator.sendBeacon) {
        try { return Promise.resolve(navigator.sendBeacon(opts.endpoint, new Blob([body], { type: 'text/plain' }))); } catch (e) {}
      }
      return fetch(opts.endpoint, { method: 'POST', body: body, keepalive: true, headers: { 'Content-Type': 'text/plain' } })
        .then(function (r) { return r.ok; }).catch(function () { return false; });
    }
    function flush(final, beacon) {
      var pending = events.filter(function (e) { return e.seq > sentSeq; });
      var upto = seq;
      return send(payloadFor(S, pending, final), beacon).then(function (ok) {
        if (ok) { sentSeq = Math.max(sentSeq, upto); save(); }
        return ok;
      });
    }
    function flushOld() { // gửi bù phiên trước chưa gửi hết (khách tắt đột ngột)
      var all = ls(QKEY) || {};
      Object.keys(all).forEach(function (sid) {
        if (sid === S.id) return;
        var rec = all[sid];
        if (!rec.session.ended_at) { rec.session.ended_at = new Date(rec.saved_at).toISOString(); rec.session.end_note = 'Không nhận được tín hiệu đóng; lấy theo nhịp ghi cuối cùng'; }
        send(payloadFor(rec.session, rec.events, true), false).then(function (ok) {
          if (ok) { var a = ls(QKEY) || {}; delete a[sid]; ls(QKEY, a); }
        });
      });
    }

    // ---------- đo thời gian ----------
    function depth() { var sh = scrollH(); return sh > 0 ? Math.min(100, Math.round((scrollTop() + clientH()) / sh * 100)) : 100; }
    function atBottom() { return scrollTop() + clientH() >= scrollH() - 4; }
    function tick() {
      var now = Date.now(), dt = Math.min(now - lastTick, 2000); lastTick = now;
      var d = depth(); if (d > S.max_depth) S.max_depth = d;
      var visible = document.visibilityState === 'visible', idle = now - lastAct > IDLE_MS;
      var was = paused; paused = !visible || idle || modalOpen;
      if (paused && !was && !modalOpen) ev('pause', !visible ? 'Rời khỏi trang báo giá (chuyển tab hoặc ứng dụng)' : 'Không thao tác 30 giây: tạm dừng tính thời gian');
      if (!paused && was) ev('resume', 'Quay lại xem báo giá');
      if (hov && !hovLogged && now - hovT > 1500 && hov.charAt(0) === 'i') { hovLogged = true; ev('hover', 'Rê chuột lâu trên · ' + secName(hov), hov); }
      if (paused) return;

      var r = viewRect(), H = r.height, w = {}, tot = 0;
      root().querySelectorAll('[data-sec]').forEach(function (el) {
        var b = el.getBoundingClientRect(), v = 0;
        ZONES.forEach(function (z) { var a = r.top + H * z[0], c = r.top + H * z[1]; v += Math.max(0, Math.min(b.bottom, c) - Math.max(b.top, a)) * z[2]; });
        if (v > 0) { var k = el.getAttribute('data-sec'); w[k] = (w[k] || 0) + v; tot += v; }
      });
      if (atBottom() && w.total) { w = { total: 1 }; tot = 1; } // cuộn hết trang: tính cho tổng tiền
      var dom = null, dv = 0;
      for (var k in w) { S.section_ms[k] = (S.section_ms[k] || 0) + dt * w[k] / tot; if (w[k] > dv) { dv = w[k]; dom = k; } }
      S.active_ms += dt;
      var t = now - startT;
      if (lastSeg && lastSeg.sec === dom && t - lastSeg.end < 1500) lastSeg.end = t;
      else { lastSeg = { sec: dom, start: t - dt, end: t }; S.segments.push(lastSeg); }
      if (dom === 'total' && !sawTotal) { sawTotal = true; ev('total', 'Xem tới tổng tiền' + (S.customer_total ? ': ' + S.customer_total.toLocaleString('vi-VN') + 'đ' : ''), 'total'); }
    }

    // ---------- lắng nghe ----------
    var scroller = scrollEl || global;
    ['scroll', 'touchstart', 'mousemove', 'keydown', 'wheel'].forEach(function (t) { scroller.addEventListener(t, touch, { passive: true }); });
    document.addEventListener('mousemove', touch, { passive: true });
    scroller.addEventListener('scroll', function () {
      var top = scrollTop();
      if (top < lastTop) { if (upFrom == null) upFrom = lastTop; }
      else if (upFrom != null) { if (upFrom - lastTop > 250) ev('back', 'Cuộn ngược lên xem lại · ' + secName(centerSec()), centerSec()); upFrom = null; }
      lastTop = top;
      clearTimeout(scrollStop);
      scrollStop = setTimeout(function () { if (upFrom != null) { if (upFrom - scrollTop() > 250) ev('back', 'Cuộn ngược lên xem lại · ' + secName(centerSec()), centerSec()); upFrom = null; } }, 400);
    }, { passive: true });
    document.addEventListener('copy', function () {
      var sel = String(global.getSelection() || '').trim(); if (!sel) return;
      var n = global.getSelection().anchorNode, c = n && (n.nodeType === 1 ? n : n.parentElement), s = c && c.closest && c.closest('[data-sec]');
      var id = s ? s.getAttribute('data-sec') : null;
      ev('copy', 'Sao chép: “' + sel.slice(0, 60) + (sel.length > 60 ? '…' : '') + '”' + (id ? ' · ' + secName(id) : ''), id, { text: sel.slice(0, 300) });
    });
    document.addEventListener('keyup', function (e) { if (e.key === 'PrintScreen') ev('shot', 'Bấm phím PrintScreen (có thể chụp màn hình)'); });
    if (global.visualViewport) global.visualViewport.addEventListener('resize', function () {
      var s = global.visualViewport.scale;
      if (s > 1.15 && !zoomed) { zoomed = true; var c = centerSec(); ev('zoom', 'Phóng to màn hình ×' + s.toFixed(1) + ' tại ' + secName(c), c); }
      if (s < 1.05) zoomed = false;
    });
    root().addEventListener('mouseover', function (e) {
      var s = e.target.closest && e.target.closest('[data-sec]'), id = s ? s.getAttribute('data-sec') : null;
      if (id !== hov) { hov = id; hovT = Date.now(); hovLogged = false; }
    });
    function end() {
      if (closed) return; closed = true;
      S.ended_at = new Date().toISOString();
      ev('close', 'Đóng trang báo giá');
      flush(true, true);
    }
    document.addEventListener('visibilitychange', function () {
      tick();
      if (document.visibilityState === 'hidden') { save(); flush(false, true); }
    });
    global.addEventListener('pagehide', end);

    // ---------- khởi động ----------
    flushOld();
    ev('open', 'Mở báo giá');
    if (navigator.userAgentData && navigator.userAgentData.getHighEntropyValues) {
      navigator.userAgentData.getHighEntropyValues(['model', 'platformVersion']).then(function (v) {
        if (v.model) S.device.mau_may = v.model;
        if (v.platformVersion && S.device.loai === 'Android') S.device.he_dieu_hanh = 'Android ' + v.platformVersion.split('.')[0];
        S.device.nguon_chi_tiet = 'client_hints'; save();
      }).catch(function () {});
    }
    setInterval(tick, TICK_MS);
    var fast = setInterval(function () { save(); flush(false); }, 3000); // 30 giây đầu: 3 giây/lần
    setTimeout(function () {                                              // sau đó: 12 giây/lần
      clearInterval(fast);
      setInterval(function () { save(); flush(false); }, 12000);
    }, 30000);

    return {
      session: S,
      event: function (type, label, sec, payload) { touch(); ev(type, label, sec, payload); },
      setChoices: function (choices, customerTotal, baseTotal) { S.final_choices = choices; S.customer_total = customerTotal; S.base_total = baseTotal; save(); },
      setModalOpen: function (open) { modalOpen = !!open; touch(); },
      end: end
    };
  }

  global.BaoGiaTracker = { start: start, readDevice: readDevice };
})(window);
