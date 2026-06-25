const services = [
  {
    title: "طباعة رقمية وأوفست",
    description:
      "طباعة احترافية بأحدث ماكينات الطباعة الرقمية والأوفست لجميع المطبوعات التجارية بأعلى جودة وألوان زاهية.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z" />
      </svg>
    ),
    features: ["كروت شخصية", "فلايرز وبروشورات", "كتالوجات", "مجلات وكتب"],
    color: "from-sky-500 to-sky-700",
    bgColor: "bg-sky-50",
    textColor: "text-sky-700",
    iconBg: "bg-sky-100",
  },
  {
    title: "لوحات إعلانية",
    description:
      "تصميم وتنفيذ اللوحات الإعلانية الكبيرة والصغيرة بأحدث الخامات المقاومة للعوامل الجوية مع الإضاءة.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-6l-4 4v-4H5a2 2 0 0 1-2-2V5z" />
      </svg>
    ),
    features: ["لوحات فلكس", "لوحات إضاءة LED", "كلادينج", "حروف بارزة"],
    color: "from-yellow-400 to-amber-500",
    bgColor: "bg-yellow-50",
    textColor: "text-yellow-700",
    iconBg: "bg-yellow-100",
  },
  {
    title: "بنرات ورول أب",
    description:
      "طباعة البنرات بأحجام مختلفة، استاندات رول أب، X-Banner، Pop-Up بأعلى دقة وألوان ثابتة.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 4h16v4H4zM4 12h16v4H4zM4 20h16" />
      </svg>
    ),
    features: ["بنرات إعلانية", "رول أب Standee", "X-Banner", "Pop-Up"],
    color: "from-pink-500 to-rose-600",
    bgColor: "bg-pink-50",
    textColor: "text-pink-700",
    iconBg: "bg-pink-100",
  },
  {
    title: "تصميم جرافيك",
    description:
      "فريق متخصص في تصميم الهوية البصرية، الشعارات، المطبوعات، والسوشيال ميديا بتصاميم إبداعية فريدة.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l7-7 3 3-7 7-3-3zM18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5zM2 2l7.586 7.586" />
        <circle cx={11} cy={11} r={2} />
      </svg>
    ),
    features: ["تصميم شعارات", "هوية بصرية", "سوشيال ميديا", "إعلانات"],
    color: "from-purple-500 to-violet-600",
    bgColor: "bg-purple-50",
    textColor: "text-purple-700",
    iconBg: "bg-purple-100",
  },
  {
    title: "استيكرات وملصقات",
    description:
      "طباعة الاستيكرات بمختلف الأنواع (شفاف، كروم، ذهبي، فضي) مقاوم للماء والخدش، مناسب لجميع الاستخدامات.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01" />
      </svg>
    ),
    features: ["استيكر شفاف", "استيكر كروم", "استيكر ذهبي", "ديكوبيل"],
    color: "from-emerald-500 to-teal-600",
    bgColor: "bg-emerald-50",
    textColor: "text-emerald-700",
    iconBg: "bg-emerald-100",
  },
  {
    title: "طباعة فواتير وسندات",
    description:
      "طباعة الفواتير، سندات القبض والصرف، دفاتر مالية، كشوف الحسابات بتصميم أنيق وطباعة واضحة على ورق فاخر.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
      </svg>
    ),
    features: ["فواتير ضريبية", "سندات قبض وصرف", "دفاتر مالية", "كشوف حسابات"],
    color: "from-orange-500 to-red-500",
    bgColor: "bg-orange-50",
    textColor: "text-orange-700",
    iconBg: "bg-orange-100",
  },
  {
    title: "طباعة كروت شخصية",
    description:
      "كروت شخصية فاخرة بأنواع ورق متعددة (كوشيه، كانفاس، ميتاليك) مع تشطيبات احترافية (سبوت يو في، فويل).",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <rect x={2} y={5} width={20} height={14} rx={2} />
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 12h.01M6 12h.01M6 16h12" />
      </svg>
    ),
    features: ["كروت كوشيه", "كروت كانفاس", "سبوت يو في", "فويل ذهبي"],
    color: "from-indigo-500 to-blue-600",
    bgColor: "bg-indigo-50",
    textColor: "text-indigo-700",
    iconBg: "bg-indigo-100",
  },
  {
    title: "تغليف وهدايا دعائية",
    description:
      "تصميم وطباعة أكياس ورقية، علب كرتونية، هدايا دعائية مخصصة للشركات والمحلات بطابع احترافي مميز.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12" />
      </svg>
    ),
    features: ["أكياس ورقية", "علب فاخرة", "هدايا دعائية", "تغليف منتجات"],
    color: "from-rose-500 to-pink-600",
    bgColor: "bg-rose-50",
    textColor: "text-rose-700",
    iconBg: "bg-rose-100",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-20 lg:py-28 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden"
    >
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-sky-100/40 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-100/40 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-sky-100 text-sky-700 px-4 py-2 rounded-full mb-4 font-semibold text-sm">
            <span className="w-2 h-2 rounded-full bg-sky-500"></span>
            خدماتنا المتميزة
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 mb-4">
            خدمات <span className="text-gradient">إبداعية متكاملة</span>
          </h2>
          <div className="section-divider w-24 mx-auto mb-6"></div>
          <p className="text-lg text-slate-600 leading-relaxed">
            نقدم مجموعة شاملة من خدمات الدعاية والإعلان والطباعة بأعلى معايير الجودة والاحترافية لتلبية
            جميع احتياجات عملائنا
          </p>
        </div>

        {/* Services grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <article
              key={i}
              className="group relative bg-white rounded-3xl p-6 shadow-md hover:shadow-2xl card-hover border border-slate-100 overflow-hidden"
            >
              {/* Top gradient bar */}
              <div
                className={`absolute top-0 right-0 left-0 h-1.5 bg-gradient-to-l ${service.color}`}
              ></div>

              {/* Icon */}
              <div
                className={`w-16 h-16 rounded-2xl ${service.iconBg} ${service.textColor} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
              >
                <div className="w-8 h-8">{service.icon}</div>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-sky-700 transition-colors">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-slate-600 text-sm leading-relaxed mb-4 min-h-[60px]">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2 mb-5">
                {service.features.map((f, j) => (
                  <li
                    key={j}
                    className="flex items-center gap-2 text-sm text-slate-700 font-medium"
                  >
                    <svg
                      className={`w-4 h-4 flex-shrink-0 ${service.textColor}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href="https://wa.me/201020362371"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 text-sm font-bold ${service.textColor} hover:gap-3 transition-all`}
              >
                اطلب الآن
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
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-gradient-to-l from-sky-600 to-sky-800 text-white rounded-3xl p-8 shadow-2xl">
            <div className="text-3xl">💡</div>
            <div className="text-right">
              <h3 className="text-xl font-bold mb-1">لديك مشروع خاص أو طلب مميز؟</h3>
              <p className="text-sky-100 text-sm">تواصل معنا الآن وسنقدم لك استشارة مجانية وعرض سعر مخصص</p>
            </div>
            <a
              href="https://wa.me/201020362371?text=لدي%20استفسار%20عن%20خدمة%20معينة"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-yellow-400 hover:bg-yellow-300 text-sky-950 font-bold px-6 py-3 rounded-full transition-all hover:scale-105 whitespace-nowrap"
            >
              تواصل معنا
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
