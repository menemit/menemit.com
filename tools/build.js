// Builds the static, indexable language pages: / (el), /en/, /de/, /es/
// Run: node tools/build.js   (from the repo root)
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..");
const SITE = "https://www.menemit.com/";
global.window = {};
eval(fs.readFileSync(path.join(ROOT, "i18n.js"), "utf8"));
const I18N = window.I18N;
const LANGS = ["el", "en", "de", "es"];
const DIR = { el: "", en: "en/", de: "de/", es: "es/" };
const LOCALE = { el: "el_GR", en: "en_US", de: "de_DE", es: "es_ES" };
const AUTHOR = { el: "Μενέλαος Μητσάκης", en: "Menelaos Mitsakis", de: "Menelaos Mitsakis", es: "Menelaos Mitsakis" };
const BYLINE = l => `${AUTHOR[l]} · menemit`;

const DESC = {
  el: "Βιβλία και φωτογραφία του Μενέλαου Μητσάκη (menemit): το cozy μυστήριο «Ποιος σκότωσε το πανηγύρι;» και ο οδηγός «Ήρεμος υπό Πίεση», σε 4 γλώσσες.",
  en: "Books and photography by Menelaos Mitsakis (menemit): the cozy mystery “Who Killed the Festival?” and the guide “Calm Under Pressure”, in four languages.",
  de: "Bücher und Fotografie von Menelaos Mitsakis (menemit): der Cozy-Krimi „Wer hat das Fest auf dem Gewissen?“ und der Ratgeber „Ruhe unter Druck“.",
  es: "Libros y fotografía de Menelaos Mitsakis (menemit): el misterio acogedor «¿Quién mató la fiesta?» y la guía «Calma bajo presión», en cuatro idiomas."
};
const TITLE = {
  el: "menemit · Μενέλαος Μητσάκης · Βιβλία & φωτογραφία",
  en: "menemit · Menelaos Mitsakis · Books & photography",
  de: "menemit · Menelaos Mitsakis · Bücher & Fotografie",
  es: "menemit · Menelaos Mitsakis · Libros y fotografía"
};

const BOOKS = [
  {
    id: "amara", genre: "Cozy mystery", series: { el: "Τα μυστήρια της Αμάρας", en: "The Amara Mysteries", de: "Die Amara-Krimis", es: "Los misterios de Amara" },
    ed: {
      el: { title: "Ποιος σκότωσε το πανηγύρι;", img: "img/amara-gr.jpg", pages: 350, ebook: "https://books.apple.com/book/id6841710032", kobo: "https://www.kobo.com/de/en/ebook/Vz2rB2IuDTKDIWAzDnjwOw" },
      en: { title: "Who Killed the Festival?", img: "img/amara-en.jpg", pages: 338, isbn: "9798146314259", ebook: "https://www.amazon.com/dp/B0HQGD93S8", paper: "https://www.amazon.com/dp/B0HT2XYG86" },
      de: { title: "Wer hat das Fest auf dem Gewissen?", img: "img/amara-de.jpg", pages: 364, isbn: "9798146510996", ebook: "https://www.amazon.de/dp/B0HQNLBHKX", paper: "https://www.amazon.de/dp/B0HT4SMBDT" },
      es: { title: "¿Quién mató la fiesta?", img: "img/amara-es.jpg", pages: 343, isbn: "9798148811404", ebook: "https://www.amazon.es/dp/B0HTWKGDD1", paper: "https://www.amazon.es/dp/B0HTWMR5R7" }
    }
  },
  {
    id: "calm", genre: "Self-help",
    ed: {
      el: { title: "Ήρεμος υπό Πίεση", img: "img/calm-gr.jpg", pages: 70, ebook: "https://books.apple.com/book/id6843169562" },
      en: { title: "Calm Under Pressure", img: "img/calm-en.jpg", pages: 78, ebook: "https://www.amazon.com/dp/B0HQYCW56Q", paper: "https://www.amazon.com/dp/B0HQYP7WQX" },
      de: { title: "Ruhe unter Druck", img: "img/calm-de.jpg", pages: 72, ebook: "https://www.amazon.de/dp/B0HQFWLBZM", paper: "https://www.amazon.de/dp/B0HQF9TQFG" },
      es: { title: "Calma bajo presión", img: "img/calm-es.jpg", pages: 68, ebook: "https://www.amazon.es/dp/B0HQFGXNKZ", paper: "https://www.amazon.es/dp/B0HQF5V91Y" }
    }
  }
];

function jsonld(lang) {
  const author = { "@id": SITE + "#author" };
  const graph = [
    { "@type": "WebSite", "@id": SITE + "#site", url: SITE, name: "menemit", alternateName: I18N.el["meta.title"], inLanguage: LANGS },
    { "@type": "Person", "@id": SITE + "#author", name: "Menelaos Mitsakis", alternateName: ["menemit", "Μενέλαος Μητσάκης"], url: SITE,
      email: "mailto:menemit@gmail.com", jobTitle: "Author & photographer",
      sameAs: ["https://www.instagram.com/menemit.co/", "https://www.pinterest.com/menemit/", "https://www.tiktok.com/@menemit", "https://www.amazon.com/author/menemit", "https://www.etsy.com/shop/Menemit", "https://www.amazon.de/-/en/Menelaos-Mitsakis/e/B0HR27TZ4B"] }
  ];
  for (const b of BOOKS) {
    const main = b.ed[lang] || b.ed.el;
    const work = {
      "@type": "Book", "@id": SITE + "#" + b.id, name: main.title,
      alternateName: LANGS.filter(l => l !== lang).map(l => b.ed[l].title),
      author, genre: b.genre, image: SITE + main.img, url: SITE + DIR[lang] + "#books",
      workExample: []
    };
    if (b.series) work.isPartOf = { "@type": "BookSeries", name: b.series[lang] || b.series.en };
    for (const l of LANGS) {
      const e = b.ed[l];
      if (e.ebook) work.workExample.push(Object.assign({ "@type": "Book", name: e.title, inLanguage: l, bookFormat: "https://schema.org/EBook", url: e.ebook, author }, e.kobo ? { sameAs: [e.kobo] } : {}));
      if (e.isbn || e.paper) work.workExample.push(Object.assign({ "@type": "Book", name: e.title, inLanguage: l, bookFormat: "https://schema.org/Paperback", numberOfPages: e.pages, author }, e.isbn ? { isbn: e.isbn } : {}, e.paper ? { url: e.paper } : {}));
    }
    graph.push(work);
  }
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
}

const esc = s => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const tpl = fs.readFileSync(path.join(__dirname, "template.html"), "utf8");

for (const lang of LANGS) {
  const T = I18N[lang], up = DIR[lang] ? "../" : "";
  const url = SITE + DIR[lang];
  const t = k => T[k] || I18N.el[k] || "";
  const alts = LANGS.map(l => `<link rel="alternate" hreflang="${l}" href="${SITE + DIR[l]}">`).join("\n") +
    `\n<link rel="alternate" hreflang="x-default" href="${SITE}">`;
  const head = `<title>${esc(TITLE[lang])}</title>
<meta name="description" content="${esc(DESC[lang])}">
<meta name="author" content="${AUTHOR[lang]} (menemit)">
<meta name="p:domain_verify" content="49e361770f804b7d311d5cc8a9b6c9ab">
<link rel="canonical" href="${url}">
${alts}
<meta property="og:type" content="website">
<meta property="og:site_name" content="menemit">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(TITLE[lang])}">
<meta property="og:description" content="${esc(DESC[lang])}">
<meta property="og:image" content="${SITE}img/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="menemit · ${esc(BOOKS.map(b => b.ed[lang].title).join(" · "))}">
<meta property="og:locale" content="${LOCALE[lang]}">
${LANGS.filter(l => l !== lang).map(l => `<meta property="og:locale:alternate" content="${LOCALE[l]}">`).join("\n")}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(TITLE[lang])}">
<meta name="twitter:description" content="${esc(DESC[lang])}">
<meta name="twitter:image" content="${SITE}img/og.jpg">
<script type="application/ld+json">${jsonld(lang)}</script>`;

  let html = tpl.replace(/<title>[\s\S]*?<\/script>/, head);
  html = html.replace(/<html lang="[^"]*">/, `<html lang="${lang}"${up ? ' data-base="../"' : ""}>`);
  // Pre-render translated text so search engines see it without JavaScript
  html = html.replace(/(<(\w+)\b[^>]*\bdata-i18n="([^"]+)"[^>]*>)([\s\S]*?)(<\/\2>)/g,
    (m, open, tag, key, inner, close) => open + esc(t(key)).replace(/&quot;/g, '"') + close);
  html = html.replace(/(<(\w+)\b[^>]*\bdata-i18n-html="([^"]+)"[^>]*>)([\s\S]*?)(<\/\2>)/g,
    (m, open, tag, key, inner, close) => open + t(key) + close);
  html = html.replace(/(<a\b[^>]*?)\bhref="[^"]*"([^>]*\bdata-i18n-href="([^"]+)")/g, (m, a, b, key) => `${a}href="${t(key)}"${b}`);
  html = html.replace(/(<img\b[^>]*?)\bsrc="[^"]*"([^>]*\bdata-i18n-src="([^"]+)")/g, (m, a, b, key) => `${a}src="${up}${t(key)}"${b}`);
  html = html.replace(/(<(\w+)\b[^>]*\bdata-i18n-aria="([^"]+)")/g, (m, a, tag, key) => `${a} aria-label="${esc(t(key))}"`);
  // Book covers, alt text and author name for this language
  for (const b of BOOKS) {
    const e = b.ed[lang];
    const re = new RegExp(`(<article[^>]*data-book="${b.id}"[\\s\\S]*?<img class="cover" src=")[^"]*(" alt=")[^"]*(")`);
    html = html.replace(re, `$1${e.img}$2${esc(e.title)} – ${AUTHOR[lang]}$3`);
  }
  html = html.replace(/<span class="author">[^<]*<\/span>/g, `<span class="author">${BYLINE(lang)}</span>`);
  // Language links
  for (const l of LANGS) {
    const href = up + DIR[l] || "./";
    html = html.replace(`{{HREF_${l}}}`, (href === "./" ? "" : href) + "index.html" + (l === "el" ? "?lang=el" : ""));
  }
  html = html.replace(`data-lang="${lang}" hreflang="${lang}"`, `data-lang="${lang}" hreflang="${lang}" aria-current="page"`);
  // Relative asset paths for sub-folders
  if (up) html = html.replace(/(\s(?:src|href)=")(?!https?:|#|mailto:|data:|\/|\.\.\/)([^"]+)"/g, `$1${up}$2"`);
  const out = path.join(ROOT, DIR[lang], "index.html");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  console.log("wrote", path.relative(ROOT, out));
}

// Sitemap with language alternates
const today = new Date().toISOString().slice(0, 10);
const alt = LANGS.map(l => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE + DIR[l]}"/>`).join("\n") +
  `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}"/>`;
const sm = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${LANGS.map(l => `  <url>\n    <loc>${SITE + DIR[l]}</loc>\n    <lastmod>${today}</lastmod>\n${alt}\n  </url>`).join("\n")}
  <url><loc>${SITE}impressum.html</loc><lastmod>${today}</lastmod></url>
</urlset>
`;
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sm);
console.log("wrote sitemap.xml");
