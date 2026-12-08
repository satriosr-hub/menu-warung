(function () {
  "use strict";

  var SHOP = window.SHOP || {};
  var MENU = window.MENU || [];
  var CATS = window.CATEGORIES || [];

  var state = { q: "" };

  var $list = document.getElementById("menu-list");
  var $search = document.getElementById("search");
  var $status = document.getElementById("status");

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Format harga ---------- */

  function num(n) {
    return Number(n).toLocaleString("id-ID");
  }

  function rp(n) {
    return "Rp" + num(n);
  }

  function priceText(p) {
    if (p.add) return "+ " + rp(p.min);
    if (p.max) return rp(p.min) + "–" + num(p.max);
    return (p.from ? "mulai dari " : "") + rp(p.min);
  }

  /* ---------- Helper DOM ---------- */

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function slug(s) {
    return "kategori-" + String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-");
  }

  function priceLine(nameNode, priceNode) {
    var line = el("div", "line");
    line.appendChild(nameNode);
    line.appendChild(el("span", "leader"));
    line.appendChild(priceNode);
    return line;
  }

  function scrollToEl(node) {
    node.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  }

  /* ---------- Satu baris menu ---------- */

  function photoBox(item) {
    var box = el("div", "photo");
    if (!item.photo) {
      box.className += " is-empty";
      box.textContent = "Foto belum tersedia";
      return box;
    }
    var img = document.createElement("img");
    img.src = item.photo;
    img.alt = item.name;
    img.loading = "lazy";
    img.addEventListener("error", function () {
      box.className = "photo is-empty";
      box.textContent = "Foto belum tersedia";
    });
    box.appendChild(img);
    return box;
  }

  function itemNode(item) {
    var li = el("li", "item");
    li.appendChild(photoBox(item));

    var info = el("div", "info-col");
    var name = el("h4", "name", item.name);

    if (item.price) {
      info.appendChild(priceLine(name, el("span", "price", priceText(item.price))));
    } else {
      info.appendChild(name);
    }

    if (item.note) info.appendChild(el("p", "note", item.note));

    if (item.variants && item.variants.length) {
      var list = el("ul", "variants");
      item.variants.forEach(function (v) {
        var row = el("li");
        row.appendChild(priceLine(el("span", "vname", v.name), el("span", "vprice", priceText(v))));
        list.appendChild(row);
      });
      info.appendChild(list);
    }

    li.appendChild(info);
    return li;
  }

  /* ---------- Pencarian dan tampilan menu ---------- */

  function matches(item) {
    if (!state.q) return true;
    var hay = [item.name, item.note || "", item.category]
      .concat((item.variants || []).map(function (v) { return v.name; }))
      .join(" ")
      .toLowerCase();
    return hay.indexOf(state.q) !== -1;
  }

  function render() {
    $list.textContent = "";
    var total = 0;

    CATS.forEach(function (cat) {
      var items = MENU.filter(function (it) { return it.category === cat && matches(it); });
      if (!items.length) return;
      total += items.length;

      var group = el("section", "group");
      group.id = slug(cat);
      group.appendChild(el("h3", null, cat));
      var ul = el("ul", "items");
      items.forEach(function (it) { ul.appendChild(itemNode(it)); });
      group.appendChild(ul);
      $list.appendChild(group);
    });

    if (!total) {
      var empty = el("div", "empty");
      empty.appendChild(el("p", null,
        "Tidak ada menu yang cocok dengan “" + $search.value.trim() + "”. Coba kata lain atau tampilkan semua menu."));
      var reset = el("button", "btn-solid", "Tampilkan semua menu");
      reset.type = "button";
      reset.addEventListener("click", clearSearch);
      empty.appendChild(reset);
      $list.appendChild(empty);
    }

    $status.textContent = state.q
      ? total + " menu cocok dengan “" + $search.value.trim() + "”"
      : total + " menu";
  }

  function clearSearch() {
    state.q = "";
    $search.value = "";
    render();
  }

  $search.addEventListener("input", function () {
    state.q = $search.value.trim().toLowerCase();
    render();
  });

  /* ---------- Dropdown Menu ---------- */

  var $dd = document.getElementById("dd");
  var $ddToggle = document.getElementById("dd-toggle");
  var $ddPanel = document.getElementById("dd-panel");

  function buildDropdown() {
    $ddPanel.textContent = "";
    CATS.forEach(function (cat) {
      var count = MENU.filter(function (it) { return it.category === cat; }).length;
      if (!count) return;
      var li = el("li");
      var b = el("button");
      b.type = "button";
      b.appendChild(el("span", null, cat));
      b.appendChild(el("span", "count", count + " menu"));
      b.addEventListener("click", function () {
        closeDropdown();
        if (state.q) clearSearch();
        var target = document.getElementById(slug(cat));
        if (target) scrollToEl(target);
      });
      li.appendChild(b);
      $ddPanel.appendChild(li);
    });
  }

  function openDropdown() {
    $ddPanel.hidden = false;
    $ddToggle.setAttribute("aria-expanded", "true");
  }

  function closeDropdown() {
    $ddPanel.hidden = true;
    $ddToggle.setAttribute("aria-expanded", "false");
  }

  $ddToggle.addEventListener("click", function () {
    if ($ddPanel.hidden) openDropdown(); else closeDropdown();
  });

  document.addEventListener("click", function (e) {
    if (!$ddPanel.hidden && !$dd.contains(e.target)) closeDropdown();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !$ddPanel.hidden) {
      closeDropdown();
      $ddToggle.focus();
    }
  });

  // Menutup dropdown saat tautan navigasi lain dipilih.
  Array.prototype.forEach.call(document.querySelectorAll(".nav-links a"), function (a) {
    a.addEventListener("click", closeDropdown);
  });

  /* ---------- Judul dan bagian atas ---------- */

  document.getElementById("shop-name").textContent = SHOP.name || "";
  document.getElementById("brand").textContent = SHOP.name || "";
  document.getElementById("shop-tagline").textContent = SHOP.tagline || "";
  if (SHOP.name) document.title = SHOP.name + " — Menu dan harga";

  // Foto latar: dipakai hanya jika berkasnya ada. Jika tidak, latar tenda tetap tampil.
  if (SHOP.heroPhoto) {
    var probe = new Image();
    probe.onload = function () {
      var hero = document.getElementById("hero");
      hero.style.backgroundImage =
        "linear-gradient(rgba(6, 28, 25, 0.55), rgba(6, 28, 25, 0.8)), url('" + SHOP.heroPhoto + "')";
      hero.classList.add("has-photo");
    };
    probe.src = SHOP.heroPhoto;
  }

  /* ---------- Galeri ---------- */

  function hideSection(id) {
    document.getElementById(id).hidden = true;
    Array.prototype.forEach.call(document.querySelectorAll('[data-section="' + id + '"]'), function (a) {
      a.hidden = true;
    });
  }

  (function buildGallery() {
    var photos = SHOP.gallery || [];
    if (!photos.length) { hideSection("galeri"); return; }
    document.getElementById("galeri").hidden = false;
    var box = document.getElementById("gallery");
    photos.forEach(function (p) {
      var fig = el("figure");
      var img = document.createElement("img");
      img.src = p.src;
      img.alt = p.alt || "Foto warung";
      img.loading = "lazy";
      img.addEventListener("error", function () {
        fig.className = "is-empty";
        fig.textContent = "Foto belum tersedia";
      });
      fig.appendChild(img);
      box.appendChild(fig);
    });
  })();

  /* ---------- Lokasi ---------- */

  (function buildLocation() {
    var rows = [];
    if (SHOP.address) rows.push(["Alamat", SHOP.address]);
    if (SHOP.hours) rows.push(["Jam buka", SHOP.hours]);
    if (!rows.length && !SHOP.mapsUrl && !SHOP.whatsapp) { hideSection("lokasi"); return; }

    document.getElementById("lokasi").hidden = false;
    var dl = document.getElementById("lokasi-info");
    rows.forEach(function (r) {
      var wrap = el("div");
      wrap.appendChild(el("dt", null, r[0]));
      wrap.appendChild(el("dd", null, r[1]));
      dl.appendChild(wrap);
    });

    var btns = document.getElementById("lokasi-buttons");
    if (SHOP.mapsUrl) {
      var m = el("a", "btn-solid", "Buka di Google Maps");
      m.href = SHOP.mapsUrl;
      m.target = "_blank";
      m.rel = "noopener";
      btns.appendChild(m);
    }
    if (SHOP.whatsapp) {
      var w = el("a", "btn-outline", "Hubungi lewat WhatsApp");
      w.href = "https://wa.me/" + String(SHOP.whatsapp).replace(/\D/g, "");
      w.target = "_blank";
      w.rel = "noopener";
      btns.appendChild(w);
    }
  })();

  /* ---------- Tentang ---------- */

  (function buildAbout() {
    var paras = SHOP.about || [];
    if (!paras.length) { hideSection("tentang"); return; }
    document.getElementById("tentang").hidden = false;
    var box = document.getElementById("about");
    paras.forEach(function (t) { box.appendChild(el("p", null, t)); });
  })();

  /* ---------- Mode gelap ---------- */

  var $theme = document.getElementById("theme-toggle");

  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    $theme.textContent = t === "dark" ? "Terang" : "Gelap";
    $theme.setAttribute("aria-label", t === "dark" ? "Mode terang" : "Mode gelap");
    $theme.setAttribute("aria-pressed", String(t === "dark"));
  }

  applyTheme(document.documentElement.getAttribute("data-theme") || "light");

  $theme.addEventListener("click", function () {
    var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  /* ---------- QR code ---------- */

  var $dialog = document.getElementById("qr-dialog");
  var $qrBox = document.getElementById("qr-box");
  var $qrUrl = document.getElementById("qr-url");
  var $qrWarn = document.getElementById("qr-warn");
  var $qrDownload = document.getElementById("qr-download");

  function siteUrl() {
    return SHOP.siteUrl || window.location.href.split("#")[0];
  }

  function openQr() {
    var url = siteUrl();
    $qrBox.textContent = "";
    $qrUrl.textContent = url;
    $qrWarn.hidden = /^https:\/\//.test(url);

    var ok = false;
    if (typeof window.QRCode === "function") {
      try {
        new window.QRCode($qrBox, {
          text: url,
          width: 240,
          height: 240,
          correctLevel: window.QRCode.CorrectLevel.M
        });
        ok = true;
      } catch (e) {}
    }
    if (!ok) {
      $qrBox.textContent = "QR code belum dapat dibuat. Periksa koneksi internet, lalu coba lagi.";
      $qrBox.style.lineHeight = "1.4";
    } else {
      $qrBox.style.lineHeight = "0";
    }
    $qrDownload.disabled = !ok;

    if (typeof $dialog.showModal === "function") $dialog.showModal();
    else $dialog.setAttribute("open", "");
  }

  document.getElementById("qr-open").addEventListener("click", openQr);
  document.getElementById("qr-close").addEventListener("click", function () { $dialog.close(); });

  $dialog.addEventListener("click", function (e) {
    if (e.target === $dialog) $dialog.close();
  });

  $qrDownload.addEventListener("click", function () {
    var canvas = $qrBox.querySelector("canvas");
    var img = $qrBox.querySelector("img");
    var href = canvas ? canvas.toDataURL("image/png") : (img ? img.src : "");
    if (!href) return;
    var a = document.createElement("a");
    a.href = href;
    a.download = "qr-menu.png";
    document.body.appendChild(a);
    a.click();
    a.remove();
  });

  /* ---------- Mulai ---------- */

  buildDropdown();
  render();
})();
