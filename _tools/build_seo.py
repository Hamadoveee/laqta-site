#!/usr/bin/env python3
"""ياسر: يجهز موقع لقطة للبحث. يعاد تشغيله كل ما ينضاف منتج.
usage: python3 build_seo.py /path/to/laqta-site
"""
import json, os, re, subprocess, sys, html, datetime, shutil

SITE = sys.argv[1]
TOOLS = os.path.dirname(os.path.abspath(__file__))
BASE = "https://laqtaodd.com"
TODAY = datetime.date.today().isoformat()
SOCIAL = [
    ("تيك توك", "https://www.tiktok.com/@laqta.store30"),
    ("يوتيوب", "https://www.youtube.com/@laqta.odd1"),
    ("انستقرام", "https://www.instagram.com/laqta.odd"),
    ("سناب شات", "https://www.snapchat.com/add/laqta.odd"),
    ("فيسبوك", "https://www.facebook.com/profile.php?id=61597214606297"),
    ("ميديم", "https://medium.com/@laqta.odd"),
]
STORE_BTN = {"amazon": "اشتر من أمازون السعودية",
             "gd": "اشتر من getDigital", "rhino": "اشتر من Rhinokey"}
SHIP = {"amazon": "توصيل داخل السعودية",
        "gd": "الشحن يحسبه getDigital في السلة",
        "rhino": "الشحن والتوصيل يحددها Rhinokey عند الطلب",
        "MaviGadget": "الشحن والتوفر يحددها MaviGadget عند الطلب"}
DEAD = [
    {"n": 1, "ar": "مسدس الخياطة السريع", "en": "Stitch Gun", "cat": "البيت والمطبخ", "img": "img/laqta-1.jpg", "yt": "P02FXF6cJg4"},
    {"n": 8, "ar": "الوسادة الهوائية للأبواب", "en": "Air Wedge", "cat": "عدة وأدوات", "img": "img/laqta-8.jpg", "yt": "1baWEOC7QZc"},
    {"n": 15, "ar": "بيانو PLIAVO القابل للطي", "en": "PLIAVO Folding Piano", "cat": "ترفيه وهوايات", "img": "img/laqta-15.jpg", "yt": "OtUwXpxDM7Y"},
    {"n": 33, "ar": "شاشات TobenONE الثلاث اللاسلكية", "en": "TobenONE Triple-Screen Display", "cat": "تقنية وذكية", "img": "img/laqta-33.jpg"},
    {"n": 39, "ar": "الولاعة الكهربائية بدون لهب", "en": "Arc Lighter", "cat": "عدة وأدوات", "img": "img/laqta-39.jpg", "yt": "bjP2dYBPfZA"},
    {"n": 52, "ar": "لمبة الإعصار", "en": "Tornado Lamp", "cat": "ديكور وإضاءة", "img": "img/laqta-52.jpg", "yt": "jFBO1zahEM8"},
    {"n": 53, "ar": "كرة البلازما", "en": "Plasma Ball Lamp", "cat": "ديكور وإضاءة", "img": "img/laqta-53.jpg", "yt": "jgAGfrR1Hrc"},
    {"n": 64, "ar": "مكعب الثلج اللي ينعصر", "en": "NeeDoh Nice Cube", "cat": "ترفيه وهوايات", "img": "https://m.media-amazon.com/images/I/51xTKz9g3+L._AC_SL400_.jpg", "yt": "8LUEBVvjLfg"},
    {"n": 74, "ar": "زر بلا بلا", "en": "Blah Blah! Button", "cat": "ترفيه وهوايات", "img": "img/laqta-74.jpg", "yt": "ZjPDUMCKW2E"},
    {"n": 78, "ar": "مبخرة الجيب", "en": "Green Lion Pocket Bakhour Burner", "cat": "البيت والمطبخ", "img": "https://m.media-amazon.com/images/I/71Vkg4TShIL._AC_SL400_.jpg", "yt": "MB-vx46Z0Bs"},
]
E = html.escape

idx_path = os.path.join(SITE, "index.html")
src = open(idx_path, encoding="utf8").read()

# 1. بيانات المنتجات من سكربت الصفحة
pj = os.path.join(TOOLS, "products.json")
subprocess.run(["node", os.path.join(TOOLS, "dump.js"), idx_path, pj], check=True, capture_output=True)
PRODUCTS = json.load(open(pj, encoding="utf8"))
today = datetime.date.today()
LIVE = [p for p in PRODUCTS if not p.get("hidden")]
PAGES = LIVE

# 2. الميتا تنتقل من body إلى head
if "<!--seo-head-->" not in src:
    m = re.search(r"<body>\s*(<title>.*?)(<style>)", src, re.S)
    meta = m.group(1)
    src = src[:m.start()] + "<body>\n" + m.group(2) + src[m.end():]
    src = src.replace("</head>", "<!--seo-head-->\n" + meta + "<!--/seo-head-->\n</head>", 1)
    src = src.replace("<meta charset=utf8>", '<meta charset="utf-8">', 1)

# بيانات منظمة للموقع والعلامة
org = {"@context": "https://schema.org", "@graph": [
    {"@type": "Organization", "@id": BASE + "/#org", "name": "لقطة", "alternateName": ["Laqta", "laqtaodd"],
     "url": BASE + "/", "logo": BASE + "/img/laqta-28.jpg", "email": "info@laqtaodd.com",
     "sameAs": [u for _, u in SOCIAL]},
    {"@type": "WebSite", "@id": BASE + "/#site", "name": "لقطة", "alternateName": "Laqta",
     "url": BASE + "/", "inLanguage": "ar", "publisher": {"@id": BASE + "/#org"}},
]}
ld = '<script type="application/ld+json">' + json.dumps(org, ensure_ascii=False) + "</script>"
src = re.sub(r'<script type="application/ld\+json">.*?</script>\n?', "", src, flags=re.S)
src = src.replace("<!--/seo-head-->", ld + "\n<!--/seo-head-->", 1)

# 3. قوقل يشوف النسخة العربية دايم، والزوار من برا يشوفون الإنقليزي مثل قبل
old_lang = 'return (navigator.language || "ar").toLowerCase().startsWith("ar") ? "ar" : "en";'
new_lang = 'if (/bot|crawl|spider|slurp|google|bing|yandex/i.test(navigator.userAgent)) return "ar";\n  ' + old_lang
if new_lang not in src:
    src = src.replace(old_lang, new_lang, 1)

# 4. اسم المنتج في البطاقة يودي لصفحته
old_t = 'body.appendChild(el("h3", "title", pName(p)));'
new_t = 'const ht = el("h3", "title"); const ha = el("a", "", pName(p)); ha.href = "/p/" + p.n + "/"; ht.appendChild(ha); body.appendChild(ht);'
src = src.replace(old_t, new_t, 1)
if ".title a{" not in src:
    src = src.replace("</style>\n</head>", ".title a{color:inherit;text-decoration:none}\n.pindex{padding-block:28px;border-top:1px solid var(--line)}.pindex h2{font-family:var(--font-display);font-size:20px;margin:0 0 12px}.pindex ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:8px}.pindex a{display:inline-block;padding:6px 12px;border:1px solid var(--line);border-radius:999px;background:var(--surface);text-decoration:none;font-size:13px}\n</style>\n</head>", 1)
    if ".title a{" not in src:  # الستايل الرئيسي داخل body
        src = src.replace("</style>\n</head>", "</style>\n</head>")
        i = src.find("</style>", src.find("<body>"))
        src = src[:i] + ".title a{color:inherit;text-decoration:none}\n.pindex{padding-block:28px;border-top:1px solid var(--line)}.pindex h2{font-family:var(--font-display);font-size:20px;margin:0 0 12px}.pindex ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:8px}.pindex a{display:inline-block;padding:6px 12px;border:1px solid var(--line);border-radius:999px;background:var(--surface);text-decoration:none;font-size:13px}\n" + src[i:]

# 5. فهرس ثابت لكل المنتجات قبل الفوتر، مقروء بدون جافاسكربت
links = "".join(f'<li><a href="/p/{p["n"]}/">{E(p["ar"])}</a></li>' for p in sorted(LIVE, key=lambda x: x["n"]))
block = f'<!--pindex--><nav class="pindex gutter" aria-label="فهرس المنتجات"><div class="inner"><h2>فهرس منتجات لقطة</h2><ul>{links}</ul></div></nav><!--/pindex-->\n'
src = re.sub(r"<!--pindex-->.*?<!--/pindex-->\n?", "", src, flags=re.S)
src = src.replace('<footer class="gutter">', block + '<footer class="gutter">', 1)
open(idx_path, "w", encoding="utf8").write(src)

# 6. صفحة لكل منتج
CSS = """:root{--bg:#FAF7F1;--surface:#fff;--ink:#14211F;--muted:#6B7572;--line:#E8E3D8;--brand:#0B6E5C;--brand-dark:#084F43;--gold:#F5C542;--font-display:"Changa","IBM Plex Sans Arabic",Tahoma,sans-serif;--font-body:"IBM Plex Sans Arabic",Tahoma,"Segoe UI",sans-serif}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font-family:var(--font-body);font-size:16px;line-height:1.8;direction:rtl;text-align:right}
a{color:inherit}.wrap{max-width:760px;margin:0 auto;padding:0 16px}
header{background:#fff;border-bottom:1px solid var(--line)}header .wrap{display:flex;align-items:center;justify-content:space-between;gap:10px;padding-block:10px;flex-wrap:wrap}
.navs{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.logo{display:flex;align-items:center;gap:10px;text-decoration:none}.mark{width:40px;height:40px;border-radius:12px;background:var(--brand);color:var(--gold);display:grid;place-items:center;font-family:var(--font-display);font-weight:800;font-size:22px}
.logo b{font-family:var(--font-display);font-size:24px;color:var(--brand-dark)}.home{font-size:14px;color:var(--muted)}
.crumbs{font-size:13px;color:var(--muted);margin:16px 0 8px}.crumbs a{text-decoration:none}
h1{font-family:var(--font-display);font-size:30px;line-height:1.35;margin:0}.en{color:var(--muted);direction:ltr;text-align:right;margin:2px 0 14px}
.media{background:#fff;border:1px solid var(--line);border-radius:18px;overflow:hidden;position:relative}.media img{display:block;width:100%;height:auto;max-height:520px;object-fit:contain}
.code{position:absolute;top:12px;right:12px;background:var(--brand);color:#fff;border-radius:999px;padding:4px 12px;font-weight:700;font-size:14px}
.meta{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0;font-size:14px}.meta span{background:#fff;border:1px solid var(--line);border-radius:999px;padding:3px 12px}
.price{font-family:var(--font-display);font-size:26px;font-weight:800;color:var(--brand-dark)}.price small{font-size:14px;color:var(--muted);font-weight:500;margin-inline-end:6px}
.btn{display:block;text-align:center;background:var(--brand);color:#fff;text-decoration:none;font-weight:700;border-radius:14px;padding:14px;margin:12px 0 6px;font-size:17px}
.note{font-size:13px;color:var(--muted)}h2{font-family:var(--font-display);font-size:20px;margin:28px 0 10px}
.rel{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}.rel a{display:block;background:#fff;border:1px solid var(--line);border-radius:14px;padding:8px;text-decoration:none;font-size:14px}.rel img{width:100%;aspect-ratio:1;object-fit:contain;display:block;margin-bottom:6px}
.vid{position:relative;aspect-ratio:16/9;background:#000;border-radius:16px;overflow:hidden}.vid iframe,.vid video{position:absolute;inset:0;width:100%;height:100%;border:0}
footer{margin-top:36px;padding:22px 0;border-top:1px solid var(--line);font-size:13px;color:var(--muted)}footer .s{display:flex;flex-wrap:wrap;gap:12px;margin-bottom:8px}"""

def store_key(p):
    for k in ("amazon", "gd", "rhino", "link"):
        if p.get(k):
            return k
    return None

def store_btn(p, k):
    if k == "link":
        return "اشتر من " + (p.get("store") or "")
    return STORE_BTN[k]

def ship_note(p, k):
    if k == "link":
        return SHIP.get(p.get("store"), "")
    return SHIP.get(k, "")

def show_rating(p):
    return p.get("rating") and (p.get("ratingCount") or 0) >= 10

def trim(s, n):
    return s if len(s) <= n else s[: n - 1].rsplit(" ", 1)[0]

pdir = os.path.join(SITE, "p")
if os.path.isdir(pdir):
    shutil.rmtree(pdir)
for p in PAGES:
    n, ar = p["n"], p["ar"]
    k = store_key(p)
    url = f"{BASE}/p/{n}/"
    hidden = False
    title = trim(f"{ar}، منتج رقم {n} في لقطة", 60)
    desc = trim(p["d"] + f" السعر وطريقة الطلب من {p['store']}.", 155)
    src_of = lambda q: q["img"] if q["img"].startswith("http") else "/" + q["img"]
    img = (p["img"] if p["img"].startswith("http") else BASE + "/" + p["img"]) if p.get("img") else BASE + "/img/laqta-28.jpg"
    price = f'<div class="price"><small>تقريبا</small>{p["price"]} ر.س</div>' if p.get("price") and not hidden else ""
    rating = f'<span>تقييم المتجر {p["rating"]:.1f} من 5</span>' if show_rating(p) else ""
    btn = "" if hidden or not k else f'<a class="btn" data-store-click="1" data-item-id="{n}" data-item-name="{E(p.get("en") or ar)}" data-store="{E(p["store"])}" data-link-url="{E(p[k])}" href="{E(p[k])}" target="_blank" rel="sponsored nofollow noopener">{store_btn(p, k)}</a>'
    unavailable = '<p class="note"><b>غير متوفر حاليا</b>. شوف منتجات ثانية قريبة منه تحت.</p>' if hidden else ""
    rel = [q for q in LIVE if q["cat"] == p["cat"] and q["n"] != n][:6]
    if len(rel) < 4:
        rel += [q for q in LIVE if q["n"] != n and q not in rel][: 6 - len(rel)]
    rel_html = "".join(
        f'<li><a href="/p/{q["n"]}/">' + (f'<img src="{src_of(q)}" alt="{E(q["ar"])}" loading="lazy" width="150" height="150">' if q.get("img") else "") + f'{E(q["ar"])}</a></li>'
        for q in rel)
    if p.get("yt"):
        video = f'<section id="video"><h2>شوف المنتج وهو شغال</h2><div class="vid"><iframe src="https://www.youtube-nocookie.com/embed/{p["yt"]}" title="فيديو {E(ar)}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div><p class="note">فيديو من يوتيوب يعرض المنتج، والقناة اللي نشرته مو تابعة للقطة.</p></section>'
    elif p.get("mp4"):
        video = f'<section id="video"><h2>شوف المنتج وهو شغال</h2><div class="vid"><video src="{E(p["mp4"])}" controls playsinline preload="metadata"></video></div><p class="note">الفيديو من موقع {E(p["store"])}.</p></section>'
    else:
        video = ""
    crumbs = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "لقطة", "item": BASE + "/"},
        {"@type": "ListItem", "position": 2, "name": ar, "item": url}]}
    product_ld = {"@context": "https://schema.org", "@type": "Product", "name": ar, "description": p["d"], "sku": str(n), "url": url, "image": img}
    if p.get("price") and not hidden:
        product_ld["offers"] = {"@type": "Offer", "price": str(p["price"]), "priceCurrency": "SAR", "availability": "https://schema.org/InStock", "url": p.get(k) or url}
    elif hidden:
        product_ld["offers"] = {"@type": "Offer", "priceCurrency": "SAR", "availability": "https://schema.org/OutOfStock", "url": url}
        if p.get("price"):
            product_ld["offers"]["price"] = str(p["price"])
    social = "".join(f'<a href="{u}" target="_blank" rel="noopener">{nm}</a>' for nm, u in SOCIAL)
    imgtag = f'<img src="{src_of(p)}" alt="{E(ar)}" width="400" height="400" decoding="async">' if p.get("img") else ""
    page = f"""<!doctype html>
<html lang="ar" dir="rtl"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<script async src="https://www.googletagmanager.com/gtag/js?id=G-07QQJRYYED"></script><script id="ga">window.dataLayer=window.dataLayer||[];function gtag(){{dataLayer.push(arguments);}}gtag("js",new Date());gtag("config","G-07QQJRYYED");gtag("config","AW-16665474286");</script><script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8761761649494128" crossorigin="anonymous"></script>
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="icon" href="/favicon.ico" sizes="any">
<title>{E(title)}</title>
<meta name="description" content="{E(desc)}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="website"><meta property="og:site_name" content="لقطة"><meta property="og:locale" content="ar_SA">
<meta property="og:title" content="{E(ar)}"><meta property="og:description" content="{E(desc)}">
<meta property="og:url" content="{url}"><meta property="og:image" content="{img}"><meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;700&family=Changa:wght@700;800&display=swap">
<style>{CSS}</style>
<script type="application/ld+json">{json.dumps(crumbs, ensure_ascii=False)}</script>
<script type="application/ld+json">{json.dumps(product_ld, ensure_ascii=False)}</script>
</head><body>
<header><div class="wrap"><a class="logo" href="/"><span class="mark">ل</span><b>لقطة</b></a><div class="navs"><a class="home" href="/">كل المنتجات</a><a id="svc-link" href="/services/">الخدمات الرقمية</a></div></div></header>
<main class="wrap">
<nav class="crumbs"><a href="/">لقطة</a> · {E(p["cat"])} · رقم {n}</nav>
<h1>{E(ar)}</h1>
<div class="en">{E(p.get("en", ""))}</div>
<div class="media">{imgtag}<span class="code">رقم {n}</span></div>
<div class="meta"><span>{E(p["cat"])}</span><span>{E(p["store"])}</span>{rating}</div>
<p>{E(p["d"])}</p>
{price}
{unavailable}
{btn}
{video}
<div class="note">{"" if hidden else ship_note(p, k)}</div>
<p class="note">شفت هالمنتج في فيديو لقطة؟ رقمه {n}. {"هذا المنتج غير متوفر حاليا." if hidden else "الرابط رابط عمولة، نكسب نسبة بسيطة من المتجر لو اشتريت وأنت تدفع نفس السعر. السعر والتوفر يحددها المتجر وتتغير بدون إشعار."}</p>
<h2 data-k="related">منتجات قريبة منه</h2>
<ul class="rel">{rel_html}</ul>
</main>
<footer><div class="wrap"><div class="s">{social}</div><a href="/services/">منتجات وخدمات لقطة الرقمية</a> · <a href="/privacy/">الخصوصية</a> · <a href="/">لقطة laqtaodd.com</a>، أغرب المنتجات وأنفعها في مكان واحد</div></footer>
<script src="/p-lang.js" defer></script>
<script>
const GOOGLE_ADS_STORE_SEND_TO = "";
document.addEventListener("click", function (e) {{
  var a = e.target.closest && e.target.closest("a[data-store-click]");
  if (!a || typeof gtag !== "function") return;
  gtag("event", "store_click", {{
    item_id: a.getAttribute("data-item-id") || "",
    item_name: a.getAttribute("data-item-name") || "",
    store: a.getAttribute("data-store") || "",
    link_url: a.getAttribute("data-link-url") || a.href
  }});
  if (GOOGLE_ADS_STORE_SEND_TO) gtag("event", "conversion", {{ send_to: GOOGLE_ADS_STORE_SEND_TO }});
}});
</script>
</body></html>
"""
    os.makedirs(os.path.join(pdir, str(n)), exist_ok=True)
    open(os.path.join(pdir, str(n), "index.html"), "w", encoding="utf8").write(page)

for p in DEAD:
    n, ar = p["n"], p["ar"]
    url = f"{BASE}/p/{n}/"
    src_of = lambda q: q["img"] if str(q.get("img", "")).startswith("http") else "/" + q["img"]
    img = (p["img"] if str(p.get("img", "")).startswith("http") else BASE + "/" + p["img"]) if p.get("img") else BASE + "/img/laqta-28.jpg"
    rel = [q for q in LIVE if q["cat"] == p["cat"]][:6]
    if len(rel) < 4:
        rel += [q for q in LIVE if q not in rel][: 6 - len(rel)]
    rel_html = "".join(
        f'<li><a href="/p/{q["n"]}/">' + (f'<img src="{src_of(q)}" alt="{E(q["ar"])}" loading="lazy" width="150" height="150">' if q.get("img") else "") + f'{E(q["ar"])}</a></li>'
        for q in rel)
    if p.get("yt"):
        video = f'<section id="video"><h2>شوف المنتج وهو شغال</h2><div class="vid"><iframe src="https://www.youtube-nocookie.com/embed/{p["yt"]}" title="فيديو {E(ar)}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div><p class="note">فيديو من يوتيوب يعرض المنتج، والقناة اللي نشرته مو تابعة للقطة.</p></section>'
    else:
        video = ""
    imgtag = f'<img src="{src_of(p)}" alt="{E(ar)}" width="400" height="400" decoding="async">' if p.get("img") else ""
    social = "".join(f'<a href="{u}" target="_blank" rel="noopener">{nm}</a>' for nm, u in SOCIAL)
    page = f"""<!doctype html>
<html lang="ar" dir="rtl"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,follow">
<script async src="https://www.googletagmanager.com/gtag/js?id=G-07QQJRYYED"></script><script id="ga">window.dataLayer=window.dataLayer||[];function gtag(){{dataLayer.push(arguments);}}gtag("js",new Date());gtag("config","G-07QQJRYYED");gtag("config","AW-16665474286");</script>
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="icon" href="/favicon.ico" sizes="any">
<title>{E(ar)}، هذا المنتج ما عاد متوفر</title>
<meta name="description" content="هذا المنتج ما عاد متوفر. شوف منتجات ثانية في لقطة.">
<link rel="canonical" href="{url}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;700&family=Changa:wght@700;800&display=swap">
<style>{CSS}</style>
</head><body>
<header><div class="wrap"><a class="logo" href="/"><span class="mark">ل</span><b>لقطة</b></a><div class="navs"><a class="home" href="/">كل المنتجات</a><a id="svc-link" href="/services/">الخدمات الرقمية</a></div></div></header>
<main class="wrap">
<nav class="crumbs"><a href="/">لقطة</a> · رقم {n}</nav>
<h1 data-ar="{E(ar)}" data-en="{E(p.get("en", ar))}">{E(ar)}</h1>
<div class="en">{E(p.get("en", ""))}</div>
<div class="media">{imgtag}<span class="code">رقم {n}</span></div>
<p class="note" data-ar="هذا المنتج ما عاد متوفر. شوف منتجات ثانية تحت، أو ارجع للصفحة الرئيسية." data-en="This product is no longer available. See other products below, or go back to the home page."><b>هذا المنتج ما عاد متوفر</b>. شوف منتجات ثانية تحت، أو ارجع للصفحة الرئيسية.</p>
<p><a class="btn" href="/" data-ar="ارجع للصفحة الرئيسية" data-en="Back to the home page">ارجع للصفحة الرئيسية</a></p>
{video}
<h2 data-k="other">منتجات ثانية</h2>
<ul class="rel">{rel_html}</ul>
</main>
<footer><div class="wrap"><div class="s">{social}</div><a href="/services/">منتجات وخدمات لقطة الرقمية</a> · <a href="/privacy/">الخصوصية</a> · <a href="/">لقطة laqtaodd.com</a></div></footer>
<script src="/p-lang.js" defer></script>
</body></html>
"""
    os.makedirs(os.path.join(pdir, str(n)), exist_ok=True)
    open(os.path.join(pdir, str(n), "index.html"), "w", encoding="utf8").write(page)

# 7. خريطة الموقع
urls = [f"  <url><loc>{BASE}/</loc><lastmod>{TODAY}</lastmod><changefreq>daily</changefreq><priority>1.0</priority></url>"]
urls.append(f"  <url><loc>{BASE}/services/</loc><lastmod>{TODAY}</lastmod><changefreq>monthly</changefreq><priority>0.9</priority></url>")
urls.append(f"  <url><loc>{BASE}/logistics/</loc><lastmod>{TODAY}</lastmod><changefreq>monthly</changefreq><priority>0.9</priority></url>")
urls.append(f"  <url><loc>{BASE}/privacy/</loc><lastmod>{TODAY}</lastmod><changefreq>yearly</changefreq><priority>0.3</priority></url>")
urls += [f"  <url><loc>{BASE}/p/{p['n']}/</loc><lastmod>{TODAY}</lastmod><changefreq>weekly</changefreq><priority>0.8</priority></url>" for p in sorted(PAGES, key=lambda x: x["n"])]
open(os.path.join(SITE, "sitemap.xml"), "w", encoding="utf8").write(
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "\n".join(urls) + "\n</urlset>\n")
print("live products:", len(LIVE), "pages written")
