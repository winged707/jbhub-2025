/* =========================================================
JB HUB 2026 — SCRIPT.JS (FULL VERSION)
Models 2G..11 | 11 Tools + Guides | Modal Flow
Progress + Comments (localStorage) | AI Recommendations
PDF Export | Favorites + Ratings | Calculator + Compare
Global Search + Tweak Filter | TG Popup + Float Button
========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  "use strict";
  try {
    // 👇 ВЕСЬ ТВОЙ КОД (helpers, modal, calculator, search и т.д.)
    
  } catch (e) {
    console.error("🔓 JB Hub JS Error:", e);
    // Аварийное скрытие прелоадера
    const p = document.querySelector(".preloader");
    if (p) { p.classList.add("hidden"); setTimeout(() => p.remove(), 400); }
  }
});
  /* ---------------- HELPERS ---------------- */
  const qs = (sel, root = document) => root?.querySelector(sel);
  const qsa = (sel, root = document) => Array.from(root?.querySelectorAll(sel) || []);
  const storage = {
    get(key, fallback) {
      try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
      catch { return fallback; }
    },
    set(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch {} }
  };
  const slug = (s) => String(s || "").trim().toLowerCase().replace(/\s+/g, "-").replace(/[^\w-а-яё]/gi, "");

  /* ---------------- TOAST ---------------- */
  function ensureToast() {
    let t = qs(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t); }
    return t;
  }
  function showToast(msg) {
    const toast = ensureToast();
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2400);
  }

/* ---------------- PRELOADER (FIXED) ---------------- */
const preloader = document.querySelector(".preloader");
function hidePreloader() {
  if (preloader && !preloader.classList.contains("hidden")) {
    preloader.classList.add("hidden");
    setTimeout(() => preloader.remove(), 600);
  }
}
// Скрываем при полной загрузке ИЛИ через 2.5 сек (фолбэк)
window.addEventListener("load", hidePreloader);
setTimeout(hidePreloader, 2500);
  /* ---------------- SCROLL PROGRESS ---------------- */
  let scrollProgress = qs(".scroll-progress");
  if (!scrollProgress) {
    scrollProgress = document.createElement("div");
    scrollProgress.className = "scroll-progress";
    document.body.appendChild(scrollProgress);
  }
  window.addEventListener("scroll", () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const pct = total > 0 ? (window.scrollY / total) * 100 : 0;
    scrollProgress.style.width = pct + "%";
  });

  /* ---------------- SCROLL TOP ---------------- */
  let scrollTopBtn = qs(".scroll-top");
  if (!scrollTopBtn) {
    scrollTopBtn = document.createElement("button");
    scrollTopBtn.className = "scroll-top";
    scrollTopBtn.type = "button";
    scrollTopBtn.textContent = "↑";
    document.body.appendChild(scrollTopBtn);
  }
  const toggleScrollTop = () => scrollTopBtn.classList.toggle("show", window.scrollY > 400);
  toggleScrollTop();
  window.addEventListener("scroll", toggleScrollTop);
  scrollTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* ---------------- INJECT MISSING STYLES ---------------- */
  (function injectStyles() {
    const css = `.js-hidden{display:none!important} .chip{display:inline-flex;gap:6px;align-items:center;padding:6px 10px;border-radius:10px;border:1px solid var(--border);background:var(--glass);color:var(--text-soft);font-size:12px} .chip b{color:var(--text)} .row{display:flex;gap:14px;flex-wrap:wrap;align-items:center} .space-between{display:flex;align-items:center;justify-content:space-between;gap:12px} .mini-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px} .fav-btn{cursor:pointer;display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:12px;border:1px solid var(--border);background:var(--glass);color:var(--text-soft);transition:var(--transition)} .fav-btn:hover{background:rgba(255,255,255,0.08);color:var(--text)} .fav-btn.active{border-color:rgba(255,55,95,0.35);color:#ff375f} .rating-stars{display:inline-flex;gap:4px;align-items:center} .rating-star{cursor:pointer;font-size:16px;line-height:1;color:rgba(255,255,255,0.25);transition:var(--transition)} .rating-star.active{color:#ffd60a} .rating-meta{font-size:12px;color:var(--text-muted)} .ai-box{margin-top:18px;padding:14px 16px;border-radius:16px;background:rgba(168,85,247,0.10);border:1px solid rgba(168,85,247,0.25);color:#bf5af2;font-size:14px;line-height:1.5} .guide-block{margin-top:18px;padding:16px;border-radius:16px;background:rgba(255,255,255,0.03);border:1px solid var(--border)} .guide-block h4{margin-bottom:10px} .guide-kv{display:grid;grid-template-columns:1fr 1fr;gap:10px} .guide-kv div{padding:10px 12px;border-radius:14px;border:1px solid var(--border);background:var(--glass);font-size:13px;color:var(--text-soft)} .guide-kv strong{color:var(--text)} .search-dropdown{position:absolute;top:110%;left:0;width:100%;background:var(--surface);border:1px solid var(--border);border-radius:16px;box-shadow:0 20px 60px rgba(0,0,0,0.6);overflow:hidden;z-index:2000} .search-item{padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.06);cursor:pointer;transition:var(--transition);display:flex;gap:10px;align-items:center;justify-content:space-between} .search-item:last-child{border-bottom:none} .search-item:hover{background:rgba(79,140,255,0.12)} .search-type{font-size:11px;color:var(--text-muted)} .compare-table{display:grid;grid-template-columns:1fr 1fr;gap:18px} .compare-col{padding:18px;border-radius:18px;border:1px solid var(--border);background:var(--glass)} .compare-col h3{margin-bottom:10px} .compare-line{display:flex;justify-content:space-between;gap:10px;padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.06);font-size:13px;color:var(--text-soft)} .compare-line span:first-child{color:var(--text-muted)} @media(max-width:700px){.guide-kv{grid-template-columns:1fr}.compare-table{grid-template-columns:1fr}}`;
    const style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);
  })();

  /* ---------------- DATA: MODELS ---------------- */
  const MODELS = [
    { name: "iPhone 2G", chip: "ARM 1176", maxIOS: "3.1.3", gen: "old" },
    { name: "iPhone 3G", chip: "ARM 1176", maxIOS: "4.2.1", gen: "old" },
    { name: "iPhone 3GS", chip: "Cortex-A8", maxIOS: "6.1.6", gen: "old" },
    { name: "iPhone 4", chip: "A4", maxIOS: "7.1.2", gen: "old" },
    { name: "iPhone 4s", chip: "A5", maxIOS: "9.3.6", gen: "classic" },
    { name: "iPhone 5", chip: "A6", maxIOS: "10.3.4", gen: "classic" },
    { name: "iPhone 5c", chip: "A6", maxIOS: "10.3.3", gen: "classic" },
    { name: "iPhone 5s", chip: "A7", maxIOS: "12.5.7", gen: "classic" },
    { name: "iPhone 6", chip: "A8", maxIOS: "12.5.7", gen: "modern" },
    { name: "iPhone 6 Plus", chip: "A8", maxIOS: "12.5.7", gen: "modern" },
    { name: "iPhone 6s", chip: "A9", maxIOS: "15.8.3", gen: "modern" },
    { name: "iPhone 6s Plus", chip: "A9", maxIOS: "15.8.3", gen: "modern" },
    { name: "iPhone SE 1gen", chip: "A9", maxIOS: "15.8.3", gen: "modern" },
    { name: "iPhone 7", chip: "A10", maxIOS: "15.8.3", gen: "modern" },
    { name: "iPhone 7 Plus", chip: "A10", maxIOS: "15.8.3", gen: "modern" },
    { name: "iPhone 8", chip: "A11", maxIOS: "16.7.10", gen: "modern" },
    { name: "iPhone 8 Plus", chip: "A11", maxIOS: "16.7.10", gen: "modern" },
    { name: "iPhone X", chip: "A11", maxIOS: "16.7.10", gen: "modern" },
    { name: "iPhone XR", chip: "A12", maxIOS: "17.x", gen: "latest" },
    { name: "iPhone 11", chip: "A13", maxIOS: "17.x", gen: "latest" }
  ];
  const modelByName = Object.fromEntries(MODELS.map(m => [m.name, m]));

  /* ---------------- DATA: TOOLS ---------------- */
  const TOOLS = {
    redsn0w: { id: "redsn0w", title: "redsn0w", type: "Tethered", website: "https://ipsw.me/", manager: "Cydia", difficulty: "Средняя", time: "10–20 мин", tags: ["Legacy", "DFU", "IPSW"], steps: ["Скачайте redsn0w и IPSW.", "Подключите iPhone.", "Запустите redsn0w.", "Введите DFU.", "Дождитесь Cydia."], warnings: ["Tethered: после перезагрузки нужен ПК."], prerequisites: ["USB-кабель", "IPSW", "ПК"] },
    evasi0n: { id: "evasi0n", title: "evasi0n", type: "Untethered", website: "https://evasi0n.com/", manager: "Cydia", difficulty: "Лёгкая", time: "5–10 мин", tags: ["iOS 6", "1-click"], steps: ["Сделайте бэкап.", "Отключите пароль и Find My iPhone.", "Подключите к ПК.", "Запустите evasi0n.", "Нажмите Jailbreak."], warnings: ["Не отключайте кабель."], prerequisites: ["ПК", "USB"] },
    Pangu: { id: "Pangu", title: "Pangu", type: "Untethered", website: "http://www.pangu.io/", manager: "Cydia", difficulty: "Средняя", time: "10–15 мин", tags: ["iOS 7–9"], steps: ["Отключите пароль.", "Включите авиарежим.", "Подключите к ПК.", "Запустите Pangu.", "Дождитесь Cydia."], warnings: ["Иногда нужен доступ к Фото."], prerequisites: ["ПК", "USB"] },
    TaiG: { id: "TaiG", title: "TaiG", type: "Untethered", website: "http://www.taig.com/", manager: "Cydia", difficulty: "Средняя", time: "10–15 мин", tags: ["iOS 8"], steps: ["Установите iTunes.", "Отключите пароль.", "Подключите iPhone.", "Запустите TaiG.", "Нажмите Start."], warnings: ["Только Windows."], prerequisites: ["Windows", "iTunes"] },
    checkra1n: { id: "checkra1n", title: "checkra1n", type: "Semi-tethered", website: "https://checkra.in/", manager: "Cydia/Sileo", difficulty: "Средняя", time: "10–20 мин", tags: ["A5–A11", "DFU"], steps: ["Скачайте checkra1n.", "Подключите iPhone.", "Запустите checkra1n.", "Введите DFU.", "Установите менеджер."], warnings: ["После перезагрузки нужен ПК.", "A11: отключите пароль."], prerequisites: ["macOS/Linux", "USB"] },
    unc0ver: { id: "unc0ver", title: "unc0ver", type: "Semi-untethered", website: "https://unc0ver.dev/", manager: "Cydia", difficulty: "Лёгкая", time: "5–15 мин", tags: ["AltStore", "iOS 11–14"], steps: ["Скачайте IPA.", "Установите AltStore.", "Подпишите unc0ver.", "Откройте и нажмите Jailbreak.", "Повторите после перезагрузки."], warnings: ["Переподпись каждые 7 дней."], prerequisites: ["AltStore"] },
    Chimera: { id: "Chimera", title: "Chimera", type: "Semi-untethered", website: "https://chimera.coolstar.org/", manager: "Sileo", difficulty: "Средняя", time: "10–15 мин", tags: ["iOS 12", "Sileo"], steps: ["Скачайте IPA.", "Установите через AltStore.", "Откройте Chimera.", "Нажмите Jailbreak.", "Sileo установится."], warnings: ["Использует Sileo."], prerequisites: ["AltStore"] },
    Odyssey: { id: "Odyssey", title: "Odyssey", type: "Semi-untethered", website: "https://theodyssey.dev/", manager: "Sileo", difficulty: "Средняя", time: "10–15 мин", tags: ["iOS 13"], steps: ["Скачайте IPA.", "Установите через AltStore.", "Откройте Odyssey.", "Нажмите Jailbreak."], warnings: ["Повторите после перезагрузки."], prerequisites: ["AltStore"] },
    Taurine: { id: "Taurine", title: "Taurine", type: "Semi-untethered", website: "https://taurine.app/", manager: "Sileo", difficulty: "Средняя", time: "10–15 мин", tags: ["iOS 14"], steps: ["Скачайте IPA.", "Установите через AltStore.", "Откройте Taurine.", "Нажмите Jailbreak."], warnings: ["Повторите после перезагрузки."], prerequisites: ["AltStore"] },
    palera1n: { id: "palera1n", title: "palera1n", type: "Semi-tethered / Rootless", website: "https://palera.in/", manager: "Sileo", difficulty: "Сложная", time: "15–30 мин", tags: ["A8–A11", "iOS 15–17"], steps: ["Скачайте palera1n.", "Запустите в терминале.", "Введите DFU.", "Дождитесь завершения.", "Установите Sileo."], warnings: ["Нужен ПК после перезагрузки."], prerequisites: ["macOS/Linux", "Терминал"] },
    Dopamine: { id: "Dopamine", title: "Dopamine", type: "Rootless", website: "https://ellekit.space/dopamine/", manager: "Sileo", difficulty: "Средняя", time: "7–15 мин", tags: ["Rootless", "iOS 15–16"], steps: ["Скачайте IPA.", "Установите через TrollStore/AltStore.", "Откройте Dopamine.", "Нажмите Jailbreak."], warnings: ["Rootless: старые твики могут не работать."], prerequisites: ["TrollStore/AltStore"] }
  };

  /* ---------------- COMPATIBILITY ---------------- */
  const COMPAT = {
    "iPhone 2G": ["redsn0w"], "iPhone 3G": ["redsn0w"], "iPhone 3GS": ["redsn0w"],
    "iPhone 4": ["redsn0w", "evasi0n", "Pangu"], "iPhone 4s": ["evasi0n", "Pangu", "TaiG"],
    "iPhone 5": ["evasi0n", "Pangu", "TaiG"], "iPhone 5c": ["Pangu", "TaiG"], "iPhone 5s": ["Pangu", "TaiG", "checkra1n"],
    "iPhone 6": ["Pangu", "TaiG", "checkra1n", "Chimera"], "iPhone 6 Plus": ["Pangu", "TaiG", "checkra1n", "Chimera"],
    "iPhone 6s": ["checkra1n", "unc0ver", "Odyssey", "Taurine"], "iPhone 6s Plus": ["checkra1n", "unc0ver", "Odyssey", "Taurine"],
    "iPhone SE 1gen": ["checkra1n", "unc0ver", "Odyssey", "Taurine"],
    "iPhone 7": ["checkra1n", "unc0ver", "Odyssey", "Taurine", "palera1n"], "iPhone 7 Plus": ["checkra1n", "unc0ver", "Odyssey", "Taurine", "palera1n"],
    "iPhone 8": ["checkra1n", "unc0ver", "Odyssey", "Taurine", "palera1n"], "iPhone 8 Plus": ["checkra1n", "unc0ver", "Odyssey", "Taurine", "palera1n"],
    "iPhone X": ["checkra1n", "unc0ver", "Odyssey", "Taurine", "palera1n"],
    "iPhone XR": ["unc0ver", "Chimera", "Odyssey", "Taurine", "Dopamine"],
    "iPhone 11": ["unc0ver", "Odyssey", "Taurine", "Dopamine"]
  };

  /* ---------------- FAVORITES & RATINGS ---------------- */
  const FAV_KEY = "jb:fav:v1", RAT_KEY = "jb:rat:v1";
  const getFav = () => storage.get(FAV_KEY, { tools: [], tweaks: [] });
  const setFav = (v) => storage.set(FAV_KEY, v);
  const getRat = () => storage.get(RAT_KEY, { items: {} });
  const setRat = (r) => storage.set(RAT_KEY, r);
  const isFavTool = (id) => getFav().tools.includes(id);
  const isFavTweak = (id) => getFav().tweaks.includes(id);
  const toggleFavTool = (id) => {
    const f = getFav();
    if (f.tools.includes(id)) f.tools = f.tools.filter(x => x !== id); else f.tools.push(id);
    setFav(f); showToast(f.tools.includes(id) ? "В избранное" : "Убрано");
  };
  const toggleFavTweak = (id) => {
    const f = getFav();
    if (f.tweaks.includes(id)) f.tweaks = f.tweaks.filter(x => x !== id); else f.tweaks.push(id);
    setFav(f); showToast(f.tweaks.includes(id) ? "В избранное" : "Убрано");
  };
  const setRating = (id, v) => { const r = getRat(); r.items[id] = v; setRat(r); showToast("Оценка сохранена"); };
  const getRating = (id) => getRat().items[id] || 0;
  const renderStars = (cur) => Array.from({ length: 5 }).map((_, i) => `<span class="rating-star ${i < cur ? 'active' : ''}" data-star="${i + 1}">★</span>`).join("");

  /* ---------------- MODAL ---------------- */
  function ensureModal() {
    let m = qs("#modal");
    if (!m) {
      m = document.createElement("div"); m.className = "modal-overlay"; m.id = "modal";
      m.innerHTML = `<div class="modal-content"><button class="modal-close" id="modalClose">×</button><div id="modalBody"></div></div>`;
      document.body.appendChild(m);
    }
    return m;
  }
  const modal = ensureModal();
  const modalBody = qs("#modalBody", modal);
  const modalClose = qs("#modalClose", modal);
  const openModal = () => { modal.classList.add("active"); document.body.style.overflow = "hidden"; };
  const closeModal = () => { modal.classList.remove("active"); document.body.style.overflow = ""; };
  modalClose?.addEventListener("click", closeModal);
  modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && modal.classList.contains("active")) closeModal(); });

  /* ---------------- AI RECOMMENDATION ---------------- */
  function recommendTool(modelName) {
    const tools = COMPAT[modelName] || [];
    const priority = (t) => {
      if (t === "Dopamine") return 100; if (t === "palera1n") return 90; if (t === "unc0ver") return 80;
      if (t === "Taurine") return 75; if (t === "Odyssey") return 70; if (t === "checkra1n") return 60;
      if (t === "Chimera") return 58; if (t === "TaiG") return 40; if (t === "Pangu") return 38;
      if (t === "evasi0n") return 36; if (t === "redsn0w") return 20; return 10;
    };
    return [...tools].sort((a, b) => priority(b) - priority(a))[0] || null;
  }
  function aiMessage(modelName, toolId) {
    const rec = recommendTool(modelName);
    if (!toolId) return rec ? `Рекомендация: ${rec} (если iOS поддерживается). Сделайте бэкап.` : "Выберите модель.";
    const t = TOOLS[toolId]; if (!t) return "Нет данных.";
    const extra = [];
    if (["checkra1n", "palera1n"].includes(toolId)) extra.push("Нужен ПК и DFU."); else extra.push("После перезагрузки активируйте через приложение.");
    if (toolId === "Dopamine") extra.push("Rootless: ищите совместимые твики.");
    if (rec && rec !== toolId) extra.push(`Альтернатива: ${rec}.`);
    return `${t.title}: ${t.type}. ${extra.join(" ")}`;
  }

  /* ---------------- EXPORT PDF ---------------- */
  function exportPDF({ modelName, toolId, title, steps, meta, warnings, prereq }) {
    const w = window.open("", "_blank");
    if (!w) { showToast("Разрешите всплывающие окна"); return; }
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>${title}</title><style>body{font-family:-apple-system,sans-serif;padding:28px;color:#111}h1{font-size:22px;margin:0 0 10px}.meta{margin:0 0 18px;color:#333;font-size:13px}.box{border:1px solid #ddd;border-radius:12px;padding:14px;margin:14px 0}ol{padding-left:18px}li{margin:6px 0;line-height:1.45}.tag{display:inline-block;margin-right:8px;padding:4px 8px;border-radius:999px;background:#f2f2f2;font-size:12px}</style></head><body><h1>${title}</h1><div class="meta"><span class="tag">Модель: ${modelName}</span><span class="tag">Инструмент: ${toolId}</span>${meta?.type ? `<span class="tag">Тип: ${meta.type}</span>` : ""}${meta?.difficulty ? `<span class="tag">Сложность: ${meta.difficulty}</span>` : ""}${meta?.time ? `<span class="tag">Время: ${meta.time}</span>` : ""}</div>${prereq?.length ? `<div class="box"><strong>Перед началом</strong><ul>${prereq.map(x => `<li>${x}</li>`).join("")}</ul></div>` : ""}<div class="box"><strong>Шаги</strong><ol>${steps.map(s => `<li>${s}</li>`).join("")}</ol></div>${warnings?.length ? `<div class="box"><strong>Важно</strong><ul>${warnings.map(x => `<li>${x}</li>`).join("")}</ul></div>` : ""}<script>window.onload=()=>{window.print();}<\/script></body></html>`;
    w.document.open(); w.document.write(html); w.document.close();
  }

  /* ---------------- ENHANCE TWEAK CARDS ---------------- */
  function enhanceTweakCards() {
    qsa(".tweak-card").forEach(card => {
      const titleEl = qs("h3", card); if (!titleEl) return;
      const tweakId = titleEl.textContent.trim();
      card.dataset.tweakId = tweakId;
      let actions = qs(".tweak-actions", card);
      if (!actions) {
        actions = document.createElement("div"); actions.className = "space-between tweak-actions"; actions.style.marginTop = "14px";
        actions.innerHTML = `<div class="rating-stars" data-rate-id="tweak:${tweakId}">${renderStars(getRating("tweak:" + tweakId))}<span class="rating-meta"></span></div><button class="fav-btn" type="button" data-fav-tweak="${tweakId}" title="В избранное">♥</button>`;
        card.appendChild(actions);
      }
      const fav = qs("[data-fav-tweak]", actions); if (fav) fav.classList.toggle("active", isFavTweak(tweakId));
      const meta = qs(".rating-meta", actions); if (meta) meta.textContent = getRating("tweak:" + tweakId) ? `${getRating("tweak:" + tweakId)}/5` : "оценить";
    });
    document.addEventListener("click", e => {
      const favBtn = e.target.closest("[data-fav-tweak]");
      if (favBtn) { const id = favBtn.getAttribute("data-fav-tweak"); toggleFavTweak(id); favBtn.classList.toggle("active", isFavTweak(id)); return; }
      const star = e.target.closest(".rating-star");
      if (star && star.closest("[data-rate-id]")) {
        const wrap = star.closest("[data-rate-id]"); const id = wrap.getAttribute("data-rate-id"); const val = Number(star.dataset.star);
        setRating(id, val); wrap.innerHTML = renderStars(val) + `<span class="rating-meta">${val}/5</span>`;
      }
    }, { passive: true });
  }
  enhanceTweakCards();

  /* ---------------- TWEAK FILTER ---------------- */
  function initTweakFilter() {
    const btns = qsa(".tweak-filter-btn"); if (!btns.length) return;
    btns.forEach(btn => {
      btn.addEventListener("click", () => {
        btns.forEach(b => b.classList.remove("active")); btn.classList.add("active");
        const filter = btn.dataset.filter;
        qsa(".tweak-card").forEach(card => { card.style.display = filter === "all" || card.dataset.category === filter ? "" : "none"; });
      });
    });
  }
  initTweakFilter();

  /* ---------------- CUSTOM SELECT ---------------- */
  function initCustomSelects() {
    qsa(".custom-select").forEach(select => {
      const trigger = qs(".select-trigger", select); const options = qs(".select-options", select); if (!trigger || !options) return;
      trigger.addEventListener("click", e => {
        e.stopPropagation(); qsa(".custom-select").forEach(s => { if (s !== select) s.classList.remove("active"); }); select.classList.toggle("active");
      });
      qsa("div[data-value]", options).forEach(opt => {
        opt.addEventListener("click", () => { select.dataset.value = opt.dataset.value; trigger.textContent = opt.textContent.trim(); select.classList.remove("active"); });
      });
    });
    document.addEventListener("click", () => qsa(".custom-select").forEach(s => s.classList.remove("active")));
  }
  initCustomSelects();

  /* ---------------- CALCULATOR ---------------- */
  function initCalculator() {
    const select = qs("#calcSelect"), btn = qs("#calcBtn"), out = qs("#calcResult"); if (!select || !btn || !out) return;
    btn.addEventListener("click", () => {
      const modelName = select.dataset.value; if (!modelName) { out.innerHTML = `<div class="glass-card"><p style="color:#ff453a">Выберите модель</p></div>`; return; }
      const tools = COMPAT[modelName] || []; const model = modelByName[modelName]; const rec = recommendTool(modelName);
      const toolsHtml = tools.length ? tools.map(t => {
        const meta = TOOLS[t] || { title: t, type: "—" };
        return `<div class="calc-item available"><div style="display:flex;flex-direction:column;gap:4px"><strong style="color:var(--text)">${meta.title || t}</strong><span style="color:var(--text-muted);font-size:12px">${meta.type || ""}</span></div><div class="row">${rec === t ? '<span class="badge badge-green">Рекомендуется</span>' : ""}<button class="btn btn-outline btn-mini" type="button" data-open-guide="${modelName}|${t}">Гайд</button></div></div>`;
      }).join("") : `<p style="color:var(--text-soft)">Нет данных.</p>`;
      out.innerHTML = `<div class="glass-card"><div class="space-between"><div><h3 style="margin-bottom:6px">${modelName}</h3><div class="row"><span class="chip"><strong>Чип</strong>: ${model?.chip || "—"}</span><span class="chip"><strong>Макс iOS</strong>: ${model?.maxIOS || "—"}</span></div></div><div class="ai-box" style="margin-top:0;max-width:340px">${aiMessage(modelName, null)}</div></div><div style="margin-top:18px">${toolsHtml}</div></div>`;
      qsa("[data-open-guide]", out).forEach(b => { b.addEventListener("click", () => { const [m, t] = b.getAttribute("data-open-guide").split("|"); openGuideFlow(m, t); }); });
    });
  }
  initCalculator();

  /* ---------------- COMPARE ---------------- */
  function initCompare() {
    const sel1 = qs("#compareSelect1"), sel2 = qs("#compareSelect2"), btn = qs("#compareBtn"), out = qs("#compareResult"); if (!btn || !out) return;
    const getVal = sel => sel?.classList.contains("custom-select") ? sel.dataset.value || "" : sel?.value || "";
    btn.addEventListener("click", () => {
      const t1 = getVal(sel1), t2 = getVal(sel2); if (!t1 || !t2) { out.innerHTML = `<div class="glass-card"><p style="color:#ff453a">Выберите два инструмента</p></div>`; return; }
      const A = TOOLS[t1] || { title: t1 }, B = TOOLS[t2] || { title: t2 };
      out.innerHTML = `<div class="glass-card"><h3 style="margin-bottom:14px">${A.title} vs ${B.title}</h3><div class="compare-table"><div class="compare-col"><h3>${A.title}</h3><div class="compare-line"><span>Тип</span><span>${A.type || "—"}</span></div><div class="compare-line"><span>Менеджер</span><span>${A.manager || "—"}</span></div><div class="compare-line"><span>Сложность</span><span>${A.difficulty || "—"}</span></div><div class="compare-line"><span>Время</span><span>${A.time || "—"}</span></div></div><div class="compare-col"><h3>${B.title}</h3><div class="compare-line"><span>Тип</span><span>${B.type || "—"}</span></div><div class="compare-line"><span>Менеджер</span><span>${B.manager || "—"}</span></div><div class="compare-line"><span>Сложность</span><span>${B.difficulty || "—"}</span></div><div class="compare-line"><span>Время</span><span>${B.time || "—"}</span></div></div></div><div class="mini-actions"><button class="btn btn-primary btn-mini" type="button" data-compare-open="${t1}">Гайд: ${A.title}</button><button class="btn btn-outline btn-mini" type="button" data-compare-open="${t2}">Гайд: ${B.title}</button></div></div>`;
      qsa("[data-compare-open]", out).forEach(b => { b.addEventListener("click", () => openToolInfoOnly(b.getAttribute("data-compare-open"))); });
    });
  }
  initCompare();

  /* ---------------- GLOBAL SEARCH ---------------- */
  function buildSearchIndex() {
    const items = [];
    MODELS.forEach(m => items.push({ type: "Модель", key: m.name.toLowerCase(), label: m.name, action: () => { const onModels = location.pathname.endsWith("models.html"); if (!onModels) { location.href = "models.html"; return; } const card = qsa(".model-card").find(c => (c.dataset.model || qs("h3", c)?.textContent || "").trim() === m.name); card?.scrollIntoView({ behavior: "smooth", block: "center" }); } }));
    Object.values(TOOLS).forEach(t => items.push({ type: "Инструмент", key: t.title.toLowerCase(), label: t.title, action: () => openToolInfoOnly(t.id) }));
    qsa(".tweak-card").forEach(card => { const name = qs("h3", card)?.textContent?.trim(); if (!name) return; items.push({ type: "Твик", key: name.toLowerCase(), label: name, action: () => { const sec = qs("#tweaks"); sec?.scrollIntoView({ behavior: "smooth" }); card.style.outline = "2px solid rgba(79,140,255,0.5)"; setTimeout(() => card.style.outline = "", 1200); } }); });
    return items;
  }
  function initGlobalSearch() {
    const input = qs(".search-input"); if (!input) return;
    const wrap = input.parentElement; if (!wrap) return; wrap.style.position = "relative";
    let index = buildSearchIndex(), dropdown = null;
    const close = () => { dropdown?.remove(); dropdown = null; };
    const render = list => {
      close(); if (!list.length) return;
      dropdown = document.createElement("div"); dropdown.className = "search-dropdown";
      dropdown.innerHTML = list.slice(0, 10).map((it, i) => `<div class="search-item" data-i="${i}"><div><div style="font-weight:600;color:var(--text)">${it.label}</div><div class="search-type">${it.type}</div></div><div style="color:var(--text-muted);font-size:12px">Enter</div></div>`).join("");
      wrap.appendChild(dropdown);
      qsa(".search-item", dropdown).forEach(row => { row.addEventListener("click", () => { const idx = Number(row.dataset.i); list[idx]?.action?.(); close(); input.blur(); }); });
    };
    input.addEventListener("focus", () => { index = buildSearchIndex(); });
    input.addEventListener("input", () => { const q = input.value.trim().toLowerCase(); if (!q) { close(); return; } render(index.filter(it => it.key.includes(q))); });
    input.addEventListener("keydown", e => { if (e.key === "Escape") { close(); input.blur(); } if (e.key === "Enter") { const first = dropdown ? qs(".search-item", dropdown) : null; if (first) first.click(); } });
    document.addEventListener("click", e => { if (!wrap.contains(e.target)) close(); });
    document.addEventListener("keydown", e => { if (e.key === "/" && document.activeElement !== input && !modal.classList.contains("active")) { e.preventDefault(); input.focus(); } });
  }
  initGlobalSearch();

  /* ---------------- REPO COPY ---------------- */
  qsa(".repo-copy").forEach(btn => {
    btn.addEventListener("click", async () => {
      const url = btn.dataset.url; if (!url) return;
      try { await navigator.clipboard.writeText(url); showToast("Скопировано!"); } catch { showToast("Не удалось"); }
    });
  });

  /* ---------------- MODEL CARDS -> MODAL ---------------- */
  function openModelTools(modelName) {
    const model = modelByName[modelName]; const tools = COMPAT[modelName] || []; const rec = recommendTool(modelName);
    const toolsList = tools.length ? tools.map(t => {
      const meta = TOOLS[t] || { title: t, type: "—" }; const recBadge = rec === t ? '<span class="badge badge-green">Рекомендуется</span>' : "";
      const favActive = isFavTool(t) ? "active" : "";
      return `<div class="modal-tool-btn" data-tool="${t}" style="justify-content:space-between"><div style="display:flex;flex-direction:column;gap:4px"><strong style="color:var(--text)">${meta.title}</strong><span style="color:var(--text-muted);font-size:12px">${meta.type || ""}</span></div><div class="row">${recBadge}<button class="fav-btn ${favActive}" type="button" data-fav-tool="${t}" title="В избранное">♥</button></div></div>`;
    }).join("") : `<p style="color:var(--text-soft)">Нет данных.</p>`;
    modalBody.innerHTML = `<div class="space-between"><div><div class="guide-title">${modelName}</div><div class="row" style="margin-top:10px"><span class="chip"><strong>Чип</strong>: ${model?.chip || "—"}</span><span class="chip"><strong>Макс iOS</strong>: ${model?.maxIOS || "—"}</span></div></div></div><div class="ai-box">${aiMessage(modelName, null)}</div><div class="guide-block"><h4>Доступные инструменты</h4><div class="modal-tools" style="gap:12px">${toolsList}</div></div>`;
    qsa("[data-tool]", modalBody).forEach(row => { row.addEventListener("click", e => { const toolId = row.getAttribute("data-tool"); if (!toolId || e.target.closest("[data-fav-tool]")) return; openGuideFlow(modelName, toolId); }); });
    qsa("[data-fav-tool]", modalBody).forEach(b => { b.addEventListener("click", e => { e.stopPropagation(); const toolId = b.getAttribute("data-fav-tool"); toggleFavTool(toolId); b.classList.toggle("active", isFavTool(toolId)); }); });
    openModal();
  }

  function openToolInfoOnly(toolId) {
    const t = TOOLS[toolId]; if (!t) { modalBody.innerHTML = `<div class="glass-card"><h3>${toolId}</h3><p>Нет данных.</p></div>`; openModal(); return; }
    const favActive = isFavTool(toolId) ? "active" : ""; const ratingId = "tool:" + toolId; const current = getRating(ratingId);
    modalBody.innerHTML = `<div class="space-between"><div><div class="guide-title">${t.title}</div><div style="color:var(--text-soft);margin-top:6px">${t.type}</div></div><button class="fav-btn ${favActive}" type="button" data-fav-tool="${toolId}" title="В избранное">♥</button></div><div class="guide-block"><h4>Информация</h4><div class="guide-kv"><div><strong>Менеджер</strong>: ${t.manager || "—"}</div><div><strong>Сложность</strong>: ${t.difficulty || "—"}</div><div><strong>Время</strong>: ${t.time || "—"}</div><div><strong>Сайт</strong>: ${t.website ? `<a href="${t.website}" target="_blank" rel="noopener">открыть</a>` : "—"}</div></div></div><div class="guide-block"><h4>Оценка</h4><div class="rating-stars" data-rating="${ratingId}">${renderStars(current)}<span class="rating-meta">${current ? `${current}/5` : "оценить"}</span></div></div><div class="ai-box">${aiMessage("", toolId)}</div><div class="mini-actions"><button class="btn btn-primary btn-mini" type="button" data-open-tool-guide="${toolId}">Гайд (выбрать модель)</button>${t.website ? `<a class="btn btn-outline btn-mini" href="${t.website}" target="_blank" rel="noopener">Сайт</a>` : ""}</div>`;
    qs("[data-fav-tool]", modalBody)?.addEventListener("click", () => { toggleFavTool(toolId); qs("[data-fav-tool]", modalBody)?.classList.toggle("active", isFavTool(toolId)); });
    qsa(".rating-star", modalBody).forEach(star => { star.addEventListener("click", () => { const val = Number(star.dataset.star); setRating(ratingId, val); const wrap = qs(`[data-rating="${ratingId}"]`, modalBody); if (wrap) wrap.innerHTML = renderStars(val) + `<span class="rating-meta">${val}/5</span>`; showToast("Оценка сохранена"); }); });
    qs("[data-open-tool-guide]", modalBody)?.addEventListener("click", () => openPickModelForTool(toolId));
    openModal();
  }

  function openPickModelForTool(toolId) {
    const list = MODELS.map(m => `<div class="modal-tool-btn" data-pick-model="${m.name}"><strong>${m.name}</strong><span style="color:var(--text-muted);font-size:12px">Чип ${m.chip} • iOS ${m.maxIOS}</span></div>`).join("");
    modalBody.innerHTML = `<button class="btn btn-outline btn-mini" type="button" id="pickBack">← Назад</button><div class="guide-title" style="margin-top:12px">Выберите модель для ${toolId}</div><div class="guide-block"><div class="modal-tools">${list}</div></div>`;
    qs("#pickBack", modalBody)?.addEventListener("click", () => openToolInfoOnly(toolId));
    qsa("[data-pick-model]", modalBody).forEach(row => { row.addEventListener("click", () => { const modelName = row.getAttribute("data-pick-model"); openGuideFlow(modelName, toolId); }); });
  }

  function openGuideFlow(modelName, toolId) {
    const tool = TOOLS[toolId]; const model = modelByName[modelName]; const compat = COMPAT[modelName] || [];
    if (!compat.includes(toolId)) {
      modalBody.innerHTML = `<div class="glass-card"><h3>${modelName} + ${toolId}</h3><p style="color:var(--text-soft)">Инструмент не совместим (или зависит от iOS).</p><div class="mini-actions"><button class="btn btn-outline btn-mini" id="backToTools">Назад</button></div></div>`;
      qs("#backToTools", modalBody)?.addEventListener("click", () => openModelTools(modelName)); openModal(); return;
    }
    if (!tool) { modalBody.innerHTML = `<div class="glass-card"><h3>${toolId}</h3><p>Нет гайда.</p></div>`; openModal(); return; }
    const progressKey = `jb:prog:${modelName}:${toolId}`; const doneArr = storage.get(progressKey, []).map(Boolean);
    const steps = tool.steps || []; const ensured = steps.map((_, i) => Boolean(doneArr[i]));
    const commentsKey = `jb:comm:${modelName}:${toolId}`; const comments = storage.get(commentsKey, []);
    const ratingId = "tool:" + toolId; const currentRating = getRating(ratingId); const favActive = isFavTool(toolId) ? "active" : "";
    const stepsHtml = steps.map((s, i) => { const done = ensured[i] ? "done" : ""; return `<li class="${done}" data-step="${i}"><span class="step-num">${i + 1}</span><span>${s}</span></li>`; }).join("");
    const warningsHtml = (tool.warnings || []).map(w => `<div class="modal-warning">Важно: ${w}</div>`).join("");
    const prereqHtml = (tool.prerequisites || []).map(x => `<li>${x}</li>`).join("") || "<li>Сделайте бэкап</li><li>Проверьте iOS</li>";
    const ai = aiMessage(modelName, toolId);
    modalBody.innerHTML = `<div class="space-between"><button class="btn btn-outline btn-mini" type="button" id="guideBack">← Назад</button><div class="row"><button class="fav-btn ${favActive}" type="button" id="guideFav" title="В избранное">♥</button></div></div><div class="guide-header" style="margin-top:14px"><div class="guide-title">${tool.title}</div><div style="color:var(--text-soft);margin-top:6px">для ${modelName}</div><div class="row" style="margin-top:12px"><span class="chip"><strong>Тип</strong>: ${tool.type}</span><span class="chip"><strong>Менеджер</strong>: ${tool.manager || "—"}</span><span class="chip"><strong>Сложность</strong>: ${tool.difficulty || "—"}</span><span class="chip"><strong>Время</strong>: ${tool.time || "—"}</span>${model ? `<span class="chip"><strong>Чип</strong>: ${model.chip}</span>` : ""}${model ? `<span class="chip"><strong>Макс iOS</strong>: ${model.maxIOS}</span>` : ""}</div><div class="guide-block" style="margin-top:16px"><h4>Оценка</h4><div class="rating-stars" data-rating="${ratingId}">${renderStars(currentRating)}<span class="rating-meta">${currentRating ? `${currentRating}/5` : "оценить"}</span></div></div></div><div class="ai-box">${ai}</div><div class="guide-block"><h4>Прогресс</h4><div class="guide-progress-bar"><div class="guide-progress-fill" id="progFill"></div></div><div class="kbd-hint">Клик по шагу отмечает его выполненным.</div></div><div class="guide-block"><h4>Перед началом</h4><ul style="padding-left:18px;color:var(--text-soft);line-height:1.6">${prereqHtml}</ul></div><div class="guide-block"><h4>Шаги</h4><ul class="modal-steps" id="stepList">${stepsHtml}</ul><div class="mini-actions">${tool.website ? `<a class="btn btn-outline btn-mini" href="${tool.website}" target="_blank" rel="noopener">Сайт</a>` : ""}${tool.website ? `<button class="btn btn-outline btn-mini" type="button" id="copyLink">Копировать ссылку</button>` : ""}<button class="btn btn-primary btn-mini" type="button" id="exportPdf">Экспорт PDF</button></div>${warningsHtml}</div><div class="guide-block"><h4>Комментарии</h4><div class="comment-form"><input class="comment-input" id="cName" placeholder="Имя" /><textarea class="comment-input" id="cText" rows="3" placeholder="Комментарий"></textarea><button class="btn btn-primary btn-mini" type="button" id="cSend">Отправить</button></div><div class="comment-list" id="cList"></div></div>`;
    qs("#guideBack", modalBody)?.addEventListener("click", () => openModelTools(modelName));
    qs("#guideFav", modalBody)?.addEventListener("click", () => { toggleFavTool(toolId); qs("#guideFav", modalBody)?.classList.toggle("active", isFavTool(toolId)); });
    qsa(".rating-star", modalBody).forEach(star => { star.addEventListener("click", () => { const val = Number(star.dataset.star); setRating(ratingId, val); const wrap = qs(`[data-rating="${ratingId}"]`, modalBody); if (wrap) wrap.innerHTML = renderStars(val) + `<span class="rating-meta">${val}/5</span>`; showToast("Оценка сохранена"); }); });
    const stepEls = qsa("[data-step]", modalBody); const fill = qs("#progFill", modalBody);
    const updateProgress = () => { const done = stepEls.filter(li => li.classList.contains("done")).length; const pct = stepEls.length ? Math.round((done / stepEls.length) * 100) : 0; if (fill) fill.style.width = pct + "%"; storage.set(progressKey, stepEls.map(li => li.classList.contains("done"))); };
    stepEls.forEach(li => { li.style.cursor = "pointer"; li.addEventListener("click", () => { li.classList.toggle("done"); updateProgress(); }); });
    updateProgress();
    qs("#copyLink", modalBody)?.addEventListener("click", async () => { if (!tool.website) return; try { await navigator.clipboard.writeText(tool.website); showToast("Ссылка скопирована"); } catch { showToast("Не удалось"); } });
    qs("#exportPdf", modalBody)?.addEventListener("click", () => { exportPDF({ modelName, toolId, guideTitle: `${tool.title} — ${modelName}`, steps: tool.steps || [], meta: { type: tool.type, difficulty: tool.difficulty, time: tool.time }, warnings: tool.warnings || [], prerequisites: tool.prerequisites || [] }); });
    const listEl = qs("#cList", modalBody);
    const renderComments = () => { const arr = storage.get(commentsKey, []); if (!listEl) return; if (!arr.length) { listEl.innerHTML = `<p style="color:var(--text-muted);font-size:13px">Комментариев пока нет.</p>`; return; } listEl.innerHTML = arr.map((c, i) => `<div class="comment-item"><div class="space-between"><div><div class="comment-name">${c.name}</div><div class="comment-text">${c.text}</div></div><button class="btn btn-outline btn-mini" type="button" data-del-comment="${i}">Удалить</button></div></div>`).join(""); qsa("[data-del-comment]", listEl).forEach(b => { b.addEventListener("click", () => { const idx = Number(b.getAttribute("data-del-comment")); const arr2 = storage.get(commentsKey, []); arr2.splice(idx, 1); storage.set(commentsKey, arr2); renderComments(); showToast("Удалён"); }); }); };
    renderComments();
    qs("#cSend", modalBody)?.addEventListener("click", () => { const name = (qs("#cName", modalBody)?.value || "").trim(); const text = (qs("#cText", modalBody)?.value || "").trim(); if (!name || !text) { showToast("Введите имя и комментарий"); return; } const arr = storage.get(commentsKey, []); arr.unshift({ name, text, ts: Date.now() }); storage.set(commentsKey, arr); qs("#cName", modalBody).value = ""; qs("#cText", modalBody).value = ""; renderComments(); showToast("Комментарий добавлен"); });
    openModal();
  }

  /* ---------------- BIND MODEL CARDS ---------------- */
  qsa(".model-card").forEach(card => {
    card.addEventListener("click", () => {
      const modelName = card.dataset.model || qs("h3", card)?.textContent?.trim() || card.textContent.trim();
      openModelTools(modelName);
    });
  });

  /* ---------------- BIND TOOL CARDS ---------------- */
  qsa("#tools .glass-card").forEach(card => {
    const name = qs("h3", card)?.textContent?.trim(); if (!name) return;
    let toolId = Object.keys(TOOLS).find(k => TOOLS[k].title.toLowerCase() === name.toLowerCase());
    if (!toolId) toolId = Object.keys(TOOLS).find(k => k.toLowerCase() === name.toLowerCase());
    if (!toolId) return;
    card.style.cursor = "pointer";
    card.addEventListener("click", () => openToolInfoOnly(toolId));
  });

  /* ---------------- COUNTERS ANIMATION ---------------- */
  const counters = qsa(".counter-number");
  let counted = false;
  if (counters.length) {
    const counterObs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && !counted) {
        counted = true;
        counters.forEach(counter => {
          const target = parseInt(counter.dataset.target || counter.textContent.replace(/\D/g, "") || "0");
          let current = 0; const step = Math.ceil(target / 40) || 1;
          const timer = setInterval(() => { current += step; if (current >= target) { current = target; clearInterval(timer); } counter.textContent = current + "+"; }, 40);
        });
      }
    });
    counterObs.observe(counters[0]);
  }


/* ===========================
TELEGRAM POPUP
=========================== */
(function initTgPopup() {
  const popup = document.getElementById('tgPopup');
  const closeBtn = document.getElementById('tgPopupClose');
  const laterBtn = document.getElementById('tgPopupLater');
  const TG_KEY = 'jbhub:tg_popup_shown';
  const shown = localStorage.getItem(TG_KEY);
  if (!shown) {
    setTimeout(() => {
      if (popup) { popup.classList.add('active'); document.body.style.overflow = 'hidden'; }
    }, 2000);
  }
  function closePopup() {
    if (popup) { popup.classList.remove('active'); document.body.style.overflow = ''; localStorage.setItem(TG_KEY, 'true'); }
  }
  closeBtn?.addEventListener('click', closePopup);
  laterBtn?.addEventListener('click', closePopup);
  popup?.addEventListener('click', e => { if (e.target === popup) closePopup(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && popup?.classList.contains('active')) closePopup(); });
})();

/* ===========================
TG FLOAT BUTTON
=========================== */
(function initTgFloatBtn() {
  if (document.querySelector('.tg-float-btn')) return;
  const btn = document.createElement('a');
  btn.href = 'https://t.me/JailBreaksHUB';
  btn.target = '_blank';
  btn.rel = 'noopener noreferrer';
  btn.className = 'tg-float-btn';
  btn.innerHTML = `<svg viewBox="0 0 24 24" width="28" height="28" fill="white"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.16.16-.295.295-.605.295l.213-3.05 4 5.56-5.022c.242-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.941z"/></svg><span class="tg-tooltip">Наш Telegram</span>`;
  document.body.appendChild(btn);
  btn.style.opacity = '0';
  btn.style.transform = 'translateX(-20px)';
  setTimeout(() => {
    btn.style.transition = 'all 0.4s ease';
    btn.style.opacity = '1';
    btn.style.transform = 'translateX(0)';
  }, 500);
})();
/* =========================================================
JB-GPT v5 — NeuroRule Engine (Client-Side Smart Parser)
✅ Взвешенный парсер + fuzzy-допуск + regex-паттерны
✅ Извлечение сущностей (модели, iOS, инструменты, ошибки)
✅ Шаблонная интерполяция с контекстом
✅ Умный фолбэк (уточнение вместо галлюцинаций)
✅ Голос, история, экспорт, чипы, Think/Auto, 100% RU, 0 API
========================================================= */
(function initJBGPT_v5() {
  if (document.querySelector('.jb-gpt-btn')) return;
  "use strict";

  // 🧠 КОНФИГ & СОСТОЯНИЕ
  const HISTORY_KEY = 'jb:gpt_history:v5';
  const MAX_HISTORY = 60;
  let chatMode = localStorage.getItem('jb:chat_mode') || 'auto';
  const ctx = {
    history: [],
    entities: { model:null, tool:null, ios:null, error:null, tweak:null },
    lastIntents: [],
    depth: 0,
    running: false
  };

  // 📚 БАЗА ЗНАНИЙ & ШАБЛОНЫ
  const DB = {
    models: {
      "iphone 2g":{c:"ARM 1176",ios:"3.1.3",t:["redsn0w"],n:"Первый iPhone. JB был необходим для сторонних приложений."},
      "iphone 3g":{c:"ARM 1176",ios:"4.2.1",t:["redsn0w"],n:"App Store появился, но JB давал кастомизацию."},
      "iphone 3gs":{c:"Cortex-A8",ios:"6.1.6",t:["redsn0w"],n:"Первый с видеокамерой. Untethered JB стал стабильным."},
      "iphone 4":{c:"A4",ios:"7.1.2",t:["redsn0w","evasi0n","Pangu"],n:"Retina, FaceTime. Эпоха расцвета Cydia."},
      "iphone 4s":{c:"A5",ios:"9.3.6",t:["evasi0n","Pangu","TaiG"],n:"Siri, 1080p. Последний с 3.5\" экраном."},
      "iphone 5":{c:"A6",ios:"10.3.4",t:["evasi0n","Pangu","TaiG"],n:"Lightning, 4G. Усиление безопасности Apple."},
      "iphone 5s":{c:"A7",ios:"12.5.7",t:["Pangu","TaiG","checkra1n"],n:"Первый 64-бит. Touch ID усложнил JB."},
      "iphone 6":{c:"A8",ios:"12.5.7",t:["Pangu","TaiG","checkra1n","Chimera"],n:"NFC, Apple Pay. JB сместился в privacy."},
      "iphone 6s":{c:"A9",ios:"15.8.3",t:["checkra1n","unc0ver","Odyssey","Taurine"],n:"3D Touch, 4K. Один из самых JB-friendly."},
      "iphone se":{c:"A9",ios:"15.8.3",t:["checkra1n","unc0ver","Odyssey","Taurine"],n:"Компактный флагман. Идеален для тестов."},
      "iphone 7":{c:"A10",ios:"15.8.3",t:["checkra1n","unc0ver","Odyssey","Taurine","palera1n"],n:"IP67, убран 3.5mm. checkra1n/palera1n стабильны."},
      "iphone 8":{c:"A11",ios:"16.7.10",t:["checkra1n","unc0ver","Odyssey","Taurine","palera1n"],n:"Беспроводная зарядка. Последняя эра до Face ID."},
      "iphone x":{c:"A11",ios:"16.7.10",t:["checkra1n","unc0ver","Odyssey","Taurine","palera1n"],n:"OLED, Face ID. JB требует аккуратности с Secure Enclave."},
      "iphone xr":{c:"A12",ios:"17.x",t:["unc0ver","Chimera","Odyssey","Taurine","Dopamine"],n:"Neural Engine. Dopamine до iOS 16, далее TrollStore."},
      "iphone 11":{c:"A13",ios:"17.x",t:["unc0ver","Odyssey","Taurine","Dopamine"],n:"U1 chip, Night Mode. JB ограничен iOS 16."},
      "iphone 12":{c:"A14",ios:"18.x",t:["Dopamine (до iOS 16)","TrollStore","Sideloading"],n:"5G, MagSafe. JB для iOS 17+ в исследовании."},
      "iphone 13":{c:"A15",ios:"18.x",t:["Dopamine (до iOS 16)","TrollStore"],n:"ProMotion, Cinematic. Rootless стабилен до iOS 16."},
      "iphone 14":{c:"A15/A16",ios:"18.x",t:["Dopamine (до iOS 16)","TrollStore"],n:"Dynamic Island. JB ограничен, sideloading растёт."},
      "iphone 15":{c:"A16/A17",ios:"18.x",t:["TrollStore","Sideloading"],n:"USB-C, Action Button. iOS 17+ JB экспериментальный."},
      "iphone 16":{c:"A18",ios:"18.x",t:["TrollStore","Sideloading"],n:"Camera Control, AI-фокус. Архитектура усложняет эксплойты."},
      "iphone 17":{c:"A19",ios:"19.x",t:["TrollStore","Sideloading"],n:"Флагман 2025/26. JB пока недоступен."}
    },
    tools: {
      "checkra1n":{type:"Semi-tethered",ios:"iOS 12-17 (A5-A11)",site:"https://checkra.in/",n:"Аппаратный эксплойт checkm8. Неустраним Apple."},
      "unc0ver":{type:"Semi-untethered",ios:"iOS 11-14",site:"https://unc0ver.dev/",n:"Стабильный, AltStore. Переподпись 7 дней."},
      "dopamine":{type:"Rootless",ios:"iOS 15-16",site:"https://ellekit.space/dopamine/",n:"Безопасный, не трогает /var. Старые твики могут не работать."},
      "palera1n":{type:"Semi-tethered",ios:"iOS 15-17 (A8-A11)",site:"https://palera.in/",n:"Терминал + DFU. Rootful/Rootless."},
      "chimera":{type:"Semi-untethered",ios:"iOS 12",site:"https://chimera.coolstar.org/",n:"Sileo вместо Cydia."},
      "taurine":{type:"Semi-untethered",ios:"iOS 14",site:"https://taurine.app/",n:"libhooker, высокая стабильность."},
      "odyssey":{type:"Semi-untethered",ios:"iOS 13",site:"https://theodyssey.dev/",n:"Sileo + современный пакетный менеджер."}
    },
    errors: {
      "3194":"Apple не подписывает эту iOS. Выберите другую версию на ipsw.me.",
      "4013":"Проблема с кабелем/портом. Используйте оригинальный кабель и другой USB.",
      "9":"Сбой подключения. Перезагрузите ПК, смените порт, отключите антивирус.",
      "bootloop":"Войдите в Safe Mode (зажмите Vol↑ при загрузке) → удалите последние твики → Respring.",
      "faceid":"После отката/JB Face ID нужно настроить заново. Данные лица не восстанавливаются из бэкапа."
    },
    intents: {
      greet: { kw:["привет","здравствуй","хай","ку","добрый","салют","хеллоу","дарова","приветик","йо","здарова","хай"], tpl:["Привет! 👋 Я JB-GPT. Готов помочь с iOS, JB, твиками или просто поболтать. Что интересует?"] },
      mood: { kw:["как дела","как ты","что нового","настроение","как жизнь","как сам","что как","как поживаешь","как день","как вайб"], tpl:["У меня всё стабильно, как rootless JB на iOS 16. 😄 А у тебя как настрой?","Бодр и готов к диалогу. Если скучно — расскажу про эксплойты или подберу твики.","Настроение — чистый код без костылей. 😎 Чем займёмся?"] },
      identity: { kw:["кто ты","что ты","расскажи о себе","ты бот","ты ии","ты искусственный","кто создал","кто разработал","откуда ты","что за проект"], tpl:["Я JB-GPT — клиентский ассистент JB Hub. Работаю без API и интернета, чисто на JS и встроенной базе. Создан для iOS, JB и кастомизации.","Я — автономный гид по миру jailbreak. Знаю модели, инструменты, твики, обход детекта и этику. Все ответы локально."] },
      thanks: { kw:["спасибо","благодарю","спс","сенкью","пасиб","мерси","респект","круто","супер","огонь"], tpl:["Всегда пожалуйста! 😊 Если будут вопросы — я здесь.","Рад помочь! Удачи с кастомизацией и стабильных твиков. 🔓✨","Не за что! Обращайся, я всегда в правом нижнем углу. 💬"] },
      bye: { kw:["пока","до свидания","прощай","бай","увидимся","до связи","до завтра","до встречи","чао","адью"], tpl:["До связи! Не забывай про бэкап перед экспериментами. 👋","Пока! Если что — я всегда здесь. Удачи с iPhone! 📱","Бай! 🔓 Пусть твики работают стабильно, а детект не палит."] },
      bored: { kw:["скучно","чем заняться","развлеки","викторина","что делать","не знаю чем","скучища","тоска","апатия","рутина"], tpl:["Могу рассказать, как появился первый JB в 2007, или разобрать философию open-source. Что интереснее? 🎨","Давай обсудим, почему rootless — это будущее, или я покажу скрытые фишки iOS. Выбирай! 🍏","Скучно? Кидай модель iPhone — я расскажу её JB-историю и лучшие твики. 📲"] },
      philosophy: { kw:["этика","взлом","право","свобода","приватность","философия","идеология","смысл","почему джейлбрейк","зачем это"], tpl:["Jailbreak — это не взлом, а возвращение контроля над устройством. Безопасность не должна означать ограничение выбора.","Rootless-эра показывает зрелость комьюнити: мы расширяем систему, сохраняя целостность. Это эволюция от хака к инженерии.","Технологии должны служить человеку. JB — это про свободу кастомизации, приватность и право знать, как работает твой девайс."] },
      future: { kw:["будущее","тренд","что дальше","ios 19","ai на iphone","что будет","прогноз","перспективы","развитие","эволюция"], tpl:["Будущее JB — в модульности: sandbox-расширения, легальные API, пользовательские entitlements.","TrollStore и sideloading показывают тренд: люди хотят софт без посредников. Регуляторы меняют правила.","AI на устройстве + JB = новая эра локальных ассистентов и приватных нейросетей. Мы только в начале."] },
      bypass: { kw:["обход","скрыть","детект","банк","сбер","тинькофф","bypass","антидетект","маскировка","невидимка","палит"], tpl:["🛡️ Обход детекта JB: Choicy + Shadow → отключи инъекцию твиков в приложении → включи защиту в Shadow → перезапусти приложение. ⚠️ 100% гарантии нет, банки обновляют проверки."] },
      backup: { kw:["бэкап","резерв","копия","сохранить","backup","архив","восстановление","itunes","finder"], tpl:["💾 Бэкап перед JB: iTunes/Finder → ✅ Зашифровать копию → Создать копию. Это сохранит пароли, Health и Keychain. Критично для отката."] },
      downgrade: { kw:["откат","downgrade","вернуть","понизить","старая ios","откатить","вернуть версию"], tpl:["🔄 Откат iOS возможен только если Apple подписывает версию. Проверьте статус на ipsw.me. Шаги: бэкап → скачай IPSW → Recovery Mode → Shift/Option + Восстановить."] },
      error: { kw:["ошибка","краш","bootloop","завис","не запускается","3194","4013","faceid","глюк","сбой","не работает","проблема"], tpl:["❌ Ошибка {error}: {solution}<br><br>🔧 Если не помогает → DFU + восстановление из бэкапа. Подробнее: <a href='backup.html' target='_blank'>backup.html</a>"] },
      tweak: { kw:["твик","тема","snowboard","choicy","filza","кастом","плагин","мод","расширение","добавка","модификация"], tpl:["🧩 Твики: укажите категорию (интерфейс, дизайн, функциональность, плюшки) или название. Полная база из 60+ твиков: <a href='tweaks.html' target='_blank'>tweaks.html</a>"] },
      guide: { kw:["гайд","инструк","как сделать","шаги","установить","настроить","мануал","туториал","как поставить","как войти"], tpl:["📖 Гайды разбиты по моделям и инструментам. Откройте <a href='tutorials.html' target='_blank'>tutorials.html</a> → выберите iPhone → кликните по инструменту → получите шаги, прогресс и PDF."] },
      casual: { kw:["расскажи","что думаешь","есть идея","кинь факт","шутку","мотивирни","дай совет","просто поболтаем","обсудим"], tpl:["Интересный вопрос! Я заточен под iOS, JB и технологии, но могу поддержать беседу. Спроси про модели, гайды, этику взлома или просто скажи 'расскажи что-нибудь'. 😊"] }
    }
  };

  // 🧩 ЯДРО ПАРСЕРА
  const normalize = t => t.toLowerCase().replace(/[ё]/g,"е").replace(/[^a-zа-яё0-9\s]/gi,"").trim();
  
  function extractEntities(q) {
    const e = { model:null, tool:null, ios:null, error:null, tweak:null };
    // Models
    for(const [k,v] of Object.entries(DB.models)) {
      const variants = [k, k.replace("iphone ","айфон "), k.replace("iphone ",""), k.split(" ")[1]];
      if(variants.some(v => q.includes(v))) { e.model = k; break; }
    }
    // Tools
    for(const k of Object.keys(DB.tools)) {
      const variants = [k, k.replace("0","о"), k.replace("1","и")];
      if(variants.some(v => q.includes(v))) { e.tool = k; break; }
    }
    // Errors
    for(const k of Object.keys(DB.errors)) {
      if(q.includes(k)) { e.error = k; break; }
    }
    // iOS
    const iosMatch = q.match(/ios\s?(\d+[\.\d]*)/i);
    if(iosMatch) e.ios = iosMatch[1];
    return e;
  }

  function scoreIntent(q, intentData) {
    let score = 0;
    const words = q.split(/\s+/);
    // Keyword matching
    for(const kw of intentData.kw) {
      if(q.includes(kw)) score += kw.length > 4 ? 3 : 2;
      if(words.includes(kw)) score += 1;
    }
    // Regex fallback
    if(intentData.regex && intentData.regex.test(q)) score += 4;
    return score;
  }

  function parseQuery(raw) {
    const q = normalize(raw);
    const entities = extractEntities(q);
    
    // Update context
    if(entities.model) ctx.entities.model = entities.model;
    if(entities.tool) ctx.entities.tool = entities.tool;
    if(entities.error) ctx.entities.error = entities.error;
    if(entities.ios) ctx.entities.ios = entities.ios;

    // Score intents
    let bestIntent = "casual", bestScore = 0;
    for(const [name, data] of Object.entries(DB.intents)) {
      const s = scoreIntent(q, data);
      if(s > bestScore) { bestScore = s; bestIntent = name; }
    }

    // Entity override
    if(entities.model && bestScore < 4) bestIntent = "model";
    if(entities.tool && bestScore < 4) bestIntent = "tool";
    if(entities.error && bestScore < 3) bestIntent = "error";

    // Context fallback
    if(bestScore < 2 && ctx.entities.model) {
      bestIntent = "model";
      entities.model = ctx.entities.model;
    }

    ctx.lastIntents.push(bestIntent);
    if(ctx.lastIntents.length > 3) ctx.lastIntents.shift();
    ctx.depth++;

    return { q, intent: bestIntent, score: bestScore, entities, raw };
  }

  // 💬 ГЕНЕРАТОР ОТВЕТОВ
  function interpolate(tpl, data) {
    return tpl.replace(/\{(\w+)\}/g, (_, key) => data[key] || `{${key}}`);
  }

  function generateReply(parsed) {
    const { intent, score, entities } = parsed;
    let reply = "";

    // Low confidence fallback
    if(score < 2 && !entities.model && !entities.tool && !entities.error) {
      const clarifications = [
        "Уточните, пожалуйста: вас интересует конкретная модель iPhone, инструмент JB или настройка твиков?",
        "Я хочу ответить точно. Напишите модель (например, iPhone 13) или тему (обход банков, бэкап, ошибки).",
        "Запрос немного размыт. Попробуйте: 'какой jb для iphone 12', 'как скрыть jb от сбера', 'ошибка 3194'."
      ];
      return clarifications[Math.floor(Math.random()*clarifications.length)];
    }

    // Intent routing
    const intentData = DB.intents[intent];
    if(intentData) {
      const tpl = intentData.tpl[Math.floor(Math.random()*intentData.tpl.length)];
      reply = tpl;
    }

    // Dynamic entity injection
    if(intent === "model" || entities.model) {
      const m = DB.models[entities.model || ctx.entities.model];
      if(m) {
        reply = `📱 <b>${(entities.model||ctx.entities.model).toUpperCase()}</b><br>Чип: ${m.c} | Макс iOS: ${m.ios}<br>✅ Доступно: ${m.t.join(", ")}<br><br>💡 ${m.n}`;
        if(chatMode==='think') reply += `<br><br>🔍 <i>Think: рекомендую ${m.t[0]} — он наиболее стабилен для этой модели. Обязательно сделайте зашифрованный бэкап перед началом.</i>`;
        reply += `<br><br>📖 Гайды: <a href="tutorials.html" target="_blank">tutorials.html</a>`;
      }
    }
    else if(intent === "tool" || entities.tool) {
      const t = DB.tools[entities.tool];
      if(t) {
        reply = `🔓 <b>${entities.tool}</b><br>Тип: ${t.type} | iOS: ${t.ios}<br>🌐 Сайт: <a href="${t.site}" target="_blank">${t.site}</a><br>💡 ${t.n}`;
        if(chatMode==='think') reply += `<br><br>🔍 <i>Think: ${t.type} означает, что ${t.type.includes('tethered')?'после перезагрузки нужен ПК':'можно активировать прямо на устройстве'}. Учтите при планировании.</i>`;
        reply += `<br><br>📖 Гайд: <a href="tutorials.html" target="_blank">tutorials.html</a>`;
      }
    }
    else if(intent === "error" || entities.error) {
      const err = entities.error || Object.keys(DB.errors).find(k => parsed.q.includes(k));
      if(err && DB.errors[err]) {
        reply = `❌ <b>Ошибка ${err.toUpperCase()}</b><br>${DB.errors[err]}`;
        if(chatMode==='think') reply += `<br><br>🔧 <i>Think: если стандартное решение не помогает → проверьте кабель, порт, антивирус, права администратора, версию iTunes/Finder.</i>`;
        reply += `<br><br>Подробнее: <a href="backup.html" target="_blank">backup.html</a>`;
      }
    }

    // Follow-up
    const followUps = {
      model:["Пошаговый гайд для этой модели?","Сравнить инструменты?","Рассказать про риски?"],
      tool:["Нужна помощь с установкой?","Хотите альтернативы?","Совместимые твики?"],
      bypass:["Настроить конкретное приложение?","Что делать если палит?","Нужен ли Choicy?"],
      error:["Опишите поведение подробнее?","Какая модель и iOS?","Попробовали решения?"],
      casual:["Кидай модель iPhone","Обсудим этику JB?","Хочешь факт или шутку?"],
      default:["Ещё вопрос по JB?","Нужен гайд или совет?","Или просто поболтаем?"]
    };
    const pool = followUps[intent] || followUps.default;
    reply += `<br><br>💬 ${pool[Math.floor(Math.random()*pool.length)]}`;
    return reply;
  }

  // 🖥️ UI (Совместим с v4 CSS)
  const btn = document.createElement("div");
  btn.className = "jb-gpt-btn"; btn.innerHTML = "🤖"; btn.title = "JB-GPT Ассистент";
  document.body.appendChild(btn);

  const win = document.createElement("div");
  win.className = "jb-gpt-window";
  win.innerHTML = `
    <div class="jb-gpt-header">
      <div class="jb-gpt-title"><span class="dot"></span> JB-GPT <small style="opacity:0.6;font-weight:400;margin-left:4px;">v5</small></div>
      <div class="jb-gpt-controls">
        <button class="jb-gpt-ctrl" id="modeToggle" title="Режим">${chatMode==='think'?'🧠':'⚡'}</button>
        <button class="jb-gpt-ctrl" id="exportBtn" title="Экспорт">💾</button>
        <button class="jb-gpt-ctrl jb-gpt-close" title="Закрыть">×</button>
      </div>
    </div>
    <div class="jb-gpt-body" id="jbGptBody"></div>
    <div class="jb-gpt-input-area">
      <input type="text" id="jbGptInput" placeholder="Спроси про JB, модели или твики..." autocomplete="off">
      <button class="jb-gpt-mic" id="jbGptMic" title="Голосовой ввод">🎤</button>
      <button id="jbGptSend">➤</button>
    </div>
    <div class="jb-gpt-chips" id="jbGptChips"></div>
  `;
  document.body.appendChild(win);

  const body = document.getElementById("jbGptBody");
  const input = document.getElementById("jbGptInput");
  const sendBtn = document.getElementById("jbGptSend");
  const micBtn = document.getElementById("jbGptMic");
  const chipsBox = document.getElementById("jbGptChips");
  const closeBtn = win.querySelector(".jb-gpt-close");
  const modeToggle = document.getElementById("modeToggle");
  const exportBtn = document.getElementById("exportBtn");

  function showTyping() {
    const d = document.createElement("div"); d.className = "jb-gpt-typing"; d.id = "typingInd";
    d.innerHTML = "<span></span><span></span><span></span>"; body.appendChild(d); body.scrollTop = body.scrollHeight;
  }
  function hideTyping() { const t = document.getElementById("typingInd"); if(t) t.remove(); }

  function addMsg(html, sender, save = true) {
    const div = document.createElement("div"); div.className = `jb-gpt-msg ${sender}`; div.innerHTML = html;
    body.appendChild(div); body.scrollTop = body.scrollHeight;
    if(save) {
      ctx.history.push({sender, text: html.replace(/<[^>]*>/g,"").trim(), time: Date.now()});
      if(ctx.history.length > MAX_HISTORY) ctx.history.shift();
      try{localStorage.setItem(HISTORY_KEY, JSON.stringify(ctx.history));}catch(e){}
    }
  }

  function loadHistory() {
    try {
      const s = localStorage.getItem(HISTORY_KEY);
      if(s) JSON.parse(s).forEach(m => addMsg(m.text, m.sender, false));
      else addMsg("Привет! 👋 Я JB-GPT v5. Понимаю модели, инструменты, ошибки, обход детекта и философию JB. Спрашивайте смело. 😊", "bot", false);
    } catch(e) { addMsg("Привет! 👋 Я JB-GPT v5. Готов к работе. 🚀", "bot", false); }
  }

  // 🎤 Voice
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let rec = null, listening = false;
  if(SR) {
    rec = new SR(); rec.lang='ru-RU'; rec.interimResults=false;
    rec.onresult = e => { input.value = e.results[0][0].transcript; handleSend(); };
    rec.onerror = rec.onend = () => { listening=false; micBtn.classList.remove('listening'); };
  } else { micBtn.style.opacity="0.4"; micBtn.style.pointerEvents="none"; }
  micBtn.onclick = () => {
    if(!rec) return;
    if(listening) { rec.stop(); listening=false; micBtn.classList.remove('listening'); }
    else { rec.start(); listening=true; micBtn.classList.add('listening'); }
  };

  // 💾 Export
  exportBtn.onclick = () => {
    const txt = ctx.history.map(m=>`[${m.sender.toUpperCase()}] ${m.text}`).join('\n\n');
    const b = new Blob([txt],{type:'text/plain;charset=utf-8'});
    const a = document.createElement('a'); a.href=URL.createObjectURL(b);
    a.download=`jb-gpt-v5-${Date.now()}.txt`; a.click(); URL.revokeObjectURL(a.href);
  };

  // 🔘 Chips
  const chipSets = {
    greet:['Какой JB для iPhone 13?','Как скрыть JB от банков?','Ошибки при восстановлении','Лучшие твики 2026'],
    model:['А для iPhone 15?','Максимальная iOS?','Есть ли rootless?','Сложно ставить?'],
    bypass:['Работает ли Сбер?','Что если палит?','Нужен ли Choicy?','А для игр?'],
    default:['Расскажи шутку','Философия JB','Что нового в iOS 18?','Как ты работаешь?']
  };
  function renderChips(set='default') {
    chipsBox.innerHTML='';
    (chipSets[set]||chipSets.default).slice(0,4).forEach(t=>{
      const c=document.createElement('button'); c.className='jb-gpt-chip'; c.textContent=t;
      c.onclick=()=>{input.value=t; handleSend();}; chipsBox.appendChild(c);
    });
  }

  function handleSend() {
    const val = input.value.trim(); if(!val || ctx.running) return;
    addMsg(val,"user"); input.value=""; input.disabled=true; sendBtn.disabled=true; sendBtn.textContent="⏳";
    ctx.running=true; showTyping();
    setTimeout(()=>{
      const p = parseQuery(val); const r = generateReply(p);
      hideTyping(); addMsg(r,"bot"); renderChips(p.intent);
      input.disabled=false; sendBtn.disabled=false; sendBtn.textContent="➤"; input.focus(); ctx.running=false;
    }, 350 + Math.random()*250);
  }

  modeToggle.onclick = () => {
    chatMode = chatMode==='think'?'auto':'think'; localStorage.setItem('jb:chat_mode',chatMode);
    modeToggle.textContent = chatMode==='think'?'🧠':'⚡';
    addMsg(`🔄 Режим: <b>${chatMode==='think'?'Think (аналитика + риски)':'Auto (кратко + по делу)'}</b>`,"bot");
  };

  sendBtn.onclick = handleSend;
  input.onkeypress = e => { if(e.key==="Enter") handleSend(); };
  btn.onclick = () => { win.classList.toggle("active"); if(win.classList.contains("active")) input.focus(); };
  closeBtn.onclick = () => win.classList.remove("active");

  loadHistory(); renderChips();
  console.log("✅ JB-GPT v5 NeuroRule Engine Loaded");
})();
/* ================= PRELOADER CONTROLLER ================= */
(function initPreloader() {
  const pl = document.getElementById('preloader');
  if (!pl) return;
  const fill = pl.querySelector('.preloader-fill');
  let progress = 0;
  const step = () => {
    progress += Math.random() * 15 + 5;
    if (progress > 95) progress = 95;
    fill.style.width = progress + '%';
    if (progress < 95) setTimeout(step, 120 + Math.random() * 180);
  };
  step();
  window.addEventListener('load', () => {
    fill.style.width = '100%';
    setTimeout(() => { pl.classList.add('hidden'); setTimeout(() => pl.remove(), 600); }, 400);
  });
  setTimeout(() => { if (!pl.classList.contains('hidden')) { fill.style.width='100%'; pl.classList.add('hidden'); setTimeout(()=>pl.remove(),600); } }, 4500);
})();