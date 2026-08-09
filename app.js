(function () {
  "use strict";

  var MAPS = "https://maps.google.com/?q=";
  function map(q) {
    return MAPS + encodeURIComponent(q);
  }
  function link(url, label) {
    return { href: url, label: label };
  }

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
        },
        {
          id: "d1-land",
          time: "17.55",
          title: "Landing Ngurah Rai",
          place: "Bandara Internasional I Gusti Ngurah Rai (DPS)",
          cost: null,
          link: link(map("Bandara Internasional Ngurah Rai"), "Lokasi"),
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
        },
        {
          id: "d1-dinner",
          time: "20.00",
          title: "Makan malam",
          place: "Warung Makan Nikmat (halal) / Nasi Tempong Indra",
          cost: { min: 25000, max: 80000 },
          note: "Warung Makan Nikmat — halal, Gg. Biduri No.6A, Kuta, Badung, Bali 80361. Alternatif: Nasi Tempong Indra (Rp40.000–80.000).",
          link: link(map("Warung Makan Nikmat, Gg. Biduri No.6A, Kuta, Badung, Bali"), "Maps"),
        },
        {
          id: "d1-stroll",
          time: "21.00",
          title: "Jalan santai",
          place: "Pantai Kuta / Beachwalk / Beach Club Salma",
          cost: { min: 0 },
          free: true,
          link: link(map("Pantai Kuta, Badung, Bali"), "Maps"),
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
        },
        {
          id: "d2-sunrise",
          time: "06.30",
          title: "Ngopi & sarapan",
          place: "Sunrise café Kintamani",
          cost: { min: 50000, max: 50000 },
          note: "Utama: Akasa. Kalau penuh, opsi lain: Pahdi, El Lago, Grand Wisata, Paperhills — semuanya di sekitar Kintamani.",
          link: link(map("Akasa Cafe, Kintamani, Bangli, Bali"), "Maps"),
        },
        {
          id: "d2-devasya",
          time: "08.00",
          title: "Otw Toya Devasya",
          place: "Pemandian air panas — 30 menit dari Kintamani",
          cost: null,
          link: link(map("Toya Devasya Hot Spring, Batur, Bangli, Bali"), "Lokasi"),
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
          title: "Bakery — Bali Bohemian",
          place: "Bali Bohemian, Ubud",
          cost: null,
          link: link(map("Bali Bohemian Bakery, Ubud, Gianyar, Bali"), "Maps"),
        },
        {
          id: "d2-goutama",
          time: "14.30",
          title: "Cari café di Goutama Street",
          place: "Ubud Coffee Roastery & sekitarnya",
          cost: null,
          note: "Susur jalanan, pilih café yang cocok. Opsi yang dicatat: Ubud Coffee Roastery.",
          link: link(map("Goutama Street, Ubud, Gianyar, Bali"), "Maps"),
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
        },
        {
          id: "d3-jimbaran",
          time: "20.30",
          title: "Dinner seafood Jimbaran (opsional)",
          place: "Jimbaran Beach",
          cost: null,
          note: "Opsional. ±1–1,5 jam perjalanan dari Pura Uluwatu.",
          link: link(map("Jimbaran Seafood, Jimbaran, Badung, Bali"), "Maps"),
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
        },
        {
          id: "d4-land",
          time: "10.00",
          title: "Landing Soekarno–Hatta",
          place: "Bandara Soekarno–Hatta (CGK)",
          cost: null,
          link: link(map("Bandara Internasional Soekarno Hatta (CGK)"), "Lokasi"),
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
  function chevronSvg() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
  }

  function actHtml(a) {
    var cost = costText(a.cost);
    var costBadge = "";
    if (cost) {
      costBadge = '<span class="cost-badge' + (a.free ? " free" : "") + '">' + cost + "</span>";
    }
    var mapBtn = "";
    if (a.link) {
      mapBtn =
        '<a class="map-link" target="_blank" rel="noopener noreferrer" href="' +
        a.link.href +
        '">' +
        pinSvg() +
        a.link.label +
        "</a>";
    }
    var note = "";
    if (a.note) {
      note =
        '<button class="note-toggle" type="button" aria-expanded="false">Catatan' +
        chevronSvg() +
        "</button>" +
        '<div class="activity-note">' +
        a.note +
        "</div>";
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
      '<span>' +
      a.place +
      "</span></div></div>" +
      costBadge +
      "</div>" +
      '<div class="activity-actions">' +
      mapBtn +
      note +
      "</div>" +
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
      var noteToggle = e.target.closest(".note-toggle");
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
      if (noteToggle) {
        var act = noteToggle.closest(".activity");
        var open = act.classList.toggle("is-open");
        noteToggle.setAttribute("aria-expanded", open ? "true" : "false");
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
