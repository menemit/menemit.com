(function () {
  const PHOTOS = [
    ["IMG_5941", "night"], ["dragonfly", "nature"], ["IMG_5062", "nature"], ["IMG_4857", "night"], ["IMG_5572", "nature"],
    ["IMG_6055", "light"], ["IMG_5314", "night"], ["IMG_5117", "nature"], ["IMG_5827", "light"],
    ["IMG_5269", "nature"], ["IMG_5875", "night"], ["IMG_5568", "nature"], ["IMG_5687", "nature"]
  ];
  const AMARA = {
    el: { img: "img/amara-gr.jpg", label: "Ελληνικά", title: "Ποιος σκότωσε το πανηγύρι;", pages: 350, isbn: "—", apple: "https://books.apple.com/book/id6841710032", kobo: "https://www.kobo.com/de/en/ebook/Vz2rB2IuDTKDIWAzDnjwOw" },
    en: { img: "img/amara-en.jpg", label: "English", title: "Who Killed the Festival?", pages: 338, isbn: "979-8-14631-425-9", asin: "B0HQGD93S8" },
    de: { img: "img/amara-de.jpg", label: "Deutsch", title: "Wer hat das Fest auf dem Gewissen?", pages: 364, isbn: "979-8-14651-099-6", asin: "B0HQNLBHKX" },
    es: { img: "img/amara-es.jpg", label: "Español", title: "¿Quién mató la fiesta?", pages: 343, isbn: "979-8-14881-140-4", asin: "B0HTWKGDD1" }
  };
  const CALM = {
    el: { img: "img/calm-gr.jpg", label: "Ελληνικά", title: "Ήρεμος υπό Πίεση", pages: 70, isbn: "—", apple: "https://books.apple.com/book/id6843169562" },
    en: { img: "img/calm-en.jpg", label: "English", title: "Calm Under Pressure", pages: 78, isbn: "—", asin: "B0HQYCW56Q" },
    de: { img: "img/calm-de.jpg", label: "Deutsch", title: "Ruhe unter Druck", pages: 72, isbn: "—", asin: "B0HQFWLBZM" },
    es: { img: "img/calm-es.jpg", label: "Español", title: "Calma bajo presión", pages: 68, isbn: "—", asin: "B0HQFGXNKZ" }
  };
  const BOOKS = { amara: AMARA, calm: CALM };
  const STORE = { en: "amazon.com", de: "amazon.de", es: "amazon.es", el: "amazon.de" };
  const SPEC = {
    el: ["Έκδοση", "Σελίδες", "Μορφή"], en: ["Edition", "Pages", "Format"],
    de: ["Ausgabe", "Seiten", "Format"], es: ["Edición", "Páginas", "Formato"]
  };
  let lang = "el";
  const BASE = document.documentElement.dataset.base || "";
  lang = document.documentElement.lang || "el";

  const t = (k) => (I18N[lang] && I18N[lang][k]) || I18N.el[k] || "";

  function applyLang(l) {
    lang = I18N[l] ? l : "el";
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
    document.querySelectorAll("[data-i18n-html]").forEach(el => el.innerHTML = t(el.dataset.i18nHtml));
    document.querySelectorAll("[data-i18n-ph]").forEach(el => el.placeholder = t(el.dataset.i18nPh));
    document.querySelectorAll("[data-i18n-href]").forEach(el => el.href = t(el.dataset.i18nHref));
    document.querySelectorAll("[data-i18n-src]").forEach(el => el.src = BASE + t(el.dataset.i18nSrc));
    document.querySelectorAll("[data-i18n-aria]").forEach(el => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
    Object.keys(BOOKS).forEach(b => setEdition(b, lang));
  }

  function setEdition(b, e) {
    const data = BOOKS[b], book = document.querySelector(`[data-book="${b}"]`);
    if (!data || !book) return;
    const d = data[e] || data.el;
    const img = book.querySelector(".cover");
    img.src = BASE + d.img; img.alt = d.title;
    const au = book.querySelector(".author"); if (au) au.textContent = (e === "el" ? "Μενέλαος Μητσάκης" : "Menelaos Mitsakis") + " · menemit";
    book.querySelector(".editions").innerHTML = Object.entries(data).map(([k, v]) =>
      `<button type="button" aria-pressed="${k === e}" data-ed="${k}">${v.label}</button>`).join("");
    const s = SPEC[lang];
    book.querySelector(".specs").innerHTML =
      `<div><dt>${s[0]}</dt><dd>${d.label}</dd></div><div><dt>${s[1]}</dt><dd>${d.pages}</dd></div>` +
      `<div><dt>${s[2]}</dt><dd>Paperback 6×9″ · eBook</dd></div>` +
      (d.isbn !== "—" ? `<div><dt>ISBN</dt><dd>${d.isbn}</dd></div>` : "");
    const store = STORE[e] || "amazon.de";
    const links = [d.asin && `<a class="btn primary" target="_blank" rel="noopener" href="https://www.${store}/dp/${d.asin}">${store.replace(/^a/, "A")}</a>`,
      d.asin && store !== "amazon.de" && `<a class="btn alt" target="_blank" rel="noopener" href="https://www.amazon.de/dp/${d.asin}">Amazon.de</a>`,
      d.apple && `<a class="btn ${d.asin ? "alt" : "primary"}" target="_blank" rel="noopener" href="${d.apple}">${t("book.buy.apple")}</a>`,
      d.kobo && `<a class="btn alt" target="_blank" rel="noopener" href="${d.kobo}">Kobo</a>`].filter(Boolean);
    book.querySelector(".buy").innerHTML = links.length ? links.join("") : `<span class="btn disabled">${t("book.soon")}</span>`;
  }

  document.addEventListener("click", (ev) => {
    const eb = ev.target.closest("[data-ed]"); if (eb) setEdition(eb.closest("[data-book]").dataset.book, eb.dataset.ed);
  });

  // Gallery
  const grid = document.getElementById("grid");
  grid.innerHTML = PHOTOS.map(([n, c], i) =>
    `<button class="tile ${n === "IMG_5314" ? "tall" : ""}" data-cat="${c}" data-i="${i}"><img decoding="async" width="${n === "IMG_5314" ? 700 : 700}" height="${n === "IMG_5314" ? 1050 : 466}" src="${BASE}img/ph/${n}-s.webp" loading="lazy" alt="${t("ph." + n) || t("photo.kicker") + " · " + t("photo." + c)}"></button>`).join("");
  document.querySelectorAll(".filters button").forEach(b => b.addEventListener("click", () => {
    document.querySelectorAll(".filters button").forEach(x => x.classList.toggle("on", x === b));
    grid.querySelectorAll(".tile").forEach(tile => tile.hidden = !(b.dataset.f === "all" || tile.dataset.cat === b.dataset.f));
  }));

  const box = document.getElementById("lb"), bimg = box.querySelector("img");
  let cur = 0, opener = null;
  const visible = () => [...grid.querySelectorAll(".tile:not([hidden])")].map(x => +x.dataset.i);
  const show = (i) => { cur = i; bimg.src = `${BASE}img/ph/${PHOTOS[i][0]}.webp`; bimg.alt = t("ph." + PHOTOS[i][0]); if (box.hidden) opener = document.activeElement; box.hidden = false; document.body.style.overflow = "hidden"; box.querySelector(".lb-close").focus(); };
  const close = () => { box.hidden = true; document.body.style.overflow = ""; if (opener && opener.focus) opener.focus(); };
  const step = (d) => { const v = visible(); show(v[(v.indexOf(cur) + d + v.length) % v.length]); };
  grid.addEventListener("click", e => { const tl = e.target.closest(".tile"); if (tl) show(+tl.dataset.i); });
  box.querySelector(".lb-close").onclick = close;
  box.querySelector(".lb-prev").onclick = () => step(-1);
  box.querySelector(".lb-next").onclick = () => step(1);
  box.addEventListener("click", e => { if (e.target === box) close(); });
  document.addEventListener("keydown", e => {
    if (box.hidden) return;
    if (e.key === "Tab") { const f = [...box.querySelectorAll("button")]; const i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } }
    if (e.key === "Escape") close(); if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1);
  });

  // Topbar state
  const bar = document.querySelector(".topbar");
  const onScroll = () => bar.classList.toggle("solid", scrollY > 40);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  const pageLang = document.documentElement.lang || "el";
  // First visit to the Greek home page: send visitors to their browser language (not search bots)
  if (pageLang === "el" && !/bot|crawl|spider|slurp|google|bing|facebook|preview/i.test(navigator.userAgent)) {
    const internal = document.referrer && new URL(document.referrer).host === location.host;
    const stay = internal || /[?&]lang=el\b/.test(location.search);
    const go = stay ? "el" : (navigator.language || "el").slice(0, 2);
    if (go !== "el" && ["en", "de", "es"].includes(go) && !location.hash) { location.replace(go + "/index.html"); return; }
  }
  applyLang(pageLang);
})();
