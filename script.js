/* =========================================================
   JB HUB 2025 — SCRIPT.JS (FULL VERSION)
   - Models 2G..11
   - 11 Tools + Guides
   - Modal (model -> tools -> guide)
   - Progress + Comments (localStorage)
   - AI Recommendations
   - PDF Export
   - Favorites + Ratings
   - Calculator + Compare
   - Global Search + Tweak Filter
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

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

  const slug = (s) => String(s||"").trim().toLowerCase().replace(/\s+/g,"-").replace(/[^\w\-а-яё]/gi,"");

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

  /* ---------------- PRELOADER ---------------- */
  const preloader = qs(".preloader");
  if (preloader) {
    window.addEventListener("load", () => setTimeout(() => preloader.classList.add("hidden"), 450));
  }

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
    const css = `
      .js-hidden{display:none!important}
      .chip{display:inline-flex;gap:6px;align-items:center;padding:6px 10px;border-radius:10px;border:1px solid var(--border);background:var(--glass);color:var(--text-soft);font-size:12px}
      .chip b{color:var(--text)}
      .row{display:flex;gap:14px;flex-wrap:wrap;align-items:center}
      .space-between{display:flex;align-items:center;justify-content:space-between;gap:12px}
      .mini-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px}
      .fav-btn{cursor:pointer;display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:12px;border:1px solid var(--border);background:var(--glass);color:var(--text-soft);transition:var(--transition)}
      .fav-btn:hover{background:rgba(255,255,255,0.08);color:var(--text)}
      .fav-btn.active{border-color:rgba(255,55,95,0.35);color:#ff375f}
      .rating-stars{display:inline-flex;gap:4px;align-items:center}
      .rating-star{cursor:pointer;font-size:16px;line-height:1;color:rgba(255,255,255,0.25);transition:var(--transition)}
      .rating-star.active{color:#ffd60a}
      .rating-meta{font-size:12px;color:var(--text-muted)}
      .ai-box{margin-top:18px;padding:14px 16px;border-radius:16px;background:rgba(168,85,247,0.10);border:1px solid rgba(168,85,247,0.25);color:#bf5af2;font-size:14px;line-height:1.5}
      .guide-block{margin-top:18px;padding:16px;border-radius:16px;background:rgba(255,255,255,0.03);border:1px solid var(--border)}
      .guide-block h4{margin-bottom:10px}
      .guide-kv{display:grid;grid-template-columns:1fr 1fr;gap:10px}
      .guide-kv div{padding:10px 12px;border-radius:14px;border:1px solid var(--border);background:var(--glass);font-size:13px;color:var(--text-soft)}
      .guide-kv strong{color:var(--text)}
      .search-dropdown{position:absolute;top:110%;left:0;width:100%;background:var(--surface);border:1px solid var(--border);border-radius:16px;box-shadow:0 20px 60px rgba(0,0,0,0.6);overflow:hidden;z-index:2000}
      .search-item{padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.06);cursor:pointer;transition:var(--transition);display:flex;gap:10px;align-items:center;justify-content:space-between}
      .search-item:last-child{border-bottom:none}
      .search-item:hover{background:rgba(79,140,255,0.12)}
      .search-type{font-size:11px;color:var(--text-muted)}
      .compare-table{display:grid;grid-template-columns:1fr 1fr;gap:18px}
      .compare-col{padding:18px;border-radius:18px;border:1px solid var(--border);background:var(--glass)}
      .compare-col h3{margin-bottom:10px}
      .compare-line{display:flex;justify-content:space-between;gap:10px;padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.06);font-size:13px;color:var(--text-soft)}
      .compare-line span:first-child{color:var(--text-muted)}
      @media(max-width:700px){.guide-kv{grid-template-columns:1fr}.compare-table{grid-template-columns:1fr}}
    `;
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
    redsn0w: { id:"redsn0w", title:"redsn0w", type:"Tethered", website:"https://ipsw.me/", manager:"Cydia", difficulty:"Средняя", time:"10–20 мин", tags:["Legacy","DFU","IPSW"],
      steps:["Скачайте redsn0w и IPSW.","Подключите iPhone.","Запустите redsn0w.","Введите DFU.","Дождитесь Cydia."],
      warnings:["Tethered: после перезагрузки нужен ПК."], prerequisites:["USB-кабель","IPSW","ПК"] },
    evasi0n: { id:"evasi0n", title:"evasi0n", type:"Untethered", website:"https://evasi0n.com/", manager:"Cydia", difficulty:"Лёгкая", time:"5–10 мин", tags:["iOS 6","1-click"],
      steps:["Сделайте бэкап.","Отключите пароль и Find My iPhone.","Подключите к ПК.","Запустите evasi0n.","Нажмите Jailbreak."],
      warnings:["Не отключайте кабель."], prerequisites:["ПК","USB"] },
    Pangu: { id:"Pangu", title:"Pangu", type:"Untethered", website:"http://www.pangu.io/", manager:"Cydia", difficulty:"Средняя", time:"10–15 мин", tags:["iOS 7–9"],
      steps:["Отключите пароль.","Включите авиарежим.","Подключите к ПК.","Запустите Pangu.","Дождитесь Cydia."],
      warnings:["Иногда нужен доступ к Фото."], prerequisites:["ПК","USB"] },
    TaiG: { id:"TaiG", title:"TaiG", type:"Untethered", website:"http://www.taig.com/", manager:"Cydia", difficulty:"Средняя", time:"10–15 мин", tags:["iOS 8"],
      steps:["Установите iTunes.","Отключите пароль.","Подключите iPhone.","Запустите TaiG.","Нажмите Start."],
      warnings:["Только Windows."], prerequisites:["Windows","iTunes"] },
    checkra1n: { id:"checkra1n", title:"checkra1n", type:"Semi-tethered", website:"https://checkra.in/", manager:"Cydia/Sileo", difficulty:"Средняя", time:"10–20 мин", tags:["A5–A11","DFU"],
      steps:["Скачайте checkra1n.","Подключите iPhone.","Запустите checkra1n.","Введите DFU.","Установите менеджер."],
      warnings:["После перезагрузки нужен ПК.","A11: отключите пароль."], prerequisites:["macOS/Linux","USB"] },
    unc0ver: { id:"unc0ver", title:"unc0ver", type:"Semi-untethered", website:"https://unc0ver.dev/", manager:"Cydia", difficulty:"Лёгкая", time:"5–15 мин", tags:["AltStore","iOS 11–14"],
      steps:["Скачайте IPA.","Установите AltStore.","Подпишите unc0ver.","Откройте и нажмите Jailbreak.","Повторите после перезагрузки."],
      warnings:["Переподпись каждые 7 дней."], prerequisites:["AltStore"] },
    Chimera: { id:"Chimera", title:"Chimera", type:"Semi-untethered", website:"https://chimera.coolstar.org/", manager:"Sileo", difficulty:"Средняя", time:"10–15 мин", tags:["iOS 12","Sileo"],
      steps:["Скачайте IPA.","Установите через AltStore.","Откройте Chimera.","Нажмите Jailbreak.","Sileo установится."],
      warnings:["Использует Sileo."], prerequisites:["AltStore"] },
    Odyssey: { id:"Odyssey", title:"Odyssey", type:"Semi-untethered", website:"https://theodyssey.dev/", manager:"Sileo", difficulty:"Средняя", time:"10–15 мин", tags:["iOS 13"],
      steps:["Скачайте IPA.","Установите через AltStore.","Откройте Odyssey.","Нажмите Jailbreak."],
      warnings:["Повторите после перезагрузки."], prerequisites:["AltStore"] },
    Taurine: { id:"Taurine", title:"Taurine", type:"Semi-untethered", website:"https://taurine.app/", manager:"Sileo", difficulty:"Средняя", time:"10–15 мин", tags:["iOS 14"],
      steps:["Скачайте IPA.","Установите через AltStore.","Откройте Taurine.","Нажмите Jailbreak."],
      warnings:["Повторите после перезагрузки."], prerequisites:["AltStore"] },
    palera1n: { id:"palera1n", title:"palera1n", type:"Semi-tethered / Rootless", website:"https://palera.in/", manager:"Sileo", difficulty:"Сложная", time:"15–30 мин", tags:["A8–A11","iOS 15–17"],
      steps:["Скачайте palera1n.","Запустите в терминале.","Введите DFU.","Дождитесь завершения.","Установите Sileo."],
      warnings:["Нужен ПК после перезагрузки."], prerequisites:["macOS/Linux","Терминал"] },
    Dopamine: { id:"Dopamine", title:"Dopamine", type:"Rootless", website:"https://ellekit.space/dopamine/", manager:"Sileo", difficulty:"Средняя", time:"7–15 мин", tags:["Rootless","iOS 15–16"],
      steps:["Скачайте IPA.","Установите через TrollStore/AltStore.","Откройте Dopamine.","Нажмите Jailbreak."],
      warnings:["Rootless: старые твики могут не работать."], prerequisites:["TrollStore/AltStore"] }
  };

  /* ---------------- COMPATIBILITY ---------------- */
  const COMPAT = {
    "iPhone 2G": ["redsn0w"], "iPhone 3G": ["redsn0w"], "iPhone 3GS": ["redsn0w"],
    "iPhone 4": ["redsn0w","evasi0n","Pangu"], "iPhone 4s": ["evasi0n","Pangu","TaiG"],
    "iPhone 5": ["evasi0n","Pangu","TaiG"], "iPhone 5c": ["Pangu","TaiG"], "iPhone 5s": ["Pangu","TaiG","checkra1n"],
    "iPhone 6": ["Pangu","TaiG","checkra1n","Chimera"], "iPhone 6 Plus": ["Pangu","TaiG","checkra1n","Chimera"],
    "iPhone 6s": ["checkra1n","unc0ver","Odyssey","Taurine"], "iPhone 6s Plus": ["checkra1n","unc0ver","Odyssey","Taurine"],
    "iPhone SE 1gen": ["checkra1n","unc0ver","Odyssey","Taurine"],
    "iPhone 7": ["checkra1n","unc0ver","Odyssey","Taurine","palera1n"], "iPhone 7 Plus": ["checkra1n","unc0ver","Odyssey","Taurine","palera1n"],
    "iPhone 8": ["checkra1n","unc0ver","Odyssey","Taurine","palera1n"], "iPhone 8 Plus": ["checkra1n","unc0ver","Odyssey","Taurine","palera1n"],
    "iPhone X": ["checkra1n","unc0ver","Odyssey","Taurine","palera1n"],
    "iPhone XR": ["unc0ver","Chimera","Odyssey","Taurine","Dopamine"],
    "iPhone 11": ["unc0ver","Odyssey","Taurine","Dopamine"]
  };

  /* ---------------- FAVORITES & RATINGS ---------------- */
  const FAV_KEY = "jb:fav:v1", RAT_KEY = "jb:rat:v1";
  const getFav = () => storage.get(FAV_KEY, { tools:[], tweaks:[] });
  const setFav = (v) => storage.set(FAV_KEY, v);
  const getRat = () => storage.get(RAT_KEY, { items:{} });
  const setRat = (r) => storage.set(RAT_KEY, r);
  const isFavTool = (id) => getFav().tools.includes(id);
  const isFavTweak = (id) => getFav().tweaks.includes(id);
  const toggleFavTool = (id) => {
    const f = getFav();
    if (f.tools.includes(id)) f.tools = f.tools.filter(x=>x!==id); else f.tools.push(id);
    setFav(f); showToast(f.tools.includes(id) ? "В избранное" : "Убрано");
  };
  const toggleFavTweak = (id) => {
    const f = getFav();
    if (f.tweaks.includes(id)) f.tweaks = f.tweaks.filter(x=>x!==id); else f.tweaks.push(id);
    setFav(f); showToast(f.tweaks.includes(id) ? "В избранное" : "Убрано");
  };
  const setRating = (id, v) => { const r = getRat(); r.items[id] = v; setRat(r); showToast("Оценка сохранена"); };
  const getRating = (id) => getRat().items[id] || 0;
  const renderStars = (cur) => Array.from({length:5}).map((_,i)=>`<span class="rating-star ${i<cur?'active':''}" data-star="${i+1}">★</span>`).join("");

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
      if (t==="Dopamine") return 100; if (t==="palera1n") return 90; if (t==="unc0ver") return 80;
      if (t==="Taurine") return 75; if (t==="Odyssey") return 70; if (t==="checkra1n") return 60;
      if (t==="Chimera") return 58; if (t==="TaiG") return 40; if (t==="Pangu") return 38;
      if (t==="evasi0n") return 36; if (t==="redsn0w") return 20; return 10;
    };
    return [...tools].sort((a,b)=>priority(b)-priority(a))[0] || null;
  }
  function aiMessage(modelName, toolId) {
    const rec = recommendTool(modelName);
    if (!toolId) return rec ? `Рекомендация: ${rec} (если iOS поддерживается). Сделайте бэкап.` : "Выберите модель.";
    const t = TOOLS[toolId]; if (!t) return "Нет данных.";
    const extra = [];
    if (["checkra1n","palera1n"].includes(toolId)) extra.push("Нужен ПК и DFU."); else extra.push("После перезагрузки активируйте через приложение.");
    if (toolId==="Dopamine") extra.push("Rootless: ищите совместимые твики.");
    if (rec && rec!==toolId) extra.push(`Альтернатива: ${rec}.`);
    return `${t.title}: ${t.type}. ${extra.join(" ")}`;
  }

  /* ---------------- EXPORT PDF ---------------- */
  function exportPDF({ modelName, toolId, title, steps, meta, warnings, prereq }) {
    const w = window.open("","_blank");
    if (!w) { showToast("Разрешите всплывающие окна"); return; }
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>${title}</title>
      <style>body{font-family:-apple-system,sans-serif;padding:28px;color:#111}h1{font-size:22px;margin:0 0 10px}.meta{margin:0 0 18px;color:#333;font-size:13px}.box{border:1px solid #ddd;border-radius:12px;padding:14px;margin:14px 0}ol{padding-left:18px}li{margin:6px 0;line-height:1.45}.tag{display:inline-block;margin-right:8px;padding:4px 8px;border-radius:999px;background:#f2f2f2;font-size:12px}</style></head>
      <body><h1>${title}</h1><div class="meta"><span class="tag">Модель: ${modelName}</span><span class="tag">Инструмент: ${toolId}</span>${meta?.type?`<span class="tag">Тип: ${meta.type}</span>`:""}${meta?.difficulty?`<span class="tag">Сложность: ${meta.difficulty}</span>`:""}${meta?.time?`<span class="tag">Время: ${meta.time}</span>`:""}</div>
      ${prereq?.length?`<div class="box"><strong>Перед началом</strong><ul>${prereq.map(x=>`<li>${x}</li>`).join("")}</ul></div>`:""}
      <div class="box"><strong>Шаги</strong><ol>${steps.map(s=>`<li>${s}</li>`).join("")}</ol></div>
      ${warnings?.length?`<div class="box"><strong>Важно</strong><ul>${warnings.map(x=>`<li>${x}</li>`).join("")}</ul></div>`:""}
      <script>window.onload=()=>{window.print();}<\/script></body></html>`;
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
        actions.innerHTML = `<div class="rating-stars" data-rate-id="tweak:${tweakId}">${renderStars(getRating("tweak:"+tweakId))}<span class="rating-meta"></span></div><button class="fav-btn" type="button" data-fav-tweak="${tweakId}" title="В избранное">♥</button>`;
        card.appendChild(actions);
      }
      const fav = qs("[data-fav-tweak]", actions); if (fav) fav.classList.toggle("active", isFavTweak(tweakId));
      const meta = qs(".rating-meta", actions); if (meta) meta.textContent = getRating("tweak:"+tweakId) ? `${getRating("tweak:"+tweakId)}/5` : "оценить";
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
        qsa(".tweak-card").forEach(card => { card.style.display = filter==="all" || card.dataset.category===filter ? "" : "none"; });
      });
    });
  }
  initTweakFilter();

  /* ---------------- CUSTOM SELECT ---------------- */
  function initCustomSelects() {
    qsa(".custom-select").forEach(select => {
      const trigger = qs(".select-trigger", select); const options = qs(".select-options", select); if (!trigger || !options) return;
      trigger.addEventListener("click", e => {
        e.stopPropagation(); qsa(".custom-select").forEach(s => { if (s!==select) s.classList.remove("active"); }); select.classList.toggle("active");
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
        const meta = TOOLS[t] || { title:t, type:"—" };
        return `<div class="calc-item available"><div style="display:flex;flex-direction:column;gap:4px"><strong style="color:var(--text)">${meta.title||t}</strong><span style="color:var(--text-muted);font-size:12px">${meta.type||""}</span></div><div class="row">${rec===t?`<span class="badge badge-green">Рекомендуется</span>`:""}<button class="btn btn-outline btn-mini" type="button" data-open-guide="${modelName}|${t}">Гайд</button></div></div>`;
      }).join("") : `<p style="color:var(--text-soft)">Нет данных.</p>`;
      out.innerHTML = `<div class="glass-card"><div class="space-between"><div><h3 style="margin-bottom:6px">${modelName}</h3><div class="row"><span class="chip"><strong>Чип</strong>: ${model?.chip||"—"}</span><span class="chip"><strong>Макс iOS</strong>: ${model?.maxIOS||"—"}</span></div></div><div class="ai-box" style="margin-top:0;max-width:340px">${aiMessage(modelName,null)}</div></div><div style="margin-top:18px">${toolsHtml}</div></div>`;
      qsa("[data-open-guide]", out).forEach(b => { b.addEventListener("click", () => { const [m,t] = b.getAttribute("data-open-guide").split("|"); openGuideFlow(m,t); }); });
    });
  }
  initCalculator();

  /* ---------------- COMPARE ---------------- */
  function initCompare() {
    const sel1 = qs("#compareSelect1"), sel2 = qs("#compareSelect2"), btn = qs("#compareBtn"), out = qs("#compareResult"); if (!btn || !out) return;
    const getVal = sel => sel?.classList.contains("custom-select") ? sel.dataset.value||"" : sel?.value||"";
    btn.addEventListener("click", () => {
      const t1 = getVal(sel1), t2 = getVal(sel2); if (!t1||!t2) { out.innerHTML = `<div class="glass-card"><p style="color:#ff453a">Выберите два инструмента</p></div>`; return; }
      const A = TOOLS[t1]||{title:t1}, B = TOOLS[t2]||{title:t2};
      out.innerHTML = `<div class="glass-card"><h3 style="margin-bottom:14px">${A.title} vs ${B.title}</h3><div class="compare-table"><div class="compare-col"><h3>${A.title}</h3><div class="compare-line"><span>Тип</span><span>${A.type||"—"}</span></div><div class="compare-line"><span>Менеджер</span><span>${A.manager||"—"}</span></div><div class="compare-line"><span>Сложность</span><span>${A.difficulty||"—"}</span></div><div class="compare-line"><span>Время</span><span>${A.time||"—"}</span></div></div><div class="compare-col"><h3>${B.title}</h3><div class="compare-line"><span>Тип</span><span>${B.type||"—"}</span></div><div class="compare-line"><span>Менеджер</span><span>${B.manager||"—"}</span></div><div class="compare-line"><span>Сложность</span><span>${B.difficulty||"—"}</span></div><div class="compare-line"><span>Время</span><span>${B.time||"—"}</span></div></div></div><div class="mini-actions"><button class="btn btn-primary btn-mini" type="button" data-compare-open="${t1}">Гайд: ${A.title}</button><button class="btn btn-outline btn-mini" type="button" data-compare-open="${t2}">Гайд: ${B.title}</button></div></div>`;
      qsa("[data-compare-open]", out).forEach(b => { b.addEventListener("click", () => openToolInfoOnly(b.getAttribute("data-compare-open"))); });
    });
  }
  initCompare();

  /* ---------------- GLOBAL SEARCH ---------------- */
  function buildSearchIndex() {
    const items = [];
    MODELS.forEach(m => items.push({ type:"Модель", key:m.name.toLowerCase(), label:m.name, action:()=>{ const onModels = location.pathname.endsWith("models.html"); if (!onModels){location.href="models.html";return;} const card = qsa(".model-card").find(c=>(c.dataset.model||qs("h3",c)?.textContent||"").trim()===m.name); card?.scrollIntoView({behavior:"smooth",block:"center"}); }}));
    Object.values(TOOLS).forEach(t => items.push({ type:"Инструмент", key:t.title.toLowerCase(), label:t.title, action:()=>openToolInfoOnly(t.id) }));
    qsa(".tweak-card").forEach(card => { const name = qs("h3",card)?.textContent?.trim(); if (!name) return; items.push({ type:"Твик", key:name.toLowerCase(), label:name, action:()=>{ const sec = qs("#tweaks"); sec?.scrollIntoView({behavior:"smooth"}); card.style.outline="2px solid rgba(79,140,255,0.5)"; setTimeout(()=>card.style.outline="",1200); }}); });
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
      dropdown.innerHTML = list.slice(0,10).map((it,i)=>`<div class="search-item" data-i="${i}"><div><div style="font-weight:600;color:var(--text)">${it.label}</div><div class="search-type">${it.type}</div></div><div style="color:var(--text-muted);font-size:12px">Enter</div></div>`).join("");
      wrap.appendChild(dropdown);
      qsa(".search-item", dropdown).forEach(row => { row.addEventListener("click", ()=>{ const idx = Number(row.dataset.i); list[idx]?.action?.(); close(); input.blur(); }); });
    };
    input.addEventListener("focus", ()=>{ index = buildSearchIndex(); });
    input.addEventListener("input", ()=>{ const q = input.value.trim().toLowerCase(); if (!q){close();return;} render(index.filter(it=>it.key.includes(q))); });
    input.addEventListener("keydown", e => { if (e.key==="Escape"){close();input.blur();} if (e.key==="Enter"){ const first = dropdown?qs(".search-item",dropdown):null; if (first) first.click(); }});
    document.addEventListener("click", e => { if (!wrap.contains(e.target)) close(); });
    document.addEventListener("keydown", e => { if (e.key==="/" && document.activeElement!==input && !modal.classList.contains("active")){ e.preventDefault(); input.focus(); }});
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
    const model = modelByName[modelName]; const tools = COMPAT[modelName]||[]; const rec = recommendTool(modelName);
    const toolsList = tools.length ? tools.map(t => {
      const meta = TOOLS[t]||{title:t,type:"—"}; const recBadge = rec===t?`<span class="badge badge-green">Рекомендуется</span>`:"";
      const favActive = isFavTool(t)?"active":"";
      return `<div class="modal-tool-btn" data-tool="${t}" style="justify-content:space-between"><div style="display:flex;flex-direction:column;gap:4px"><strong style="color:var(--text)">${meta.title}</strong><span style="color:var(--text-muted);font-size:12px">${meta.type||""}</span></div><div class="row">${recBadge}<button class="fav-btn ${favActive}" type="button" data-fav-tool="${t}" title="В избранное">♥</button></div></div>`;
    }).join("") : `<p style="color:var(--text-soft)">Нет данных.</p>`;
    modalBody.innerHTML = `<div class="space-between"><div><div class="guide-title">${modelName}</div><div class="row" style="margin-top:10px"><span class="chip"><strong>Чип</strong>: ${model?.chip||"—"}</span><span class="chip"><strong>Макс iOS</strong>: ${model?.maxIOS||"—"}</span></div></div></div><div class="ai-box">${aiMessage(modelName,null)}</div><div class="guide-block"><h4>Доступные инструменты</h4><div class="modal-tools" style="gap:12px">${toolsList}</div></div>`;
    qsa("[data-tool]", modalBody).forEach(row => { row.addEventListener("click", e => { const toolId = row.getAttribute("data-tool"); if (!toolId||e.target.closest("[data-fav-tool]")) return; openGuideFlow(modelName, toolId); }); });
    qsa("[data-fav-tool]", modalBody).forEach(b => { b.addEventListener("click", e => { e.stopPropagation(); const toolId = b.getAttribute("data-fav-tool"); toggleFavTool(toolId); b.classList.toggle("active", isFavTool(toolId)); }); });
    openModal();
  }

  function openToolInfoOnly(toolId) {
    const t = TOOLS[toolId]; if (!t) { modalBody.innerHTML = `<div class="glass-card"><h3>${toolId}</h3><p>Нет данных.</p></div>`; openModal(); return; }
    const favActive = isFavTool(toolId)?"active":""; const ratingId = "tool:"+toolId; const current = getRating(ratingId);
    modalBody.innerHTML = `<div class="space-between"><div><div class="guide-title">${t.title}</div><div style="color:var(--text-soft);margin-top:6px">${t.type}</div></div><button class="fav-btn ${favActive}" type="button" data-fav-tool="${toolId}" title="В избранное">♥</button></div><div class="guide-block"><h4>Информация</h4><div class="guide-kv"><div><strong>Менеджер</strong>: ${t.manager||"—"}</div><div><strong>Сложность</strong>: ${t.difficulty||"—"}</div><div><strong>Время</strong>: ${t.time||"—"}</div><div><strong>Сайт</strong>: ${t.website?`<a href="${t.website}" target="_blank" rel="noopener">открыть</a>`:"—"}</div></div></div><div class="guide-block"><h4>Оценка</h4><div class="rating-stars" data-rating="${ratingId}">${renderStars(current)}<span class="rating-meta">${current?`${current}/5`:"оценить"}</span></div></div><div class="ai-box">${aiMessage("",toolId)}</div><div class="mini-actions"><button class="btn btn-primary btn-mini" type="button" data-open-tool-guide="${toolId}">Гайд (выбрать модель)</button>${t.website?`<a class="btn btn-outline btn-mini" href="${t.website}" target="_blank" rel="noopener">Сайт</a>`:""}</div>`;
    qs("[data-fav-tool]", modalBody)?.addEventListener("click", ()=>{ toggleFavTool(toolId); qs("[data-fav-tool]", modalBody)?.classList.toggle("active", isFavTool(toolId)); });
    qsa(".rating-star", modalBody).forEach(star => { star.addEventListener("click", ()=>{ const val = Number(star.dataset.star); setRating(ratingId, val); const wrap = qs(`[data-rating="${ratingId}"]`, modalBody); if (wrap) wrap.innerHTML = renderStars(val)+`<span class="rating-meta">${val}/5</span>`; showToast("Оценка сохранена"); }); });
    qs("[data-open-tool-guide]", modalBody)?.addEventListener("click", ()=>openPickModelForTool(toolId));
    openModal();
  }

  function openPickModelForTool(toolId) {
    const list = MODELS.map(m=>`<div class="modal-tool-btn" data-pick-model="${m.name}"><strong>${m.name}</strong><span style="color:var(--text-muted);font-size:12px">Чип ${m.chip} • iOS ${m.maxIOS}</span></div>`).join("");
    modalBody.innerHTML = `<button class="btn btn-outline btn-mini" type="button" id="pickBack">← Назад</button><div class="guide-title" style="margin-top:12px">Выберите модель для ${toolId}</div><div class="guide-block"><div class="modal-tools">${list}</div></div>`;
    qs("#pickBack", modalBody)?.addEventListener("click", ()=>openToolInfoOnly(toolId));
    qsa("[data-pick-model]", modalBody).forEach(row => { row.addEventListener("click", ()=>{ const modelName = row.getAttribute("data-pick-model"); openGuideFlow(modelName, toolId); }); });
  }

  function openGuideFlow(modelName, toolId) {
    const tool = TOOLS[toolId]; const model = modelByName[modelName]; const compat = COMPAT[modelName]||[];
    if (!compat.includes(toolId)) {
      modalBody.innerHTML = `<div class="glass-card"><h3>${modelName} + ${toolId}</h3><p style="color:var(--text-soft)">Инструмент не совместим (или зависит от iOS).</p><div class="mini-actions"><button class="btn btn-outline btn-mini" id="backToTools">Назад</button></div></div>`;
      qs("#backToTools", modalBody)?.addEventListener("click", ()=>openModelTools(modelName)); openModal(); return;
    }
    if (!tool) { modalBody.innerHTML = `<div class="glass-card"><h3>${toolId}</h3><p>Нет гайда.</p></div>`; openModal(); return; }
    const progressKey = `jb:prog:${modelName}:${toolId}`; const doneArr = storage.get(progressKey, []).map(Boolean);
    const steps = tool.steps||[]; const ensured = steps.map((_,i)=>Boolean(doneArr[i]));
    const commentsKey = `jb:comm:${modelName}:${toolId}`; const comments = storage.get(commentsKey, []);
    const ratingId = "tool:"+toolId; const currentRating = getRating(ratingId); const favActive = isFavTool(toolId)?"active":"";
    const stepsHtml = steps.map((s,i)=>{ const done = ensured[i]?"done":""; return `<li class="${done}" data-step="${i}"><span class="step-num">${i+1}</span><span>${s}</span></li>`; }).join("");
    const warningsHtml = (tool.warnings||[]).map(w=>`<div class="modal-warning">Важно: ${w}</div>`).join("");
    const prereqHtml = (tool.prerequisites||[]).map(x=>`<li>${x}</li>`).join("") || "<li>Сделайте бэкап</li><li>Проверьте iOS</li>";
    const ai = aiMessage(modelName, toolId);
    modalBody.innerHTML = `<div class="space-between"><button class="btn btn-outline btn-mini" type="button" id="guideBack">← Назад</button><div class="row"><button class="fav-btn ${favActive}" type="button" id="guideFav" title="В избранное">♥</button></div></div><div class="guide-header" style="margin-top:14px"><div class="guide-title">${tool.title}</div><div style="color:var(--text-soft);margin-top:6px">для ${modelName}</div><div class="row" style="margin-top:12px"><span class="chip"><strong>Тип</strong>: ${tool.type}</span><span class="chip"><strong>Менеджер</strong>: ${tool.manager||"—"}</span><span class="chip"><strong>Сложность</strong>: ${tool.difficulty||"—"}</span><span class="chip"><strong>Время</strong>: ${tool.time||"—"}</span>${model?`<span class="chip"><strong>Чип</strong>: ${model.chip}</span>`:""}${model?`<span class="chip"><strong>Макс iOS</strong>: ${model.maxIOS}</span>`:""}</div><div class="guide-block" style="margin-top:16px"><h4>Оценка</h4><div class="rating-stars" data-rating="${ratingId}">${renderStars(currentRating)}<span class="rating-meta">${currentRating?`${currentRating}/5`:"оценить"}</span></div></div></div><div class="ai-box">${ai}</div><div class="guide-block"><h4>Прогресс</h4><div class="guide-progress-bar"><div class="guide-progress-fill" id="progFill"></div></div><div class="kbd-hint">Клик по шагу отмечает его выполненным.</div></div><div class="guide-block"><h4>Перед началом</h4><ul style="padding-left:18px;color:var(--text-soft);line-height:1.6">${prereqHtml}</ul></div><div class="guide-block"><h4>Шаги</h4><ul class="modal-steps" id="stepList">${stepsHtml}</ul><div class="mini-actions">${tool.website?`<a class="btn btn-outline btn-mini" href="${tool.website}" target="_blank" rel="noopener">Сайт</a>`:""}${tool.website?`<button class="btn btn-outline btn-mini" type="button" id="copyLink">Копировать ссылку</button>`:""}<button class="btn btn-primary btn-mini" type="button" id="exportPdf">Экспорт PDF</button></div>${warningsHtml}</div><div class="guide-block"><h4>Комментарии</h4><div class="comment-form"><input class="comment-input" id="cName" placeholder="Имя" /><textarea class="comment-input" id="cText" rows="3" placeholder="Комментарий"></textarea><button class="btn btn-primary btn-mini" type="button" id="cSend">Отправить</button></div><div class="comment-list" id="cList"></div></div>`;
    qs("#guideBack", modalBody)?.addEventListener("click", ()=>openModelTools(modelName));
    qs("#guideFav", modalBody)?.addEventListener("click", ()=>{ toggleFavTool(toolId); qs("#guideFav", modalBody)?.classList.toggle("active", isFavTool(toolId)); });
    qsa(".rating-star", modalBody).forEach(star => { star.addEventListener("click", ()=>{ const val = Number(star.dataset.star); setRating(ratingId, val); const wrap = qs(`[data-rating="${ratingId}"]`, modalBody); if (wrap) wrap.innerHTML = renderStars(val)+`<span class="rating-meta">${val}/5</span>`; showToast("Оценка сохранена"); }); });
    const stepEls = qsa("[data-step]", modalBody); const fill = qs("#progFill", modalBody);
    const updateProgress = () => { const done = stepEls.filter(li=>li.classList.contains("done")).length; const pct = stepEls.length?Math.round((done/stepEls.length)*100):0; if (fill) fill.style.width = pct+"%"; storage.set(progressKey, stepEls.map(li=>li.classList.contains("done"))); };
    stepEls.forEach(li => { li.style.cursor = "pointer"; li.addEventListener("click", ()=>{ li.classList.toggle("done"); updateProgress(); }); });
    updateProgress();
    qs("#copyLink", modalBody)?.addEventListener("click", async ()=>{ if (!tool.website) return; try { await navigator.clipboard.writeText(tool.website); showToast("Ссылка скопирована"); } catch { showToast("Не удалось"); }});
    qs("#exportPdf", modalBody)?.addEventListener("click", ()=>{ exportPDF({ modelName, toolId, guideTitle: `${tool.title} — ${modelName}`, steps: tool.steps||[], meta:{type:tool.type,difficulty:tool.difficulty,time:tool.time}, warnings:tool.warnings||[], prerequisites:tool.prerequisites||[] }); });
    const listEl = qs("#cList", modalBody);
    const renderComments = () => { const arr = storage.get(commentsKey, []); if (!listEl) return; if (!arr.length){ listEl.innerHTML = `<p style="color:var(--text-muted);font-size:13px">Комментариев пока нет.</p>`; return; } listEl.innerHTML = arr.map((c,i)=>`<div class="comment-item"><div class="space-between"><div><div class="comment-name">${c.name}</div><div class="comment-text">${c.text}</div></div><button class="btn btn-outline btn-mini" type="button" data-del-comment="${i}">Удалить</button></div></div>`).join(""); qsa("[data-del-comment]", listEl).forEach(b => { b.addEventListener("click", ()=>{ const idx = Number(b.getAttribute("data-del-comment")); const arr2 = storage.get(commentsKey, []); arr2.splice(idx,1); storage.set(commentsKey, arr2); renderComments(); showToast("Удалён"); }); }); };
    renderComments();
    qs("#cSend", modalBody)?.addEventListener("click", ()=>{ const name = (qs("#cName", modalBody)?.value||"").trim(); const text = (qs("#cText", modalBody)?.value||"").trim(); if (!name||!text){ showToast("Введите имя и комментарий"); return; } const arr = storage.get(commentsKey, []); arr.unshift({name,text,ts:Date.now()}); storage.set(commentsKey, arr); qs("#cName", modalBody).value = ""; qs("#cText", modalBody).value = ""; renderComments(); showToast("Комментарий добавлен"); });
    openModal();
  }

  /* ---------------- BIND MODEL CARDS ---------------- */
  qsa(".model-card").forEach(card => {
    card.addEventListener("click", ()=>{
      const modelName = card.dataset.model || qs("h3",card)?.textContent?.trim() || card.textContent.trim();
      openModelTools(modelName);
    });
  });

  /* ---------------- BIND TOOL CARDS ---------------- */
  qsa("#tools .glass-card").forEach(card => {
    const name = qs("h3",card)?.textContent?.trim(); if (!name) return;
    let toolId = Object.keys(TOOLS).find(k=>TOOLS[k].title.toLowerCase()===name.toLowerCase());
    if (!toolId) toolId = Object.keys(TOOLS).find(k=>k.toLowerCase()===name.toLowerCase());
    if (!toolId) return;
    card.style.cursor = "pointer";
    card.addEventListener("click", ()=>openToolInfoOnly(toolId));
  });

  /* ---------------- COUNTERS ANIMATION ---------------- */
  const counters = qsa(".counter-number");
  let counted = false;
  if (counters.length) {
    const counterObs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && !counted) {
        counted = true;
        counters.forEach(counter => {
          const target = parseInt(counter.dataset.target||"0");
          let current = 0; const step = Math.ceil(target/40);
          const timer = setInterval(()=>{ current += step; if (current>=target){ current=target; clearInterval(timer); } counter.textContent = current+"+"; }, 40);
        });
      }
    });
    counterObs.observe(counters[0]);
  }

});
/* ===========================
   TELEGRAM POPUP
=========================== */

(function initTgPopup() {
    const popup = document.getElementById('tgPopup');
    const closeBtn = document.getElementById('tgPopupClose');
    const laterBtn = document.getElementById('tgPopupLater');
    const TG_KEY = 'jbhub:tg_popup_shown';
    
    // Показываем только если пользователь ещё не закрывал
    const shown = localStorage.getItem(TG_KEY);
    
    if (!shown) {
        // Показываем через 2 секунды после загрузки
        setTimeout(() => {
            if (popup) {
                popup.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        }, 2000);
    }
    
    // Закрытие
    function closePopup() {
        if (popup) {
            popup.classList.remove('active');
            document.body.style.overflow = '';
            localStorage.setItem(TG_KEY, 'true');
        }
    }
    
    closeBtn?.addEventListener('click', closePopup);
    laterBtn?.addEventListener('click', closePopup);
    
    // Закрытие по клику вне
    popup?.addEventListener('click', e => {
        if (e.target === popup) closePopup();
    });
    
    // Закрытие по Escape
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && popup?.classList.contains('active')) {
            closePopup();
        }
    });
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
    
    // ОФИЦИАЛЬНАЯ ИКОНКА TELEGRAM (SVG)
    btn.innerHTML = `
        <svg viewBox="0 0 24 24" width="28" height="28" fill="white">
            <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.16.16-.295.295-.605.295l.213-3.054 5.56-5.022c.242-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.941z"/>
        </svg>
        <span class="tg-tooltip">Наш Telegram</span>
    `;
    
    document.body.appendChild(btn);
    
    btn.style.opacity = '0';
    btn.style.transform = 'translateX(-20px)';
    
    setTimeout(() => {
        btn.style.transition = 'all 0.4s ease';
        btn.style.opacity = '1';
        btn.style.transform = 'translateX(0)';
    }, 500);
})();