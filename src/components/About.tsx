const features = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 0 0 1.946-.806 3.42 3.42 0 0 1 4.438 0 3.42 3.42 0 0 0 1.946.806 3.42 3.42 0 0 1 2.502 2.502 3.42 3.42 0 0 0 .806 1.946 3.42 3.42 0 0 1 0 4.438 3.42 3.42 0 0 0-.806 1.946 3.42 3.42 0 0 1-2.502 2.502 3.42 3.42 0 0 0-1.946.806 3.42 3.42 0 0 1-4.438 0 3.42 3.42 0 0 0-1.946-.806 3.42 3.42 0 0 1-2.502-2.502 3.42 3.42 0 0 0-.806-1.946 3.42 3.42 0 0 1 0-4.438 3.42 3.42 0 0 0 .806-1.946 3.42 3.42 0 0 1 2.502-2.502z" />
      </svg>
    ),
    title: "جودة عالية",
    desc: "نستخدم أفضل الخامات وأحدث ماكينات الطباعة",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "سرعة في التنفيذ",
    desc: "تسليم في أسرع وقت ممكن دون التأثير على الجودة",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
      </svg>
    ),
    title: "أسعار تنافسية",
    desc: "أفضل الأسعار مع الحفاظ على أعلى مستويات الجودة",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 0 0-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 0 1 5.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 0 1 9.288 0M15 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0zm6 3a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM7 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0z" />
      </svg>
    ),
    title: "فريق محترف",
    desc: "فريق من المصممين والفنيين ذوي الخبرة الطويلة",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 1 1 7.072 0l-.548.547A3.374 3.374 0 0 0 14 18.469V19a2 2 0 1 1-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: "أفكار إبداعية",
    desc: "نقدم حلولاً إبداعية مبتكرة تناسب علامتك التجارية",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 0 1 2-2h3.28a1 1 0 0 1 .948.684l1.498 4.493a1 1 0 0 1-.502 1.21l-2.257 1.13a11.042 11.042 0 0 0 5.516 5.516l1.13-2.257a1 1 0 0 1 1.21-.502l4.493 1.498a1 1 0 0 1 .684.949V19a2 2 0 0 1-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    title: "دعم فني متميز",
    desc: "دعم فني متواصل للرد على استفساراتكم في أي وقت",
  },
];

const stats = [
  { value: "+15", label: "سنة خبرة" },
  { value: "+3500", label: "عميل سعيد" },
  { value: "+12000", label: "مشروع منجز" },
  { value: "100%", label: "رضا العملاء" },
];

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Visual side */}
          <div className="relative">
            <div className="relative bg-gradient-to-br from-sky-700 via-sky-800 to-sky-950 rounded-3xl p-8 lg:p-12 text-white overflow-hidden shadow-2xl">
              {/* Background pattern */}
              <div className="absolute inset-0 opacity-10">
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
                    backgroundSize: "25px 25px",
                  }}
                ></div>
              </div>

              <div className="relative">
                <div className="inline-flex items-center gap-2 bg-yellow-400/20 text-yellow-300 px-3 py-1 rounded-full mb-4 text-sm font-bold">
                  <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse"></span>
                  من نحن
                </div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-6 leading-tight">
                  <span className="text-yellow-400">وكالة أبو أسلم</span>
                  <br />
                  رائدة في عالم الدعاية والإعلان
                </h2>
                <p className="text-sky-100 leading-relaxed mb-6">
                  وكالة أبو أسلم للدعاية والإعلان والطباعة من أعرق الوكالات في المحلة الكبرى
                  - الغربية. نخدم عملاءنا منذ أكثر من 15 عاماً، ونقدم حلولاً إبداعية متكاملة
                  في مجال الطباعة والتصميم والإعلان. هدفنا هو مساعدة عملائنا على النمو
                  والتألق في السوق من خلال منتجات دعائية احترافية.
                </p>
                <p className="text-sky-200 leading-relaxed mb-8">
                  نفخر بتقديم خدماتنا لمئات الشركات والمتاجر والمؤسسات في الغربية
                  والقاهرة، ونلتزم بأعلى معايير الجودة والدقة في كل مشروع.
                </p>

                {/* Quick info */}
                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-3 text-sky-100">
                    <div className="w-10 h-10 rounded-xl bg-yellow-400/20 flex items-center justify-center text-yellow-300">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z" />
                      </svg>
                    </div>
                    <span className="text-sm md:text-base font-semibold">
                      شارع العامرية الرئيسي - بجوار مسجد الحاج عاطف عامر
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-sky-100">
                    <div className="w-10 h-10 rounded-xl bg-yellow-400/20 flex items-center justify-center text-yellow-300">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
                      </svg>
                    </div>
                    <span className="text-sm md:text-base font-semibold">
                      نعمل يوميًا من 9 صباحًا حتى 10 مساءً
                    </span>
                  </div>
                </div>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-sky-950 font-bold px-6 py-3 rounded-full transition-all hover:scale-105"
                >
                  تواصل معنا الآن
                  <svg
                    className="w-4 h-4 rotate-180"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </a>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -top-6 -left-6 bg-yellow-400 text-sky-950 rounded-2xl p-4 shadow-2xl animate-float">
              <div className="text-3xl font-black">+15</div>
              <div className="text-xs font-bold">سنة خبرة</div>
            </div>
          </div>

          {/* Features side */}
          <div>
            <div className="inline-flex items-center gap-2 bg-pink-100 text-pink-700 px-4 py-2 rounded-full mb-4 font-semibold text-sm">
              <span className="w-2 h-2 rounded-full bg-pink-500"></span>
              لماذا تختارنا؟
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 mb-4">
              مميزات <span className="text-gradient">لا تُقاوم</span>
            </h2>
            <div className="section-divider w-24 mb-6"></div>
            <p className="text-slate-600 mb-8 leading-relaxed">
              نلتزم بتقديم أعلى مستوى من الخدمة لعملائنا من خلال فريق عمل محترف وأحدث
              التقنيات في مجال الطباعة والدعاية والإعلان
            </p>

            <div className="grid sm:grid-cols-2 gap-5">
              {features.map((f, i) => (
                <div
                  key={i}
                  className="group flex items-start gap-4 p-5 rounded-2xl bg-slate-50 hover:bg-white hover:shadow-xl transition-all border border-transparent hover:border-sky-100"
                >
                  <div className="w-12 h-12 flex-shrink-0 rounded-xl bg-gradient-to-br from-sky-500 to-sky-700 text-white flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all">
                    <div className="w-6 h-6">{f.icon}</div>
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-1">{f.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((s, i) => (
            <div
              key={i}
              className="relative text-center bg-gradient-to-br from-sky-600 via-sky-700 to-sky-900 text-white rounded-3xl p-8 overflow-hidden shadow-xl group hover:scale-105 transition-transform"
            >
              <div className="absolute -top-10 -left-10 w-32 h-32 bg-yellow-400/20 rounded-full blur-2xl group-hover:bg-yellow-400/40 transition-all"></div>
              <div className="relative text-4xl md:text-5xl font-black mb-2 text-yellow-400">
                {s.value}
              </div>
              <div className="relative text-sky-100 font-bold">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
