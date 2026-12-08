(function () {
  "use strict";

  var SHOP = window.SHOP || {};
  var MENU = window.MENU || [];
  var CATS = window.CATEGORIES || [];

  var state = { cat: "Semua", q: "" };

  var $menu = document.getElementById("menu");
  var $chips = document.getElementById("chips");
  var $search = document.getElementById("search");
  var $status = document.getElementById("status");

  /* ---------- Format harga ---------- */

  function num(n) {
    return Number(n).toLocaleString("id-ID");
  }

  function rp(n) {
    return "Rp " + num(n);
  }

  function priceText(p) {
    if (p.add) return "+ " + rp(p.min);
    if (p.max) return rp(p.min) + "–" + num(p.max);
    return (p.from ? "mulai " : "") + rp(p.min);
  }

  /* ---------- Helper DOM ---------- */

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function priceLine(nameNode, priceNode) {
    var line = el("div", "line");
    line.appendChild(nameNode);
    line.appendChild(el("span", "leader"));
    line.appendChild(priceNode);
    return line;
  }

  /* ---------- Satu baris menu ---------- */

  function photoBox(item) {
    var box = el("div", "photo");
    if (!item.photo) {
      box.className += " is-empty";
      box.textContent = "Foto belum ada";
      return box;
    }
    var img = document.createElement("img");
    img.src = item.photo;
    img.alt = item.name;
    img.loading = "lazy";
    img.addEventListener("error", function () {
      box.className = "photo is-empty";
      box.textContent = "Foto belum ada";
    });
    box.appendChild(img);
    return box;
  }

  function itemNode(item) {
    var li = el("li", "item");
    li.appendChild(photoBox(item));

    var info = el("div", "info");
    var name = el("h3", "name", item.name);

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

  /* ---------- Filter dan tampilan ---------- */

  function matches(item) {
    if (state.cat !== "Semua" && item.category !== state.cat) return false;
    if (!state.q) return true;
    var hay = [item.name, item.note || "", item.category]
      .concat((item.variants || []).map(function (v) { return v.name; }))
      .join(" ")
      .toLowerCase();
    return hay.indexOf(state.q) !== -1;
  }

  function render() {
    $menu.textContent = "";
    var total = 0;

    CATS.forEach(function (cat) {
      var items = MENU.filter(function (it) { return it.category === cat && matches(it); });
      if (!items.length) return;
      total += items.length;

      var group = el("section", "group");
      group.appendChild(el("h2", null, cat));
      var ul = el("ul", "items");
      items.forEach(function (it) { ul.appendChild(itemNode(it)); });
      group.appendChild(ul);
      $menu.appendChild(group);
    });

    if (!total) {
      var empty = el("div", "empty");
      var msg = state.q
        ? "Tidak ada menu yang cocok dengan “" + $search.value.trim() + "”. Coba kata lain atau lihat semua menu."
        : "Belum ada menu di kategori ini.";
      empty.appendChild(el("p", null, msg));
      var reset = el("button", "btn-solid", "Tampilkan semua menu");
      reset.type = "button";
      reset.addEventListener("click", function () {
        state.cat = "Semua";
        state.q = "";
        $search.value = "";
        renderChips();
        render();
      });
      empty.appendChild(reset);
      $menu.appendChild(empty);
    }

    $status.textContent = state.q
      ? total + " menu cocok dengan “" + $search.value.trim() + "”"
      : total + " menu";
  }

  function renderChips() {
    $chips.textContent = "";
    ["Semua"].concat(CATS).forEach(function (cat) {
      var b = el("button", "chip", cat);
      b.type = "button";
      b.setAttribute("aria-pressed", String(state.cat === cat));
      b.addEventListener("click", function () {
        state.cat = cat;
        renderChips();
        render();
      });
      $chips.appendChild(b);
    });
  }

  $search.addEventListener("input", function () {
    state.q = $search.value.trim().toLowerCase();
    render();
  });

  /* ---------- Judul ---------- */

  document.getElementById("shop-name").textContent = SHOP.name || "";
  document.getElementById("shop-tagline").textContent = SHOP.tagline || "";
  if (SHOP.name) document.title = SHOP.name + " — Menu dan harga";

  /* ---------- Mode gelap ---------- */

  var $theme = document.getElementById("theme-toggle");

  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    $theme.textContent = t === "dark" ? "Mode terang" : "Mode gelap";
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
      $qrBox.textContent = "";
      $qrBox.style.lineHeight = "1.4";
      $qrBox.textContent = "QR code belum bisa dibuat. Periksa koneksi internet lalu coba lagi.";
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

  renderChips();
  render();
})();
