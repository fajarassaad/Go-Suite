/* KOPIGO Customer App — prototipe UI (data contoh, belum tersambung backend) */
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

    // ---------- data ----------
    var M = 'assets/menu/', A = 'assets/app/';
    var CATS = [
        { id: 'sig', name: 'Signature', img: A + 'butterscotch-latte.jpg' },
        { id: 'susu', name: 'Kopi Susu', img: M + 'kopi-susu-creamy.jpg' },
        { id: 'hitam', name: 'Kopi Hitam', img: M + 'kopi-hitam-arabika.jpg' },
        { id: 'matcha', name: 'Matcha', img: M + 'matcha-creamy-latte.jpg' },
        { id: 'non', name: 'Non-Kopi', img: A + 'choco-milky.jpg' }
    ];
    var P = [
        { id: 'butterscotch-latte', c: 'sig', n: 'Butterscotch Latte', p: 25000, d: 'Espresso, susu, dan saus butterscotch yang legit.', img: A + 'butterscotch-latte.jpg' },
        { id: 'pistachio-oat-latte', c: 'sig', n: 'Pistachio Oat Latte', p: 25000, d: 'Gurih pistachio dalam oat milk yang lembut.', img: A + 'pistachio-oat-latte.jpg' },
        { id: 'roasted-almond-latte', c: 'sig', n: 'Roasted Almond Latte', p: 25000, d: 'Wangi almond panggang, creamy sampai habis.', img: A + 'roasted-almond-latte.jpg' },
        { id: 'triple-peach-americano', c: 'sig', n: 'Triple Peach Americano', p: 25000, d: 'Americano segar dengan tiga lapis rasa peach.', img: A + 'triple-peach-americano.jpg' },
        { id: 'kopi-susu-creamy', c: 'susu', n: 'Kopi Susu Creamy', p: 10000, d: 'Simpel. Creamy. Ngena.', img: M + 'kopi-susu-creamy.jpg', top: 2 },
        { id: 'kopi-sahabat', c: 'susu', n: 'Kopi Sahabat', p: 12000, d: 'Sahabat sejati nggak harus mahal.', img: M + 'kopi-sahabat.jpg' },
        { id: 'kopi-aren-premium', c: 'susu', n: 'Kopi Aren Premium', p: 12000, d: 'Kalem di awal, nendang di akhir.', img: M + 'kopi-aren-premium.jpg', top: 1 },
        { id: 'kopi-pandan-creamy', c: 'susu', n: 'Kopi Pandan Creamy', p: 13000, d: 'Wangi nostalgia, rasa masa kini.', img: M + 'kopi-pandan-creamy.jpg' },
        { id: 'kopi-caramel-creamy', c: 'susu', n: 'Kopi Caramel Creamy', p: 13000, d: 'Kalau rasa bisa dipeluk, ini salah satunya.', img: M + 'kopi-caramel-creamy.jpg', top: 4 },
        { id: 'kopi-hitam-arabika', c: 'hitam', n: 'Kopi Hitam Arabika', p: 8000, d: 'Kalau rasa bisa jadi karakter, ini kopi yang punya prinsip.', img: M + 'kopi-hitam-arabika.jpg' },
        { id: 'citrus-cold-brew', c: 'hitam', n: 'Citrus Cold Brew', p: 10000, d: 'Sekali teguk, langsung dapet semangat baru.', img: M + 'citrus-cold-brew.jpg' },
        { id: 'matcha-creamy-latte', c: 'matcha', n: 'Matcha Creamy Latte', p: 13000, d: 'Rasa creamy dan umami, terasa lembut dan menenangkan.', img: M + 'matcha-creamy-latte.jpg', top: 3 },
        { id: 'matcha-oat-pistachio', c: 'matcha', n: 'Matcha Oat Pistachio', p: 13000, d: 'Umami yang calming, berpadu gurih pistachio dalam creamy oat.', img: M + 'matcha-oat-pistachio.jpg' },
        { id: 'matcha-strawberry', c: 'matcha', n: 'Matcha Strawberry', p: 25000, d: 'Matcha, susu, dan stroberi dalam tiga lapis.', img: A + 'matcha-strawberry.jpg' },
        { id: 'choco-milky', c: 'non', n: 'Choco Milky', p: 20000, d: 'Cokelat pekat, susu dingin.', img: A + 'choco-milky.jpg' },
        { id: 'oolong-milk-tea', c: 'non', n: 'Oolong Milk Tea', p: 20000, d: 'Teh oolong wangi dengan susu.', img: A + 'oolong-milk-tea.jpg' }
    ];
    var ADD = [
        { id: 'foam', n: 'Cheese Cream Foam', p: 5000, img: A + 'addon-cheese.jpg' },
        { id: 'shot', n: 'Extra Shot Espresso', p: 5000, img: A + 'addon-espresso.jpg' }
    ];
    var LOCS = [
        { id: 'racing', t: 'titik', n: 'Titik Racing Center', a: 'Jl. Racing Center, Makassar', km: '350 m', eta: '5 mnt', open: true, x: 205, y: 78 },
        { id: 'g02', t: 'gerobak', n: 'Gerobak 02 · Pengayoman', a: 'Sedang keliling, rider Ilham', km: '900 m', eta: '8 mnt', open: true, x: 300, y: 40 },
        { id: 'panaikang', t: 'outlet', n: 'Central Kitchen Panaikang', a: 'Panaikang, Makassar', km: '2,1 km', eta: '12 mnt', open: true, x: 90, y: 50 },
        { id: 'g05', t: 'gerobak', n: 'Gerobak 05 · Unhas', a: 'Sedang keliling, rider Aswar', km: '3,4 km', eta: '15 mnt', open: true, x: 340, y: 118 },
        { id: 'malino', t: 'titik', n: 'Titik Jalan Malino Gowa', a: 'Jl. Malino, Gowa', km: '9 km', eta: '25 mnt', open: true, x: 60, y: 122 },
        { id: 'galesong', t: 'outlet', n: 'Outlet Grab n Go Galesong Utara', a: 'Galesong Utara, Takalar', km: '18 km', eta: '40 mnt', open: false, x: 140, y: 135 }
    ];
    var LOC_IC = { outlet: 'store', gerobak: 'bike', titik: 'pin' };
    var ICE = ['Normal', 'Sedikit', 'Tanpa es'], SUGAR = ['Normal', 'Sedikit', 'Tanpa gula'];
    var STAMP_GOAL = 10, ONGKIR = 5000;

    // ---------- state ----------
    var KEY = 'kopigo_app_v1';
    var S = { cart: [], loc: 'racing', mode: 'ambil', user: null, stamps: 4, pay: 'qris', voucher: null, orders: [], fav: {} };
    try { var sv = JSON.parse(localStorage.getItem(KEY) || 'null'); if (sv) for (var k in sv) S[k] = sv[k]; } catch (e) { /* abaikan */ }
    function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* abaikan */ } }

    if (!S.orders.length) {
        S.orders = [
            { no: 'KG-2811', code: 'A17', when: '28 Nov, 16.20', items: [{ id: 'kopi-aren-premium', q: 2 }, { id: 'matcha-creamy-latte', q: 1 }], total: 37000, loc: 'Titik Racing Center', st: 'Selesai' },
            { no: 'KG-2503', code: 'B04', when: '25 Nov, 09.05', items: [{ id: 'kopi-susu-creamy', q: 1 }], total: 10000, loc: 'Gerobak 02 · Pengayoman', st: 'Selesai' }
        ];
    }

    var $ = function (id) { return document.getElementById(id); };
    var view = $('view'), tabbar = $('tabbar'), cartbar = $('cartbar'), sheet = $('sheet'), backdrop = $('sheet-backdrop'), toastEl = $('toast');
    function rp(n) { return 'Rp' + n.toLocaleString('id-ID'); }
    function prod(id) { for (var i = 0; i < P.length; i++) if (P[i].id === id) return P[i]; }
    function loc() { for (var i = 0; i < LOCS.length; i++) if (LOCS[i].id === S.loc) return LOCS[i]; return LOCS[0]; }
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function linePrice(l) { var p = prod(l.id).p; l.addons.forEach(function (a) { p += ADD.filter(function (x) { return x.id === a; })[0].p; }); return p; }
    function cartCount() { return S.cart.reduce(function (s, l) { return s + l.qty; }, 0); }
    function cartTotal() { return S.cart.reduce(function (s, l) { return s + linePrice(l) * l.qty; }, 0); }
    function toast(msg) {
        toastEl.innerHTML = ic('check', 'sm') + esc(msg); toastEl.hidden = false;
        clearTimeout(toast.t); toast.t = setTimeout(function () { toastEl.hidden = true; }, 1600);
    }

    // ---------- komponen ----------
    function tile(p, rank) {
        return '<button class="tile" data-go="p/' + p.id + '"><div class="ph"><img src="' + p.img + '" alt="" loading="lazy">' +
            (rank ? '<span class="pill rank">#' + rank + ' Terlaris</span>' : '') + '</div><div class="bd"><div class="nm">' + p.n + '</div>' +
            '<div class="ft"><span class="pr num">' + rp(p.p) + '</span><span class="add" data-quick="' + p.id + '">' + ic('plus') + '</span></div></div></button>';
    }
    function item(p) {
        return '<button class="card item" data-go="p/' + p.id + '"><div class="ph"><img src="' + p.img + '" alt="" loading="lazy"></div><div class="bd">' +
            '<div class="nm">' + p.n + '</div><div class="ds">' + p.d + '</div><div class="ft"><span class="pr num">' + rp(p.p) + '</span>' +
            '<span class="btn-add" data-quick="' + p.id + '">' + ic('plus') + 'Tambah</span></div></div></button>';
    }
    function stampRow(n, cls) {
        var h = '<div class="' + (cls || 'stamps') + '">';
        for (var i = 1; i <= STAMP_GOAL; i++) h += '<span class="stamp' + (i <= n ? ' on' : i === STAMP_GOAL ? ' gift' : '') + '">' + (i <= n ? ic('cup') : i === STAMP_GOAL ? ic('gift') : i) + '</span>';
        return h + '</div>';
    }
    function mapSvg(tall) {
        var H = tall ? 300 : 150, sy = tall ? 2 : 1, h = '<svg viewBox="0 0 400 ' + H + '" preserveAspectRatio="xMidYMid slice">';
        h += '<rect width="400" height="' + H + '" fill="#EFE6D2"/>';
        h += '<path d="M-10 ' + 30 * sy + ' C80 ' + 10 * sy + ' 120 ' + 70 * sy + ' 410 ' + 20 * sy + '" stroke="#fff" stroke-width="14" fill="none"/>';
        h += '<path d="M-10 ' + 110 * sy + ' C120 ' + 90 * sy + ' 260 ' + 140 * sy + ' 410 ' + 95 * sy + '" stroke="#fff" stroke-width="18" fill="none"/>';
        h += '<path d="M120 -10 C140 ' + 60 * sy + ' 100 ' + 100 * sy + ' 150 ' + (H + 10) + '" stroke="#fff" stroke-width="12" fill="none"/>';
        h += '<path d="M270 -10 C250 ' + 50 * sy + ' 300 ' + 90 * sy + ' 280 ' + (H + 10) + '" stroke="#fff" stroke-width="12" fill="none"/>';
        h += '<path d="M330 ' + H + ' Q360 ' + 60 * sy + ' 410 ' + 50 * sy + '" stroke="#E3D6BB" stroke-width="30" fill="none"/>';
        h += '<rect x="20" y="' + 60 * sy + '" width="70" height="' + 26 * sy + '" rx="6" fill="#E7DCC4"/><rect x="170" y="' + 28 * sy + '" width="70" height="' + 24 * sy + '" rx="6" fill="#E7DCC4"/><rect x="180" y="' + 120 * sy + '" width="60" height="' + 20 * sy + '" rx="6" fill="#DDE5C8"/>';
        if (tall) h += '<path d="M200 ' + 150 * sy / 1 * 0.92 + ' L' + loc().x + ' ' + loc().y * sy + '" stroke="#DD0000" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round" fill="none"/>';
        LOCS.forEach(function (l) {
            var on = l.id === S.loc, c = l.open ? (on ? '#DD0000' : '#2F100E') : '#B39C8C';
            h += '<g transform="translate(' + l.x + ' ' + l.y * sy + ')"><circle r="' + (on ? 19 : 13) + '" fill="' + c + '" opacity=".16"/><circle r="' + (on ? 13 : 10) + '" fill="' + c + '" stroke="#fff" stroke-width="2.500"/>' +
                '<g transform="translate(-6.500 -6.500) scale(.54)" fill="none" stroke="#fff" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round">' + I[LOC_IC[l.t]] + '</g></g>';
        });
        h += '<g transform="translate(200 ' + (tall ? 276 : 118) + ')"><circle r="12" fill="#1a73e8" opacity=".2"/><circle r="6" fill="#1a73e8" stroke="#fff" stroke-width="2.500"/></g>';
        return h + '</svg>';
    }
    function qrSvg(seed) {
        var n = 25, h = '<svg viewBox="0 0 ' + n + ' ' + n + '" shape-rendering="crispEdges"><rect width="' + n + '" height="' + n + '" fill="#fff"/>', r = seed || 7;
        function rnd() { r = (r * 1103515245 + 12345) & 0x7fffffff; return r / 0x7fffffff; }
        function finder(x, y) { return '<rect x="' + x + '" y="' + y + '" width="7" height="7" fill="#2F100E"/><rect x="' + (x + 1) + '" y="' + (y + 1) + '" width="5" height="5" fill="#fff"/><rect x="' + (x + 2) + '" y="' + (y + 2) + '" width="3" height="3" fill="#2F100E"/>'; }
        for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) {
            if ((x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9)) continue;
            if (rnd() > .52) h += '<rect x="' + x + '" y="' + y + '" width="1" height="1" fill="#2F100E"/>';
        }
        return h + finder(0, 0) + finder(n - 7, 0) + finder(0, n - 7) + '</svg>';
    }

    // ---------- layar ----------
    var screens = {};

    screens.splash = function () {
        return { tab: false, html: '<div class="splash"><div class="top"><img src="' + A + 'logo-white.png" alt="KOPIGO">' +
            '<div class="display">Spesialis<br>Es Kopi</div><p>Pesan dari sini, lalu ambil di gerobak atau outlet terdekat. Grab and go.</p></div>' +
            '<div class="cups"><img src="' + M + 'kopi-aren-premium.jpg" alt=""><img src="' + M + 'matcha-creamy-latte.jpg" alt=""><img src="' + M + 'citrus-cold-brew.jpg" alt=""></div>' +
            '<div class="cta"><button class="btn block" data-go="login">' + ic('phone') + 'Masuk dengan nomor WhatsApp</button>' +
            '<button class="btn ghost block" data-go="home">Lihat menu dulu</button>' +
            '<p class="sub center">Menyusuri Rasa Lalu · Since 2024</p></div></div>' };
    };

    screens.login = function () {
        return { tab: false, html: '<div class="bar"><button class="icon-btn light" data-go="splash">' + ic('back') + '</button><h1></h1></div>' +
            '<div class="pad"><img src="' + A + 'logo-red.png" alt="KOPIGO" style="height:30px;margin-top:8px"><h1 class="h1" style="margin-top:22px;font-size:28px">Masuk atau daftar</h1>' +
            '<p class="sub" style="margin-top:6px;font-size:14px">Cukup nomor WhatsApp. Stamp dan riwayat pesananmu tersimpan di sini.</p>' +
            '<div class="field" style="margin-top:22px"><span class="cc">+62</span><input inputmode="numeric" value="812 3456 7890" aria-label="Nomor WhatsApp"></div>' +
            '<p class="sub" style="margin:18px 0 8px;font-weight:700;color:var(--brown)">Kode OTP dari WhatsApp</p>' +
            '<div class="otp"><div>4</div><div>8</div><div class="on">1</div><div></div></div>' +
            '<p class="sub" style="margin-top:10px">Kirim ulang kode dalam <b style="color:var(--red)">00.42</b></p>' +
            '<div class="card" style="margin-top:22px;padding:12px;display:flex;gap:10px;align-items:center"><span class="thumb y">' + ic('gift') + '</span><div><b style="font-weight:800;font-size:14px">Bonus member baru</b><small class="sub" style="display:block">Voucher potongan Rp5.000 untuk pesanan pertama.</small></div></div></div>' +
            '<div class="dock"><button class="btn" data-act="login">Lanjut</button></div>' };
    };

    screens.home = function () {
        var l = loc(), top = P.filter(function (p) { return p.top; }).sort(function (a, b) { return a.top - b.top; });
        var h = '<div class="hero"><div class="hero-top"><img src="' + A + 'lockup-white.png" alt="KOPIGO, Menyusuri Rasa Lalu">' +
            '<button class="icon-btn" data-go="promo" aria-label="Notifikasi">' + ic('bell') + '<span class="dot"></span></button></div>' +
            '<p class="hi">Halo, ' + esc(S.user ? S.user.name : 'Kak') + '</p><h1 class="h1">Mau ngopi apa hari ini?</h1>' +
            '<div class="seg"><button class="' + (S.mode === 'ambil' ? 'on' : '') + '" data-mode="ambil">' + ic('bag', 'sm') + 'Ambil sendiri</button><button class="' + (S.mode === 'antar' ? 'on' : '') + '" data-mode="antar">' + ic('bike', 'sm') + 'Diantar</button></div>' +
            '<button class="loc" data-sheet="lokasi"><span class="pin">' + ic(LOC_IC[l.t]) + '</span><span class="grow"><small>' + (S.mode === 'ambil' ? 'Ambil di' : 'Dikirim dari') + '</small><b>' + l.n + '</b></span><span class="open">' + l.km + '</span>' + ic('down') + '</button></div>';
        h += '<div class="card member"><div class="member-top"><span class="thumb">' + ic('cup') + '</span><div class="grow"><b>' + S.stamps + ' / ' + STAMP_GOAL + ' stamp</b><div class="sub">' + (STAMP_GOAL - S.stamps) + ' gelas lagi, gratis 1 kopi</div></div>' +
            '<button class="qr-btn" data-sheet="qr">' + ic('qr', 'sm') + 'QR-ku</button></div>' + stampRow(S.stamps) + '</div>';
        h += '<div class="quick"><button data-go="menu"><span class="q">' + ic('cup') + '</span>Menu</button><button data-go="promo"><span class="q">' + ic('ticket') + '<i>2</i></span>Voucher</button>' +
            '<button data-go="stamp"><span class="q">' + ic('gift') + '</span>Stamp</button><button data-go="gerobak"><span class="q">' + ic('bike') + '</span>Gerobak</button></div>';
        h += '<div class="sec"><div class="hs">' +
            '<button class="promo" data-go="menu"><small>Tiap hari</small><div class="display">Mulai<br>8 ribu</div><p>Es kopi asli, harga jalanan.</p><img class="cup" src="' + M + 'kopi-hitam-arabika.jpg" alt=""></button>' +
            '<button class="promo yellow" data-go="stamp"><small>Member KOPIGO</small><div class="display">10 stamp<br>gratis 1</div><p>Tunjukkan QR-mu tiap beli.</p><img class="cup" src="' + M + 'kopi-susu-creamy.jpg" alt=""></button>' +
            '<button class="promo cream" data-act="katering"><small>Big order</small><div class="display">Katering<br>kantor</div><p>Mulai 20 gelas, diantar.</p><img class="cup" src="' + M + 'kopi-sahabat.jpg" alt=""></button>' +
            '</div><div class="dots"><i class="on"></i><i></i><i></i></div></div>';
        h += '<div class="sec"><div class="cats">' + CATS.map(function (c) { return '<button data-go="menu/' + c.id + '"><img src="' + c.img + '" alt="">' + c.name + '</button>'; }).join('') + '</div></div>';
        h += '<div class="sec"><div class="sec-h"><h2 class="h2">Paling sering dipesan</h2><a href="#menu">Lihat semua</a></div><div class="hs">' + top.map(function (p) { return tile(p, p.top); }).join('') + '</div></div>';
        h += '<div class="sec"><div class="sec-h"><h2 class="h2">Menu Signature</h2><span class="pill">Baru</span></div><div class="hs">' +
            P.filter(function (p) { return p.c === 'sig'; }).map(function (p) { return '<button class="sig" data-go="p/' + p.id + '"><img src="' + p.img + '" alt="' + p.n + '"><span class="add" data-quick="' + p.id + '">' + ic('plus') + '</span></button>'; }).join('') + '</div></div>';
        var last = S.orders[0];
        if (last) h += '<div class="sec"><div class="sec-h"><h2 class="h2">Pesan lagi</h2><a href="#aktivitas">Riwayat</a></div>' + orderCard(last, true) + '</div>';
        h += '<div class="sec"><div class="sec-h"><h2 class="h2">KOPIGO di sekitarmu</h2><a href="#gerobak">Buka peta</a></div><div class="card mapcard"><div class="map" data-go="gerobak">' + mapSvg() + '</div>' +
            '<div class="row"><span class="thumb">' + ic('bike') + '</span><div class="grow"><b>Gerobak 02 · Pengayoman</b><small>Sedang keliling · 900 m darimu</small></div><span class="open">Buka</span></div></div></div>';
        h += '<div class="sec pad"><button class="card" data-act="katering" style="display:flex;gap:12px;align-items:center;padding:14px;width:100%;text-align:left"><span class="thumb y">' + ic('users') + '</span><span style="flex:1"><b style="display:block;font-weight:800">Melayani pesanan katering</b><small class="sub">Acara kantor, kampus, dan hajatan.</small></span>' + ic('right') + '</button></div>';
        return { tab: 'home', bar: true, html: h };
    };

    screens.menu = function (cat) {
        var h = '<div class="bar"><h1 class="h1">Menu</h1><button class="icon-btn light" data-sheet="lokasi" aria-label="Ganti lokasi">' + ic(LOC_IC[loc().t]) + '</button></div>' +
            '<label class="search">' + ic('search') + '<input placeholder="Cari es kopi, matcha..." id="q"></label>' +
            '<div class="chips">' + CATS.map(function (c, i) { return '<button class="chip' + ((cat ? c.id === cat : i === 0) ? ' on' : '') + '" data-scroll="cat-' + c.id + '">' + c.name + '</button>'; }).join('') + '</div><div id="list">';
        CATS.forEach(function (c) {
            h += '<div class="cat-h" id="cat-' + c.id + '"><span class="display">' + c.name + '</span><i></i><span class="sub">' + P.filter(function (p) { return p.c === c.id; }).length + ' menu</span></div>';
            if (c.id === 'sig') h += '<div class="grid">' + P.filter(function (p) { return p.c === 'sig'; }).map(function (p) { return tile(p); }).join('') + '</div>';
            else h += P.filter(function (p) { return p.c === c.id; }).map(item).join('');
        });
        return { tab: 'menu', bar: true, html: h + '</div>', after: function () { if (cat) { var e = $('cat-' + cat); if (e) view.scrollTop = e.offsetTop - 120; } } };
    };

    var draft;
    screens.p = function (id) {
        var p = prod(id); if (!p) return screens.menu();
        if (!draft || draft.id !== id) draft = { id: id, ice: 0, sugar: 0, addons: [], qty: 1 };
        var price = linePrice(draft) * draft.qty, sig = p.c === 'sig';
        function ch(arr, key, icon) { return '<div class="choices">' + arr.map(function (t, i) { return '<button class="choice' + (draft[key] === i ? ' on' : '') + '" data-set="' + key + ':' + i + '">' + ic(icon) + t + '</button>'; }).join('') + '</div>'; }
        var h = '<div class="pd-photo"><img src="' + p.img + '" alt="' + p.n + '"><button class="icon-btn light back" data-back>' + ic('back') + '</button><button class="icon-btn light fav" data-act="fav" style="' + (S.fav[id] ? 'color:var(--red)' : '') + '">' + ic('heart') + '</button></div>' +
            '<div class="pd-body"><div class="pd-head"><div class="grow"><span class="pill ' + (sig ? '' : 'soft') + '">' + CATS.filter(function (c) { return c.id === p.c; })[0].name + '</span><h1 class="h1" style="margin-top:8px">' + p.n + '</h1><p class="sub" style="margin-top:4px;font-size:14px">' + p.d + '</p></div>' +
            '<div class="price-ball' + (sig ? ' y' : '') + '">' + p.p / 1000 + '<small>RIBU</small></div></div>' +
            '<div class="facts"><span class="fact">' + ic('ice', 'sm') + 'Disajikan dingin</span><span class="fact">' + ic('cup', 'sm') + 'Cup 12 oz</span><span class="fact">' + ic('shield', 'sm') + 'Halal</span></div>' +
            '<div class="opt"><div class="opt-h"><b>Es</b><span>Pilih 1</span></div>' + ch(ICE, 'ice', 'ice') + '</div>' +
            '<div class="opt"><div class="opt-h"><b>Gula</b><span>Pilih 1</span></div>' + ch(SUGAR, 'sugar', 'drop') + '</div>' +
            '<div class="opt"><div class="opt-h"><b>Addon</b><span>Opsional</span></div>' + ADD.map(function (a) { return '<button class="addon' + (draft.addons.indexOf(a.id) > -1 ? ' on' : '') + '" data-addon="' + a.id + '"><img src="' + a.img + '" alt=""><b>' + a.n + '</b><em>+' + a.p / 1000 + 'K</em><span class="check">' + ic('check') + '</span></button>'; }).join('') + '</div>' +
            '<textarea class="note" rows="2" placeholder="Catatan untuk barista (opsional)"></textarea></div>' +
            '<div class="dock"><div class="qty"><button data-dq="-1">' + ic('minus') + '</button><b class="num">' + draft.qty + '</b><button data-dq="1">' + ic('plus') + '</button></div>' +
            '<button class="btn split" data-act="add"><span>Tambah</span><span class="num">' + rp(price) + '</span></button></div>';
        return { tab: false, html: h };
    };

    function cartLines(editable) {
        return S.cart.map(function (l, i) {
            var p = prod(l.id), opts = [ICE[l.ice] === 'Normal' ? 'Es normal' : 'Es ' + ICE[l.ice].toLowerCase(), SUGAR[l.sugar] === 'Normal' ? 'Gula normal' : SUGAR[l.sugar]].concat(l.addons.map(function (a) { return ADD.filter(function (x) { return x.id === a; })[0].n; }));
            return '<div class="line"><img src="' + p.img + '" alt=""><div class="grow"><b>' + p.n + '</b><small>' + opts.join(' · ') + '</small><span class="pr num">' + rp(linePrice(l) * l.qty) + '</span></div>' +
                (editable ? '<div class="qty sm"><button data-cq="' + i + ':-1">' + ic(l.qty > 1 ? 'minus' : 'trash') + '</button><b class="num">' + l.qty + '</b><button data-cq="' + i + ':1">' + ic('plus') + '</button></div>' : '<b class="num">x' + l.qty + '</b>') + '</div>';
        }).join('');
    }
    function totals() {
        var sub = cartTotal(), ong = S.mode === 'antar' ? ONGKIR : 0, disc = S.voucher ? Math.min(5000, sub) : 0;
        return { sub: sub, ong: ong, disc: disc, tot: sub + ong - disc };
    }

    screens.keranjang = function () {
        if (!S.cart.length) return { tab: false, html: '<div class="bar"><button class="icon-btn light" data-back>' + ic('back') + '</button><h1>Pesanan kamu</h1></div><div class="empty"><span class="thumb k">' + ic('cup') + '</span><b>Belum ada pesanan</b>Pilih minuman dulu.<div style="margin-top:18px"><button class="btn sm" style="display:inline-flex" data-go="menu">Lihat menu</button></div></div>' };
        var l = loc(), t = totals();
        var pays = [['qris', 'qr', 'QRIS', 'Semua e-wallet dan m-banking'], ['tunai', 'cash', 'Tunai di tempat', 'Bayar saat ambil'], ['transfer', 'bank', 'Transfer bank', 'BCA, BRI, Mandiri']];
        var h = '<div class="bar"><button class="icon-btn light" data-back>' + ic('back') + '</button><h1>Pesanan kamu</h1><a class="link" href="#menu">Tambah</a></div>' +
            '<div class="pad"><div class="seg light" style="margin-top:0"><button class="' + (S.mode === 'ambil' ? 'on' : '') + '" data-mode="ambil">' + ic('bag', 'sm') + 'Ambil sendiri</button><button class="' + (S.mode === 'antar' ? 'on' : '') + '" data-mode="antar">' + ic('bike', 'sm') + 'Diantar</button></div></div>' +
            '<div class="card block"><div class="route"><div class="row"><span class="thumb">' + ic(LOC_IC[l.t]) + '</span><div class="grow"><small>' + (S.mode === 'ambil' ? 'Ambil di' : 'Dikirim dari') + '</small><b>' + l.n + '</b></div><button class="link" data-sheet="lokasi">Ganti</button></div>' +
            (S.mode === 'antar' ? '<div class="via"></div><div class="row"><span class="thumb k">' + ic('home') + '</span><div class="grow"><small>Antar ke</small><b>Kantor · Jl. Pengayoman No. 12</b></div><button class="link">Ubah</button></div>' : '') +
            '</div><div class="place" style="margin:10px 0 0;width:100%;padding:0"><div class="meta" style="margin:0"><span>' + ic('clock', 'sm') + (S.mode === 'ambil' ? 'Siap dalam ±' + l.eta : 'Tiba dalam ±25 mnt') + '</span><span>' + ic('nav', 'sm') + l.km + '</span></div></div></div>' +
            '<div class="card block"><div class="block-h"><b>' + cartCount() + ' gelas</b></div>' + cartLines(true) + '</div>' +
            '<div class="block" style="padding:0"><button class="voucher" data-act="voucher">' + ic('ticket') + '<span class="grow">' + (S.voucher ? 'Voucher member baru terpakai' : 'Pakai voucher · 2 tersedia') + '</span>' + (S.voucher ? '<span class="num">-Rp5.000</span>' : ic('right')) + '</button></div>' +
            '<div class="card block"><div class="block-h"><b>Pembayaran</b></div>' + pays.map(function (p) { return '<button class="pay' + (S.pay === p[0] ? ' on' : '') + '" data-pay="' + p[0] + '"><span class="thumb k">' + ic(p[1]) + '</span><span class="row" style="flex:1;display:block"><b>' + p[2] + '</b><small>' + p[3] + '</small></span><span class="radio"></span></button>'; }).join('') + '</div>' +
            '<div class="card block"><div class="block-h"><b>Rincian</b><span class="pill soft">' + ic('cup', 'sm') + '+' + cartCount() + ' stamp</span></div><div class="sum"><span>Subtotal</span><span class="num">' + rp(t.sub) + '</span></div>' +
            (t.ong ? '<div class="sum"><span>Ongkir rider KOPIGO</span><span class="num">' + rp(t.ong) + '</span></div>' : '') + (t.disc ? '<div class="sum"><span>Voucher</span><span class="num neg">-' + rp(t.disc) + '</span></div>' : '') +
            '<div class="sum tot"><span>Total</span><span class="num">' + rp(t.tot) + '</span></div></div>' +
            '<div class="dock"><div class="tot"><small>Total bayar</small><b class="num">' + rp(t.tot) + '</b></div><button class="btn" data-act="order">' + (S.pay === 'tunai' ? 'Pesan sekarang' : 'Bayar') + ic('right') + '</button></div>';
        return { tab: false, html: h };
    };

    screens.bayar = function () {
        var o = S.orders[0];
        return { tab: false, html: '<div class="bar center"><button class="icon-btn light" data-go="keranjang">' + ic('back') + '</button><h1>Bayar dengan QRIS</h1></div>' +
            '<div class="center pad"><p class="sub" style="margin-top:6px">Total bayar</p><div class="h1 num" style="font-size:32px">' + rp(o.total) + '</div>' +
            '<div style="margin-top:10px"><span class="timer">' + ic('clock', 'sm') + 'Selesaikan dalam 09.42</span></div>' +
            '<div class="qrbox">' + qrSvg(11) + '<p class="sub" style="margin-top:8px;font-weight:700;color:var(--ink)">KOPIGO · ' + o.no + '</p></div>' +
            '<p class="sub" style="margin-top:14px">Buka aplikasi bank atau e-wallet, lalu scan kode ini.<br>Halaman ini berpindah sendiri setelah pembayaran masuk.</p></div>' +
            '<div class="card block"><div class="row" style="display:flex;gap:10px;align-items:center"><span class="thumb k">' + ic('shield') + '</span><div class="grow"><b>Pembayaran belum masuk?</b><small>Coba lagi, atau pilih metode lain.</small></div></div></div>' +
            '<div class="dock"><button class="btn ghost" data-go="keranjang">Ganti metode</button><button class="btn" data-act="paid">Saya sudah bayar</button></div>' };
    };

    screens.lacak = function (step) {
        var o = S.orders[0], n = step ? +step : 2, antar = o.mode === 'antar';
        var st = [['receipt', 'Pesanan diterima', 'Pembayaran sudah masuk.', '16.02'], ['cup', 'Barista menyiapkan', 'Kopimu lagi dibuat.', '16.03'],
            antar ? ['bike', 'Rider menuju kamu', 'Ilham · DD 4821 KG', '16.10'] : ['bag', 'Siap diambil', 'Tunjukkan nomor pesanan ini.', '16.08'], ['check', 'Selesai', 'Stamp masuk ke kartumu.', '']];
        var head = [['Pesanan diterima', 'Barista mulai menyiapkan.'], ['Lagi disiapkan', 'Barista sedang membuat kopimu.'], antar ? ['Rider di jalan', 'Kopimu tiba sekitar 12 menit lagi.'] : ['Kopimu siap', 'Ambil di ' + o.loc + ' dengan nomor pesanan ini.'], ['Selamat menikmati', 'Stamp sudah masuk ke kartumu.']][n - 1];
        var h = '<div class="bar red center"><button class="icon-btn" data-go="home">' + ic('back') + '</button><h1>Pesanan ' + o.no + '</h1></div>' +
            '<div class="track-hero"><div class="display" style="font-size:30px">' + head[0] + '</div><p>' + head[1] + '</p></div>' +
            '<div class="card ticket"><p class="sub" style="font-weight:700;letter-spacing:.08em;text-transform:uppercase;font-size:11px">Nomor pesanan</p><div class="code num" style="color:var(--red);margin-top:4px">' + o.code + '</div>' +
            '<div style="margin-top:10px;display:flex;gap:8px;justify-content:center"><span class="pill dark">' + ic(antar ? 'bike' : 'bag', 'sm') + (antar ? 'Diantar' : 'Ambil sendiri') + '</span><span class="pill">' + ic('clock', 'sm') + '±' + (antar ? '12' : '5') + ' mnt</span></div>' +
            '<div class="cut"></div><div class="steps">' + st.map(function (s, i) { return '<div class="step ' + (i + 1 < n ? 'done' : i + 1 === n ? 'now' : '') + '"><span class="b">' + ic(i + 1 < n ? 'check' : s[0]) + '</span><div><b>' + s[1] + '</b><small>' + s[2] + '</small></div>' + (i < n ? '<time>' + s[3] + '</time>' : '') + '</div>'; }).join('') + '</div></div>';
        if (antar) h += '<div class="card mapcard" style="margin-top:12px"><div class="map">' + mapSvg() + '</div><div class="row"><span class="avatar" style="width:44px;height:44px;border-radius:12px;font-size:17px">I</span><div class="grow"><b>Ilham · Rider KOPIGO</b><small>Sepeda listrik · DD 4821 KG</small></div><button class="icon-btn light">' + ic('chat') + '</button><button class="icon-btn light">' + ic('phone') + '</button></div></div>';
        else h += '<div class="card block"><div class="row" style="display:flex;gap:10px;align-items:center"><span class="thumb">' + ic('pin') + '</span><div class="grow"><b>' + o.loc + '</b><small>Buka sampai 22.00 · 350 m darimu</small></div><button class="btn sm dark">' + ic('nav', 'sm') + 'Rute</button></div></div>';
        h += '<div class="card block"><div class="block-h"><b>' + o.items.reduce(function (s, i) { return s + i.q; }, 0) + ' gelas</b><b class="num">' + rp(o.total) + '</b></div>' + o.items.map(function (i) { var p = prod(i.id); return '<div class="line"><img src="' + p.img + '" alt=""><div class="grow"><b>' + p.n + '</b><small>' + (i.o || 'Es normal · Gula normal') + '</small></div><b class="num">x' + i.q + '</b></div>'; }).join('') + '</div>' +
            '<div class="pad" style="margin-top:14px"><button class="btn ghost block" data-act="wa">' + ic('chat') + 'Butuh bantuan? Chat KOPIGO</button></div>';
        return { tab: false, html: h };
    };

    function orderCard(o, again) {
        var n = o.items.reduce(function (s, i) { return s + i.q; }, 0), live = o.st !== 'Selesai';
        return '<div class="card order"><div class="order-h"><span>' + o.no + ' · ' + o.when + '</span><span class="status ' + (live ? 'live' : 'ok') + '">' + o.st + '</span></div>' +
            '<div class="imgs">' + o.items.slice(0, 3).map(function (i) { return '<img src="' + prod(i.id).img + '" alt="">'; }).join('') + '<div class="grow"><b style="font-weight:800;font-size:14px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + o.items.map(function (i) { return prod(i.id).n; }).join(', ') + '</b><small class="sub">' + n + ' gelas · ' + o.loc + '</small></div></div>' +
            '<div class="order-f"><b class="num">' + rp(o.total) + '</b>' + (live ? '<button class="btn sm" data-go="lacak">Lacak pesanan</button>' : '<button class="btn sm ' + (again ? '' : 'ghost') + '" data-again="' + o.no + '">Pesan lagi</button>') + '</div></div>';
    }
    screens.aktivitas = function () {
        var live = S.orders.filter(function (o) { return o.st !== 'Selesai'; }), done = S.orders.filter(function (o) { return o.st === 'Selesai'; });
        return { tab: 'aktivitas', bar: true, html: '<div class="bar"><h1 class="h1">Pesanan</h1></div><div class="pad"><div class="seg light" style="margin:0 0 14px"><button class="on">Berjalan' + (live.length ? ' (' + live.length + ')' : '') + '</button><button>Riwayat</button></div></div>' +
            (live.length ? live.map(function (o) { return orderCard(o); }).join('') : '<div class="card order" style="text-align:center;padding:18px"><span class="sub">Tidak ada pesanan berjalan.</span></div>') +
            '<div class="sec-h" style="margin-top:20px"><h2 class="h2">Riwayat</h2></div>' + done.map(function (o) { return orderCard(o); }).join('') };
    };

    screens.stamp = function () {
        return { tab: false, html: '<div class="bar"><button class="icon-btn light" data-back>' + ic('back') + '</button><h1>Stamp & hadiah</h1></div>' +
            '<div class="stampcard"><img src="' + A + 'logo-white.png" alt="KOPIGO" style="height:20px"><div style="display:flex;align-items:flex-end;gap:8px;margin-top:14px"><span class="display big num">' + S.stamps + '</span><span style="font-weight:800;font-size:18px;opacity:.9;padding-bottom:5px">/ ' + STAMP_GOAL + ' stamp</span></div>' +
            '<p style="font-size:13px;font-weight:600;opacity:.95;margin-top:4px">1 gelas = 1 stamp. Penuh, gratis 1 es kopi pilihanmu.</p>' + stampRow(S.stamps, 'stampgrid') + '</div>' +
            '<div class="pad" style="margin-top:14px;display:flex;gap:10px"><button class="btn dark" data-sheet="qr">' + ic('qr') + 'Tunjukkan QR-ku</button><button class="btn ghost" style="flex:none;opacity:.45">Klaim</button></div>' +
            '<div class="sec-h" style="margin-top:22px"><h2 class="h2">Voucher kamu</h2><span class="sub">2 aktif</span></div>' + vouchers() +
            '<div class="sec-h" style="margin-top:18px"><h2 class="h2">Cara dapat stamp</h2></div><div class="card menu-list">' +
            [['cart', 'Pesan lewat aplikasi', 'Stamp masuk otomatis setelah pesanan selesai.'], ['qr', 'Beli langsung di gerobak', 'Tunjukkan QR member ke kru sebelum bayar.'], ['users', 'Ajak teman', 'Bonus 2 stamp saat temanmu pesan pertama kali.']].map(function (r) { return '<div class="row"><span class="thumb k">' + ic(r[0]) + '</span><div class="grow"><b>' + r[1] + '</b><small style="white-space:normal">' + r[2] + '</small></div></div>'; }).join('') + '</div>' };
    };
    function vouchers() {
        return '<div class="vcard"><div class="l"><div class="display">5K</div><small>POTONGAN</small></div><div class="r"><b>Voucher member baru</b><small>Tanpa minimum belanja</small><div class="ft"><small>Sampai 31 Des 2026</small><button class="btn sm" data-act="usevoucher" style="height:32px">Pakai</button></div></div></div>' +
            '<div class="vcard y"><div class="l"><div class="display">B1G1</div><small>JUMAT PAGI</small></div><div class="r"><b>Beli 1 gratis 1 Kopi Susu Creamy</b><small>Jumat, 07.00 sampai 10.00</small><div class="ft"><small>Sisa 3 hari</small><button class="btn sm ghost" style="height:32px">Simpan</button></div></div></div>';
    }
    screens.promo = function () {
        return { tab: false, html: '<div class="bar"><button class="icon-btn light" data-back>' + ic('back') + '</button><h1>Promo & voucher</h1></div>' +
            '<div class="pad"><label class="search" style="margin:0 0 14px">' + ic('ticket') + '<input placeholder="Punya kode promo?"><b style="color:var(--red);font-weight:800;font-size:13px">Pakai</b></label></div>' + vouchers() +
            '<div class="sec-h" style="margin-top:18px"><h2 class="h2">Kabar KOPIGO</h2></div><div class="card menu-list">' +
            [['fire', 'Menu Signature sudah hadir', 'Butterscotch, Pistachio Oat, Roasted Almond, Triple Peach.', 'Hari ini'], ['bike', 'Gerobak 05 sekarang mangkal di Unhas', 'Tiap hari kerja, 08.00 sampai 16.00.', 'Kemarin'], ['gift', 'Stamp ke-4 masuk', '6 gelas lagi menuju kopi gratis.', '28 Nov']].map(function (r) { return '<div class="row"><span class="thumb">' + ic(r[0]) + '</span><div class="grow"><b>' + r[1] + '</b><small style="white-space:normal">' + r[2] + '</small></div><small class="sub">' + r[3] + '</small></div>'; }).join('') + '</div>' };
    };

    screens.gerobak = function () {
        return { tab: false, html: '<div class="map tall">' + mapSvg(true) + '<button class="icon-btn light" data-back style="position:absolute;left:16px;top:calc(env(safe-area-inset-top,0px) + 12px)">' + ic('back') + '</button><button class="icon-btn light" style="position:absolute;right:16px;bottom:36px">' + ic('nav') + '</button></div>' +
            '<div style="background:var(--cream);border-radius:24px 24px 0 0;margin-top:-24px;position:relative;padding-top:8px"><div class="grab"></div><div class="sheet-h"><h2 class="h1">KOPIGO terdekat</h2><span class="sub">' + LOCS.length + ' lokasi</span></div>' +
            '<div class="chips" style="position:static;padding-top:0"><button class="chip on">Semua</button><button class="chip">' + ic('bike', 'sm') + 'Gerobak</button><button class="chip">' + ic('store', 'sm') + 'Outlet</button><button class="chip">' + ic('pin', 'sm') + 'Titik</button></div>' + LOCS.map(place).join('') + '</div>' };
    };
    function place(l) {
        return '<button class="card place' + (l.id === S.loc ? ' on' : '') + '" data-loc="' + l.id + '"><div class="row"><span class="thumb ' + (l.open ? '' : 'k') + '">' + ic(LOC_IC[l.t]) + '</span><div class="grow"><b>' + l.n + '</b><small>' + l.a + '</small></div><span class="open' + (l.open ? '' : ' off') + '">' + (l.open ? 'Buka' : 'Tutup') + '</span></div>' +
            '<div class="meta"><span>' + ic('nav', 'sm') + l.km + '</span><span>' + ic('clock', 'sm') + (l.open ? 'Siap ±' + l.eta : 'Buka lagi 08.00') + '</span>' + (l.id === S.loc ? '<span style="margin-left:auto;color:var(--red);font-weight:800">' + ic('check', 'sm') + 'Dipilih</span>' : '') + '</div></button>';
    }

    screens.akun = function () {
        var u = S.user || { name: 'Tamu', phone: 'Belum masuk' };
        var rows = [['user', 'Data diri', 'Nama dan nomor WhatsApp'], ['pin', 'Alamat tersimpan', 'Kantor, Rumah'], ['heart', 'Menu favorit', Object.keys(S.fav).length + ' menu'], ['bike', 'Gerobak langganan', loc().n], ['bell', 'Notifikasi', 'Status pesanan dan promo']];
        var rows2 = [['users', 'Katering & big order', 'Mulai 20 gelas'], ['store', 'Jadi mitra Titik Jualan', 'Komisi per gelas'], ['help', 'Bantuan', 'Chat WhatsApp KOPIGO'], ['out', 'Keluar', '']];
        function list(r) { return '<div class="card menu-list">' + r.map(function (x) { return '<button class="row"' + (x[0] === 'out' ? ' data-act="logout"' : '') + '><span class="thumb k">' + ic(x[0]) + '</span><span class="grow"><b>' + x[1] + '</b>' + (x[2] ? '<small>' + x[2] + '</small>' : '') + '</span>' + ic('right', 'ch') + '</button>'; }).join('') + '</div>'; }
        return { tab: 'akun', html: '<div class="hero" style="padding-bottom:58px"><div class="hero-top"><img src="' + A + 'logo-white.png" alt="KOPIGO" style="height:22px"><button class="icon-btn" aria-label="Pengaturan">' + ic('edit') + '</button></div>' +
            '<div style="display:flex;gap:12px;align-items:center;margin-top:18px"><span class="avatar">' + esc(u.name.charAt(0)) + '</span><div><div class="h1">' + esc(u.name) + '</div><div style="font-size:13px;opacity:.9;font-weight:600">' + esc(u.phone) + '</div></div></div></div>' +
            '<div class="card stats" style="margin-top:-40px;position:relative;z-index:2"><div><small>Stamp</small><b class="num">' + S.stamps + '/' + STAMP_GOAL + '</b></div><div><small>Voucher</small><b class="num">2</b></div><div><small>Pesanan</small><b class="num">' + S.orders.length + '</b></div></div>' +
            '<div class="pad" style="margin-top:12px;display:flex;gap:10px"><button class="btn dark" data-sheet="qr">' + ic('qr') + 'QR Member</button><button class="btn ghost" data-go="stamp">' + ic('gift') + 'Stamp</button></div>' +
            '<div class="sec-h" style="margin-top:20px"><h2 class="h2">Akun</h2></div>' + list(rows) + '<div class="sec-h" style="margin-top:18px"><h2 class="h2">Lainnya</h2></div>' + list(rows2) +
            '<p class="sub center" style="margin-top:18px">KOPIGO · Menyusuri Rasa Lalu · Since 2024</p>' };
    };

    // ---------- sheet ----------
    var sheets = {
        lokasi: function () {
            return '<div class="grab"></div><div class="sheet-h"><h2 class="h1">' + (S.mode === 'ambil' ? 'Ambil di mana?' : 'Dikirim dari mana?') + '</h2><button class="icon-btn light" data-close>' + ic('x') + '</button></div>' +
                '<button class="card place" data-loc="racing" style="background:var(--ink);color:#fff;border:0"><div class="row"><span class="thumb y">' + ic('nav') + '</span><div class="grow"><b>Pilih yang terdekat (GPS)</b><small style="color:#fff;opacity:.8">Otomatis cari gerobak atau outlet yang buka</small></div>' + ic('right') + '</div></button>' +
                LOCS.map(place).join('');
        },
        qr: function () {
            var u = S.user || { name: 'Tamu' };
            return '<div class="grab"></div><div class="sheet-h"><h2 class="h1">QR Member</h2><button class="icon-btn light" data-close>' + ic('x') + '</button></div>' +
                '<div class="center pad"><p class="sub">Tunjukkan ke kru saat beli di gerobak atau outlet.</p><div class="qrbox">' + qrSvg(5) + '</div>' +
                '<div class="h2" style="margin-top:14px">' + esc(u.name) + '</div><p class="sub num" style="font-weight:700;letter-spacing:.08em">KG-MBR-0812-7890</p>' +
                '<div style="margin-top:12px"><span class="pill soft">' + ic('cup', 'sm') + S.stamps + ' / ' + STAMP_GOAL + ' stamp</span></div></div>';
        }
    };
    function openSheet(n) { sheet.innerHTML = sheets[n](); sheet.hidden = backdrop.hidden = false; sheet.dataset.name = n; }
    function closeSheet() { sheet.hidden = backdrop.hidden = true; }

    // ---------- render ----------
    var TABS = [['home', 'home', 'Beranda'], ['menu', 'cup', 'Menu'], ['qr', 'qr', 'QR-ku'], ['aktivitas', 'receipt', 'Pesanan'], ['akun', 'user', 'Akun']];
    function route() { var h = location.hash.replace(/^#\/?/, '') || (S.user ? 'home' : 'splash'); return h.split('/'); }
    function render(keep) {
        var r = route(), fn = screens[r[0]] || screens.home, s = fn(r[1]), top = view.scrollTop;
        view.innerHTML = '<div class="screen"' + (keep ? ' style="animation:none"' : '') + (r[0] === 'splash' ? ' style="height:100%"' : '') + '>' + s.html + '</div>';
        var n = cartCount(), bar = s.bar && n > 0, live = S.orders.filter(function (o) { return o.st !== 'Selesai'; }).length;
        view.className = 'view' + (s.tab ? (bar ? ' has-bar' : '') : ' no-tab');
        if (r[0] === 'splash') view.style.paddingBottom = '0'; else view.style.paddingBottom = '';
        tabbar.hidden = !s.tab;
        tabbar.innerHTML = TABS.map(function (t) {
            if (t[0] === 'qr') return '<button class="tab mid" data-sheet="qr"><span>' + ic('qr', 'lg') + '</span><b>' + t[2] + '</b></button>';
            return '<button class="tab' + (s.tab === t[0] ? ' on' : '') + '" data-go="' + t[0] + '">' + ic(t[1]) + t[2] + (t[0] === 'aktivitas' && live ? '<i>' + live + '</i>' : '') + '</button>';
        }).join('');
        cartbar.innerHTML = bar ? '<button class="cartbar" data-go="keranjang"><span class="n num">' + n + '</span><span class="grow"><small>' + n + ' gelas · ' + loc().n + '</small><b class="num">' + rp(cartTotal()) + '</b></span><span class="go">Lihat pesanan' + ic('right', 'sm') + '</span></button>' : '';
        view.scrollTop = keep ? top : 0;
        if (s.after) s.after();
    }
    function go(h) { if (location.hash === '#' + h) render(); else location.hash = h; }
    window.addEventListener('hashchange', function () { closeSheet(); render(); });

    function addLine(l) {
        var same = S.cart.filter(function (c) { return c.id === l.id && c.ice === l.ice && c.sugar === l.sugar && c.addons.join() === l.addons.join(); })[0];
        if (same) same.qty += l.qty; else S.cart.push(l);
        save();
    }

    document.addEventListener('click', function (e) {
        var t = e.target.closest('[data-quick],[data-go],[data-back],[data-sheet],[data-close],[data-mode],[data-loc],[data-set],[data-addon],[data-dq],[data-cq],[data-pay],[data-act],[data-again],[data-scroll]');
        if (e.target === backdrop) return closeSheet();
        if (!t) return;
        var d = t.dataset;
        if (d.quick) { e.stopPropagation(); addLine({ id: d.quick, ice: 0, sugar: 0, addons: [], qty: 1 }); toast(prod(d.quick).n + ' ditambahkan'); return render(true); }
        if (d.go) return go(d.go);
        if ('back' in d) return history.length > 1 ? history.back() : go('home');
        if (d.sheet) return openSheet(d.sheet);
        if ('close' in d) return closeSheet();
        if (d.mode) { S.mode = d.mode; save(); return render(true); }
        if (d.loc) { var L = LOCS.filter(function (l) { return l.id === d.loc; })[0]; if (!L.open) return toast('Lokasi ini sedang tutup'); S.loc = d.loc; save(); closeSheet(); toast('Lokasi: ' + L.n); return render(true); }
        if (d.set) { var kv = d.set.split(':'); draft[kv[0]] = +kv[1]; return render(true); }
        if (d.addon) { var ix = draft.addons.indexOf(d.addon); if (ix > -1) draft.addons.splice(ix, 1); else draft.addons.push(d.addon); return render(true); }
        if (d.dq) { draft.qty = Math.max(1, draft.qty + +d.dq); return render(true); }
        if (d.cq) { var a = d.cq.split(':'), ln = S.cart[+a[0]]; ln.qty += +a[1]; if (ln.qty < 1) S.cart.splice(+a[0], 1); save(); return render(true); }
        if (d.pay) { S.pay = d.pay; save(); return render(true); }
        if (d.scroll) { var el = $(d.scroll); view.scrollTo({ top: el.offsetTop - 120, behavior: 'smooth' }); [].forEach.call(t.parentNode.children, function (c) { c.classList.toggle('on', c === t); }); return; }
        if (d.again) { var o = S.orders.filter(function (x) { return x.no === d.again; })[0]; o.items.forEach(function (i) { addLine({ id: i.id, ice: 0, sugar: 0, addons: [], qty: i.q }); }); return go('keranjang'); }
        switch (d.act) {
            case 'login': S.user = { name: 'Aulia', phone: '+62 812 3456 7890' }; save(); return go('home');
            case 'logout': S.user = null; save(); return go('splash');
            case 'fav': var id = route()[1]; if (S.fav[id]) delete S.fav[id]; else S.fav[id] = 1; save(); return render(true);
            case 'add': addLine(JSON.parse(JSON.stringify(draft))); toast(prod(draft.id).n + ' ditambahkan'); draft = null; return go('menu');
            case 'voucher': case 'usevoucher': S.voucher = S.voucher ? null : 'baru'; save(); return d.act === 'usevoucher' ? go('keranjang') : render(true);
            case 'order':
                var tt = totals();
                S.orders.unshift({ no: 'KG-' + (3000 + S.orders.length * 7 + 12), code: 'C' + (20 + S.orders.length), when: 'Hari ini, 16.02', mode: S.mode, loc: loc().n, total: tt.tot, st: 'Diproses',
                    items: S.cart.map(function (l) { return { id: l.id, q: l.qty, o: 'Es ' + ICE[l.ice].toLowerCase() + ' · Gula ' + SUGAR[l.sugar].toLowerCase() }; }) });
                S.cart = []; S.voucher = null; save();
                return go(S.pay === 'tunai' ? 'lacak/1' : 'bayar');
            case 'paid': return go('lacak/2');
            case 'katering': case 'wa': window.open('https://wa.me/6282187164364', '_blank'); return;
        }
    });
    document.addEventListener('input', function (e) {
        if (e.target.id !== 'q') return;
        var q = e.target.value.trim().toLowerCase(), list = $('list');
        if (!q) return render(true);
        var hit = P.filter(function (p) { return (p.n + ' ' + p.d).toLowerCase().indexOf(q) > -1; });
        list.innerHTML = hit.length ? '<div style="height:8px"></div>' + hit.map(item).join('') : '<div class="empty"><span class="thumb k">' + ic('search') + '</span><b>Tidak ketemu</b>Coba kata lain, misalnya "aren" atau "matcha".</div>';
    });

    window.KOPIGO_APP = { state: S, save: save, render: render, openSheet: openSheet };
    render();
})();
