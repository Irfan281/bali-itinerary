(function () {
  "use strict";

  var MAPS = "https://maps.google.com/?q=";
  function map(q) {
    return MAPS + encodeURIComponent(q);
  }
  function link(url, label) {
    return { href: url, label: label };
  }
  function px(id) {
    return "https://images.pexels.com/photos/" + id + "/pexels-photo-" + id + ".jpeg?auto=compress&cs=tinysrgb&w=900";
  }

  var TICKETS = {
    flight: link("https://drive.google.com/file/d/1bIyFl36S6NQ3qyQk6ujF_uqqC21a9qtH/view?usp=drive_link", "Tiket pesawat"),
    hotel: link("https://drive.google.com/file/d/1QhazaH4tAYLt9aR7Fe9CWgw6Nc5UjZeN/view?usp=drive_link", "Tiket hotel"),
    kecak: link("https://drive.google.com/file/d/1pg7lrqLsMD3WJB3Zsl_CJwTdFvLDlGVm/view?usp=drive_link", "Tiket Kecak"),
    toya: link("https://drive.google.com/file/d/1JzJHq8pH5jRwMGi5IPgGxDpaqL11aVoV/view?usp=drive_link", "Tiket Toya Devasya"),
  };

  var DAYS = [
    {
      id: "day1",
      label: "Hari 1",
      date: "Sabtu, 15 Agustus 2026",
      tag: "Kedatangan · Kuta",
      activities: [
        {
          id: "d1-flight",
          time: "15.10",
          title: "Take Off Jakarta",
          place: "Bandara Soekarno–Hatta (CGK)",
          cost: null,
          link: link(map("Bandara Internasional Soekarno Hatta (CGK)"), "Lokasi"),
          ticket: TICKETS.flight,
        },
        {
          id: "d1-land",
          time: "17.55",
          title: "Landing Ngurah Rai",
          place: "Bandara Internasional I Gusti Ngurah Rai (DPS)",
          cost: null,
          link: link(map("Bandara Internasional Ngurah Rai"), "Lokasi"),
          desc: "Bandara internasional utama Bali di Tuban, Kuta Selatan. Penerbangan dari Jakarta ±2 jam — begitu landing, liburan dimulai!",
          photos: [
            "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/081440100_1555753850-terminal_domestik_Bandara_Ngurah_Rai-ok.jpg/960px-081440100_1555753850-terminal_domestik_Bandara_Ngurah_Rai-ok.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Bali_Airport_%28DPS%29_I_Gusti_Ngurah_Rai_International_Airport.jpg/960px-Bali_Airport_%28DPS%29_I_Gusti_Ngurah_Rai_International_Airport.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Ngurah_Rai_Internasional_Airport_Wikivoyage_Banner.jpg/960px-Ngurah_Rai_Internasional_Airport_Wikivoyage_Banner.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Ngurah_Rai_International_Airport-_reading_corner.jpg/960px-Ngurah_Rai_International_Airport-_reading_corner.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Ngurah_Rai_International_Airport_MRD-1.jpg/960px-Ngurah_Rai_International_Airport_MRD-1.jpg",
          ],
        },
        {
          id: "d1-bus",
          time: "18.20–19.00",
          title: "Ambil bagasi & otw ke hotel",
          place: "Naik bus dari bandara",
          cost: { min: 4000 },
          note: "Pakai Bus K2B/K6B — turun di Abian Base.",
          link: link(map("Abian Base, Kuta, Badung, Bali"), "Rute bus"),
        },
        {
          id: "d1-checkin",
          time: "19.30",
          title: "Check-in hotel",
          place: "Hotel di area Kuta",
          cost: null,
          link: link("https://maps.app.goo.gl/F5gHLXvXDSGtregs6", "Lokasi hotel"),
          ticket: TICKETS.hotel,
        },
        {
          id: "d1-dinner",
          time: "20.00",
          title: "Makan malam",
          place: "Warung Makan Nikmat (halal) / Nasi Tempong Indra",
          cost: { min: 25000, max: 80000 },
          note: "Warung Makan Nikmat — halal, Gg. Biduri No.6A, Kuta, Badung, Bali 80361. Alternatif: Nasi Tempong Indra (Jl. Dewi Sri No.788, Legian).",
          link: link(map("Warung Makan Nikmat, Gg. Biduri No.6A, Kuta, Badung, Bali"), "Maps"),
          desc: "Warung Makan Nikmat adalah warung prasmanan halal di gang Biduri — pilih lauk sendiri (nasi campur, ayam penyet, soto), murah & mengenyangkan. Alternatif Nasi Tempong Indra: nasi khas Banyuwangi dengan sambal 'tempong' super pedas.",
          photos: [
            px(1448721),
            px(1667427),
            px(36892229),
            px(36982088),
            px(36982110),
          ],
        },
        {
          id: "d1-stroll",
          time: "21.00",
          title: "Jalan santai",
          place: "Pantai Kuta / Beachwalk / Beach Club Salma",
          cost: { min: 0 },
          free: true,
          link: link(map("Pantai Kuta, Badung, Bali"), "Maps"),
          desc: "Pantai Kuta: sunset, ombak santai & pusat keramaian malam di Bali. Beachwalk mall persis di tepi pantai, dan banyak beach club (salah satunya Salma) untuk nongkrong sambil dengerin musik.",
          photos: [
            "https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/Kuta_Beach%2C_Bali%2C_20220825_1334_0839.jpg/960px-Kuta_Beach%2C_Bali%2C_20220825_1334_0839.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Kuta_Beach%2C_Bali%2C_20220825_1706_0864.jpg/960px-Kuta_Beach%2C_Bali%2C_20220825_1706_0864.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Kuta_Beach%2C_Bali%2C_20220825_1336_0840.jpg/960px-Kuta_Beach%2C_Bali%2C_20220825_1336_0840.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Beachwalk_Shopping_Center_-_Bali.jpg/960px-Beachwalk_Shopping_Center_-_Bali.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Beachwalk_shopping_complex_along_Kuta_beach.jpg/960px-Beachwalk_shopping_complex_along_Kuta_beach.jpg",
          ],
        },
        {
          id: "d1-car",
          time: "23.00",
          title: "Ambil mobil & istirahat",
          place: "Kembali ke hotel",
          cost: null,
        },
      ],
    },
    {
      id: "day2",
      label: "Hari 2",
      date: "Minggu, 16 Agustus 2026",
      tag: "Kintamani & Ubud · mobil",
      activities: [
        {
          id: "d2-kintamani",
          time: "03.30",
          title: "Otw Kintamani",
          place: "Berangkat dari hotel",
          cost: { min: 25000 },
          note: "±2 jam perjalanan. Subuh 05.09, sunrise ±06.30.",
          link: link(map("Kintamani, Bangli, Bali"), "Lokasi"),
          desc: "Berangkat subuh menuju dataran tinggi Kintamani untuk mengejar sunrise Gunung Batur — kabut pagi dan panorama kalderanya jadi momen paling 'Bali' sepanjang perjalanan.",
        },
        {
          id: "d2-sunrise",
          time: "06.30",
          title: "Ngopi & sarapan",
          place: "Sunrise café Kintamani",
          cost: { min: 50000, max: 50000 },
          note: "Utama: Akasa. Kalau penuh, opsi lain: Pahdi, El Lago, Grand Wisata, Paperhills — semuanya di sekitar Kintamani.",
          link: link(map("Akasa Cafe, Kintamani, Bangli, Bali"), "Maps"),
          desc: "Café di tepi kaldera Gunung Batur (±1.500 mdpl) dengan view langsung ke Gunung Batur & Danau Batur. Pagi-pagi (05.30–08.30) sering muncul 'lautan awan' dan spot foto floating. Opsi lain: Pahdi, El Lago, Grand Wisata, Paperhills.",
          photos: [
            "https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/Sunrise_on_Mount_Batur_-_panoramio.jpg/960px-Sunrise_on_Mount_Batur_-_panoramio.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Sunrise_on_Mount_Batur_-_panoramio_%281%29.jpg/960px-Sunrise_on_Mount_Batur_-_panoramio_%281%29.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Sunrise_on_Mount_Batur_-_panoramio_%282%29.jpg/960px-Sunrise_on_Mount_Batur_-_panoramio_%282%29.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Sunrise_on_Mount_Batur_-_panoramio_%283%29.jpg/960px-Sunrise_on_Mount_Batur_-_panoramio_%283%29.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Bangly-Regency_Bali_Indonesia_Lake-Batur-01.jpg/960px-Bangly-Regency_Bali_Indonesia_Lake-Batur-01.jpg",
          ],
        },
        {
          id: "d2-devasya",
          time: "08.00",
          title: "Otw Toya Devasya",
          place: "Pemandian air panas — 30 menit dari Kintamani",
          cost: null,
          link: link(map("Toya Devasya Hot Spring, Batur, Bangli, Bali"), "Lokasi"),
          ticket: TICKETS.toya,
          desc: "Hot spring resort di tepi Danau Batur, di dalam kaldera Batur. 9 kolam air panas vulkanik 37–42°C, infinity pool menghadap Gunung Batur, plus water slide & restoran. Di dalam pakai gelang cashless. Perhatian: jangan tertukar dengan Batur Natural Hot Spring — berbeda tempat, berjarak ±120 m!",
          photos: [
            px(30700800),
            px(32021726),
            px(10271898),
            px(11056205),
            px(11056207),
          ],
        },
        {
          id: "d2-done-devasya",
          time: "12.00",
          title: "Kelar Toya Devasya",
          place: "Lanjut ke Ubud",
          cost: null,
        },
        {
          id: "d2-bakery",
          time: "13.30",
          title: "Bakery — Bali Bohemia",
          place: "Bali Bohemia, Ubud",
          cost: null,
          link: link(map("Bali Bohemian Bakery, Ubud, Gianyar, Bali"), "Maps"),
          desc: "Art boutique hotel + bakery + resto di jantung Ubud dekat Monkey Forest. Bakery artisan: roti & pastry buatan tangan; resto bergaya East Mediterranean dengan live music. Tempat santai terbaik setelah berendam air panas.",
          photos: [
            px(12010537),
            px(1838565),
            px(18772367),
            px(19137452),
            px(19473996),
          ],
        },
        {
          id: "d2-goutama",
          time: "14.30",
          title: "Cari café di Goutama Street",
          place: "Ubud Coffee Roastery & sekitarnya",
          cost: null,
          note: "Susur jalanan, pilih café yang cocok. Opsi yang dicatat: Ubud Coffee Roastery.",
          link: link(map("Goutama Street, Ubud, Gianyar, Bali"), "Maps"),
          desc: "Jalan kecil yang tenang di Ubud, penuh kafe, galeri seni & butik — nuansa bohemian yang jadi ciri khas Ubud. Cocok untuk cari kopi santai dan suvenir unik.",
          photos: [
            px(11157521),
            px(11218912),
            px(11218913),
            px(1597347),
            px(17474741),
          ],
        },
        {
          id: "d2-back",
          time: "18.00",
          title: "Balik hotel",
          place: "Free time",
          cost: null,
        },
      ],
    },
    {
      id: "day3",
      label: "Hari 3",
      date: "Senin, 17 Agustus 2026",
      tag: "Uluwatu · Tari Kecak",
      activities: [
        {
          id: "d3-breakfast",
          time: "06.00",
          title: "Sarapan di hotel",
          place: "Tentative",
          cost: null,
        },
        {
          id: "d3-melasti",
          time: "07.00",
          title: "Pantai Melasti",
          place: "Melasti Beach, Ungasan",
          cost: { min: 15000 },
          note: "±1 jam perjalanan dari hotel.",
          link: link(map("Pantai Melasti, Ungasan, Badung, Bali"), "Maps"),
          desc: "Pantai di Bukit Ungasan dengan tebing kapur putih menjulang dan air biru kehijauan — salah satu spot foto paling ikonik di Bali.",
          photos: [
            "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Melasti_Beach_coast.jpg/960px-Melasti_Beach_coast.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Melasti_Beach_east_coastline_2.jpg/960px-Melasti_Beach_east_coastline_2.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Melasti_Beach_east_view_2.jpg/960px-Melasti_Beach_east_view_2.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Melasti_Beach_side_view.jpg/960px-Melasti_Beach_side_view.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Melasti_Beach_west_coastline.jpg/960px-Melasti_Beach_west_coastline.jpg",
          ],
        },
        {
          id: "d3-lunch",
          time: "11.30",
          title: "Makan siang",
          place: "Tentative",
          cost: null,
        },
        {
          id: "d3-cafe",
          time: "13.00",
          title: "Istirahat di café pinggir pantai",
          place: "Area Pantai Melasti",
          cost: null,
          link: link(map("Pantai Melasti, Ungasan, Badung, Bali"), "Maps"),
          desc: "Santai sejenak di kafe tepi pantai sambil menunggu sore — biar gak buru-buru sebelum ngejar sunset di Uluwatu.",
        },
        {
          id: "d3-go-kecak",
          time: "15.30",
          title: "Menuju Kecak Uluwatu",
          place: "Berangkat ke Pura Uluwatu",
          cost: null,
          link: link(map("Pura Luhur Uluwatu, Pecatu, Badung, Bali"), "Lokasi"),
        },
        {
          id: "d3-masuk",
          time: "16.00",
          title: "Masuk kawasan Pura Uluwatu",
          place: "Pura Luhur Uluwatu",
          cost: { min: 30000 },
          note: "Tiket masuk kawasan — termasuk parkir. Jaga barang, monyetnya nakal!",
          link: link(map("Pura Luhur Uluwatu, Pecatu, Badung, Bali"), "Maps"),
          desc: "Pura laut di atas tebing setinggi ±70 m menghadap Samudra Hindia. Salah satu sunset paling legendaris di Bali. Hati-hati: monyet ekor panjang di kawasan pura suka merampas kacamata & barang.",
          photos: [
            "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Kuta_Bali_Indonesia_Pura-Luhur-Uluwatu-02.jpg/960px-Kuta_Bali_Indonesia_Pura-Luhur-Uluwatu-02.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Kuta_Bali_Indonesia_Pura-Luhur-Uluwatu-03.jpg/960px-Kuta_Bali_Indonesia_Pura-Luhur-Uluwatu-03.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/Kuta_Bali_Indonesia_Pura-Luhur-Uluwatu-04.jpg/960px-Kuta_Bali_Indonesia_Pura-Luhur-Uluwatu-04.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Luhur_Uluwatu_Temple%2C_Bali%2C_20220826_0953_1016.jpg/960px-Luhur_Uluwatu_Temple%2C_Bali%2C_20220826_0953_1016.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Macaca_fascicularis%2C_Pura_Luhur_Uluwatu%2C_Bali%2C_20220826_0955_1021.jpg/960px-Macaca_fascicularis%2C_Pura_Luhur_Uluwatu%2C_Bali%2C_20220826_0955_1021.jpg",
          ],
        },
        {
          id: "d3-seat",
          time: "17.00",
          title: "Cari tempat duduk pertunjukan",
          place: "Amfiteater Pura Uluwatu",
          cost: null,
        },
        {
          id: "d3-kecak",
          time: "18.00–19.00",
          title: "Tari Kecak Sunset",
          place: "Amfiteater Pura Uluwatu",
          cost: null,
          note: "Pertunjukan Kecak saat sunset — duduk dekat tepi tebing untuk view terbaik.",
          link: link(map("Kecak Uluwatu, Pura Luhur Uluwatu"), "Lokasi"),
          ticket: TICKETS.kecak,
          desc: "Pertunjukan ritual tanpa gamelan: puluhan pria duduk melingkar berseru 'cak-cak' mengiringi kisah Ramayana, diakhiri adegan api. Digelar di amfiteater tepi tebing saat matahari terbenam — pengalaman paling dramatis di Bali.",
          photos: [
            "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Kecak_Dance_Bali.jpg/960px-Kecak_Dance_Bali.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Kecak_Dance_I_Bali.jpg/960px-Kecak_Dance_I_Bali.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Kecak_Dance_Indonesia_1.jpg/960px-Kecak_Dance_Indonesia_1.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Kecak_Dance_Indonesia_2.jpg/960px-Kecak_Dance_Indonesia_2.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Kecak_Dancers_I_Bali.jpg/960px-Kecak_Dancers_I_Bali.jpg",
          ],
        },
        {
          id: "d3-jimbaran",
          time: "20.30",
          title: "Dinner seafood Jimbaran (opsional)",
          place: "Jimbaran Beach",
          cost: null,
          note: "Opsional. ±1–1,5 jam perjalanan dari Pura Uluwatu.",
          link: link(map("Jimbaran Seafood, Jimbaran, Badung, Bali"), "Maps"),
          desc: "Desa nelayan di Teluk Jimbaran. Malamnya pantai dipenuhi meja-meja seafood bakar (ikan, udang, cumi) diiringi suara ombak & lilin — makan malam paling ikonik di Bali.",
          photos: [
            "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Jimbaran_Bay._Bali_%2815208714849%29.jpg/960px-Jimbaran_Bay._Bali_%2815208714849%29.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Jimbaran_Beach%2C_Bali_SF0001.jpg/960px-Jimbaran_Beach%2C_Bali_SF0001.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Jimbaran_beach_at_sunset.jpg/960px-Jimbaran_beach_at_sunset.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Jimbaran_restaurant.jpg/960px-Jimbaran_restaurant.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Jimbaran_Beach%2C_Bali-%E5%85%A8%E7%90%83%E5%8D%81%E5%A4%A7%E7%9C%8B%E6%97%A5%E8%90%BD%E6%9C%80%E4%BD%B3%E5%9C%B0_-_panoramio.jpg/960px-Jimbaran_Beach%2C_Bali-%E5%85%A8%E7%90%83%E5%8D%81%E5%A4%A7%E7%9C%8B%E6%97%A5%E8%90%BD%E6%9C%80%E4%BD%B3%E5%9C%B0_-_panoramio.jpg",
          ],
        },
        {
          id: "d3-back",
          time: "21.30",
          title: "Kembali hotel",
          place: "Istirahat",
          cost: null,
        },
      ],
    },
    {
      id: "day4",
      label: "Hari 4",
      date: "Selasa, 18 Agustus 2026",
      tag: "Pulang ke Jakarta",
      activities: [
        {
          id: "d4-checkout",
          time: "05.45",
          title: "Check-out hotel",
          place: "Siap-siap ke bandara",
          cost: null,
        },
        {
          id: "d4-go",
          time: "06.00",
          title: "Berangkat ke Bandara",
          place: "Ngurah Rai (DPS)",
          cost: null,
          link: link(map("Bandara Internasional Ngurah Rai"), "Lokasi"),
        },
        {
          id: "d4-checkin",
          time: "07.00",
          title: "Check-in penerbangan",
          place: "Bandara Ngurah Rai",
          cost: null,
        },
        {
          id: "d4-takeoff",
          time: "09.10",
          title: "Take Off ke Jakarta",
          place: "Ngurah Rai (DPS)",
          cost: null,
          ticket: TICKETS.flight,
        },
        {
          id: "d4-land",
          time: "10.00",
          title: "Landing Soekarno–Hatta",
          place: "Bandara Soekarno–Hatta (CGK)",
          cost: null,
          link: link(map("Bandara Internasional Soekarno Hatta (CGK)"), "Lokasi"),
          desc: "Bandara internasional utama Jakarta. Penerbangan dari Bali ±2 jam — begitu landing di sini, selamat kembali ke Jakarta!",
          photos: [
            "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Soekarno-Hatta_Airport_aerial_view.jpg/960px-Soekarno-Hatta_Airport_aerial_view.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Soekarno-Hatta_International_Airport_-_2004_-_DSC00647.jpg/960px-Soekarno-Hatta_International_Airport_-_2004_-_DSC00647.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Soekarno-Hatta_International_Airport_-_2004_-_DSC00651.jpg/960px-Soekarno-Hatta_International_Airport_-_2004_-_DSC00651.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Soekarno-Hatta_International_Airport_-_2004_-_DSC00653.jpg/960px-Soekarno-Hatta_International_Airport_-_2004_-_DSC00653.jpg",
            "https://upload.wikimedia.org/wikipedia/commons/9/9e/Soekarno-Hatta_International_Airport_-_2004_-_DSC00655.jpg",
          ],
        },
      ],
    },
  ];

  var STORE_KEY = "bali-itinerary-2026";
  var THEME_KEY = "bali-itinerary-theme";
  var checked = {};

  function loadState() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (raw) checked = JSON.parse(raw);
    } catch (e) {
      checked = {};
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(checked));
    } catch (e) {}
  }

  function isDone(id) {
    return !!checked[id];
  }

  function fmtRp(n) {
    return "Rp" + n.toLocaleString("id-ID");
  }

  function costText(c) {
    if (!c) return null;
    if (c.min === 0 && !c.max) return null;
    if (c.max) return fmtRp(c.min) + "–" + fmtRp(c.max);
    return fmtRp(c.min);
  }

  function allActivities() {
    var out = [];
    DAYS.forEach(function (d) {
      d.activities.forEach(function (a) {
        out.push({ day: d, act: a });
      });
    });
    return out;
  }

  function dayTotals(day) {
    var min = 0,
      max = 0,
      hasCost = false,
      anyFree = false;
    day.activities.forEach(function (a) {
      if (!a.cost) return;
      hasCost = true;
      min += a.cost.min || 0;
      max += a.cost.max || a.cost.min || 0;
      if (a.free) anyFree = true;
    });
    return { min: min, max: max, hasCost: hasCost, anyFree: anyFree };
  }

  function statPct(day) {
    var done = 0;
    day.activities.forEach(function (a) {
      if (isDone(a.id)) done++;
    });
    return day.activities.length ? Math.round((done / day.activities.length) * 100) : 0;
  }

  function renderCost(day) {
    var t = dayTotals(day);
    if (!t.hasCost) return null;
    if (t.min === 0) return "Gratis";
    if (t.max !== t.min) return "±" + fmtRp(t.min) + "–" + fmtRp(t.max);
    return fmtRp(t.min);
  }

  function checkSvg() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5 11-11"/></svg>';
  }
  function pinSvg() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-5.2-7-11a7 7 0 1 1 14 0c0 5.8-7 11-7 11Z"/><circle cx="12" cy="10" r="2.6"/></svg>';
  }
  function ticketSvg() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9a3 3 0 0 0 3 3 3 3 0 1 0 6 0 3 3 0 0 0 3-3h1a3 3 0 1 1 0-6H5a3 3 0 1 1 0 6Z" transform="rotate(90 12 12)"/><path d="M2 19h20M2 15h20" opacity="0"/></svg>';
  }
  function cameraSvg() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8a2 2 0 0 1 2-2h2l1.5-2h7L17 6h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><circle cx="12" cy="13" r="3.5"/></svg>';
  }
  function chevronSvg() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
  }

  function infoPanelHtml(a) {
    var out = "";
    if (a.desc) out += '<p class="info-desc">' + a.desc + "</p>";
    if (a.photos && a.photos.length) {
      out += '<div class="photo-grid">';
      a.photos.forEach(function (p) {
        out +=
          '<a class="photo" href="' +
          p +
          '" target="_blank" rel="noopener noreferrer">' +
          '<img src="' +
          p +
          '" alt="Foto ' +
          a.title.replace(/"/g, "") +
          '" loading="lazy">' +
          "</a>";
      });
      out += "</div>";
    }
    if (a.note) out += '<p class="info-note">' + a.note + "</p>";
    return out;
  }

  function actHtml(a) {
    var cost = costText(a.cost);
    var costBadge = "";
    if (cost) {
      costBadge = '<span class="cost-badge' + (a.free ? " free" : "") + '">' + cost + "</span>";
    }
    var actions = "";
    if (a.link) {
      actions +=
        '<a class="map-link" target="_blank" rel="noopener noreferrer" href="' +
        a.link.href +
        '">' +
        pinSvg() +
        a.link.label +
        "</a>";
    }
    if (a.ticket) {
      actions +=
        '<a class="ticket-link" target="_blank" rel="noopener noreferrer" href="' +
        a.ticket.href +
        '">' +
        ticketSvg() +
        a.ticket.label +
        "</a>";
    }
    var hasInfo = a.desc || a.note || (a.photos && a.photos.length);
    var info = "";
    if (hasInfo) {
      actions +=
        '<button class="info-toggle" type="button" aria-expanded="false">' +
        cameraSvg() +
        "Info & Foto" +
        chevronSvg() +
        "</button>";
      info = '<div class="info-panel">' + infoPanelHtml(a) + "</div>";
    }
    var sep = a.place ? '<span class="sep">·</span>' : "";
    return (
      '<li class="activity' +
      (isDone(a.id) ? " is-done" : "") +
      '" data-id="' +
      a.id +
      '">' +
      '<button class="check" type="button" aria-label="Tandai selesai" aria-pressed="' +
      (isDone(a.id) ? "true" : "false") +
      '">' +
      checkSvg() +
      "</button>" +
      '<div class="activity-body">' +
      '<div class="activity-top">' +
      '<div><div class="activity-title">' +
      a.title +
      "</div>" +
      '<div class="activity-sub"><span>' +
      a.time +
      "</span>" +
      sep +
      "<span>" +
      a.place +
      "</span></div></div>" +
      costBadge +
      "</div>" +
      '<div class="activity-actions">' +
      actions +
      "</div>" +
      info +
      "</div>" +
      "</li>"
    );
  }

  function dayHtml(day, idx) {
    var pct = statPct(day);
    var cost = renderCost(day);
    var costHtml = cost
      ? '<div class="day-cost">est. <span class="n">' + cost + "</span></div>"
      : "";
    var items = day.activities.map(actHtml).join("");
    var isToday = matchToday(day.date);
    return (
      '<section class="day' +
      (isToday ? " is-today" : "") +
      '" data-day="' +
      day.id +
      '">' +
      '<div class="day-head">' +
      '<div class="day-heading"><span class="day-num">' +
      day.label +
      "</span>" +
      '<span class="day-date"><strong>' +
      day.date +
      "</strong></span></div>" +
      '<div class="day-meta">' +
      '<span class="day-tag">' +
      day.tag +
      "</span>" +
      costHtml +
      "</div>" +
      "</div>" +
      '<div class="day-progress"><div class="progress-track"><div class="progress-fill" style="width:' +
      pct +
      '%"></div></div><span class="day-pct">' +
      pct +
      "%</span></div>" +
      '<ul class="activity-list">' +
      items +
      "</ul>" +
      "</section>"
    );
  }

  function matchToday(dateStr) {
    try {
      var now = new Date();
      var y = now.getFullYear();
      var m = now.getMonth();
      var d = now.getDate();
      var name = new Date(y, m, d).toLocaleDateString("id-ID", { day: "2-digit", month: "2-digit", year: "numeric" });
      var parts = name.split("/");
      var today = parts[1] + " " + parts[0] + " " + parts[2];
      return dateStr.toLowerCase().indexOf(today.toLowerCase()) !== -1;
    } catch (e) {
      return false;
    }
  }

  function updateStats() {
    var acts = allActivities();
    var total = acts.length;
    var done = 0;
    acts.forEach(function (x) {
      if (isDone(x.act.id)) done++;
    });
    var pct = total ? Math.round((done / total) * 100) : 0;

    document.getElementById("overallPct").textContent = pct + "%";
    document.getElementById("overallBar").style.width = pct + "%";
    document.getElementById("statTotal").textContent = total;
    document.getElementById("statDone").textContent = done;

    var tMin = 0,
      tMax = 0,
      anyCost = false;
    DAYS.forEach(function (d) {
      var t = dayTotals(d);
      if (t.hasCost) {
        anyCost = true;
        tMin += t.min;
        tMax += t.max;
      }
    });
    document.getElementById("statCost").textContent = anyCost
      ? (tMax !== tMin ? "±" + fmtRp(tMin) + "–" + fmtRp(tMax) : fmtRp(tMin))
      : "—";

    document.querySelectorAll(".day").forEach(function (sec) {
      var day = DAYS.find(function (d) {
        return d.id === sec.getAttribute("data-day");
      });
      if (!day) return;
      var p = statPct(day);
      var bar = sec.querySelector(".day-progress .progress-fill");
      if (bar) bar.style.width = p + "%";
      var pctEl = sec.querySelector(".day-pct");
      if (pctEl) pctEl.textContent = p + "%";
    });
  }

  function bind() {
    var daysEl = document.getElementById("days");
    daysEl.innerHTML = DAYS.map(dayHtml).join("");

    daysEl.addEventListener("click", function (e) {
      var check = e.target.closest(".check");
      var infoToggle = e.target.closest(".info-toggle");
      if (check) {
        var li = check.closest(".activity");
        var id = li.getAttribute("data-id");
        checked[id] = !isDone(id);
        saveState();
        li.classList.toggle("is-done", isDone(id));
        check.setAttribute("aria-pressed", isDone(id) ? "true" : "false");
        updateStats();
        return;
      }
      if (infoToggle) {
        var act = infoToggle.closest(".activity");
        var open = act.classList.toggle("is-open");
        infoToggle.setAttribute("aria-expanded", open ? "true" : "false");
      }
    });

    document.getElementById("footReset").addEventListener("click", function () {
      if (window.confirm("Reset semua progres?")) {
        checked = {};
        saveState();
        daysEl.innerHTML = DAYS.map(dayHtml).join("");
        updateStats();
      }
    });
  }

  function themeInit() {
    var saved = null;
    try {
      saved = localStorage.getItem(THEME_KEY);
    } catch (e) {}
    var root = document.documentElement;
    var preferDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    var theme = saved || (preferDark ? "dark" : "light");
    root.setAttribute("data-theme", theme);
    var toggle = document.getElementById("themeToggle");
    toggle.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    var meta = document.querySelector('meta[name="theme-color"]');
    toggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (e) {}
      toggle.setAttribute("aria-pressed", next === "dark" ? "true" : "false");
      if (meta) meta.setAttribute("content", next === "dark" ? "#1b1b19" : "#fafaf7");
    });
  }

  loadState();
  themeInit();
  bind();
  updateStats();
})();
