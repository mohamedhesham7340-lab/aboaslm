import { useState } from "react";

const contactInfo = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 0 1 2-2h3.28a1 1 0 0 1 .948.684l1.498 4.493a1 1 0 0 1-.502 1.21l-2.257 1.13a11.042 11.042 0 0 0 5.516 5.516l1.13-2.257a1 1 0 0 1 1.21-.502l4.493 1.498a1 1 0 0 1 .684.949V19a2 2 0 0 1-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    title: "اتصل بنا",
    lines: ["0102 036 2371", "0106 223 2580"],
    color: "from-sky-500 to-blue-600",
    href: "tel:+201020362371",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 0 0 2.22 0L21 8M5 19h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2z" />
      </svg>
    ),
    title: "البريد الإلكتروني",
    lines: ["aboaslmads10@gmail.com"],
    color: "from-pink-500 to-rose-600",
    href: "mailto:aboaslmads10@gmail.com",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 0 1-2.827 0l-4.244-4.243a8 8 0 1 1 11.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" />
      </svg>
    ),
    title: "العنوان",
      lines: ["شارع العامرية الرئيسي", "بجوار مسجد الحاج عاطف عامر", "المحلة الكبرى - الغربية"],
    color: "from-yellow-400 to-amber-500",
    href: "https://maps.google.com/?q=شارع+العامرية+المحلة+الكبرى",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
      </svg>
    ),
    title: "واتساب",
    lines: ["راسلنا مباشرة عبر واتساب", "للاستفسار والطلبات السريعة"],
    color: "from-green-500 to-green-600",
    href: "https://wa.me/201020362371",
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", service: "", message: "" });
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `السلام عليكم،%0A
الاسم: ${form.name}%0A
رقم التواصل: ${form.phone}%0A
الخدمة المطلوبة: ${form.service}%0A
الرسالة: ${form.message}`;
    window.open(`https://wa.me/201020362371?text=${text}`, "_blank");
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-28 bg-gradient-to-b from-slate-900 via-sky-950 to-slate-900 text-white relative overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 right-20 w-96 h-96 bg-yellow-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-sky-500/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-yellow-300 px-4 py-2 rounded-full mb-4 font-semibold text-sm border border-white/20">
            <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
            تواصل معنا
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4">
            جاهزون لخدمتك <span className="text-gradient">في أي وقت</span>
          </h2>
          <div className="section-divider w-24 mx-auto mb-6"></div>
          <p className="text-lg text-slate-300 leading-relaxed">
            تواصل معنا الآن ودعنا نساعدك في تحويل أفكارك إلى واقع ملموس بأعلى جودة وأفضل سعر
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-4">
            {contactInfo.map((c, i) => (
              <a
                key={i}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="group flex items-start gap-4 p-5 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-yellow-400/50 hover:bg-white/10 transition-all"
              >
                <div
                  className={`w-12 h-12 flex-shrink-0 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center text-white group-hover:scale-110 group-hover:rotate-3 transition-all`}
                >
                  <div className="w-6 h-6">{c.icon}</div>
                </div>
                <div>
                  <h3 className="font-bold text-yellow-300 mb-1">{c.title}</h3>
                  {c.lines.map((l, j) => (
                    <p key={j} className="text-sm text-slate-200 leading-relaxed">
                      {l}
                    </p>
                  ))}
                </div>
              </a>
            ))}
          </div>

          {/* Contact form */}
          <div className="lg:col-span-3">
            <form
              onSubmit={submit}
              className="bg-white/5 backdrop-blur-md rounded-3xl p-6 md:p-8 border border-white/10"
            >
              <h3 className="text-2xl font-bold mb-2 text-white">أرسل لنا طلبك</h3>
              <p className="text-slate-300 text-sm mb-6">
                املأ النموذج وسنتواصل معك في أقرب وقت ممكن
              </p>

              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-slate-200">
                    الاسم الكامل *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="أدخل اسمك"
                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 focus:border-yellow-400 focus:bg-white/15 outline-none text-white placeholder:text-slate-400 transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-slate-200">
                    رقم الهاتف *
                  </label>
                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="01xxxxxxxxx"
                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 focus:border-yellow-400 focus:bg-white/15 outline-none text-white placeholder:text-slate-400 transition"
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-semibold mb-2 text-slate-200">
                  الخدمة المطلوبة
                </label>
                <select
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 focus:border-yellow-400 focus:bg-white/15 outline-none text-white transition"
                >
                  <option value="" className="bg-slate-900">
                    اختر الخدمة
                  </option>
                  <option value="طباعة رقمية" className="bg-slate-900">
                    طباعة رقمية وأوفست
                  </option>
                  <option value="لوحات إعلانية" className="bg-slate-900">
                    لوحات إعلانية
                  </option>
                  <option value="بنرات ورول أب" className="bg-slate-900">
                    بنرات ورول أب
                  </option>
                  <option value="تصميم جرافيك" className="bg-slate-900">
                    تصميم جرافيك
                  </option>
                  <option value="استيكرات" className="bg-slate-900">
                    استيكرات وملصقات
                  </option>
                  <option value="فواتير وسندات" className="bg-slate-900">
                    فواتير وسندات
                  </option>
                  <option value="كروت شخصية" className="bg-slate-900">
                    كروت شخصية
                  </option>
                  <option value="تغليف وهدايا" className="bg-slate-900">
                    تغليف وهدايا دعائية
                  </option>
                  <option value="أخرى" className="bg-slate-900">
                    أخرى
                  </option>
                </select>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-semibold mb-2 text-slate-200">
                  تفاصيل الطلب
                </label>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="اكتب تفاصيل طلبك هنا..."
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 focus:border-yellow-400 focus:bg-white/15 outline-none text-white placeholder:text-slate-400 transition resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-l from-yellow-400 to-yellow-500 hover:from-yellow-300 hover:to-yellow-400 text-sky-950 font-bold py-4 rounded-xl transition-all hover:scale-[1.02] shadow-lg shadow-yellow-500/30 flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24z" />
                </svg>
                {sent ? "تم إرسال طلبك بنجاح ✓" : "إرسال الطلب عبر واتساب"}
              </button>

              {sent && (
                <p className="mt-3 text-center text-green-400 text-sm font-semibold animate-fade-in-up">
                  تم فتح واتساب، يرجى إرسال الرسالة لإكمال طلبك
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
