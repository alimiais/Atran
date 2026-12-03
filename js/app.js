const modules = [
  { id: "dashboard", ar: "لوحة التحكم", en: "Dashboard" },
  { id: "general", ar: "التقييم السريري العام", en: "General Clinical Assessment" },
  { id: "msk", ar: "التقييم العضلي الهيكلي", en: "Musculoskeletal Assessment (MSK)" },
  { id: "anatomy", ar: "مكتبة تشريح المفاصل", en: "Joint Anatomy Library" },
  { id: "tests", ar: "مكتبة الاختبارات السريرية", en: "Clinical Tests Library" },
  { id: "ddx", ar: "التشخيص التفريقي", en: "Differential Diagnosis" },
  { id: "neuro", ar: "التقييم العصبي", en: "Neurological Assessment" },
  { id: "stroke", ar: "تقييم السكتة الدماغية والتأهيل", en: "Stroke Assessment and Rehabilitation" },
  { id: "redflags", ar: "علامات الخطر والإحالة", en: "Red Flags and Referral" },
  { id: "outcomes", ar: "مقاييس النتائج", en: "Outcome Measures" },
  { id: "docs", ar: "التوثيق السريري", en: "Clinical Documentation" },
  { id: "videos", ar: "مكتبة الفيديوهات التعليمية", en: "Educational Video Library" },
  { id: "search", ar: "البحث والمفضلة", en: "Search and Favorites" }
];

const i18n = {
  ar: {
    brand: "عطران",
    tagline: "منصة التقييم السريري للعلاج الطبيعي",
    welcome: "مرحباً بك في عطران",
    lead: "هيكل أساسي للمنصة. الوحدات جاهزة للتعبئة لاحقاً.",
    placeholder: "المحتوى سيُضاف لاحقاً",
    coming: "قسم فارغ — جاهز للتعبئة",
    disclaimer: "هذه المنصة مرجع تعليمي للأخصائيين، وليست تشخيصاً آلياً.",
    langBtn: "EN",
    enter: "دخول",
    splashKicker: "منصة التقييم السريري",
    splashAlt: "الجهاز العضلي والهيكلي للإنسان"
  },
  en: {
    brand: "Atran",
    tagline: "Physiotherapy Clinical Assessment Platform",
    welcome: "Welcome to Atran",
    lead: "This is the platform skeleton. Modules are placeholders for later content.",
    placeholder: "Content will be added later",
    coming: "Empty section — ready to fill",
    disclaimer: "This platform is an educational reference for clinicians, not an automated diagnosis.",
    langBtn: "عربي",
    enter: "Enter",
    splashKicker: "Clinical Assessment Platform",
    splashAlt: "Human muscular and skeletal system"
  }
};

const state = {
  lang: localStorage.getItem("atran-lang") || "ar"
};

function t(key) { return i18n[state.lang][key]; }
function nameOf(mod) { return mod[state.lang]; }

function applyLang() {
  const html = document.documentElement;
  html.lang = state.lang;
  html.dir = state.lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.getElementById("langBtn").textContent = t("langBtn");
  const splashLang = document.getElementById("splashLangBtn");
  if (splashLang) splashLang.textContent = t("langBtn");
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    el.setAttribute("alt", t(el.dataset.i18nAlt));
  });
  document.title = state.lang === "ar" ? "عطران | Atran" : "Atran | عطران";
}

function route() {
  const id = (location.hash.replace(/^#\/?/, "") || "dashboard");
  return modules.some((m) => m.id === id) ? id : "dashboard";
}

function renderNav(active) {
  document.getElementById("nav").innerHTML = modules.map((m) =>
    `<a href="#/${m.id}" class="${m.id === active ? "active" : ""}">${nameOf(m)}</a>`
  ).join("");
}

function renderPage(id) {
  const main = document.getElementById("main");
  if (id === "dashboard") {
    main.innerHTML = `
      <h1>${t("welcome")}</h1>
      <p class="lead">${t("lead")}</p>
      <div class="grid">
        ${modules.filter((m) => m.id !== "dashboard").map((m) => `
          <a class="card" href="#/${m.id}">
            <h2>${nameOf(m)}</h2>
            <p>${t("placeholder")}</p>
          </a>
        `).join("")}
      </div>`;
    return;
  }
  const mod = modules.find((m) => m.id === id);
  main.innerHTML = `
    <span class="badge">${t("placeholder")}</span>
    <h1>${nameOf(mod)}</h1>
    <p class="lead">${t("lead")}</p>
    <div class="sections">
      <div class="card">
        <h3>1</h3>
        <div class="placeholder">${t("coming")}</div>
      </div>
      <div class="card">
        <h3>2</h3>
        <div class="placeholder">${t("coming")}</div>
      </div>
    </div>`;
}

function closeMenu() {
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("overlay").classList.remove("show");
}

function render() {
  const id = route();
  applyLang();
  renderNav(id);
  renderPage(id);
  closeMenu();
}

document.getElementById("langBtn").addEventListener("click", () => {
  state.lang = state.lang === "ar" ? "en" : "ar";
  localStorage.setItem("atran-lang", state.lang);
  render();
});
document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
  document.getElementById("overlay").classList.toggle("show");
});
document.getElementById("overlay").addEventListener("click", closeMenu);
window.addEventListener("hashchange", render);
render();


/* Splash entry page — does not change hash routing */
(function initSplash() {
  const splash = document.getElementById("splash");
  if (!splash) return;

  const entered = (() => {
    try { return sessionStorage.getItem("atran-entered") === "1"; }
    catch (e) { return false; }
  })();

  if (entered || document.documentElement.classList.contains("splash-done")) {
    splash.hidden = true;
    return;
  }

  document.body.classList.add("splash-open");
  const enterBtn = document.getElementById("splashEnter");
  if (enterBtn) enterBtn.focus();

  let timer = setTimeout(leaveSplash, 5000);

  function leaveSplash() {
    if (!document.body.classList.contains("splash-open")) return;
    clearTimeout(timer);
    splash.classList.add("is-leaving");
    document.body.classList.remove("splash-open");
    document.documentElement.classList.add("splash-done");
    try { sessionStorage.setItem("atran-entered", "1"); } catch (e) {}
    setTimeout(() => { splash.hidden = true; }, 550);
  }

  document.getElementById("splashEnter").addEventListener("click", leaveSplash);
  document.getElementById("splashLangBtn").addEventListener("click", () => {
    document.getElementById("langBtn").click();
  });
  document.addEventListener("keydown", (ev) => {
    if (!document.body.classList.contains("splash-open")) return;
    if (ev.key === "Enter" || ev.key === "Escape") leaveSplash();
  });
})();
