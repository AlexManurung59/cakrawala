const h = document.querySelector("header");
addEventListener("scroll", () => h.classList.toggle("sc", scrollY > 10));

const translations = {
  id: {
    navHome: "Beranda",
    navProduct: "Produk",
    navBrands: "Merek",
    navContact: "Kontak",
    heroText: "Kami menyediakan APD berkualitas tinggi dari merek-merek ternama, dengan perlindungan yang andal, harga kompetitif, dan layanan responsif. Dipercaya oleh berbagai industri, kami berkomitmen membangun kemitraan jangka panjang melalui profesionalisme, kualitas, dan kepuasan pelanggan.",
    productsTitle: "PRODUK",
    productsSubtitle: "Peralatan Pelindung yang Kami Suplai",
    catalog: "KATALOG",
    brandsTitle: "MEREK",
    brandsSubtitle: "Produk berkualitas dari merek terpercaya",
    clientsTitle: "PELANGGAN",
    clientsSubtitle: "Dipercaya oleh pelanggan dari berbagai industri",
    footerGroup: "GRUP",
    footerProduct: "PRODUK",
    footerContact: "KONTAK",
    footerRow1: "Sepatu Safety, Pelindung Tubuh",
    footerRow2: "Helm Safety, Pelindung Jatuh",
    footerRow3: "Kacamata Safety, Pelindung Telinga",
    footerRow4: "Sarung Tangan Safety, Pelindung Pernafasan",
    detailBack: "\u2190 Kembali ke Produk",
    detailNext: "Berikutnya \u2192",
  },
  en: {
    navHome: "Home",
    navProduct: "Product",
    navBrands: "Brands",
    navContact: "Contact",
    heroText: "We provide high-quality PPE from leading brands, combining reliable protection, competitive pricing, and responsive service. Trusted by businesses across industries, we are committed to building long-term partnerships through professionalism, quality, and customer satisfaction.",
    productsTitle: "PRODUCTS",
    productsSubtitle: "Protective Equipment Supplied by Us",
    catalog: "CATALOG",
    brandsTitle: "BRANDS",
    brandsSubtitle: "Quality products from trusted brands",
    clientsTitle: "CLIENTS",
    clientsSubtitle: "Trusted by customers across various industries",
    footerGroup: "GROUP",
    footerProduct: "PRODUCT",
    footerContact: "CONTACT",
    footerRow1: "Safety Shoes, Body Protection",
    footerRow2: "Safety Helmet, Fall Protection",
    footerRow3: "Safety Goggles, Ear Protection",
    footerRow4: "Safety Gloves, Respiratory Protection",
    detailBack: "\u2190 Back to Products",
    detailNext: "Next \u2192",
  },
};

const detailNames = {
  id: {
    body: "Pelindung Tubuh",
    hand: "Pelindung Tangan",
    foot: "Pelindung Kaki",
    fall: "Pelindung Jatuh",
    head: "Pelindung Kepala",
    hearing: "Pelindung Pendengaran",
    eye: "Pelindung Mata",
    resp: "Pelindung Pernafasan",
  },
  en: {
    body: "Body Protection",
    hand: "Hand Protection",
    foot: "Foot Protection",
    fall: "Fall Protection",
    head: "Head Protection",
    hearing: "Hearing Protection",
    eye: "Eye Protection",
    resp: "Respiratory Protection",
  },
};

function setLanguage(language) {
  const lang = language === "en" ? "en" : "id";
  document.documentElement.lang = lang;
  localStorage.setItem("siteLanguage", lang);

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[lang][key]) element.textContent = translations[lang][key];
  });

  document.querySelectorAll(".flag-button").forEach((button) => {
    const active = button.dataset.lang === lang;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  const titleElement = document.querySelector("#t");
  if (titleElement) {
    const item = new URLSearchParams(location.search).get("item");
    const key = detailNames[lang][item] ? item : "body";
    titleElement.textContent =
      detailNames[lang][key] +
      (lang === "id" ? " - Spesifikasi" : " Specification");
    document.title =
      detailNames[lang][key] + " | Cakrawala Indonesia";
  }

  const subtitle = document.querySelector(".dt .sub");
  if (subtitle) subtitle.textContent = translations[lang].detailSubtitle;
  document.querySelectorAll(".nv a").forEach((link, index) => {
    if (index === 0) link.textContent = translations[lang].detailBack;
    if (index === 1) link.textContent = translations[lang].detailNext;
  });

  document.querySelectorAll(".tabs a").forEach((link) => {
    const name = detailNames[lang][link.dataset.k];
    if (name) link.textContent = name.replace(" Protection", "").replace("Pelindung ", "");
  });

  document.querySelectorAll(".card.pc").forEach((card) => {
    const item = new URL(card.href).searchParams.get("item");
    if (item && detailNames[lang][item]) {
      card.title = detailNames[lang][item];
      card.querySelector("img")?.setAttribute("alt", detailNames[lang][item]);
    }
  });

  const detailImage = document.querySelector("#i");
  if (detailImage) {
    const item = new URLSearchParams(location.search).get("item");
    const key = detailNames[lang][item] ? item : "body";
    detailImage.alt = detailNames[lang][key];
  }
}

document.querySelectorAll(".flag-button").forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.lang));
});

setLanguage(localStorage.getItem("siteLanguage") || "id");
const sectionLinks = [...document.querySelectorAll('nav a[href^="#"]')];
const sectionTargets = sectionLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);
const sectionObserver = new IntersectionObserver(
  (entries) => {
    const current = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (current) {
      sectionLinks.forEach((link) =>
        link.classList.toggle("on", link.hash === `#${current.target.id}`),
      );
    }
  },
  { rootMargin: "-25% 0px -55% 0px", threshold: 0 },
);
sectionTargets.forEach((section) => sectionObserver.observe(section));
const io = new IntersectionObserver(
  (e) => e.forEach((x) => x.isIntersecting && x.target.classList.add("in")),
  { threshold: 0.15 },
);
document.querySelectorAll(".rv").forEach((el) => io.observe(el));
document.querySelectorAll(".card").forEach(
  (c) =>
    c.addEventListener("mousemove", (e) => {
      const r = c.getBoundingClientRect();
      c.style.transform = `translateY(-10px) scale(1.04) rotateY(${((e.clientX - r.left) / r.width - 0.5) * 10}deg)`;
    }),
  document
    .querySelectorAll(".card")
    .forEach((c) =>
      c.addEventListener("mouseleave", () => (c.style.transform = "")),
    ),
);
