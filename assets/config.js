/* ============================================================
   Business Gate — إعدادات الموقع
   عدّل القيم هنا فقط. اقرأ README.md لخطوات الإعداد.
   ============================================================ */
window.BG_CONFIG = {
  // من لوحة Supabase: Project Settings → API
  // اتركهما فارغين لتشغيل الموقع بالوضع التجريبي (البيانات تُحفظ في المتصفح فقط)
  SUPABASE_URL: "https://evxufftttsvrawsikxey.supabase.co/rest/v1/",
  SUPABASE_ANON_KEY: 	"sb_publishable_Tg5Wl_eVwI3uuBB6Xu9OaA_IcB-HvRT",

  // إيميل الأدمن الوحيد. أي إيميل غيره يُعامل كعميل.
  // مهم: نفس الإيميل مكتوب في supabase/schema.sql، غيّره بالمكانين.
  ADMIN_EMAIL: "Rahudieb@bznsgate.net",

  // رقم واتساب بدون + أو مسافات
  WHATSAPP: "97455277243",

  // اختياري: يرسل لك إيميل تنبيه عند كل طلب جديد (نفس فورم Formspree الحالي)
  // اتركه فارغاً لإيقاف التنبيه
  FORMSPREE_URL: "https://formspree.io/f/moeaewjg"
};
