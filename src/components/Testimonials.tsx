const testimonials = [
  {
    name: "أحمد محمد",
    role: "صاحب مطعم",
    content:
      "تعاملت مع وكالة أبو أسلم في طباعة منيو المطعم واللوحات الإعلانية، والنتيجة فاقت توقعاتي. جودة عالية وسرعة في التنفيذ. أنصح بشدة بالتعامل معهم.",
    rating: 5,
    color: "from-sky-500 to-blue-600",
    avatar: "أ",
  },
  {
    name: "سارة علي",
    role: "مديرة شركة",
    content:
      "أفضل مكتب للدعاية والإعلان في المحلة الكبرى! صمموا لي الهوية البصرية للشركة بشكل احترافي ومميز. فريق متعاون وأسعار مناسبة.",
    rating: 5,
    color: "from-pink-500 to-rose-600",
    avatar: "س",
  },
  {
    name: "محمود حسن",
    role: "صاحب معرض سيارات",
    content:
      "البنرات واللوحات الإعلانية اللي عملتها مع وكالة أبو أسلم ساعدت في زيادة زبائن المعرض بشكل ملحوظ. شغل نظيف ومحترف.",
    rating: 5,
    color: "from-yellow-400 to-amber-500",
    avatar: "م",
  },
  {
    name: "فاطمة إبراهيم",
    role: "صاحبة محل ملابس",
    content:
      "الكروت الشخصية والاستيكرات طلعت بشكل رائع. وكالة أبو أسلم من أفضل الوكالات اللي اتعاملت معاها ودايماً بيثبتوا إنهم الاختيار الصح.",
    rating: 5,
    color: "from-purple-500 to-violet-600",
    avatar: "ف",
  },
  {
    name: "كريم السيد",
    role: "صيدلي",
    content:
      "الاستيكرات الشفافة اللي طلبتها للصيدلة طلعت بجودة عالية جداً ومقاومة للماء. شكراً جزيلاً لكم على هذا الإبداع والاحتراف.",
    rating: 5,
    color: "from-emerald-500 to-teal-600",
    avatar: "ك",
  },
  {
    name: "منى عبدالله",
    role: "مديرة مدرسة",
    content:
      "كل ما أحتاج مطبوعات للمدرسة بلاقي وكالة أبو أسلم جاهزين وبيسلموا في الوقت. خدمة عملاء ممتازة وأسعار مناسبة جداً.",
    rating: 5,
    color: "from-orange-500 to-red-500",
    avatar: "م",
  },
];

function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: n }).map((_, i) => (
        <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.539 1.118L10 13.347l-2.8 2.034c-.783.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L3.567 7.82c-.783-.57-.38-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-slate-50 to-sky-50/50 relative overflow-hidden">
      <div className="absolute top-20 left-10 w-72 h-72 bg-pink-200/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-sky-200/30 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full mb-4 font-semibold text-sm">
            <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
            آراء عملائنا
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 mb-4">
            ماذا يقول <span className="text-gradient">عملاؤنا</span>؟
          </h2>
          <div className="section-divider w-24 mx-auto mb-6"></div>
          <p className="text-lg text-slate-600 leading-relaxed">
            رضا عملائنا هو هدفنا الأول، نفخر بثقتهم فينا وآرائهم التي تعكس جودة خدماتنا
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <article
              key={i}
              className="group relative bg-white rounded-3xl p-6 shadow-md hover:shadow-2xl card-hover border border-slate-100"
            >
              {/* Quote icon */}
              <div className="absolute -top-4 right-6 w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-500 flex items-center justify-center text-white text-2xl font-black shadow-lg">
                "
              </div>

              <Stars n={t.rating} />

              <p className="text-slate-700 leading-relaxed my-4 mt-5">"{t.content}"</p>

              <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                <div
                  className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.color} text-white flex items-center justify-center text-xl font-black`}
                >
                  {t.avatar}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{t.name}</h4>
                  <p className="text-sm text-slate-500">{t.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
