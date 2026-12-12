/* ============================================================
   طبقة البيانات: Supabase (حقيقي) أو وضع تجريبي (المتصفح فقط)
   كل الصفحات تتعامل مع window.BG فقط
   ============================================================ */
(function () {
  const C = window.BG_CONFIG;
  const ADMIN = (C.ADMIN_EMAIL || "").trim().toLowerCase();
  const live = !!(C.SUPABASE_URL && C.SUPABASE_ANON_KEY && window.supabase);
  const isAdminEmail = e => !!e && e.trim().toLowerCase() === ADMIN;
  const base = location.href.replace(/[^/]*([?#].*)?$/, "");

  async function notify(subject, fields) {
    if (!C.FORMSPREE_URL || !live) return;
    try {
      await fetch(C.FORMSPREE_URL, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ _subject: subject, ...fields }) });
    } catch (e) { /* التنبيه اختياري */ }
  }

  /* ---------------- Supabase ---------------- */
  function liveApi() {
    const sb = window.supabase.createClient(C.SUPABASE_URL, C.SUPABASE_ANON_KEY);
    const ok = r => { if (r.error) throw new Error(r.error.message); return r.data; };
    let me = null;
    const api = {
      mode: "live", sb,
      async session() {
        const { data } = await sb.auth.getSession();
        const u = data.session && data.session.user;
        if (!u) return (me = null);
        const p = await sb.from("profiles").select("*").eq("id", u.id).maybeSingle();
        me = { id: u.id, email: u.email, profile: p.data || {}, admin: isAdminEmail(u.email) };
        return me;
      },
      async signUp({ email, password, full_name, phone, company }) {
        const r = await sb.auth.signUp({ email, password,
          options: { data: { full_name, phone, company }, emailRedirectTo: base + "account.html" } });
        ok(r); return { needsConfirm: !r.data.session };
      },
      async signIn(email, password) { ok(await sb.auth.signInWithPassword({ email, password })); return api.session(); },
      async signOut() { await sb.auth.signOut(); me = null; },
      async resetPassword(email) { ok(await sb.auth.resetPasswordForEmail(email, { redirectTo: base + "login.html#reset" })); },
      async setNewPassword(pw) { ok(await sb.auth.updateUser({ password: pw })); },
      onRecovery(cb) { sb.auth.onAuthStateChange(e => { if (e === "PASSWORD_RECOVERY") cb(); }); },
      async updateProfile(f) { ok(await sb.from("profiles").update(f).eq("id", me.id)); Object.assign(me.profile, f); },
      async myRequests() { return ok(await sb.from("requests").select("*").order("created_at", { ascending: false })); },
      async createRequest(r) {
        const row = ok(await sb.from("requests").insert({ ...r, user_id: me.id }).select().single());
        const s = window.BG_DATA.service(r.service);
        notify("طلب استشارة جديد BG-" + row.id, { ref: "BG-" + row.id, name: me.profile.full_name, email: me.email,
          phone: me.profile.phone, service: s ? s.ar.t : r.service, sub: window.BG_DATA.subName(r.service, r.sub_service), details: r.details });
        return row;
      },
      async cancelRequest(id) { ok(await sb.rpc("cancel_request", { rid: id })); },
      async messages(rid) { return ok(await sb.from("messages").select("*").eq("request_id", rid).order("created_at")); },
      async sendMessage(rid, body) {
        return ok(await sb.from("messages").insert({ request_id: rid, sender_id: me.id, is_admin: me.admin, body, kind: "msg" }).select().single());
      },
      async createLead(l) { ok(await sb.from("leads").insert(l)); notify("طلب تواصل من الموقع", l); },
      // ---- أدمن ----
      async allRequests() {
        return ok(await sb.from("requests").select("*, profiles(full_name,email,phone,company)").order("created_at", { ascending: false }));
      },
      async setStatus(id, status) {
        ok(await sb.from("requests").update({ status, updated_at: new Date().toISOString() }).eq("id", id));
        ok(await sb.from("messages").insert({ request_id: id, sender_id: me.id, is_admin: true, body: status, kind: "status" }));
      },
      async allClients() { return ok(await sb.from("profiles").select("*, requests(count)").order("created_at", { ascending: false })); },
      async allLeads() { return ok(await sb.from("leads").select("*").order("created_at", { ascending: false })); },
      async setLeadStatus(id, status) { ok(await sb.from("leads").update({ status }).eq("id", id)); }
    };
    return api;
  }

  /* ---------------- الوضع التجريبي ---------------- */
  function demoApi() {
    const KEY = "bg_demo_v1";
    let mem = null;
    const now = () => new Date().toISOString();
    const ago = (d, h = 0) => new Date(Date.now() - d * 864e5 - h * 36e5).toISOString();
    const uid = () => Math.random().toString(36).slice(2, 10);
    function seed() {
      const u = [
        { id: "u1", email: "khalid@example.com", password: "demo1234", full_name: "خالد المهندي", phone: "+974 5512 3301", company: "مطاعم الساحل", created_at: ago(20) },
        { id: "u2", email: "sara@example.com", password: "demo1234", full_name: "سارة العبدالله", phone: "+974 6634 8810", company: "", created_at: ago(9) },
        { id: "u3", email: "omar@example.com", password: "demo1234", full_name: "Omar Haddad", phone: "+962 79 555 1203", company: "Haddad Trading", created_at: ago(3) }
      ];
      const r = [
        { id: 1041, user_id: "u1", service: "company-formation", sub_service: "llc", details: "نريد تأسيس شركة مطاعم بشريكين، قطري وأجنبي. ما نسبة الملكية المسموحة وما المستندات المطلوبة؟", contact_pref: "whatsapp", preferred_time: "مساءً", status: "in_progress", created_at: ago(18), updated_at: ago(4) },
        { id: 1042, user_id: "u2", service: "feasibility-study", sub_service: "full-feasibility", details: "مشروع حضانة أطفال في الوكرة، أحتاج دراسة لتقديمها للبنك.", contact_pref: "call", preferred_time: "صباحاً", status: "reviewing", created_at: ago(8), updated_at: ago(7) },
        { id: 1043, user_id: "u3", service: "company-formation", sub_service: "foreign-branch", details: "We are a Jordanian trading company and want to open a branch in Doha.", contact_pref: "email", preferred_time: "", status: "new", created_at: ago(1, 3), updated_at: ago(1, 3) },
        { id: 1044, user_id: "u1", service: "legal-registration", sub_service: "trademark-brand", details: "تسجيل العلامة التجارية للمطعم.", contact_pref: "whatsapp", preferred_time: "", status: "completed", created_at: ago(30), updated_at: ago(15) }
      ];
      const m = [
        { id: uid(), request_id: 1041, is_admin: true, kind: "status", body: "reviewing", created_at: ago(17) },
        { id: uid(), request_id: 1041, is_admin: true, kind: "msg", body: "أهلاً خالد، استلمنا طلبك. نحتاج صورة جوازات الشريكين والاسم التجاري المقترح.", created_at: ago(17) },
        { id: uid(), request_id: 1041, is_admin: false, kind: "msg", body: "تمام، أرسلتها على الواتساب.", created_at: ago(16) },
        { id: uid(), request_id: 1041, is_admin: true, kind: "status", body: "in_progress", created_at: ago(4) },
        { id: uid(), request_id: 1042, is_admin: true, kind: "status", body: "reviewing", created_at: ago(7) },
        { id: uid(), request_id: 1044, is_admin: true, kind: "status", body: "completed", created_at: ago(15) }
      ];
      const l = [{ id: uid(), full_name: "محمد الكواري", phone: "+974 3300 1122", email: "m@example.com", service: "business-growth", details: "أبحث عن مستثمر لمشروع قائم.", status: "new", created_at: ago(0, 5) }];
      return { users: u, requests: r, messages: m, leads: l, session: null, seq: 1044 };
    }
    const load = () => {
      if (mem) return mem;
      try { mem = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
      if (!mem) mem = seed();
      return mem;
    };
    const save = () => { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) {} };
    const wait = (v) => new Promise(r => setTimeout(() => r(v), 150));
    const cur = () => { const d = load(); return d.users.find(u => u.id === d.session) || (d.session === "admin" ? adminUser() : null); };
    const adminUser = () => ({ id: "admin", email: C.ADMIN_EMAIL, full_name: "إدارة بيزنس جيت" });
    const pub = u => u && ({ full_name: u.full_name, email: u.email, phone: u.phone, company: u.company });
    const err = m => { throw new Error(m); };

    return {
      mode: "demo",
      reset() { try { localStorage.removeItem(KEY); } catch (e) {} mem = null; },
      async session() {
        const u = cur(); if (!u) return wait(null);
        return wait({ id: u.id, email: u.email, profile: { full_name: u.full_name, phone: u.phone || "", company: u.company || "" }, admin: u.id === "admin" });
      },
      async signUp({ email, password, full_name, phone, company }) {
        const d = load(); email = email.trim().toLowerCase();
        if (isAdminEmail(email)) err("هذا الإيميل محجوز للإدارة.");
        if (d.users.some(u => u.email === email)) err("User already registered");
        const u = { id: uid(), email, password, full_name, phone, company, created_at: now() };
        d.users.push(u); d.session = u.id; save(); return wait({ needsConfirm: false });
      },
      async signIn(email, password) {
        const d = load(); email = email.trim().toLowerCase();
        if (isAdminEmail(email)) { d.session = "admin"; save(); return this.session(); }
        const u = d.users.find(x => x.email === email && x.password === password);
        if (!u) err("Invalid login credentials");
        d.session = u.id; save(); return this.session();
      },
      async signOut() { load().session = null; save(); },
      async resetPassword() { return wait(); },
      async setNewPassword() { return wait(); },
      onRecovery() {},
      async updateProfile(f) { const u = cur(); Object.assign(u, f); save(); return wait(); },
      async myRequests() { const u = cur(); return wait(load().requests.filter(r => r.user_id === u.id).sort((a, b) => b.id - a.id)); },
      async createRequest(r) {
        const d = load(), u = cur(); const row = { ...r, id: ++d.seq, user_id: u.id, status: "new", created_at: now(), updated_at: now() };
        d.requests.push(row); save(); return wait(row);
      },
      async cancelRequest(id) {
        const r = load().requests.find(x => x.id === id);
        if (!r || r.status !== "new") err("لا يمكن إلغاء الطلب بعد بدء مراجعته.");
        r.status = "cancelled"; r.updated_at = now(); load().messages.push({ id: uid(), request_id: id, is_admin: false, kind: "status", body: "cancelled", created_at: now() }); save();
      },
      async messages(rid) { return wait(load().messages.filter(m => m.request_id === rid).sort((a, b) => a.created_at < b.created_at ? -1 : 1)); },
      async sendMessage(rid, body) {
        const u = cur(); const m = { id: uid(), request_id: rid, sender_id: u.id, is_admin: u.id === "admin", kind: "msg", body, created_at: now() };
        load().messages.push(m); save(); return wait(m);
      },
      async createLead(l) { load().leads.push({ ...l, id: uid(), status: "new", created_at: now() }); save(); return wait(); },
      async allRequests() {
        const d = load(); return wait(d.requests.map(r => ({ ...r, profiles: pub(d.users.find(u => u.id === r.user_id)) })).sort((a, b) => b.id - a.id));
      },
      async setStatus(id, status) {
        const r = load().requests.find(x => x.id === id); r.status = status; r.updated_at = now();
        load().messages.push({ id: uid(), request_id: id, is_admin: true, kind: "status", body: status, created_at: now() }); save(); return wait();
      },
      async allClients() {
        const d = load(); return wait(d.users.map(u => ({ id: u.id, email: u.email, full_name: u.full_name, phone: u.phone, company: u.company, created_at: u.created_at,
          requests: [{ count: d.requests.filter(r => r.user_id === u.id).length }] })).sort((a, b) => a.created_at < b.created_at ? 1 : -1));
      },
      async allLeads() { return wait([...load().leads].sort((a, b) => a.created_at < b.created_at ? 1 : -1)); },
      async setLeadStatus(id, status) { const l = load().leads.find(x => x.id === id); l.status = status; save(); return wait(); }
    };
  }

  window.BG = live ? liveApi() : demoApi();
  window.BG.isAdminEmail = isAdminEmail;
})();
