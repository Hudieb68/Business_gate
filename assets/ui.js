/* أدوات مشتركة: أيقونات، تنسيق، إشعارات، الوضع الليلي */
(function () {
  const P = {
    building: '<path d="M3 21h18M5 21V8l7-4 7 4v13M9 21v-5h6v5M9 11h.01M15 11h.01"/>',
    chart: '<path d="M4 4v16h16M8 14l3-3 3 3 5-6"/><path d="M15 8h4v4"/>',
    scale: '<path d="M12 4v16M8 20h8M5 7h14M5 7l-2.5 6a2.5 2.5 0 0 0 5 0zM19 7l-2.5 6a2.5 2.5 0 0 0 5 0z"/>',
    study: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6M8.5 13v-1.5M11 13V9M13.5 13v-2.5"/>',
    wallet: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M16 15h2M7 6V4.5h10V6"/>',
    people: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.6a3.5 3.5 0 0 1 0 6.8M21.5 20a6 6 0 0 0-3.5-5.5"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    arrow: '<path d="M19 12H5m6-6-6 6 6 6"/>',
    chat: '<path d="M4 19.5 5.3 15A8 8 0 1 1 9 18.7z"/><path d="M9 10.5h6M9 13.5h4"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 7 8.5-7"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    out: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 8l-4 4 4 4M6 12h10"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>',
    home: '<path d="M3 11 12 4l9 7M5 10v10h14V10"/>',
    grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    send: '<path d="M20 4 3 11l7 2.5L12.5 21z"/><path d="m10 13.5 4-4"/>',
    shield: '<path d="M12 3 4.5 6v6c0 4.5 3.2 7.8 7.5 9 4.3-1.2 7.5-4.5 7.5-9V6z"/><path d="m9 12 2 2 4-4"/>',
    inbox: '<path d="M3 13h5l1.5 3h5L16 13h5"/><path d="M5 5h14l2 8v6H3v-6z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    lang: '<path d="M4 5h9M8.5 3v2M6 5c.5 4 3.5 7 7 8M11 5c-.5 4-3.5 7-7 8M13 21l4-9 4 9M14.5 18h5"/>'
  };
  const icon = (n, cls = "") => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ""}</svg>`;

  const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmtDate = (iso, withTime) => {
    if (!iso) return "";
    const d = new Date(iso);
    const o = { day: "numeric", month: "short", year: "numeric" };
    if (withTime) Object.assign(o, { hour: "numeric", minute: "2-digit" });
    return d.toLocaleString("ar-QA-u-nu-latn", o);
  };
  const ago = iso => {
    const s = (Date.now() - new Date(iso)) / 1000;
    if (s < 60) return "الآن";
    if (s < 3600) return "قبل " + Math.floor(s / 60) + " دقيقة";
    if (s < 86400) return "قبل " + Math.floor(s / 3600) + " ساعة";
    if (s < 86400 * 7) return "قبل " + Math.floor(s / 86400) + " يوم";
    return fmtDate(iso);
  };
  const badge = st => `<span class="badge st-${esc(st)}">${esc((BG_DATA.statuses[st] || {}).ar || st)}</span>`;
  const ref = id => "BG-" + id;

  const ERR = {
    "Invalid login credentials": "الإيميل أو كلمة المرور غير صحيحة.",
    "User already registered": "هذا الإيميل مسجل مسبقاً. جرّب تسجيل الدخول.",
    "Email not confirmed": "لم يتم تأكيد الإيميل بعد. افتح رسالة التأكيد في بريدك.",
    "Password should be at least 6 characters": "كلمة المرور لازم تكون 6 أحرف على الأقل."
  };
  const errMsg = e => { const m = (e && e.message) || String(e); return ERR[m] || (/rate limit/i.test(m) ? "محاولات كثيرة، انتظر قليلاً ثم أعد المحاولة." : m); };

  function toast(msg, type = "ok") {
    let box = document.getElementById("toasts");
    if (!box) { box = document.createElement("div"); box.id = "toasts"; document.body.appendChild(box); }
    const t = document.createElement("div"); t.className = "toast " + type; t.textContent = msg; box.appendChild(t);
    setTimeout(() => t.classList.add("out"), 3200); setTimeout(() => t.remove(), 3700);
  }

  // الوضع الليلي
  const root = document.documentElement;
  const getTheme = () => root.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  try { const t = localStorage.getItem("bg_theme"); if (t) root.dataset.theme = t; } catch (e) {}
  function bindTheme(btn) {
    if (!btn) return;
    const paint = () => { btn.innerHTML = icon(getTheme() === "dark" ? "sun" : "moon"); btn.title = getTheme() === "dark" ? "الوضع الفاتح" : "الوضع الليلي"; };
    paint();
    btn.addEventListener("click", () => {
      root.dataset.theme = getTheme() === "dark" ? "light" : "dark";
      try { localStorage.setItem("bg_theme", root.dataset.theme); } catch (e) {}
      paint();
    });
  }

  // الشعار: logo.png من مستودعك، وإذا ما انوجد يظهر شعار نصي بنفس الألوان
  function fixLogos() {
    document.querySelectorAll("img.logo-img").forEach(img => {
      const fb = () => { const s = document.createElement("span"); s.className = "logo-fb"; s.textContent = "BG"; img.replaceWith(s); };
      if (img.complete && !img.naturalWidth) fb(); else img.addEventListener("error", fb);
    });
  }

  function demoBanner() {
    if (BG.mode !== "demo") return;
    const b = document.createElement("div"); b.className = "demo-bar";
    b.innerHTML = `وضع تجريبي: البيانات محفوظة في متصفحك فقط. اربط Supabase من <b>assets/config.js</b> لتشغيل الحسابات الحقيقية. <button type="button">مسح بيانات التجربة</button>`;
    b.querySelector("button").onclick = () => { BG.reset(); location.reload(); };
    document.body.prepend(b);
  }

  // نافذة منبثقة بسيطة
  function modal(html, onMount) {
    const w = document.createElement("div"); w.className = "modal-wrap";
    w.innerHTML = `<div class="modal" role="dialog" aria-modal="true"><button class="icon-btn modal-x" aria-label="إغلاق">${icon("x")}</button>${html}</div>`;
    const close = () => { w.remove(); document.removeEventListener("keydown", k); };
    const k = e => { if (e.key === "Escape") close(); };
    w.addEventListener("click", e => { if (e.target === w) close(); });
    w.querySelector(".modal-x").onclick = close;
    document.addEventListener("keydown", k);
    document.body.appendChild(w);
    onMount && onMount(w.querySelector(".modal"), close);
    return close;
  }

  function confirmBox(text, yes = "تأكيد") {
    return new Promise(res => {
      modal(`<h3>${esc(text)}</h3><div class="row-end"><button class="btn ghost" data-n>تراجع</button><button class="btn danger" data-y>${esc(yes)}</button></div>`, (m, close) => {
        m.querySelector("[data-n]").onclick = () => { close(); res(false); };
        m.querySelector("[data-y]").onclick = () => { close(); res(true); };
      });
    });
  }

  function busy(btn, on) {
    if (!btn) return;
    if (on) { btn.dataset.t = btn.innerHTML; btn.disabled = true; btn.innerHTML = '<span class="spin"></span>'; }
    else { btn.disabled = false; if (btn.dataset.t) btn.innerHTML = btn.dataset.t; }
  }

  window.UI = { icon, esc, fmtDate, ago, badge, ref, errMsg, toast, bindTheme, fixLogos, demoBanner, modal, confirmBox, busy };
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-icon]").forEach(el => el.insertAdjacentHTML("afterbegin", icon(el.dataset.icon)));
    fixLogos(); demoBanner(); bindTheme(document.getElementById("themeBtn"));
  });
})();
