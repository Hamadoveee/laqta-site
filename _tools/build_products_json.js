// Builds the public /products.json from the PRODUCTS list in index.html.
// usage: node _tools/build_products_json.js [site_dir]
// Runs automatically on every push that changes index.html (.github/workflows/products-json.yml).
// Only public fields are written: no account emails, passwords, IDs of dashboards or private notes.
const fs = require('fs');
const path = require('path');

const SITE = process.argv[2] || path.join(__dirname, '..');
const BASE = 'https://laqtaodd.com';
const html = fs.readFileSync(path.join(SITE, 'index.html'), 'utf8');
const s = html.slice(html.indexOf('<script>') + 8);
const end = s.indexOf('/* ============================================================ */');
if (end < 0) throw new Error('products block end marker not found in index.html');
const PRODUCTS = new Function(s.slice(0, end) + ';return PRODUCTS;')();

const abs = u => (!u ? null : /^https?:\/\//.test(u) ? u : BASE + '/' + u.replace(/^\/+/, ''));
const today = new Date(); today.setHours(0, 0, 0, 0);
const live = p => !p.hidden && (!p.ends || new Date(p.ends + 'T23:59:59') >= today);
const isNew = p => {
  if (!p.added) return false;
  const added = new Date(p.added + 'T00:00:00');
  const age = (today - added) / 86400000;
  return age >= 0 && age < 14;
};

const items = PRODUCTS.filter(live).map(p => {
  const images = [p.img, ...(p.imgs || [])].filter(Boolean).map(abs);
  const videos = [];
  if (p.yt) videos.push({ type: 'youtube', url: 'https://www.youtube.com/watch?v=' + p.yt, embed: 'https://www.youtube.com/embed/' + p.yt });
  if (p.mp4) videos.push({ type: 'mp4', url: abs(p.mp4) });
  const affiliate = p.amazon || p.gd || p.rhino || p.kick || p.link || null;
  const o = {
    id: p.n,
    name: { ar: p.ar, en: p.en || null },
    description: { ar: p.d || null, en: p.de || null },
    price: p.price != null ? { amount: p.price, currency: 'SAR' } : null,
    images,
    videos,
    affiliate_url: affiliate,
    product_url: `${BASE}/p/${p.n}/`,
    store: p.store || null,
    category: p.cat || null,
  };
  if (p.rating && p.ratingCount >= 10) o.rating = p.rating;
  if (p.ends) o.offer_ends = p.ends;
  if (isNew(p)) o.is_new = true;
  return o;
});

const target = path.join(SITE, 'products.json');
let updated = new Date().toISOString();
try {
  const prev = JSON.parse(fs.readFileSync(target, 'utf8'));
  if (JSON.stringify(prev.products) === JSON.stringify(items)) updated = prev.updated_at;
} catch (e) {}

const out = {
  site: BASE,
  name: 'Laqta لقطة',
  updated_at: updated,
  count: items.length,
  products: items,
};
fs.writeFileSync(target, JSON.stringify(out, null, 2) + '\n');
console.log('products.json:', items.length, 'products');
