/* KOPIGO Customer App. Data cabang, lokasi, menu, harga, gambar, stamp, dan pesanan berasal dari back office KOPIGO Suite. */
(function () {
    'use strict';

    // ---------- ikon garis, satu ketebalan, ujung membulat ----------
    var I = {
        home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v9a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1v-9"/>',
        cup: '<path d="M6 8h12l-1.2 12a1 1 0 0 1-1 .9H8.2a1 1 0 0 1-1-.9z"/><path d="M5 8h14"/><path d="M8 8l.8-3h6.4L16 8"/><path d="M13 2.5 12 5"/>',
        receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
        user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',
        qr: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M14 14h3v3M21 14v.01M14 21h.01M17.5 21H21v-3.5"/>',
        pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>',
        clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
        search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.500-3.500"/>',
        plus: '<path d="M12 5v14M5 12h14"/>',
        minus: '<path d="M5 12h14"/>',
        right: '<path d="m9 6 6 6-6 6"/>',
        down: '<path d="m6 9 6 6 6-6"/>',
        back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
        ticket: '<path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',
        gift: '<rect x="3" y="9" width="18" height="4" rx="1"/><path d="M5 13v7h14v-7M12 9v11"/><path d="M12 9C9 9 7 7.500 7.500 5.500S11 4 12 9zM12 9c3 0 5-1.500 4.500-3.500S13 4 12 9z"/>',
        bike: '<circle cx="5.500" cy="17" r="3.500"/><circle cx="18.500" cy="17" r="3.500"/><path d="M5.500 17 9 9h5l4.500 8M9 9 8 6H5.500M12 17l2-8M15 6h2.500"/>',
        store: '<path d="M4 10v10h16V10"/><path d="M3 10 5 4h14l2 6a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0z"/><path d="M10 20v-5h4v5"/>',
        bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
        heart: '<path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.500 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z"/>',
        wallet: '<path d="M4 7a2 2 0 0 1 2-2h11v4"/><rect x="4" y="7" width="17" height="13" rx="2" transform="translate(0 0)"/><path d="M16.500 13.500h.01"/>',
        check: '<path d="m5 12.500 4.500 4.500L19 7.500"/>',
        x: '<path d="M6 6l12 12M18 6 6 18"/>',
        star: '<path d="m12 3.500 2.600 5.400 5.900.8-4.300 4.100 1 5.800L12 16.900l-5.200 2.700 1-5.800L3.500 9.700l5.900-.8z"/>',
        bolt: '<path d="M13 2 5 13.500h6L10 22l9-12h-6.500z"/>',
        phone: '<path d="M6 3h3l1.500 5-2 1.500a12 12 0 0 0 6 6l1.500-2 5 1.500v3a2 2 0 0 1-2 2C10.500 20 4 13.500 4 5a2 2 0 0 1 2-2z"/>',
        edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.500 6.500 4 4"/>',
        trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>',
        copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
        help: '<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.700.400-1 .900-1 1.700M12 17h.01"/>',
        out: '<path d="M10 4H5v16h5M14 8l4 4-4 4M18 12H9"/>',
        nav: '<path d="m3 11 18-8-8 18-2-8z"/>',
        percent: '<path d="M19 5 5 19"/><circle cx="7" cy="7" r="2.500"/><circle cx="17" cy="17" r="2.500"/>',
        users: '<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c0-3.300 2.900-6 6.500-6s6.500 2.700 6.500 6"/><path d="M16 4.700a3.500 3.500 0 0 1 0 6.600M18 14.500c2 .800 3.500 2.800 3.500 5.500"/>',
        ice: '<path d="M12 3v18M4.200 7.500l15.600 9M19.800 7.500l-15.600 9"/><path d="m9.500 4.500 2.500 2 2.500-2M9.500 19.500l2.500-2 2.500 2"/>',
        drop: '<path d="M12 3s6.500 6.800 6.500 11.500a6.500 6.500 0 0 1-13 0C5.500 9.800 12 3 12 3z"/>',
        bag: '<path d="M5 8h14l1 13H4z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
        cart: '<path d="M3 4h2.500l2 11h10.500l2-8H6.500"/><circle cx="9" cy="19" r="1.500"/><circle cx="17" cy="19" r="1.500"/>',
        shield: '<path d="M12 3 5 6v6c0 4.500 3 7.500 7 9 4-1.500 7-4.500 7-9V6z"/><path d="m9 12 2 2 4-4"/>',
        cash: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.500"/><path d="M6.500 9.500v.01M17.500 14.500v.01"/>',
        bank: '<path d="M3 10 12 4l9 6M5 10v8M9.500 10v8M14.500 10v8M19 10v8M3 20h18"/>',
        chat: '<path d="M4 5h16v11H9l-5 4z"/>',
        fire: '<path d="M12 21c-3.900 0-6.500-2.700-6.500-6.300C5.500 10.500 9.500 9 10 3.500c3 1.500 8.500 6 8.500 11.200 0 3.600-2.600 6.300-6.500 6.300z"/>'
    };
    function ic(n, c) { return '<svg class="ic ' + (c || '') + '" viewBox="0 0 24 24" aria-hidden="true">' + I[n] + '</svg>'; }

    // ---------- konfigurasi & API ----------
    // Semua data (cabang, lokasi, menu, harga, gambar, aturan stamp) datang dari back office KOPIGO Suite.
    var CFG = window.KOPIGO_API || {};
    var A = 'assets/app/';
    var WA_PUSAT = '6282187164364';
    var ICE = ['Normal', 'Sedikit', 'Tanpa es'], SUGAR = ['Normal', 'Sedikit', 'Tanpa gula'];
    var LOC_IC = { outlet: 'store', gerobak: 'bike', titik: 'pin' };
    var LOC_NAME = { outlet: 'Outlet', gerobak: 'Gerobak', titik: 'Titik' };

    function rpc(fn, args) {
        var h = { 'Content-Type': 'application/json' };
        if (CFG.key) { h.apikey = CFG.key; h.Authorization = 'Bearer ' + CFG.key; }
        return fetch(CFG.base + '/' + fn, { method: 'POST', headers: h, body: JSON.stringify(args || {}) }).then(function (r) {
            return r.json().catch(function () { return null; }).then(function (j) {
                if (r.ok) return j;
                var m = String((j && j.message) || '').match(/^([A-Z_]+): ([\s\S]*)$/);
                var e = new Error(m ? m[2] : 'Terjadi kendala. Coba lagi sebentar.'); e.code = m ? m[1] : 'ERR';
                throw e;
            });
        }, function () { var e = new Error('Tidak ada koneksi. Periksa internetmu.'); e.code = 'NET'; throw e; });
    }

    // ---------- state ----------
    var KEY = 'kopigo_app_v3';
    // S = yang disimpan di HP pelanggan. D = data dari server (tidak disimpan).
    var S = { token: null, pointId: null, mode: 'pickup', pay: null, cart: [], cartBranch: null, address: '', notes: '', voucher: null, geo: null, fav: {}, seen: false };
    try { var sv = JSON.parse(localStorage.getItem(KEY) || 'null'); if (sv) for (var k in sv) if (k in S) S[k] = sv[k]; } catch (e) { /* abaikan */ }
    function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* abaikan */ } }
    var D = { branches: null, err: null, menu: null, menuFor: null, menuErr: null, me: null, order: null, busy: false };

    var $ = function (id) { return document.getElementById(id); };
    var view = $('view'), tabbar = $('tabbar'), cartbar = $('cartbar'), sheet = $('sheet'), backdrop = $('sheet-backdrop'), toastEl = $('toast');
    function rp(n) { return 'Rp' + Math.round(+n || 0).toLocaleString('id-ID'); }
    function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
    function safeImg(u) { return typeof u === 'string' && /^(https:\/\/[^\s"'<>]+|assets\/[\w\-./]+)$/.test(u) ? u : null; }
    function img(u, cls) { var s = safeImg(u); return s ? '<img' + (cls ? ' class="' + cls + '"' : '') + ' src="' + esc(s) + '" alt="" loading="lazy">' : '<span class="noimg' + (cls ? ' ' + cls : '') + '">' + ic('cup') + '</span>'; }
    function ribu(n) { var v = n / 1000; return (Math.round(v * 10) / 10).toLocaleString('id-ID'); }
    function jam(iso) { try { return new Date(iso).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; } }
    function tgl(iso) { try { var d = new Date(iso), n = new Date(); return (d.toDateString() === n.toDateString() ? 'Hari ini' : d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })) + ', ' + jam(iso); } catch (e) { return ''; } }
    function km(v) { if (v == null) return ''; v = +v; return v < 1 ? Math.round(v * 1000 / 10) * 10 + ' m' : v.toLocaleString('id-ID', { maximumFractionDigits: 1 }) + ' km'; }
    function toast(msg, bad) {
        toastEl.innerHTML = ic(bad ? 'x' : 'check', 'sm') + esc(msg); toastEl.hidden = false; toastEl.className = 'toast' + (bad ? ' bad' : '');
        clearTimeout(toast.t); toast.t = setTimeout(function () { toastEl.hidden = true; }, bad ? 3200 : 1700);
    }

    // ---------- selektor data ----------
    function points() { var a = []; (D.branches || []).forEach(function (b) { b.points.forEach(function (p) { p.branchId = b.id; a.push(p); }); }); return a; }
    function byDist(a) { return a.slice().sort(function (x, y) { return (x.distanceKm == null ? 1e9 : +x.distanceKm) - (y.distanceKm == null ? 1e9 : +y.distanceKm); }); }
    function branchesNear() { return (D.branches || []).slice().sort(function (x, y) { var d = function (b) { var p = byDist(b.points)[0]; return p && p.distanceKm != null ? +p.distanceKm : 1e9; }; return d(x) - d(y); }); }
    function point(id) { return points().filter(function (p) { return p.id === (id || S.pointId); })[0] || null; }
    function branch(id) { var p = point(); id = id || (p && p.branchId); return (D.branches || []).filter(function (b) { return b.id === id; })[0] || null; }
    function items() { return (D.menu && D.menu.items) || []; }
    function addons() { return (D.menu && D.menu.addons) || []; }
    function prod(id) { return items().filter(function (p) { return p.id === id; })[0] || null; }
    function addon(id) { return addons().filter(function (p) { return p.id === id; })[0] || null; }
    function linePrice(l) { var p = prod(l.id); if (!p) return 0; var v = +p.price; l.addons.forEach(function (a) { var x = addon(a); if (x) v += +x.price; }); return v; }
    function cartCount() { return S.cart.reduce(function (s, l) { return s + l.qty; }, 0); }
    function cartTotal() { return S.cart.reduce(function (s, l) { return s + linePrice(l) * l.qty; }, 0); }
    function stampInfo() { var b = branch(); if (!b || !b.stamp || !b.stamp.enabled) return null; return { goal: b.stamp.goal, n: D.me ? (D.me.stamps[b.id] || 0) : 0, max: b.stamp.rewardMaxPrice }; }
    function myVouchers() { var b = branch(); return D.me && b ? D.me.vouchers.filter(function (v) { return v.branchId === b.id; }) : []; }
    function liveOrders() { return D.me ? D.me.orders.filter(function (o) { return /pending|accepted|ready|delivering/.test(o.status); }) : []; }
    function stateText(p) { return p.state === 'open' ? (p.acceptOrders ? 'Buka' : 'Datang langsung') : p.state === 'closed' ? 'Tutup' : 'Belum berangkat'; }

    // ---------- muat data ----------
    function loadBranches() {
        return rpc('app_bootstrap', S.geo ? { p_lat: S.geo.lat, p_lng: S.geo.lng } : {}).then(function (r) {
            D.branches = r.branches || []; D.err = null;
            var all = points();
            if (!point()) { var best = byDist(all.filter(function (p) { return p.acceptOrders; }))[0] || byDist(all)[0]; S.pointId = best ? best.id : null; save(); }
        }, function (e) { D.err = e.message; if (!D.branches) D.branches = null; });
    }
    function loadMenu() {
        var p = point(); if (!p) { D.menu = null; return Promise.resolve(); }
        return rpc('app_get_menu', { p_point_id: p.id }).then(function (r) {
            D.menu = r; D.menuFor = p.id; D.menuErr = null;
            // keranjang hanya berlaku untuk cabang yang sama, dan hanya menu yang masih ada
            if (S.cartBranch && S.cartBranch !== p.branchId) { S.cart = []; S.voucher = null; }
            var before = S.cart.length;
            S.cart = S.cart.filter(function (l) { var x = prod(l.id); return x && !x.soldOut; });
            S.cart.forEach(function (l) { l.addons = l.addons.filter(addon); });
            if (S.cart.length < before) toast('Sebagian pesanan tidak tersedia di lokasi ini', true);
            S.cartBranch = S.cart.length ? p.branchId : null;
            if (S.mode === 'delivery' && !r.point.delivery) S.mode = 'pickup';
            if (S.mode === 'pickup' && !r.point.pickup && r.point.delivery) S.mode = 'delivery';
            if (!(S.pay === 'cash' && r.point.payCash) && !(S.pay === 'qris' && r.point.payQris)) S.pay = r.point.payQris ? 'qris' : r.point.payCash ? 'cash' : null;
            save();
        }, function (e) { D.menuErr = e.message; D.menu = null; });
    }
    function loadMe() {
        if (!S.token) { D.me = null; return Promise.resolve(); }
        return rpc('app_me', { p_token: S.token }).then(function (r) { D.me = r; }, function (e) { if (e.code === 'AUTH') { S.token = null; D.me = null; save(); } });
    }
    function refresh() { return loadBranches().then(loadMenu).then(function () { render(true); }); }
    function setPoint(id) {
        var p = point(id); if (!p) return;
        var b = branch(), go2 = function () { S.pointId = id; D.menu = null; save(); closeSheet(); render(true); loadMenu().then(function () { render(true); toast('Lokasi: ' + p.name); }); };
        if (S.cart.length && b && p.branchId !== b.id && !window.confirm('Lokasi ini beda cabang, menunya juga beda. Kosongkan pesanan sekarang?')) return;
        go2();
    }
    function locate(then) {
        if (!navigator.geolocation) return toast('HP ini tidak mendukung lokasi', true);
        toast('Mencari lokasimu...');
        navigator.geolocation.getCurrentPosition(function (pos) {
            S.geo = { lat: pos.coords.latitude, lng: pos.coords.longitude }; save();
            loadBranches().then(function () { if (then) then(); else render(true); });
        }, function () { toast('Lokasi tidak diizinkan. Pilih manual ya.', true); }, { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 });
    }

    // ---------- komponen ----------
    function tile(p) {
        return '<button class="tile' + (p.soldOut ? ' off' : '') + '" data-go="p/' + p.id + '"><div class="ph">' + img(p.image) +
            (p.soldOut ? '<span class="pill dark rank">Habis</span>' : p.featured ? '<span class="pill rank">Favorit</span>' : '') + '</div><div class="bd"><div class="nm">' + esc(p.name) + '</div>' +
            '<div class="ft"><span class="pr num">' + rp(p.price) + '</span>' + (p.soldOut ? '' : '<span class="add" data-quick="' + p.id + '">' + ic('plus') + '</span>') + '</div></div></button>';
    }
    function item(p) {
        return '<button class="card item' + (p.soldOut ? ' off' : '') + '" data-go="p/' + p.id + '"><div class="ph">' + img(p.image) + '</div><div class="bd">' +
            '<div class="nm">' + esc(p.name) + '</div><div class="ds">' + esc(p.description || '') + '</div><div class="ft"><span class="pr num">' + rp(p.price) + '</span>' +
            (p.soldOut ? '<span class="status">Habis hari ini</span>' : '<span class="btn-add" data-quick="' + p.id + '">' + ic('plus') + 'Tambah</span>') + '</div></div></button>';
    }
    function stampRow(n, goal, cls) {
        var h = '<div class="' + (cls || 'stamps') + '" style="grid-template-columns:repeat(' + Math.min(goal, cls ? 5 : 10) + ',1fr)">';
        for (var i = 1; i <= goal; i++) h += '<span class="stamp' + (i <= n ? ' on' : i === goal ? ' gift' : '') + '">' + (i <= n ? ic('cup') : i === goal ? ic('gift') : i) + '</span>';
        return h + '</div>';
    }
    function mapSvg(tall) {
        var H = tall ? 300 : 150, W = 400, pts = points().filter(function (p) { return p.lat != null && p.lng != null; }), b = branch();
        if (b) pts = pts.filter(function (p) { return p.branchId === b.id; });
        var h = '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid slice"><rect width="' + W + '" height="' + H + '" fill="#EFE6D2"/>' +
            '<path d="M-10 ' + H * .22 + ' C80 ' + H * .08 + ' 120 ' + H * .5 + ' 410 ' + H * .15 + '" stroke="#fff" stroke-width="14" fill="none"/>' +
            '<path d="M-10 ' + H * .74 + ' C120 ' + H * .6 + ' 260 ' + H * .95 + ' 410 ' + H * .64 + '" stroke="#fff" stroke-width="18" fill="none"/>' +
            '<path d="M120 -10 C140 ' + H * .4 + ' 100 ' + H * .66 + ' 150 ' + (H + 10) + '" stroke="#fff" stroke-width="12" fill="none"/>' +
            '<path d="M270 -10 C250 ' + H * .33 + ' 300 ' + H * .6 + ' 280 ' + (H + 10) + '" stroke="#fff" stroke-width="12" fill="none"/>';
        var all = pts.map(function (p) { return [p.lat, p.lng]; }); if (S.geo) all.push([S.geo.lat, S.geo.lng]);
        if (!all.length) return h + '</svg>';
        var la = all.map(function (a) { return a[0]; }), lo = all.map(function (a) { return a[1]; });
        var minA = Math.min.apply(0, la), maxA = Math.max.apply(0, la), minO = Math.min.apply(0, lo), maxO = Math.max.apply(0, lo);
        var dA = Math.max(maxA - minA, .004), dO = Math.max(maxO - minO, .004), pad = 34;
        function xy(lat, lng) { return [pad + (lng - (minO + maxO) / 2 + dO / 2) / dO * (W - pad * 2), pad + ((minA + maxA) / 2 + dA / 2 - lat) / dA * (H - pad * 2)]; }
        pts.forEach(function (p) {
            var c = xy(p.lat, p.lng), on = p.id === S.pointId, col = p.state === 'open' ? (on ? '#DD0000' : '#2F100E') : '#B39C8C';
            h += '<g transform="translate(' + c[0].toFixed(1) + ' ' + c[1].toFixed(1) + ')" data-loc="' + p.id + '"><circle r="' + (on ? 19 : 13) + '" fill="' + col + '" opacity=".16"/><circle r="' + (on ? 13 : 10) + '" fill="' + col + '" stroke="#fff" stroke-width="2.500"/>' +
                '<g transform="translate(-6.500 -6.500) scale(.54)" fill="none" stroke="#fff" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round">' + I[LOC_IC[p.type]] + '</g></g>';
        });
        if (S.geo) { var u = xy(S.geo.lat, S.geo.lng); h += '<g transform="translate(' + u[0].toFixed(1) + ' ' + u[1].toFixed(1) + ')"><circle r="12" fill="#1a73e8" opacity=".2"/><circle r="6" fill="#1a73e8" stroke="#fff" stroke-width="2.500"/></g>'; }
        return h + '</svg>';
    }
    function qrSvg(text) {
        if (typeof qrcode !== 'function') return '';
        var q = qrcode(0, 'M'); q.addData(String(text)); q.make();
        var n = q.getModuleCount(), h = '<svg viewBox="-2 -2 ' + (n + 4) + ' ' + (n + 4) + '" shape-rendering="crispEdges"><rect x="-2" y="-2" width="' + (n + 4) + '" height="' + (n + 4) + '" fill="#fff"/>';
        for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) if (q.isDark(y, x)) h += '<rect x="' + x + '" y="' + y + '" width="1" height="1" fill="#2F100E"/>';
        return h + '</svg>';
    }
    function loading(t) { return '<div class="empty"><span class="spin"></span><b>' + esc(t || 'Memuat...') + '</b></div>'; }
    function errorBox(msg, act) { return '<div class="empty"><span class="thumb k">' + ic('x') + '</span><b>Gagal memuat</b>' + esc(msg) + '<div style="margin-top:18px"><button class="btn sm" style="display:inline-flex" data-act="' + (act || 'retry') + '">Coba lagi</button></div></div>'; }
    function place(p) {
        var on = p.id === S.pointId, sub = p.type === 'gerobak' ? (p.riderName ? 'Rider ' + p.riderName + (p.address ? ' · ' + p.address : '') : (p.address || '')) : (p.address || '');
        var info = p.state === 'not_departed' ? 'Belum berangkat hari ini' : p.state === 'closed' ? 'Sedang tutup' : !p.acceptOrders ? 'Tidak terima pesanan aplikasi' : p.type === 'gerobak' ? p.loadedCount + ' menu dibawa hari ini' : 'Terima pesanan';
        return '<button class="card place' + (on ? ' on' : '') + '" data-loc="' + p.id + '"><div class="row"><span class="thumb ' + (p.state === 'open' ? '' : 'k') + '">' + ic(LOC_IC[p.type]) + '</span><div class="grow"><b>' + esc(p.name) + '</b><small>' + esc(sub) + '</small></div><span class="open' + (p.state === 'open' && p.acceptOrders ? '' : ' off') + '">' + stateText(p) + '</span></div>' +
            '<div class="meta">' + (p.distanceKm != null ? '<span>' + ic('nav', 'sm') + km(p.distanceKm) + '</span>' : '') + '<span>' + ic(p.type === 'gerobak' ? 'cup' : 'clock', 'sm') + info + '</span>' +
            (p.payQris ? '<span>' + ic('qr', 'sm') + 'QRIS</span>' : '') + (on ? '<span style="margin-left:auto;color:var(--red);font-weight:800">' + ic('check', 'sm') + 'Dipilih</span>' : '') + '</div></button>';
    }
    function modeSeg(cls) {
        var p = (D.menu && D.menu.point) || point(); if (!p || !(p.pickup && p.delivery)) return '';
        return '<div class="seg ' + (cls || '') + '"><button class="' + (S.mode === 'pickup' ? 'on' : '') + '" data-mode="pickup">' + ic('bag', 'sm') + 'Ambil sendiri</button><button class="' + (S.mode === 'delivery' ? 'on' : '') + '" data-mode="delivery">' + ic('bike', 'sm') + 'Diantar</button></div>';
    }

    // ---------- layar ----------
    var screens = {};

    screens.splash = function () {
        return { tab: false, html: '<div class="splash"><div class="top"><img src="' + A + 'logo-white.png" alt="KOPIGO">' +
            '<div class="display">Spesialis<br>Es Kopi</div><p>Pesan dari sini, lalu ambil di gerobak atau outlet terdekat. Grab and go.</p></div>' +
            '<div class="cups"><img src="' + A + 'cup-kopi-aren-premium.webp" alt=""><img src="' + A + 'cup-matcha-strawberry.webp" alt=""><img src="' + A + 'cup-triple-peach-americano.webp" alt=""></div>' +
            '<div class="cta"><button class="btn block" data-go="login">' + ic('phone') + 'Masuk dengan nomor WhatsApp</button>' +
            '<button class="btn ghost block" data-act="guest">Lihat menu dulu</button>' +
            '<p class="sub center">Menyusuri Rasa Lalu · Since 2024</p></div></div>' };
    };

    var auth = { step: 'phone', phone: '', name: '', busy: false, err: '' };
    screens.login = function () {
        var b = '';
        if (auth.step === 'phone') b = '<h1 class="h1" style="margin-top:22px;font-size:28px">Masuk atau daftar</h1><p class="sub" style="margin-top:6px;font-size:14px">Cukup nomor WhatsApp. Stamp dan riwayat pesananmu tersimpan di sini.</p>' +
            '<label class="field" style="margin-top:22px"><span class="cc">+62</span><input id="f-phone" type="tel" inputmode="numeric" autocomplete="tel-national" maxlength="15" placeholder="812 3456 7890" value="' + esc(auth.phone) + '" aria-label="Nomor WhatsApp"></label>';
        else if (auth.step === 'pin') b = '<h1 class="h1" style="margin-top:22px;font-size:28px">Masukkan PIN</h1><p class="sub" style="margin-top:6px;font-size:14px">PIN 6 angka untuk +62 ' + esc(auth.phone) + '.</p>' +
            '<input id="f-pin" class="pin" type="password" inputmode="numeric" autocomplete="current-password" maxlength="6" placeholder="••••••" aria-label="PIN">' +
            '<p class="sub" style="margin-top:14px">Lupa PIN? <a class="link" href="https://wa.me/' + WA_PUSAT + '?text=' + encodeURIComponent('Halo KOPIGO, saya lupa PIN aplikasi. Nomor saya +62' + auth.phone) + '" target="_blank" rel="noopener">Chat KOPIGO</a></p>';
        else b = '<h1 class="h1" style="margin-top:22px;font-size:28px">Kenalan dulu</h1><p class="sub" style="margin-top:6px;font-size:14px">Nomor +62 ' + esc(auth.phone) + ' belum terdaftar. Isi nama dan buat PIN.</p>' +
            '<label class="field" style="margin-top:22px">' + ic('user') + '<input id="f-name" autocomplete="given-name" maxlength="40" placeholder="Nama panggilan" value="' + esc(auth.name) + '" aria-label="Nama"></label>' +
            '<p class="sub" style="margin:18px 0 8px;font-weight:700;color:var(--brown)">Buat PIN 6 angka</p><input id="f-pin" class="pin" style="margin-top:0" type="password" inputmode="numeric" autocomplete="new-password" maxlength="6" placeholder="••••••" aria-label="PIN baru">' +
            '<p class="sub" style="margin-top:10px">PIN dipakai tiap masuk. Jangan pakai tanggal lahir.</p>';
        return { tab: false, html: '<div class="bar"><button class="icon-btn light" data-act="auth-back">' + ic('back') + '</button><h1></h1></div>' +
            '<div class="pad"><img src="' + A + 'logo-red.png" alt="KOPIGO" style="height:30px;margin-top:8px">' + b +
            (auth.err ? '<p class="err">' + ic('x', 'sm') + esc(auth.err) + '</p>' : '') + '</div>' +
            '<div class="dock"><button class="btn" data-act="auth-next"' + (auth.busy ? ' disabled' : '') + '>' + (auth.busy ? 'Sebentar...' : auth.step === 'phone' ? 'Lanjut' : auth.step === 'pin' ? 'Masuk' : 'Daftar') + '</button></div>',
            after: function () { var f = $(auth.step === 'phone' ? 'f-phone' : auth.step === 'pin' ? 'f-pin' : 'f-name'); if (f && !f.value) f.focus(); } };
    };

    function heroTop(title) {
        var p = point(), nm = D.me ? D.me.customer.name : 'Kak';
        return '<div class="hero"><div class="hero-top"><img src="' + A + 'lockup-white.png" alt="KOPIGO, Menyusuri Rasa Lalu">' +
            '<button class="icon-btn" data-go="promo" aria-label="Voucher">' + ic('ticket') + (myVouchers().length ? '<span class="dot"></span>' : '') + '</button></div>' +
            '<p class="hi">Halo, ' + esc(nm) + '</p><h1 class="h1">' + title + '</h1>' + modeSeg() +
            (p ? '<button class="loc" data-sheet="lokasi"><span class="pin">' + ic(LOC_IC[p.type]) + '</span><span class="grow"><small>' + (S.mode === 'pickup' ? 'Ambil di' : 'Dikirim dari') + '</small><b>' + esc(p.name) + '</b></span>' + (p.distanceKm != null ? '<span class="open">' + km(p.distanceKm) + '</span>' : '') + ic('down') + '</button>' : '') + '</div>';
    }

    screens.home = function () {
        if (!D.branches) return { tab: 'home', html: D.err ? errorBox(D.err) : loading('Mencari KOPIGO terdekat...') };
        if (!points().length) return { tab: 'home', html: '<div class="hero"><div class="hero-top"><img src="' + A + 'lockup-white.png" alt="KOPIGO"></div><h1 class="h1" style="margin-top:14px">Pemesanan online segera hadir</h1></div><div class="empty"><span class="thumb k">' + ic('store') + '</span><b>Belum ada lokasi yang buka online</b>Sementara ini pesan lewat WhatsApp dulu ya.<div style="margin-top:18px"><button class="btn sm" style="display:inline-flex" data-act="wa">' + ic('chat') + 'Chat KOPIGO</button></div></div>' };
        var p = point(), st = stampInfo(), feat = items().filter(function (x) { return x.featured; }), live = liveOrders(), h = heroTop('Mau ngopi apa hari ini?');
        if (st) h += '<div class="card member"><div class="member-top"><span class="thumb">' + ic('cup') + '</span><div class="grow">' + (D.me ? '<b>' + Math.min(st.n, st.goal) + ' / ' + st.goal + ' stamp</b><div class="sub">' + (st.n >= st.goal ? 'Stamp penuh. Klaim kopi gratismu.' : (st.goal - st.n) + ' gelas lagi, gratis 1 minuman') + '</div>' : '<b>Kumpulkan ' + st.goal + ' stamp</b><div class="sub">Masuk dulu, tiap gelas dapat 1 stamp.</div>') + '</div>' +
            (D.me ? '<button class="qr-btn" data-sheet="qr">' + ic('qr', 'sm') + 'QR-ku</button>' : '<button class="qr-btn" data-go="login">Masuk</button>') + '</div>' + stampRow(Math.min(st.n, st.goal), st.goal) + '</div>';
        else h += '<div style="height:14px"></div>';
        if (live.length) h += '<div class="sec pad"><button class="card livecard" data-go="lacak/' + live[0].id + '"><span class="thumb">' + ic('receipt') + '</span><span class="grow"><b>Pesanan ' + esc(live[0].orderNo) + '</b><small>' + esc(STATUS[live[0].status][0]) + ' · ' + esc(live[0].pointName) + '</small></span><span class="status live">Lacak</span></button></div>';
        h += '<div class="quick"><button data-go="menu"><span class="q">' + ic('cup') + '</span>Menu</button><button data-go="promo"><span class="q">' + ic('ticket') + (myVouchers().length ? '<i>' + myVouchers().length + '</i>' : '') + '</span>Voucher</button>' +
            '<button data-go="stamp"><span class="q">' + ic('gift') + '</span>Stamp</button><button data-go="gerobak"><span class="q">' + ic('bike') + '</span>Lokasi</button></div>';
        if (p && (p.state !== 'open' || !p.acceptOrders)) h += '<div class="sec pad"><div class="notice">' + ic('clock') + '<span>' + (p.state === 'not_departed' ? 'Gerobak ini belum berangkat hari ini. Pilih lokasi lain atau cek lagi nanti.' : p.state === 'closed' ? 'Lokasi ini sedang tutup. Buka ' + esc(branch().openTime) + ' sampai ' + esc(branch().closeTime) + '.' : 'Lokasi ini belum menerima pesanan lewat aplikasi. Kamu tetap bisa datang langsung.') + '</span><button class="link" data-sheet="lokasi">Ganti</button></div></div>';
        if (!D.menu) h += D.menuErr ? errorBox(D.menuErr) : loading('Memuat menu...');
        else {
            var cats = D.menu.categories;
            if (cats.length > 1) h += '<div class="sec"><div class="cats">' + cats.map(function (c) { var f = items().filter(function (x) { return x.category === c; })[0]; return '<button data-go="menu/' + encodeURIComponent(c) + '">' + img(f && f.image) + esc(c) + '</button>'; }).join('') + '</div></div>';
            if (p && p.type === 'gerobak' && items().length) h += '<div class="sec pad"><div class="notice soft">' + ic('bike') + '<span>Ini menu yang dibawa ' + esc(p.name) + ' hari ini. Jumlahnya terbatas, siapa cepat dia dapat.</span></div></div>';
            if (feat.length) h += '<div class="sec"><div class="sec-h"><h2 class="h2">Paling sering dipesan</h2><a href="#menu">Lihat semua</a></div><div class="hs">' + feat.map(tile).join('') + '</div></div>';
            else if (items().length) h += '<div class="sec"><div class="sec-h"><h2 class="h2">Menu hari ini</h2><a href="#menu">Lihat semua</a></div><div class="hs">' + items().slice(0, 8).map(tile).join('') + '</div></div>';
        }
        var last = D.me && D.me.orders.filter(function (o) { return o.status === 'completed'; })[0];
        if (last) h += '<div class="sec"><div class="sec-h"><h2 class="h2">Pesan lagi</h2><a href="#aktivitas">Riwayat</a></div>' + orderCard(last, true) + '</div>';
        var near = points().filter(function (x) { return branch() && x.branchId === branch().id; });
        h += '<div class="sec"><div class="sec-h"><h2 class="h2">KOPIGO di sekitarmu</h2><a href="#gerobak">Lihat semua</a></div><div class="card mapcard"><div class="map" data-go="gerobak">' + mapSvg() + '</div>' +
            (S.geo ? '' : '<button class="row" data-act="locate" style="width:100%;text-align:left"><span class="thumb y">' + ic('nav') + '</span><div class="grow"><b>Pakai lokasiku</b><small>Biar ketemu gerobak dan outlet paling dekat</small></div>' + ic('right') + '</button>') +
            near.slice(0, S.geo ? 2 : 1).map(function (x) { return '<button class="row" data-loc="' + x.id + '" style="width:100%;text-align:left"><span class="thumb' + (x.state === 'open' ? '' : ' k') + '">' + ic(LOC_IC[x.type]) + '</span><div class="grow"><b>' + esc(x.name) + '</b><small>' + (x.distanceKm != null ? km(x.distanceKm) + ' darimu · ' : '') + LOC_NAME[x.type] + '</small></div><span class="open' + (x.state === 'open' && x.acceptOrders ? '' : ' off') + '">' + stateText(x) + '</span></button>'; }).join('') + '</div></div>';
        h += '<div class="sec pad"><a class="card" href="https://katering.kopigo.id" target="_blank" rel="noopener" style="display:flex;gap:12px;align-items:center;padding:14px;text-decoration:none;color:inherit"><span class="thumb y">' + ic('users') + '</span><span style="flex:1"><b style="display:block;font-weight:800">Melayani pesanan katering</b><small class="sub">Acara kantor, kampus, dan hajatan.</small></span>' + ic('right') + '</a></div>';
        return { tab: 'home', bar: true, html: h };
    };

    screens.menu = function (cat) {
        cat = cat ? decodeURIComponent(cat) : null;
        var p = point(), h = '<div class="bar"><h1 class="h1">Menu</h1><button class="chip" data-sheet="lokasi" style="max-width:62%">' + ic(p ? LOC_IC[p.type] : 'pin', 'sm') + '<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(p ? p.name : 'Pilih lokasi') + '</span>' + ic('down', 'sm') + '</button></div>';
        if (!D.branches || (!D.menu && !D.menuErr)) return { tab: 'menu', html: h + loading('Memuat menu...') };
        if (D.menuErr) return { tab: 'menu', html: h + errorBox(D.menuErr) };
        if (!items().length) return { tab: 'menu', html: h + '<div class="empty"><span class="thumb k">' + ic('cup') + '</span><b>' + (p && p.state === 'not_departed' ? 'Gerobak belum berangkat' : 'Belum ada menu di sini') + '</b>' + (p && p.type === 'gerobak' ? 'Menu muncul setelah gerobak loading pagi. Coba lokasi lain dulu.' : 'Coba pilih lokasi lain.') + '<div style="margin-top:18px"><button class="btn sm" style="display:inline-flex" data-sheet="lokasi">Ganti lokasi</button></div></div>' };
        var cats = D.menu.categories;
        h += '<label class="search">' + ic('search') + '<input placeholder="Cari menu..." id="q" maxlength="40"></label>' +
            '<div class="chips">' + cats.map(function (c, i) { return '<button class="chip' + ((cat ? c === cat : i === 0) ? ' on' : '') + '" data-scroll="cat-' + i + '">' + esc(c) + '</button>'; }).join('') + '</div><div id="list">';
        cats.forEach(function (c, i) {
            var its = items().filter(function (x) { return x.category === c; });
            h += '<div class="cat-h" id="cat-' + i + '"><span class="display">' + esc(c) + '</span><i></i><span class="sub">' + its.length + ' menu</span></div>' + its.map(item).join('');
        });
        return { tab: 'menu', bar: true, html: h + '</div>', after: function () { if (cat) { var e = $('cat-' + cats.indexOf(cat)); if (e) view.scrollTop = e.offsetTop - 120; } } };
    };

    var draft;
    screens.p = function (id) {
        var p = prod(id); if (!p) return D.menu ? screens.menu() : { tab: false, html: loading() };
        if (!draft || draft.id !== id) draft = { id: id, ice: 0, sugar: 0, addons: [], qty: 1, note: '' };
        var price = linePrice(draft) * draft.qty;
        function ch(arr, key, icon) { return '<div class="choices">' + arr.map(function (t, i) { return '<button class="choice' + (draft[key] === i ? ' on' : '') + '" data-set="' + key + ':' + i + '">' + ic(icon) + t + '</button>'; }).join('') + '</div>'; }
        var h = '<div class="pd-photo">' + img(p.image) + '<button class="icon-btn light back" data-back>' + ic('back') + '</button><button class="icon-btn light fav" data-act="fav" style="' + (S.fav[id] ? 'color:var(--red)' : '') + '">' + ic('heart') + '</button></div>' +
            '<div class="pd-body"><div class="pd-head"><div class="grow"><span class="pill soft">' + esc(p.category) + '</span><h1 class="h1" style="margin-top:8px">' + esc(p.name) + '</h1><p class="sub" style="margin-top:4px;font-size:14px">' + esc(p.description || '') + '</p></div>' +
            '<div class="price-ball">' + ribu(p.price) + '<small>RIBU</small></div></div>' +
            '<div class="opt"><div class="opt-h"><b>Es</b><span>Pilih 1</span></div>' + ch(ICE, 'ice', 'ice') + '</div>' +
            '<div class="opt"><div class="opt-h"><b>Gula</b><span>Pilih 1</span></div>' + ch(SUGAR, 'sugar', 'drop') + '</div>' +
            (addons().length ? '<div class="opt"><div class="opt-h"><b>Addon</b><span>Opsional</span></div>' + addons().map(function (a) { return '<button class="addon' + (draft.addons.indexOf(a.id) > -1 ? ' on' : '') + '" data-addon="' + a.id + '">' + img(a.image) + '<b>' + esc(a.name) + '</b><em>+' + ribu(a.price) + 'K</em><span class="check">' + ic('check') + '</span></button>'; }).join('') + '</div>' : '') +
            '<textarea class="note" id="f-note" rows="2" maxlength="120" placeholder="Catatan untuk barista (opsional)">' + esc(draft.note) + '</textarea></div>' +
            (p.soldOut ? '<div class="dock"><button class="btn" disabled>Habis hari ini</button></div>' :
                '<div class="dock"><div class="qty"><button data-dq="-1">' + ic('minus') + '</button><b class="num">' + draft.qty + '</b><button data-dq="1">' + ic('plus') + '</button></div><button class="btn split" data-act="add"><span>Tambah</span><span class="num">' + rp(price) + '</span></button></div>');
        return { tab: false, html: h };
    };

    function lineOpts(l) { return [ICE[l.ice] === 'Normal' ? 'Es normal' : 'Es ' + ICE[l.ice].toLowerCase(), SUGAR[l.sugar] === 'Normal' ? 'Gula normal' : SUGAR[l.sugar]].concat(l.addons.map(function (a) { var x = addon(a); return x ? x.name : ''; })).filter(Boolean).join(' · '); }
    function totals() {
        var b = branch(), sub = cartTotal(), ong = S.mode === 'delivery' && b ? +b.deliveryFee : 0, disc = 0;
        var v = myVouchers().filter(function (x) { return x.code === S.voucher; })[0];
        if (v) { var mx = Math.max.apply(0, S.cart.map(function (l) { var p = prod(l.id); return p ? +p.price : 0; }).concat([0])); disc = Math.min(mx, v.maxPrice == null ? mx : +v.maxPrice); }
        return { sub: sub, ong: ong, disc: disc, tot: Math.max(0, sub + ong - disc) };
    }

    screens.keranjang = function () {
        var top = '<div class="bar"><button class="icon-btn light" data-back>' + ic('back') + '</button><h1>Pesanan kamu</h1><a class="link" href="#menu">Tambah</a></div>';
        if (!D.menu) return { tab: false, html: top + (D.menuErr ? errorBox(D.menuErr) : loading()) };
        if (!S.cart.length) return { tab: false, html: top + '<div class="empty"><span class="thumb k">' + ic('cup') + '</span><b>Belum ada pesanan</b>Pilih minuman dulu.<div style="margin-top:18px"><button class="btn sm" style="display:inline-flex" data-go="menu">Lihat menu</button></div></div>' };
        var p = D.menu.point, b = D.menu.branch, t = totals(), vs = myVouchers(), can = p.state === 'open' && p.acceptOrders;
        var pays = []; if (p.payQris) pays.push(['qris', 'qr', 'QRIS', p.qrisImage ? 'Scan di aplikasi ini, semua e-wallet dan m-banking' : 'Scan QRIS di lokasi saat ambil']);
        if (p.payCash) pays.push(['cash', 'cash', S.mode === 'pickup' ? 'Tunai di tempat' : 'Tunai ke rider', S.mode === 'pickup' ? 'Bayar saat ambil' : 'Bayar saat pesanan tiba']);
        var h = top + (p.pickup && p.delivery ? '<div class="pad">' + modeSeg('light') + '</div>' : '') +
            '<div class="card block"><div class="route"><div class="row"><span class="thumb">' + ic(LOC_IC[p.type]) + '</span><div class="grow"><small>' + (S.mode === 'pickup' ? 'Ambil di' : 'Dikirim dari') + '</small><b>' + esc(p.name) + '</b></div><button class="link" data-sheet="lokasi">Ganti</button></div></div>' +
            (S.mode === 'delivery' ? '<textarea class="note" id="f-address" rows="2" maxlength="300" placeholder="Alamat lengkap dan patokan (wajib)">' + esc(S.address) + '</textarea><button class="link" data-act="locate" style="margin-top:8px;display:inline-flex;gap:6px;align-items:center">' + ic('nav', 'sm') + (S.geo ? 'Lokasiku sudah terkirim' : 'Sertakan titik lokasiku') + '</button><p class="sub" style="margin-top:6px">Jangkauan antar ' + esc(b.deliveryRadiusKm) + ' km' + (+b.deliveryMinOrder ? ' · minimal ' + rp(b.deliveryMinOrder) : '') + '</p>' :
                '<div class="place" style="margin:10px 0 0;width:100%;padding:0"><div class="meta" style="margin:0"><span>' + ic('clock', 'sm') + 'Siap dalam ±' + esc(b.prepMinutes) + ' mnt</span>' + (p.distanceKm != null || (point() && point().distanceKm != null) ? '<span>' + ic('nav', 'sm') + km(point().distanceKm) + '</span>' : '') + '</div></div>') + '</div>' +
            '<div class="card block"><div class="block-h"><b>' + cartCount() + ' gelas</b></div>' + S.cart.map(function (l, i) { var x = prod(l.id); return '<div class="line">' + img(x.image) + '<div class="grow"><b>' + esc(x.name) + '</b><small>' + esc(lineOpts(l)) + (l.note ? ' · "' + esc(l.note) + '"' : '') + '</small><span class="pr num">' + rp(linePrice(l) * l.qty) + '</span></div><div class="qty sm"><button data-cq="' + i + ':-1">' + ic(l.qty > 1 ? 'minus' : 'trash') + '</button><b class="num">' + l.qty + '</b><button data-cq="' + i + ':1">' + ic('plus') + '</button></div></div>'; }).join('') + '</div>';
        if (vs.length) h += '<div class="block" style="padding:0"><button class="voucher" data-act="voucher">' + ic('ticket') + '<span class="grow">' + (S.voucher ? 'Voucher gratis 1 minuman terpakai' : 'Pakai voucher · ' + vs.length + ' tersedia') + '</span>' + (S.voucher ? '<span class="num">-' + rp(t.disc) + '</span>' : ic('right')) + '</button></div>';
        h += '<div class="card block"><div class="block-h"><b>Pembayaran</b></div>' + (pays.length ? pays.map(function (x) { return '<button class="pay' + (S.pay === x[0] ? ' on' : '') + '" data-pay="' + x[0] + '"><span class="thumb k">' + ic(x[1]) + '</span><span class="row" style="flex:1;display:block"><b>' + x[2] + '</b><small>' + x[3] + '</small></span><span class="radio"></span></button>'; }).join('') : '<p class="sub">Belum ada metode pembayaran di lokasi ini.</p>') + '</div>' +
            '<div class="card block"><textarea class="note" id="f-notes" rows="2" maxlength="200" style="margin-top:0" placeholder="Catatan pesanan (opsional)">' + esc(S.notes) + '</textarea></div>' +
            '<div class="card block"><div class="block-h"><b>Rincian</b>' + (b.stamp.enabled ? '<span class="pill soft">' + ic('cup', 'sm') + '+' + cartCount() + ' stamp</span>' : '') + '</div><div class="sum"><span>Subtotal</span><span class="num">' + rp(t.sub) + '</span></div>' +
            (t.ong ? '<div class="sum"><span>Ongkir</span><span class="num">' + rp(t.ong) + '</span></div>' : '') + (t.disc ? '<div class="sum"><span>Voucher</span><span class="num neg">-' + rp(t.disc) + '</span></div>' : '') +
            '<div class="sum tot"><span>Total</span><span class="num">' + rp(t.tot) + '</span></div></div>' +
            (can ? '' : '<div class="pad" style="margin-top:12px"><div class="notice">' + ic('clock') + '<span>' + (p.state === 'closed' ? 'Lokasi ini sedang tutup.' : p.state === 'not_departed' ? 'Gerobak belum berangkat hari ini.' : 'Lokasi ini tidak menerima pesanan aplikasi.') + '</span><button class="link" data-sheet="lokasi">Ganti</button></div></div>') +
            '<div class="dock"><div class="tot"><small>Total bayar</small><b class="num">' + rp(t.tot) + '</b></div><button class="btn" data-act="order"' + (D.busy || !can || !S.pay ? ' disabled' : '') + '>' + (D.busy ? 'Mengirim...' : D.me ? 'Pesan sekarang' : 'Masuk & pesan') + ic('right') + '</button></div>';
        return { tab: false, html: h };
    };

    var STATUS = {
        pending: ['Menunggu konfirmasi', 'Kru sedang mengecek pesananmu.'], accepted: ['Lagi disiapkan', 'Barista sedang membuat kopimu.'],
        ready: ['Kopimu siap', 'Tunjukkan kode ini saat ambil.'], delivering: ['Rider di jalan', 'Pesananmu sedang diantar.'],
        completed: ['Selamat menikmati', 'Terima kasih sudah ngopi di KOPIGO.'], cancelled: ['Pesanan dibatalkan', ''], rejected: ['Pesanan ditolak', ''], expired: ['Pesanan kedaluwarsa', 'Tidak ada respons dari lokasi.']
    };
    var poll;
    function loadOrder(id, quiet) {
        return rpc('app_get_order', { p_token: S.token, p_order_id: id }).then(function (o) {
            var was = D.order && D.order.id === id ? D.order.status : null; D.order = o; D.orderErr = null;
            if (was && was !== o.status) { if (o.status === 'ready') toast('Kopimu siap'); if (o.status === 'completed') loadMe(); }
            if (route()[0] === 'lacak' && route()[1] === id) render(true);
        }, function (e) { if (!quiet) { D.orderErr = e.message; render(true); } });
    }
    screens.lacak = function (id) {
        if (!S.token) { location.hash = 'login'; return { tab: false, html: '' }; }
        var o = D.order && D.order.id === id ? D.order : null;
        clearInterval(poll);
        poll = setInterval(function () { if (route()[0] !== 'lacak') return clearInterval(poll); if (!document.hidden && (!D.order || /pending|accepted|ready|delivering/.test(D.order.status))) loadOrder(id, true); }, 8000);
        if (!o) { loadOrder(id); return { tab: false, html: '<div class="bar red center"><button class="icon-btn" data-go="aktivitas">' + ic('back') + '</button><h1>Pesanan</h1></div>' + (D.orderErr ? errorBox(D.orderErr, 'retry-order') : loading('Memuat pesanan...')) }; }
        var del = o.mode === 'delivery', dead = /cancelled|rejected|expired/.test(o.status), b = branch(o.branchId), pt = o.point;
        var seq = del ? ['pending', 'accepted', 'delivering', 'completed'] : ['pending', 'accepted', 'ready', 'completed'], n = seq.indexOf(o.status === 'ready' && del ? 'accepted' : o.status) + 1;
        var steps = [['receipt', 'Pesanan masuk', jam(o.createdAt)], ['cup', 'Disiapkan barista', o.acceptedAt ? jam(o.acceptedAt) : ''], del ? ['bike', 'Diantar ke kamu', o.readyAt ? jam(o.readyAt) : ''] : ['bag', 'Siap diambil', o.readyAt ? jam(o.readyAt) : ''], ['check', 'Selesai', o.completedAt ? jam(o.completedAt) : '']];
        var head = STATUS[o.status], sub = dead && o.cancelReason ? o.cancelReason : o.status === 'ready' && !del ? 'Ambil di ' + o.pointName + ' dengan kode ini.' : o.status === 'completed' && o.stampsAwarded ? o.stampsAwarded + ' stamp sudah masuk ke kartumu.' : head[1];
        var h = '<div class="bar red center"><button class="icon-btn" data-go="aktivitas">' + ic('back') + '</button><h1>Pesanan ' + esc(o.orderNo) + '</h1></div>' +
            '<div class="track-hero"><div class="display" style="font-size:30px">' + esc(head[0]) + '</div><p>' + esc(sub) + '</p></div>' +
            '<div class="card ticket"><p class="sub" style="font-weight:700;letter-spacing:.08em;text-transform:uppercase;font-size:11px">Kode ambil</p><div class="code num" style="color:var(--' + (dead ? 'muted' : 'red') + ');margin-top:4px">' + esc(o.pickupCode) + '</div>' +
            '<div style="margin-top:10px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><span class="pill dark">' + ic(del ? 'bike' : 'bag', 'sm') + (del ? 'Diantar' : 'Ambil sendiri') + '</span><span class="pill' + (o.paymentStatus === 'paid' ? '' : ' soft') + '">' + ic(o.paymentMethod === 'qris' ? 'qr' : 'cash', 'sm') + (o.paymentStatus === 'paid' ? 'Lunas' : o.paymentStatus === 'claimed' ? 'Menunggu cek kru' : o.paymentMethod === 'qris' ? 'QRIS belum dibayar' : 'Bayar tunai') + '</span></div>' +
            (dead ? '' : '<div class="cut"></div><div class="steps">' + steps.map(function (s, i) { return '<div class="step ' + (i + 1 < n || o.status === 'completed' ? 'done' : i + 1 === n ? 'now' : '') + '"><span class="b">' + ic(i + 1 < n || o.status === 'completed' ? 'check' : s[0]) + '</span><div><b>' + s[1] + '</b></div>' + (s[2] ? '<time>' + s[2] + '</time>' : '') + '</div>'; }).join('') + '</div>') + '</div>';
        if (!dead && o.status !== 'completed' && o.paymentMethod === 'qris' && o.paymentStatus === 'unpaid')
            h += '<div class="card block center"><div class="block-h"><b>Bayar dengan QRIS</b><b class="num">' + rp(o.total) + '</b></div>' + (pt && safeImg(pt.qrisImage) ? '<img class="qrisimg" src="' + esc(safeImg(pt.qrisImage)) + '" alt="QRIS KOPIGO"><p class="sub" style="margin-top:10px">Scan dengan aplikasi bank atau e-wallet, lalu tekan tombol di bawah. Kru akan mengecek pembayaranmu.</p><button class="btn block" style="margin-top:12px" data-act="paid">Saya sudah bayar</button>' : '<p class="sub">Scan QRIS yang ada di ' + esc(o.pointName) + ' saat ambil pesanan.</p>') + '</div>';
        if (pt && !del) h += '<div class="card block"><div class="row" style="display:flex;gap:10px;align-items:center"><span class="thumb">' + ic(LOC_IC[o.pointType] || 'pin') + '</span><div class="grow"><b>' + esc(o.pointName) + '</b><small>' + esc(pt.address || (pt.riderName ? 'Rider ' + pt.riderName : '')) + '</small></div>' + (pt.lat != null ? '<a class="btn sm dark" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(pt.lat + ',' + pt.lng) + '">' + ic('nav', 'sm') + 'Rute</a>' : '') + '</div></div>';
        if (del) h += '<div class="card block"><div class="row" style="display:flex;gap:10px;align-items:center"><span class="thumb k">' + ic('home') + '</span><div class="grow"><b>Antar ke</b><small style="white-space:normal">' + esc(o.deliveryAddress) + '</small></div></div></div>';
        h += '<div class="card block"><div class="block-h"><b>' + o.cupCount + ' gelas</b><b class="num">' + rp(o.total) + '</b></div>' + o.items.map(function (i) { return '<div class="line"><div class="grow"><b>' + esc(i.name) + '</b><small>' + esc([i.ice && 'Es ' + i.ice.toLowerCase(), i.sugar && 'Gula ' + i.sugar.toLowerCase()].concat((i.addons || []).map(function (a) { return a.name; })).filter(Boolean).join(' · ')) + '</small></div><b class="num">x' + i.qty + '</b></div>'; }).join('') +
            (+o.deliveryFee ? '<div class="sum"><span>Ongkir</span><span class="num">' + rp(o.deliveryFee) + '</span></div>' : '') + (+o.discount ? '<div class="sum"><span>Voucher</span><span class="num neg">-' + rp(o.discount) + '</span></div>' : '') + '</div>' +
            '<div class="pad" style="margin-top:14px;display:grid;gap:10px">' + (o.status === 'pending' ? '<p class="sub center">Belum direspons? Kabari kru lewat WhatsApp.</p>' : '') +
            '<a class="btn ghost block" target="_blank" rel="noopener" href="https://wa.me/' + esc((b && b.whatsapp) || WA_PUSAT) + '?text=' + encodeURIComponent('Halo KOPIGO, saya mau tanya pesanan ' + o.orderNo + ' (kode ' + o.pickupCode + ') di ' + o.pointName + '.') + '">' + ic('chat') + 'Chat KOPIGO</a>' +
            (o.status === 'pending' ? '<button class="btn ghost block" style="border-color:var(--line);color:var(--brown)" data-act="cancel">Batalkan pesanan</button>' : '') +
            (dead || o.status === 'completed' ? '<button class="btn block" data-go="menu">Pesan lagi</button>' : '') + '</div>';
        return { tab: false, html: h };
    };

    function orderCard(o, again) {
        var live = /pending|accepted|ready|delivering/.test(o.status), ok = o.status === 'completed';
        return '<div class="card order"><div class="order-h"><span>' + esc(o.orderNo) + ' · ' + tgl(o.createdAt) + '</span><span class="status ' + (live ? 'live' : ok ? 'ok' : '') + '">' + esc(live ? STATUS[o.status][0] : ok ? 'Selesai' : o.status === 'expired' ? 'Kedaluwarsa' : o.status === 'rejected' ? 'Ditolak' : 'Batal') + '</span></div>' +
            '<div class="imgs"><span class="thumb k" style="flex:none">' + ic(LOC_IC[o.pointType] || 'cup') + '</span><div class="grow" style="margin-left:0"><b style="font-weight:800;font-size:14px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + esc(o.items.map(function (i) { return i.name; }).join(', ')) + '</b><small class="sub">' + o.cupCount + ' gelas · ' + esc(o.pointName) + '</small></div></div>' +
            '<div class="order-f"><b class="num">' + rp(o.total) + '</b>' + (live ? '<button class="btn sm" data-go="lacak/' + o.id + '">Lacak pesanan</button>' : '<button class="btn sm ' + (again ? '' : 'ghost') + '" data-again="' + o.id + '">Pesan lagi</button>') + '</div></div>';
    }
    function needLogin(title, text) { return '<div class="empty"><span class="thumb k">' + ic('user') + '</span><b>' + title + '</b>' + text + '<div style="margin-top:18px"><button class="btn sm" style="display:inline-flex" data-go="login">Masuk atau daftar</button></div></div>'; }
    screens.aktivitas = function () {
        var top = '<div class="bar"><h1 class="h1">Pesanan</h1></div>';
        if (!S.token) return { tab: 'aktivitas', html: top + needLogin('Belum masuk', 'Masuk dulu untuk melihat pesananmu.') };
        if (!D.me) return { tab: 'aktivitas', html: top + loading() };
        var live = liveOrders(), done = D.me.orders.filter(function (o) { return live.indexOf(o) < 0; });
        return { tab: 'aktivitas', bar: true, html: top + '<div class="sec-h" style="margin-top:4px"><h2 class="h2">Berjalan' + (live.length ? ' (' + live.length + ')' : '') + '</h2></div>' +
            (live.length ? live.map(function (o) { return orderCard(o); }).join('') : '<div class="card order" style="text-align:center;padding:18px"><span class="sub">Tidak ada pesanan berjalan.</span></div>') +
            '<div class="sec-h" style="margin-top:20px"><h2 class="h2">Riwayat</h2></div>' + (done.length ? done.map(function (o) { return orderCard(o); }).join('') : '<div class="card order" style="text-align:center;padding:18px"><span class="sub">Belum ada riwayat.</span></div>') };
    };

    function vouchers(list) {
        return list.map(function (v) { var b = branch(v.branchId); return '<div class="vcard y"><div class="l"><div class="display">Gratis</div><small>1 MINUMAN</small></div><div class="r"><b>' + esc(v.title) + '</b><small>' + esc(b ? b.name : '') + (v.maxPrice != null ? ' · sampai ' + rp(v.maxPrice) : '') + '</small><div class="ft"><small>' + (v.expiresAt ? 'Sampai ' + new Date(v.expiresAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) : '') + '</small><button class="btn sm" data-usev="' + esc(v.code) + '" style="height:32px">Pakai</button></div><small class="num" style="margin-top:4px;font-weight:700;letter-spacing:.06em">' + esc(v.code) + '</small></div></div>'; }).join('');
    }
    screens.stamp = function () {
        var top = '<div class="bar"><button class="icon-btn light" data-back>' + ic('back') + '</button><h1>Stamp & hadiah</h1></div>', st = stampInfo(), b = branch();
        if (!D.branches) return { tab: false, html: top + loading() };
        if (!st) return { tab: false, html: top + '<div class="empty"><span class="thumb k">' + ic('gift') + '</span><b>Belum ada program stamp</b>' + esc(b ? b.name : 'Cabang ini') + ' belum membuka program stamp.</div>' };
        var n = Math.min(st.n, st.goal), full = D.me && st.n >= st.goal;
        return { tab: false, html: top + '<div class="stampcard"><img src="' + A + 'logo-white.png" alt="KOPIGO" style="height:20px"><div style="display:flex;align-items:flex-end;gap:8px;margin-top:14px"><span class="display big num">' + n + '</span><span style="font-weight:800;font-size:18px;opacity:.9;padding-bottom:5px">/ ' + st.goal + ' stamp</span></div>' +
            '<p style="font-size:13px;font-weight:600;opacity:.95;margin-top:4px">1 gelas = 1 stamp di ' + esc(b.name) + '. Penuh, gratis 1 minuman' + (st.max != null ? ' sampai ' + rp(st.max) : ' pilihanmu') + '.</p>' + stampRow(n, st.goal, 'stampgrid') + '</div>' +
            '<div class="pad" style="margin-top:14px;display:flex;gap:10px">' + (D.me ? '<button class="btn dark" data-sheet="qr">' + ic('qr') + 'Tunjukkan QR-ku</button><button class="btn' + (full ? '' : ' ghost') + '" style="flex:none' + (full ? '' : ';opacity:.45') + '" data-act="claim"' + (full ? '' : ' disabled') + '>Klaim</button>' : '<button class="btn" data-go="login">Masuk untuk mulai kumpulkan</button>') + '</div>' +
            (D.me && D.me.vouchers.length ? '<div class="sec-h" style="margin-top:22px"><h2 class="h2">Voucher kamu</h2><span class="sub">' + D.me.vouchers.length + ' aktif</span></div>' + vouchers(D.me.vouchers) : '') +
            '<div class="sec-h" style="margin-top:18px"><h2 class="h2">Cara dapat stamp</h2></div><div class="card menu-list">' +
            [['cart', 'Pesan lewat aplikasi', 'Stamp masuk otomatis setelah pesanan selesai.'], ['qr', 'Beli langsung di gerobak atau outlet', 'Tunjukkan QR member ke kru sebelum bayar.'], ['store', 'Stamp berlaku per cabang', 'Aturan dan hadiahnya ditentukan tiap cabang.']].map(function (r) { return '<div class="row"><span class="thumb k">' + ic(r[0]) + '</span><div class="grow"><b>' + r[1] + '</b><small style="white-space:normal">' + r[2] + '</small></div></div>'; }).join('') + '</div>' };
    };
    screens.promo = function () {
        var top = '<div class="bar"><button class="icon-btn light" data-back>' + ic('back') + '</button><h1>Voucher</h1></div>';
        if (!S.token) return { tab: false, html: top + needLogin('Belum masuk', 'Masuk dulu untuk melihat vouchermu.') };
        if (!D.me) return { tab: false, html: top + loading() };
        return { tab: false, html: top + (D.me.vouchers.length ? vouchers(D.me.vouchers) : '<div class="empty"><span class="thumb k">' + ic('ticket') + '</span><b>Belum ada voucher</b>Kumpulkan stamp sampai penuh untuk dapat minuman gratis.<div style="margin-top:18px"><button class="btn sm" style="display:inline-flex" data-go="stamp">Lihat stamp</button></div></div>') };
    };

    var locFilter = 'all';
    screens.gerobak = function () {
        if (!D.branches) return { tab: false, html: D.err ? errorBox(D.err) : loading() };
        var all = points(), list = all.filter(function (p) { return locFilter === 'all' || p.type === locFilter; });
        var groups = branchesNear().filter(function (b) { return list.some(function (p) { return p.branchId === b.id; }); });
        return { tab: false, html: '<div class="map tall">' + mapSvg(true) + '<button class="icon-btn light" data-back style="position:absolute;left:16px;top:calc(env(safe-area-inset-top,0px) + 12px)">' + ic('back') + '</button><button class="icon-btn light" data-act="locate" aria-label="Pakai lokasiku" style="position:absolute;right:16px;bottom:36px">' + ic('nav') + '</button></div>' +
            '<div style="background:var(--cream);border-radius:24px 24px 0 0;margin-top:-24px;position:relative;padding-top:8px"><div class="grab"></div><div class="sheet-h"><h2 class="h1">KOPIGO terdekat</h2><span class="sub">' + all.length + ' lokasi</span></div>' +
            '<div class="chips" style="position:static;padding-top:0">' + [['all', '', 'Semua'], ['gerobak', 'bike', 'Gerobak'], ['outlet', 'store', 'Outlet'], ['titik', 'pin', 'Titik']].map(function (c) { return '<button class="chip' + (locFilter === c[0] ? ' on' : '') + '" data-lf="' + c[0] + '">' + (c[1] ? ic(c[1], 'sm') : '') + c[2] + '</button>'; }).join('') + '</div>' +
            (groups.length ? groups.map(function (b) { return (D.branches.length > 1 ? '<div class="cat-h" style="margin-top:6px"><span class="display">' + esc(b.name) + '</span><i></i></div>' : '') + list.filter(function (p) { return p.branchId === b.id; }).map(place).join(''); }).join('') : '<div class="empty" style="padding:30px">Tidak ada lokasi jenis ini.</div>') + '</div>' };
    };

    screens.akun = function () {
        var u = D.me ? D.me.customer : null, st = stampInfo(), p = point();
        var rows2 = [['users', 'Katering & big order', 'Acara kantor, kampus, hajatan', 'https://katering.kopigo.id'], ['store', 'Jadi mitra Titik Jualan', 'Komisi per gelas', 'titik.html?dari=app'], ['help', 'Bantuan', 'Chat WhatsApp KOPIGO', 'https://wa.me/' + WA_PUSAT]];
        return { tab: 'akun', html: '<div class="hero" style="padding-bottom:58px"><div class="hero-top"><img src="' + A + 'logo-white.png" alt="KOPIGO" style="height:22px"></div>' +
            '<div style="display:flex;gap:12px;align-items:center;margin-top:18px"><span class="avatar">' + esc(u ? u.name.charAt(0).toUpperCase() : 'K') + '</span><div><div class="h1">' + esc(u ? u.name : 'Tamu') + '</div><div style="font-size:13px;opacity:.9;font-weight:600">' + esc(u ? '+' + u.phone : 'Belum masuk') + '</div></div></div></div>' +
            '<div class="card stats" style="margin-top:-40px;position:relative;z-index:2"><div><small>Stamp</small><b class="num">' + (st && D.me ? Math.min(st.n, st.goal) + '/' + st.goal : '-') + '</b></div><div><small>Voucher</small><b class="num">' + (D.me ? D.me.vouchers.length : '-') + '</b></div><div><small>Pesanan</small><b class="num">' + (D.me ? D.me.orders.length : '-') + '</b></div></div>' +
            '<div class="pad" style="margin-top:12px;display:flex;gap:10px">' + (u ? '<button class="btn dark" data-sheet="qr">' + ic('qr') + 'QR Member</button><button class="btn ghost" data-go="stamp">' + ic('gift') + 'Stamp</button>' : '<button class="btn" data-go="login">' + ic('phone') + 'Masuk atau daftar</button>') + '</div>' +
            '<div class="sec-h" style="margin-top:20px"><h2 class="h2">Akun</h2></div><div class="card menu-list">' +
            '<button class="row" data-sheet="lokasi"><span class="thumb k">' + ic('pin') + '</span><span class="grow"><b>Lokasi langganan</b><small>' + esc(p ? p.name : 'Belum dipilih') + '</small></span>' + ic('right', 'ch') + '</button>' +
            '<button class="row" data-go="promo"><span class="thumb k">' + ic('ticket') + '</span><span class="grow"><b>Voucher</b><small>' + (D.me ? D.me.vouchers.length + ' aktif' : 'Masuk untuk melihat') + '</small></span>' + ic('right', 'ch') + '</button>' +
            (u ? '<button class="row" data-act="logout"><span class="thumb k">' + ic('out') + '</span><span class="grow"><b>Keluar</b></span>' + ic('right', 'ch') + '</button>' : '') + '</div>' +
            '<div class="sec-h" style="margin-top:18px"><h2 class="h2">Lainnya</h2></div><div class="card menu-list">' + rows2.map(function (x) { return '<a class="row" href="' + x[3] + '" target="_blank" rel="noopener" style="text-decoration:none;color:inherit"><span class="thumb k">' + ic(x[0]) + '</span><span class="grow"><b>' + x[1] + '</b><small>' + x[2] + '</small></span>' + ic('right', 'ch') + '</a>'; }).join('') + '</div>' +
            '<p class="sub center" style="margin-top:18px">KOPIGO · Menyusuri Rasa Lalu · Since 2024</p>' };
    };

    // ---------- sheet ----------
    var sheets = {
        lokasi: function () {
            var h = '<div class="grab"></div><div class="sheet-h"><h2 class="h1">' + (S.mode === 'pickup' ? 'Ambil di mana?' : 'Dikirim dari mana?') + '</h2><button class="icon-btn light" data-close>' + ic('x') + '</button></div>' +
                '<button class="card place" data-act="nearest" style="background:var(--ink);color:#fff;border:0"><div class="row"><span class="thumb y">' + ic('nav') + '</span><div class="grow"><b>Pilih yang terdekat (GPS)</b><small style="color:#fff;opacity:.8">Otomatis cari gerobak atau outlet yang buka</small></div>' + ic('right') + '</div></button>';
            branchesNear().forEach(function (b) { if (!b.points.length) return; if (D.branches.length > 1) h += '<div class="cat-h" style="margin-top:6px"><span class="display">' + esc(b.name) + '</span><i></i><span class="sub">' + esc(b.city || '') + '</span></div>'; h += b.points.map(place).join(''); });
            return h;
        },
        qr: function () {
            if (!D.me) return '<div class="grab"></div><div class="sheet-h"><h2 class="h1">QR Member</h2><button class="icon-btn light" data-close>' + ic('x') + '</button></div>' + needLogin('Belum masuk', 'Masuk dulu untuk mendapatkan QR member dan mulai kumpulkan stamp.');
            var u = D.me.customer, st = stampInfo();
            return '<div class="grab"></div><div class="sheet-h"><h2 class="h1">QR Member</h2><button class="icon-btn light" data-close>' + ic('x') + '</button></div>' +
                '<div class="center pad"><p class="sub">Tunjukkan ke kru saat beli di gerobak atau outlet.</p><div class="qrbox">' + qrSvg(u.memberCode) + '</div>' +
                '<div class="h2" style="margin-top:14px">' + esc(u.name) + '</div><p class="num" style="font-weight:800;letter-spacing:.12em;font-size:18px;margin-top:2px">' + esc(u.memberCode) + '</p>' +
                (st ? '<div style="margin-top:12px"><span class="pill soft">' + ic('cup', 'sm') + Math.min(st.n, st.goal) + ' / ' + st.goal + ' stamp</span></div>' : '') + '</div>';
        },
        voucher: function () {
            return '<div class="grab"></div><div class="sheet-h"><h2 class="h1">Pilih voucher</h2><button class="icon-btn light" data-close>' + ic('x') + '</button></div>' + vouchers(myVouchers()) +
                (S.voucher ? '<div class="pad"><button class="btn ghost block" data-usev="">Tidak pakai voucher</button></div>' : '');
        }
    };
    function openSheet(n) { sheet.innerHTML = sheets[n](); sheet.hidden = backdrop.hidden = false; sheet.dataset.name = n; }
    function closeSheet() { sheet.hidden = backdrop.hidden = true; }

    // ---------- render ----------
    var TABS = [['home', 'home', 'Beranda'], ['menu', 'cup', 'Menu'], ['qr', 'qr', 'QR-ku'], ['aktivitas', 'receipt', 'Pesanan'], ['akun', 'user', 'Akun']];
    function route() { var h = location.hash.replace(/^#\/?/, '') || (S.token || S.seen ? 'home' : 'splash'); return h.split('/'); }
    function render(keep) {
        var r = route(), fn = screens[r[0]] || screens.home, s = fn(r[1]), top = view.scrollTop;
        // jangan timpa kolom yang sedang diketik saat data latar masuk
        var act = document.activeElement; if (keep && act && /^(INPUT|TEXTAREA)$/.test(act.tagName) && view.contains(act) && renderedFor === r.join('/') && !forceRender) return;
        forceRender = false; renderedFor = r.join('/');
        view.innerHTML = '<div class="screen"' + (keep ? ' style="animation:none' + (r[0] === 'splash' ? ';height:100%' : '') + '"' : r[0] === 'splash' ? ' style="height:100%"' : '') + '>' + s.html + '</div>';
        var n = cartCount(), bar = s.bar && n > 0, live = liveOrders().length, p = point();
        view.className = 'view' + (s.tab ? (bar ? ' has-bar' : '') : ' no-tab');
        view.style.paddingBottom = r[0] === 'splash' ? '0' : '';
        tabbar.hidden = !s.tab;
        tabbar.innerHTML = TABS.map(function (t) {
            if (t[0] === 'qr') return '<button class="tab mid" data-sheet="qr"><span>' + ic('qr', 'lg') + '</span><b>' + t[2] + '</b></button>';
            return '<button class="tab' + (s.tab === t[0] ? ' on' : '') + '" data-go="' + t[0] + '">' + ic(t[1]) + t[2] + (t[0] === 'aktivitas' && live ? '<i>' + live + '</i>' : '') + '</button>';
        }).join('');
        cartbar.innerHTML = bar ? '<button class="cartbar" data-go="keranjang"><span class="n num">' + n + '</span><span class="grow"><small>' + n + ' gelas · ' + esc(p ? p.name : '') + '</small><b class="num">' + rp(cartTotal()) + '</b></span><span class="go">Lihat pesanan' + ic('right', 'sm') + '</span></button>' : '';
        view.scrollTop = keep ? top : 0;
        if (s.after) s.after();
    }
    var renderedFor = '', forceRender = false;
    function rerender() { forceRender = true; render(true); }
    function go(h) { if (location.hash === '#' + h) { forceRender = true; render(); } else location.hash = h; }
    window.addEventListener('hashchange', function () { closeSheet(); forceRender = true; render(); });

    function addLine(l) {
        var p = point(); if (!p) return false;
        var same = S.cart.filter(function (c) { return c.id === l.id && c.ice === l.ice && c.sugar === l.sugar && c.addons.join() === l.addons.join() && (c.note || '') === (l.note || ''); })[0];
        if ((same ? same.qty : 0) + l.qty > 20) { toast('Maksimal 20 gelas per menu', true); return false; }
        if (same) same.qty += l.qty; else S.cart.push(l);
        S.cartBranch = p.branchId; save(); return true;
    }
    function val(id) { var e = $(id); return e ? e.value.trim() : ''; }
    function fail(e) { D.busy = false; if (e.code === 'AUTH') { S.token = null; D.me = null; save(); toast(e.message, true); return go('login'); } toast(e.message, true); rerender(); }

    function authNext() {
        if (auth.busy) return;
        auth.err = '';
        if (auth.step === 'phone') {
            var ph = val('f-phone').replace(/\D/g, '').replace(/^(62|0)/, '');
            auth.phone = ph;
            if (!/^8\d{7,12}$/.test(ph)) { auth.err = 'Nomor WhatsApp belum benar. Contoh: 812 3456 7890.'; return rerender(); }
            auth.phone = ph; auth.busy = true; rerender();
            return rpc('app_login', { p_phone: '62' + ph }).then(function (r) { auth.busy = false; auth.step = r.registered ? 'pin' : 'register'; rerender(); }, function (e) { auth.busy = false; auth.err = e.message; rerender(); });
        }
        var pin = val('f-pin');
        if (!/^\d{6}$/.test(pin)) { auth.err = 'PIN harus 6 angka.'; return rerender(); }
        var call;
        if (auth.step === 'pin') call = rpc('app_login', { p_phone: '62' + auth.phone, p_pin: pin }).then(function (r) {
            if (r.ok) return r.token;
            var e = new Error(r.reason === 'locked' ? 'Terlalu banyak salah. Coba lagi 15 menit lagi.' : r.reason === 'blocked' ? 'Akun ini dinonaktifkan. Hubungi KOPIGO.' : 'PIN salah. Coba lagi.'); throw e;
        });
        else {
            auth.name = val('f-name');
            if (auth.name.length < 2) { auth.err = 'Isi nama panggilanmu dulu.'; return rerender(); }
            if (/^(\d)\1{5}$|^123456$|^654321$/.test(pin)) { auth.err = 'PIN terlalu mudah ditebak. Pakai kombinasi lain.'; return rerender(); }
            call = rpc('app_register', { p_phone: '62' + auth.phone, p_name: auth.name, p_pin: pin }).then(function (r) { return r.token; });
        }
        auth.busy = true; rerender();
        call.then(function (tok) {
            S.token = tok; S.seen = true; save(); auth = { step: 'phone', phone: '', name: '', busy: false, err: '' };
            return loadMe().then(function () { toast('Halo, ' + (D.me ? D.me.customer.name : '') ); var nx = S.cart.length ? 'keranjang' : 'home'; go(nx); });
        }, function (e) { auth.busy = false; auth.err = e.message; rerender(); });
    }

    function submitOrder() {
        if (D.busy) return;
        if (!S.token) { toast('Masuk dulu ya, biar pesananmu bisa dilacak'); return go('login'); }
        var p = point(); S.address = val('f-address') || S.address; S.notes = val('f-notes'); save();
        if (S.mode === 'delivery' && S.address.length < 8) return toast('Isi alamat pengantaran yang lengkap', true);
        if (!S.pay) return toast('Pilih metode pembayaran', true);
        D.busy = true; rerender();
        rpc('app_create_order', { p_token: S.token, p_payload: {
            pointId: p.id, mode: S.mode, paymentMethod: S.pay, notes: S.notes, voucherCode: S.voucher || null,
            address: S.mode === 'delivery' ? S.address : null, lat: S.geo ? S.geo.lat : null, lng: S.geo ? S.geo.lng : null,
            items: S.cart.map(function (l) { return { productId: l.id, qty: l.qty, ice: ICE[l.ice], sugar: SUGAR[l.sugar], note: l.note || '', addons: l.addons }; })
        } }).then(function (o) {
            D.busy = false; S.cart = []; S.cartBranch = null; S.voucher = null; S.notes = ''; save();
            D.order = null; loadMe(); go('lacak/' + o.id);
        }, function (e) { if (/SOLDOUT|INVALID|CLOSED/.test(e.code)) refresh(); fail(e); });
    }

    document.addEventListener('click', function (e) {
        var t = e.target.closest('[data-quick],[data-go],[data-back],[data-sheet],[data-close],[data-mode],[data-loc],[data-set],[data-addon],[data-dq],[data-cq],[data-pay],[data-act],[data-again],[data-scroll],[data-usev],[data-lf]');
        if (e.target === backdrop) return closeSheet();
        if (!t || t.disabled) return;
        var d = t.dataset;
        if (d.quick) { e.stopPropagation(); e.preventDefault(); var qp = prod(d.quick); if (qp && addLine({ id: d.quick, ice: 0, sugar: 0, addons: [], qty: 1, note: '' })) toast(qp.name + ' ditambahkan'); return rerender(); }
        if (d.go) return go(d.go);
        if ('back' in d) return history.length > 1 ? history.back() : go('home');
        if (d.sheet) return openSheet(d.sheet);
        if ('close' in d) return closeSheet();
        if (d.mode) { S.mode = d.mode; save(); return rerender(); }
        if (d.loc) return setPoint(d.loc);
        if (d.lf) { locFilter = d.lf; return rerender(); }
        if (d.set) { var kv = d.set.split(':'); draft.note = val('f-note'); draft[kv[0]] = +kv[1]; return rerender(); }
        if (d.addon) { draft.note = val('f-note'); var ix = draft.addons.indexOf(d.addon); if (ix > -1) draft.addons.splice(ix, 1); else draft.addons.push(d.addon); return rerender(); }
        if (d.dq) { draft.note = val('f-note'); draft.qty = Math.min(20, Math.max(1, draft.qty + +d.dq)); return rerender(); }
        if (d.cq) { var a = d.cq.split(':'), ln = S.cart[+a[0]]; ln.qty = Math.min(20, ln.qty + +a[1]); if (ln.qty < 1) S.cart.splice(+a[0], 1); if (!S.cart.length) { S.cartBranch = null; S.voucher = null; } save(); return rerender(); }
        if (d.pay) { S.pay = d.pay; save(); return rerender(); }
        if ('usev' in d) { S.voucher = d.usev || null; save(); closeSheet(); if (d.usev && !S.cart.length) { toast('Voucher siap dipakai. Pilih minumanmu.'); return go('menu'); } return route()[0] === 'keranjang' ? rerender() : go('keranjang'); }
        if (d.scroll) { var el = $(d.scroll); view.scrollTo({ top: el.offsetTop - 120, behavior: 'smooth' }); [].forEach.call(t.parentNode.children, function (c) { c.classList.toggle('on', c === t); }); return; }
        if (d.again) {
            var o = D.me.orders.filter(function (x) { return x.id === d.again; })[0], pt = point(o.pointId);
            var fill = function () { var miss = 0; o.items.forEach(function (i) { if (prod(i.productId) && !prod(i.productId).soldOut) addLine({ id: i.productId, ice: Math.max(0, ICE.indexOf(i.ice)), sugar: Math.max(0, SUGAR.indexOf(i.sugar)), addons: (i.addons || []).map(function (x) { return x.productId; }).filter(addon), qty: i.qty, note: '' }); else miss++; }); if (miss) toast(miss + ' menu sudah tidak tersedia', true); go(S.cart.length ? 'keranjang' : 'menu'); };
            if (pt && pt.id !== S.pointId) { S.pointId = pt.id; S.cart = []; save(); D.menu = null; return loadMenu().then(fill); }
            return fill();
        }
        switch (d.act) {
            case 'guest': S.seen = true; save(); return go('home');
            case 'auth-next': return authNext();
            case 'auth-back': if (auth.step === 'phone') return go(S.seen ? 'home' : 'splash'); auth.step = 'phone'; auth.err = ''; return rerender();
            case 'logout': rpc('app_logout', { p_token: S.token }).catch(function () { }); S.token = null; D.me = null; S.voucher = null; save(); toast('Kamu sudah keluar'); return go('home');
            case 'fav': var id = route()[1]; if (S.fav[id]) delete S.fav[id]; else S.fav[id] = 1; save(); draft.note = val('f-note'); return rerender();
            case 'add': draft.note = val('f-note'); var ap = prod(draft.id); if (ap && addLine(JSON.parse(JSON.stringify(draft)))) { toast(ap.name + ' ditambahkan'); draft = null; return go('menu'); } return;
            case 'voucher': return openSheet('voucher');
            case 'order': return submitOrder();
            case 'paid': return rpc('app_claim_paid', { p_token: S.token, p_order_id: route()[1] }).then(function () { toast('Terima kasih. Kru akan mengecek pembayaranmu.'); loadOrder(route()[1]); }, fail);
            case 'cancel': if (!window.confirm('Batalkan pesanan ini?')) return; return rpc('app_cancel_order', { p_token: S.token, p_order_id: route()[1] }).then(function () { toast('Pesanan dibatalkan'); loadOrder(route()[1]); loadMe(); }, fail);
            case 'claim': return rpc('app_claim_reward', { p_token: S.token, p_branch_id: branch().id }).then(function () { toast('Voucher gratis 1 minuman masuk'); loadMe().then(rerender); }, fail);
            case 'locate': S.address = val('f-address') || S.address; return locate(function () { rerender(); });
            case 'nearest': return locate(function () { var c = byDist(points().filter(function (x) { return x.acceptOrders && (S.mode === 'pickup' ? x.pickup : x.delivery); }))[0]; if (c) setPoint(c.id); else { toast('Belum ada lokasi yang buka di dekatmu', true); openSheet('lokasi'); } });
            case 'retry': D.err = D.menuErr = null; rerender(); return refresh();
            case 'retry-order': D.orderErr = null; return rerender();
            case 'wa': window.open('https://wa.me/' + WA_PUSAT, '_blank', 'noopener'); return;
        }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Enter' && route()[0] === 'login' && e.target.tagName === 'INPUT') { e.preventDefault(); authNext(); } });
    document.addEventListener('input', function (e) {
        var t = e.target;
        if (t.id === 'f-pin' || t.id === 'f-phone') { t.value = t.value.replace(t.id === 'f-pin' ? /\D/g : /[^\d\s+-]/g, ''); return; }
        if (t.id === 'f-address') { S.address = t.value; return save(); }
        if (t.id === 'f-notes') { S.notes = t.value; return save(); }
        if (t.id !== 'q') return;
        var q = t.value.trim().toLowerCase(), list = $('list');
        if (!q) return rerender();
        var hit = items().filter(function (p) { return (p.name + ' ' + (p.description || '') + ' ' + p.category).toLowerCase().indexOf(q) > -1; });
        list.innerHTML = hit.length ? '<div style="height:8px"></div>' + hit.map(item).join('') : '<div class="empty"><span class="thumb k">' + ic('search') + '</span><b>Tidak ketemu</b>Coba kata lain.</div>';
    });
    document.addEventListener('visibilitychange', function () { if (!document.hidden && D.branches) { loadBranches().then(function () { render(true); }); loadMe().then(function () { render(true); }); } });

    window.KOPIGO_APP = { state: S, data: D, save: save, render: rerender, openSheet: openSheet, refresh: refresh };
    render();
    if (!CFG.base) { D.err = 'Aplikasi belum tersambung ke server.'; render(true); }
    else Promise.all([loadBranches().then(loadMenu), loadMe()]).then(function () { rerender(); });
})();
