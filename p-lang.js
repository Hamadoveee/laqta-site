/* English switch for product pages. Same choice as the home page: ?lang=en or localStorage "laqta-lang". */
(function () {
  var CAT_EN = {"البيت والمطبخ":"Home and kitchen","تقنية وذكية":"Smart tech","ديكور وإضاءة":"Decor and lighting","ميداليات وتتبع":"Keychains and trackers","صحة وعناية":"Health and care","عدة وأدوات":"Tools","السيارة والمكتب":"Car and desk","إكسسوارات":"Accessories","ترفيه وهوايات":"Fun and hobbies"};
  var STORE_EN = {"أمازون السعودية":"Amazon Saudi Arabia","MaviGadget":"MaviGadget","getDigital":"getDigital","Rhinokey":"Rhinokey","REXO":"REXO"};
  var UI = {
    all: {ar:"كل المنتجات", en:"All products"},
    services: {ar:"الخدمات الرقمية", en:"Digital Services"},
    num: {ar:"رقم", en:"No."},
    buyAz: {ar:"اشتر من أمازون السعودية", en:"Buy on Amazon Saudi Arabia"},
    buyGd: {ar:"اشتر من getDigital", en:"Buy on getDigital"},
    buyRh: {ar:"اشتر من Rhinokey", en:"Buy on Rhinokey"},
    buyFrom: {ar:"اشتر من ", en:"Buy on "},
    videoH: {ar:"شوف المنتج وهو شغال", en:"See the product in action"},
    related: {ar:"منتجات قريبة منه", en:"Similar products"},
    other: {ar:"منتجات ثانية", en:"More products"},
    gone: {ar:"هذا المنتج ما عاد متوفر", en:"This product is no longer available"},
    goneP: {ar:"هذا المنتج ما عاد متوفر. شوف منتجات ثانية تحت، أو ارجع للصفحة الرئيسية.", en:"This product is no longer available. See other products below, or go back to the home page."},
    back: {ar:"ارجع للصفحة الرئيسية", en:"Back to the home page"},
    aff: {ar:"شفت هالمنتج في فيديو لقطة؟ رقمه ", en:"Saw this product in a Laqta video? Its number is "},
    aff2: {ar:". الرابط رابط عمولة، نكسب نسبة بسيطة من المتجر لو اشتريت وانت تدفع نفس السعر. السعر والتوفر يحددها المتجر وتتغير بدون اشعار.", en:". This is an affiliate link. We earn a small commission from the store if you buy, and you pay the same price. Price and availability are set by the store and can change without notice."},
    goneAff: {ar:". هذا المنتج غير متوفر حاليا.", en:". This product is currently unavailable."},
    shipAz: {ar:"توصيل داخل السعودية", en:"Ships within Saudi Arabia"},
    shipGd: {ar:"الشحن يحسبه getDigital في السلة", en:"getDigital calculates shipping in the cart"},
    shipRh: {ar:"الشحن والتوصيل يحددها Rhinokey عند الطلب", en:"Rhinokey sets shipping at checkout"},
    shipMv: {ar:"الشحن والتوفر يحددها MaviGadget عند الطلب", en:"MaviGadget sets shipping and availability at checkout"},
    rating: {ar:"تقييم المتجر ", en:"Store rating "},
    ratingOf: {ar:" من 5", en:" out of 5"},
    approx: {ar:"تقريبا", en:"about"},
    sar: {ar:" ر.س", en:" SAR"},
    privacy: {ar:"الخصوصية", en:"Privacy"},
    homeLine: {ar:"لقطة laqtaodd.com، أغرب المنتجات وأنفعها في مكان واحد", en:"Laqta laqtaodd.com, the weirdest and most useful products in one place"},
    ytNote: {ar:"فيديو من يوتيوب يعرض المنتج، والقناة اللي نشرته مو تابعة للقطة.", en:"A YouTube video showing the product. The channel that posted it is not affiliated with Laqta."},
    storeVid: {ar:"الفيديو من موقع ", en:"Video from the "},
    storeVid2: {ar:".", en:" store."},
    unavailable: {ar:"غير متوفر حاليا", en:"Currently unavailable"},
    seeOthers: {ar:". شوف منتجات ثانية قريبة منه تحت.", en:". See similar products below."},
    langBtn: {ar:"English", en:"عربي"}
  };

  function pickLang() {
    var u = new URLSearchParams(location.search).get("lang");
    if (u === "en" || u === "ar") return u;
    try { var v = localStorage.getItem("laqta-lang"); if (v) return v; } catch (e) {}
    if (/bot|crawl|spider|slurp|google|bing|yandex/i.test(navigator.userAgent)) return "ar";
    return (navigator.language || "ar").toLowerCase().startsWith("ar") ? "ar" : "en";
  }

  function t(k, lang) { return UI[k][lang]; }
  function catLabel(c, lang) { return lang === "en" ? (CAT_EN[c] || c) : c; }
  function storeLabel(s, lang) { return lang === "en" ? (STORE_EN[s] || s) : s; }
  function usd(sar) { var v = sar / 3.75; var r = Math.round(v); return r === 0 ? v.toFixed(2) : r; }

  function buyLabel(store, lang) {
    if (store === "أمازون السعودية") return t("buyAz", lang);
    if (store === "getDigital") return t("buyGd", lang);
    if (store === "Rhinokey") return t("buyRh", lang);
    return t("buyFrom", lang) + storeLabel(store, lang);
  }

  function shipNote(store, lang) {
    if (store === "أمازون السعودية") return t("shipAz", lang);
    if (store === "getDigital") return t("shipGd", lang);
    if (store === "Rhinokey") return t("shipRh", lang);
    if (store === "MaviGadget") return t("shipMv", lang);
    return "";
  }

  var catalog = null;
  var lang = pickLang();

  function productById(id) {
    if (!catalog) return null;
    for (var i = 0; i < catalog.length; i++) if (String(catalog[i].id) === String(id)) return catalog[i];
    return null;
  }

  function pageId() {
    var m = location.pathname.match(/\/p\/(\d+)\//);
    return m ? m[1] : null;
  }

  function apply(next) {
    lang = next;
    var en = lang === "en";
    document.documentElement.lang = en ? "en" : "ar";
    document.documentElement.dir = en ? "ltr" : "rtl";
    document.body.style.direction = en ? "ltr" : "";
    document.body.style.textAlign = en ? "left" : "";
    var id = pageId();
    var p = productById(id);
    var home = document.querySelector("a.home");
    if (home) home.textContent = t("all", lang);
    var svc = document.getElementById("svc-link");
    if (svc) svc.textContent = t("services", lang);
    var langbtn = document.getElementById("langbtn");
    if (langbtn) { langbtn.textContent = t("langBtn", lang); langbtn.lang = en ? "ar" : "en"; }

    if (!p) {
      document.querySelectorAll("[data-en]").forEach(function (el) {
        el.textContent = en ? el.getAttribute("data-en") : el.getAttribute("data-ar");
      });
      var goneH = document.querySelector("h1");
      var enName = document.querySelector(".en");
      if (goneH) {
        if (goneH.getAttribute("data-en")) goneH.textContent = en ? goneH.getAttribute("data-en") : goneH.getAttribute("data-ar");
        else if (en && enName && enName.textContent.trim()) goneH.textContent = enName.textContent.trim();
      }
      if (enName && goneH) {
        enName.style.direction = en ? "rtl" : "ltr";
        enName.style.textAlign = en ? "left" : "right";
      }
      var goneCode = document.querySelector(".code");
      var gid = pageId();
      if (goneCode && gid) goneCode.textContent = t("num", lang) + " " + gid;
      var crumbsGone = document.querySelector(".crumbs");
      if (crumbsGone && gid) crumbsGone.innerHTML = '<a href="/">' + (en ? "Laqta" : "لقطة") + "</a> · " + t("num", lang) + " " + gid;
      var goneNote = document.querySelector("p.note");
      if (goneNote) goneNote.textContent = en ? t("goneP", lang) : (goneNote.getAttribute("data-ar") || t("goneP", "ar"));
      var back = document.querySelector("a.btn[href='/']");
      if (back) back.textContent = t("back", lang);
      document.querySelectorAll("main h2").forEach(function (h) {
        if (h.closest("#video")) { h.textContent = t("videoH", lang); return; }
        h.textContent = t("other", lang);
      });
      var ytGone = document.querySelector("#video p.note");
      if (ytGone) ytGone.textContent = t("ytNote", lang);
      document.querySelectorAll(".rel a").forEach(function (a) {
        var m = (a.getAttribute("href") || "").match(/\/p\/(\d+)\//);
        var q = m && productById(m[1]);
        if (!q) return;
        var label = en ? (q.name.en || q.name.ar) : q.name.ar;
        var im = a.querySelector("img");
        a.childNodes.forEach(function (node) {
          if (node.nodeType === 3 && node.nodeValue.trim()) node.nodeValue = label;
        });
        if (im) im.alt = label;
      });
      return;
    }

    var name = en ? (p.name.en || p.name.ar) : p.name.ar;
    var desc = en ? ((p.description && p.description.en) || (p.description && p.description.ar) || "") : ((p.description && p.description.ar) || "");
    var h1 = document.querySelector("h1");
    if (h1) h1.textContent = name;
    var enLine = document.querySelector(".en");
    if (enLine) {
      enLine.textContent = en ? p.name.ar : (p.name.en || "");
      enLine.style.direction = en ? "rtl" : "ltr";
      enLine.style.textAlign = en ? "left" : "right";
    }
    var img = document.querySelector(".media img");
    if (img) img.alt = name;
    var code = document.querySelector(".code");
    if (code) code.textContent = t("num", lang) + " " + p.id;
    var crumbs = document.querySelector(".crumbs");
    if (crumbs) crumbs.innerHTML = '<a href="/">' + (en ? "Laqta" : "لقطة") + "</a> · " + catLabel(p.category, lang) + " · " + t("num", lang) + " " + p.id;
    var meta = document.querySelector(".meta");
    if (meta) {
      var bits = "<span>" + catLabel(p.category, lang) + "</span><span>" + storeLabel(p.store, lang) + "</span>";
      if (p.rating) bits += "<span>" + t("rating", lang) + Number(p.rating).toFixed(1) + t("ratingOf", lang) + "</span>";
      meta.innerHTML = bits;
    }
    var lead = document.querySelector("main > p");
    if (lead && !lead.classList.contains("note")) lead.textContent = desc;
    var price = document.querySelector(".price");
    if (price && p.price) {
      price.innerHTML = "<small>" + t("approx", lang) + "</small> " + p.price.amount + (en ? " SAR" : t("sar", lang));
    }
    var btn = document.querySelector("a.btn[data-store-click]");
    if (btn) btn.textContent = buyLabel(p.store, lang);
    var vidH = document.querySelector("#video h2");
    if (vidH) vidH.textContent = t("videoH", lang);
    var notes = document.querySelectorAll("p.note, div.note");
    notes.forEach(function (n) {
      var txt = n.getAttribute("data-ar") || n.textContent;
      if (!n.getAttribute("data-ar")) n.setAttribute("data-ar", txt);
    });
    var ship = document.querySelector("div.note");
    if (ship && p.store) ship.textContent = shipNote(p.store, lang);
    var aff = document.querySelector("p.note");
    if (aff) {
      var gone = !document.querySelector("a.btn[data-store-click]");
      aff.textContent = t("aff", lang) + p.id + (gone ? t("goneAff", lang) : t("aff2", lang));
    }
    var yt = document.querySelector("#video p.note");
    if (yt) {
      if (p.videos && p.videos[0] && p.videos[0].type === "mp4") yt.textContent = t("storeVid", lang) + storeLabel(p.store, lang) + t("storeVid2", lang);
      else yt.textContent = t("ytNote", lang);
    }
    var relH = document.querySelectorAll("main h2");
    relH.forEach(function (h) {
      if (h.closest("#video")) return;
      h.textContent = t(h.getAttribute("data-k") || "related", lang);
    });
    document.querySelectorAll(".rel a").forEach(function (a) {
      var m = (a.getAttribute("href") || "").match(/\/p\/(\d+)\//);
      var q = m && productById(m[1]);
      if (!q) return;
      var label = en ? (q.name.en || q.name.ar) : q.name.ar;
      var im = a.querySelector("img");
      a.childNodes.forEach(function (node) {
        if (node.nodeType === 3 && node.nodeValue.trim()) node.nodeValue = label;
      });
      if (im) im.alt = label;
    });
    document.title = en ? (name + ", product " + p.id + " on Laqta") : (p.name.ar + "، منتج رقم " + p.id + " في لقطة");
    var foot = document.querySelector("footer .wrap");
    if (foot) {
      var priv = foot.querySelector('a[href="/privacy/"]');
      if (priv) priv.textContent = t("privacy", lang);
    }
  }

  function setLang(l) {
    try { localStorage.setItem("laqta-lang", l); } catch (e) {}
    try {
      var u = new URL(location.href);
      if (l === "en") u.searchParams.set("lang", "en"); else u.searchParams.delete("lang");
      history.replaceState(null, "", u);
    } catch (e) {}
    apply(l);
  }

  function addButton() {
    var host = document.querySelector("header .wrap");
    if (!host || document.getElementById("langbtn")) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.id = "langbtn";
    btn.style.cssText = "border:1.5px solid #0B6E5C;background:#fff;color:#084F43;font:700 14px/1 inherit;border-radius:999px;padding:10px 16px;min-height:44px;cursor:pointer";
    btn.addEventListener("click", function () {
      setLang(document.documentElement.lang === "en" ? "ar" : "en");
    });
    host.appendChild(btn);
  }

  function start() {
    addButton();
    fetch("/products.json").then(function (r) { return r.json(); }).then(function (data) {
      catalog = data.products || [];
      apply(lang);
    }).catch(function () { apply(lang); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
