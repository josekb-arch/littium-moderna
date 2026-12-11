(function () {
  "use strict";
  var STORE = "https://littium.com", MAIL = "ventas@argollas.com";
    var C = null, DET = null;
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasG = !!(window.gsap && window.ScrollTrigger);
  var motion = hasG && !reduce, lenis = null;
  if (!motion) document.documentElement.classList.remove("motion");
  if (hasG) gsap.registerPlugin(ScrollTrigger);
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function money(n) { return "$" + Number(n).toLocaleString("es-MX", { maximumFractionDigits: 0 }) + " MXN"; }
  function sized(u, w) { return u ? u + (u.indexOf("?") >= 0 ? "&" : "?") + "width=" + w : ""; }
  function srcset(u, ws) { return ws.map(function (w) { return sized(u, w) + " " + w + "w"; }).join(", "); }
  function price(p) { return (p.priceMax > p.priceMin ? "Desde " : "") + money(p.priceMin); }
  function col(h) { return C.collections.filter(function (c) { return c.handle === h; })[0]; }
  function prod(h) { return C.products.filter(function (p) { return p.handle === h; })[0]; }
  function inCol(h) { return C.products.filter(function (p) { return p.collections.indexOf(h) >= 0; }); }
  var cl = function (h) { return "collection.html?c=" + encodeURIComponent(h); };
  var pl = function (h) { return "product.html?p=" + encodeURIComponent(h); };
  var q = function (k) { return new URLSearchParams(location.search).get(k); };

  function card(p) {
    var a = p.images[0], b = p.images[1], sz = "(max-width:1000px) 50vw, 23vw";
    return '<a class="pc rv" href="' + pl(p.handle) + '"><div class="im">' +
      (a ? '<img class="a" loading="lazy" decoding="async" width="600" height="600" alt="' + esc(p.title) + '" src="' + sized(a, 480) + '" srcset="' + srcset(a, [360, 540, 800]) + '" sizes="' + sz + '">' : "") +
      (b ? '<img class="b" loading="lazy" decoding="async" width="600" height="600" alt="" src="' + sized(b, 480) + '" srcset="' + srcset(b, [360, 540, 800]) + '" sizes="' + sz + '">' : "") +
      '</div><div class="m"><h3>' + esc(p.title) + '</h3>' + (p.officialTitle && p.officialTitle.toLowerCase() !== p.title.toLowerCase() ? '<div class="sub">' + esc(p.officialTitle) + '</div>' : (p.subtitle ? '<div class="sub">' + esc(p.subtitle) + '</div>' : '')) + '<div class="pr">' + price(p) + '</div></div></a>';
  }

  function chrome() {
    var groups = [
      { t: "Argollas", k: [["argollas-el-y-ella"], ["argollas-clasicas"], ["argollas-de-tungsteno"], ["argollas-de-titanio"], ["argollas-de-cobalto"]] },
      { t: "Anillos de compromiso", k: [["anillos-de-compromiso-arma-tu-anillo"], ["churumbelas-de-diamante"], ["anillos-de-hombre"]] }
    ];
    var nav = groups.map(function (g) {
      return '<div class="it"><a class="top" href="' + cl(g.k[0][0]) + '">' + g.t + '</a><div class="drop"><div>' + g.k.map(function (k) { var c = col(k[0]); return c ? '<a href="' + cl(c.handle) + '">' + esc(c.title) + '<span>' + c.count + '</span></a>' : ""; }).join("") + '</div></div></div>';
    }).join("") +
      '<div class="it"><a class="top" href="' + cl("churumbelas-de-diamante") + '">Churumbelas</a></div>' +
      '<div class="it"><a class="top" href="' + cl("arras") + '">Arras</a></div>' +
      '<div class="it"><a class="top" href="' + STORE + '/pages/cotizaciones">Cotizaciones</a></div>' +
      '<div class="it"><a class="top" href="' + pl("tarjeta-de-regalo") + '">Tarjeta de regalo</a></div>';
    var drawer = '<div class="g">Colecciones</div>' + C.collections.map(function (c) { return '<a href="' + cl(c.handle) + '">' + esc(c.title) + '</a>'; }).join("") +
      '<div class="g">Más</div><a href="' + pl("tarjeta-de-regalo") + '">Tarjeta de regalo</a><a href="' + STORE + '/pages/cotizaciones">Cotizaciones</a><a href="mailto:' + MAIL + '" style="font-size:22px">' + MAIL + '</a>';
    $("#chrome-header").innerHTML = '<header class="site"><div class="wrap bar"><a class="logo" href="index.html" aria-label="Littium Joyería"><img class="lt" src="img/logo-light.png" alt="Littium Joyeros" width="116" height="43"><img class="dk" src="img/logo.png" alt="" width="116" height="43"></a><nav class="main" aria-label="Principal">' + nav + '</nav><div class="nav-r"><a class="cta" href="' + STORE + '/pages/cotizaciones">Cotizaciones</a><button class="hamb" type="button" aria-label="Menú" aria-expanded="false"><i></i><i></i></button></div></div></header><div class="drawer" aria-hidden="true">' + drawer + '</div>';
    $("#chrome-footer").innerHTML = '<footer class="site"><div class="wrap"><div class="cols"><div><a class="logo" href="index.html"><img src="img/logo-light.png" alt="Littium Joyeros" width="108" height="40"></a><p>En Joyería Littium son fabricantes directos en argollas de matrimonio y hermosos anillos de compromiso, todo elaborado artesanalmente.</p></div>' +
      '<div><h4>Littium</h4><ul><li><a href="' + STORE + '/pages/sobre-littium">Sobre Littium</a></li><li><a href="' + STORE + '/pages/politica-de-privacidad">Política de privacidad</a></li><li><a href="' + STORE + '/pages/contacto">Contacto</a></li></ul></div>' +
      '<div><h4>Atención al cliente</h4><ul><li><a href="' + STORE + '/pages/faqs">FAQs</a></li><li><a href="' + STORE + '/pages/cambios-y-devoluciones">Cambios y devoluciones</a></li><li><a href="' + STORE + '/pages/formas-de-pago">Formas de pago</a></li><li><a href="' + STORE + '/pages/medidor-de-argollas">Medidor de argollas</a></li></ul></div>' +
      '<div><h4>Contacto</h4><ul><li><a href="mailto:' + MAIL + '">' + MAIL + '</a></li><li><a href="' + STORE + '">littium.com</a></li></ul></div></div>' +
      '<div class="bt"><span>© 2026 Littium Joyería</span><span>Página de prueba de rediseño · Las compras se realizan en littium.com</span></div></div></footer>';
    var hb = $(".hamb"), dr = $(".drawer"), hd = $("header.site");
    function menu(o) { document.body.classList.toggle("menu", o); hb.setAttribute("aria-expanded", o); dr.setAttribute("aria-hidden", !o); if (lenis) { o ? lenis.stop() : lenis.start(); } else document.documentElement.style.overflow = o ? "hidden" : ""; }
    hb.addEventListener("click", function () { menu(!document.body.classList.contains("menu")); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") menu(false); });
    function sc() { hd.classList.toggle("solid", window.scrollY > 40); }
    sc(); addEventListener("scroll", sc, { passive: true });
  }

  function reveal() {
    var els = $$(".rv:not([data-rv])"); els.forEach(function (e) { e.setAttribute("data-rv", 1); });
    if (!motion || !els.length) return;
    gsap.set(els, { y: 30 });
    ScrollTrigger.batch(els, { start: "top 95%", once: true, onEnter: function (b) { gsap.to(b, { opacity: 1, y: 0, duration: 1.2, ease: "power3.out", stagger: .1, overwrite: true }); } });
  }
  function initLenis() {
    if (!motion || !window.Lenis) return;
    lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); }); gsap.ticker.lagSmoothing(0);
  }

  function hero() {
    var v = $("#hv"); if (!v || reduce) return;
    var mobile = matchMedia("(max-width:768px)").matches;
    var mp4 = v.canPlayType('video/mp4; codecs="avc1.42E01E"');
    v.src = mobile ? (mp4 ? "media/hero-720.mp4" : "media/hero-720.webm") : (mp4 ? "media/hero-1280.mp4" : "media/hero-1280.webm");
    if (mobile) v.poster = "media/hero-poster-m.webp";
    v.muted = true; var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
    if (motion) {
      gsap.fromTo(v, { scale: 1.12 }, { scale: 1, duration: 2.6, ease: "power2.out" });
      gsap.to(v, { yPercent: 10, ease: "none", scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true } });
    }
  }

  var COLIMG = { "argollas-clasicas": "https://cdn.shopify.com/s/files/1/0139/4121/1190/products/56fe671b-befc-4d68-96c1-c6d1e6afd4a3.jpg?v=1586991115" };
  function home() {
    var order = ["anillos-de-compromiso-arma-tu-anillo", "argollas-el-y-ella", "argollas-de-tungsteno", "argollas-clasicas", "argollas-de-titanio", "churumbelas-de-diamante", "arras", "argollas-de-cobalto", "anillos-de-hombre"];
    $("#cols").innerHTML = order.map(col).filter(Boolean).map(function (c) {
      var ci = COLIMG[c.handle] || c.image; var csz = "(max-width:560px) 92vw, (max-width:1000px) 46vw, 31vw";
      return '<a class="bc rv" href="' + cl(c.handle) + '"><div class="im"><img loading="lazy" decoding="async" width="800" height="800" alt="' + esc(c.title) + '" src="' + sized(ci, 600) + '" srcset="' + srcset(ci, [400, 600, 900, 1200]) + '" sizes="' + csz + '"></div><div class="t"><h3>' + esc(c.title) + '</h3><small>' + c.count + ' piezas</small></div></a>';
    }).join("");
    var byOff = {}; C.products.forEach(function (p) { byOff[p.officialTitle.toLowerCase()] = p; });
    var sets = {
      ey: ["n598b", "n653", "n864t", "n655", "n651", "n654", "n650", "n649"],
      co: ["the setting white", "queen rose", "queen white", "twist white", "love white", "queen yellow", "crown rose", "crown yellow"],
      tu: ["1197tr-8mm", "1196tr-8mm", "1193tr-8mm", "1192tr-8mm", "1169tr-8mm", "1168tr-8mm", "1167tr-6mm", "1166tr-8mm"]
    };
    var links = { ey: "argollas-el-y-ella", co: "anillos-de-compromiso-arma-tu-anillo", tu: "argollas-de-tungsteno" };
    function show(t) {
      $("#best").innerHTML = sets[t].map(function (n) { return byOff[n]; }).filter(Boolean).map(card).join("");
      $("#bestmore").href = cl(links[t]);
      $$("#tabs button").forEach(function (b) { b.classList.toggle("on", b.dataset.t === t); });
      reveal();
    }
    $$("#tabs button").forEach(function (b) { b.addEventListener("click", function () { show(b.dataset.t); }); });
    show("ey");
  }

  function collection() {
    var h = q("c") || "anillos-de-compromiso-arma-tu-anillo", c = col(h);
    if (!c) { $("#ctitle").textContent = "Colección no encontrada"; return; }
    document.title = c.title + " · Littium Joyería";
    $("#ctitle").textContent = c.title; $("#bc").textContent = c.title; $("#cdesc").textContent = c.description;
    $("#cchips").innerHTML = C.collections.map(function (k) { return '<a class="' + (k.handle === h ? "on" : "") + '" href="' + cl(k.handle) + '">' + esc(k.title) + '</a>'; }).join("");
    var items = inCol(h), shown = 0, STEP = 24;
    $("#cnt").textContent = items.length + " productos";
    function list() { var s = $("#sort").value; var a = items.slice(); if (s) a.sort(function (x, y) { return s === "asc" ? x.priceMin - y.priceMin : y.priceMin - x.priceMin; }); return a; }
    function draw(reset) {
      var a = list(); if (reset) { shown = 0; $("#grid").innerHTML = ""; }
      var next = a.slice(shown, shown + STEP); shown += next.length;
      $("#grid").insertAdjacentHTML("beforeend", next.map(card).join(""));
      $("#more").hidden = shown >= a.length; $("#more").textContent = "Ver más (" + (a.length - shown) + ")"; reveal();
    }
    $("#sort").addEventListener("change", function () { draw(true); });
    $("#more").addEventListener("click", function () { draw(false); });
    draw(true);
  }

  function product() {
    var h = q("p") || "", p = prod(h), root = $("#pd");
    if (!p) { root.innerHTML = '<div><h1 style="font-size:48px">Producto no encontrado</h1><p><a class="btn line" href="index.html">Volver</a></p></div>'; return; }
    fetch("data/product-detail.json?v=5").then(function (r) { return r.json(); }).then(function (D) {
      var d = D[h] || { images: p.images, description: [], options: [] };
      document.title = p.title + " · Littium Joyería";
      var cc = p.collections[0] ? col(p.collections[0]) : null;
      root.innerHTML = '<div class="gal"><div class="th">' + d.images.map(function (u, i) { return '<button type="button" class="' + (i ? "" : "on") + '" aria-label="Foto ' + (i + 1) + '"><img loading="lazy" width="84" height="84" alt="" src="' + sized(u, 160) + '" srcset="' + srcset(u, [120, 200, 320]) + '" sizes="84px"></button>'; }).join("") + '</div><div class="mainim"><img id="mi" width="900" height="900" alt="' + esc(p.title) + '" src="' + sized(d.images[0], 900) + '" srcset="' + srcset(d.images[0], [480, 720, 960, 1400]) + '" sizes="(max-width:1000px) 92vw, 52vw" fetchpriority="high"></div></div>' +
        '<div class="info"><div class="crumbs"><a href="index.html">Inicio</a>' + (cc ? ' / <a href="' + cl(cc.handle) + '">' + esc(cc.title) + '</a>' : "") + '</div><h1>' + esc(p.title) + '</h1><div class="code">' + esc(p.officialTitle) + (p.subtitle ? " · " + esc(p.subtitle) : "") + '</div>' +
        '<div class="price">' + price(p) + ' <small>' + (p.priceMax > p.priceMin ? "según opciones · hasta " + money(p.priceMax) : "") + '</small></div>' +
        '<div class="desc">' + d.description.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") + '</div>' +
        d.options.filter(function (o) { return o.values.length > 1 || o.name !== "Title"; }).map(function (o) { return '<div class="opt"><h4>' + esc(o.name) + '</h4><div class="chips">' + o.values.slice(0, 24).map(function (v) { return "<span>" + esc(v) + "</span>"; }).join("") + (o.values.length > 24 ? "<span>+" + (o.values.length - 24) + "</span>" : "") + '</div></div>'; }).join("") +
        '<div class="buy"><a class="btn solid" href="' + STORE + '/products/' + encodeURIComponent(p.handle) + '">Comprar <span class="ar">→</span></a><a class="btn line" href="mailto:' + MAIL + '?subject=' + encodeURIComponent("Cotización: " + p.title) + '">Cotizar</a></div>' +
        '<div class="note">Elige las opciones y paga en littium.com.</div><div class="perks"><span>✓ Garantía online en todos los productos</span><span>✓ Envíos asegurados a todo México, sin costo</span><span>✓ Compra segura con PayPal y tarjetas bancarias</span></div></div>';
      var mi = $("#mi");
      $$(".th button").forEach(function (b, i) { b.addEventListener("click", function () { $$(".th button").forEach(function (x) { x.classList.remove("on"); }); b.classList.add("on"); mi.src = sized(d.images[i], 900); mi.srcset = srcset(d.images[i], [480, 720, 960, 1400]); }); });
      var rel = cc ? inCol(cc.handle).filter(function (x) { return x.handle !== h; }).slice(0, 4) : [];
      $("#rel").innerHTML = rel.map(card).join(""); reveal();
      if (motion) gsap.from(".info>*", { y: 24, opacity: 0, duration: 1, stagger: .07, ease: "power3.out" });
    });
  }

  fetch("data/catalog-lite.json?v=5").then(function (r) { return r.json(); }).then(function (d) {
    C = d; chrome(); initLenis();
    var pg = document.body.dataset.page;
    if (pg === "home") { hero(); home(); } else if (pg === "collection") collection(); else product();
    reveal();
  });
})();
