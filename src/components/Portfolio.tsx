import { useState } from "react";

const projects = [
  {
    title: "هوية بصرية لمطعم",
    category: "تصميم",
    description: "تصميم هوية بصرية متكاملة تشمل الشعار، الكرت الشخصي، المنيو، والتغليف",
    color: "from-sky-500 to-blue-600",
    icon: "🍽️",
  },
  {
    title: "لافتة إعلانية LED",
    category: "لوحات",
    description: "تصميم وتنفيذ لوحة إعلانية مضيئة بتقنية LED لمحل تجاري",
    color: "from-yellow-400 to-amber-500",
    icon: "💡",
  },
  {
    title: "كروت شخصية فاخرة",
    category: "طباعة",
    description: "طباعة كروت شخصية بتشطيبات فويل ذهبي وسبوت يو في",
    color: "from-amber-600 to-yellow-700",
    icon: "💳",
  },
  {
    title: "بنر معرض تجاري",
    category: "بنرات",
    description: "طباعة بنر كبير بمساحة 6×3 متر لمعرض تجاري",
    color: "from-pink-500 to-rose-600",
    icon: "🎪",
  },
  {
    title: "فلايرز دعائية",
    category: "مطبوعات",
    description: "تصميم وطباعة فلايرز دعائية لعرض خاص بإلصقات مقاومة للماء",
    color: "from-emerald-500 to-teal-600",
    icon: "📄",
  },
  {
    title: "فواتير ضريبية",
    category: "مالية",
    description: "طباعة دفاتر فواتير ضريبية بسندات قبض وصرف",
    color: "from-orange-500 to-red-500",
    icon: "📊",
  },
  {
    title: "رول أب احترافي",
    category: "استاندات",
    description: "طباعة استاند رول أب بمقاس 80×200 سم مع طباعة عالية الجودة",
    color: "from-purple-500 to-violet-600",
    icon: "🖼️",
  },
  {
    title: "تغليف منتجات",
    category: "تغليف",
    description: "تصميم وطباعة علب كرتونية وأكياس ورقية لمنتجات العطور",
    color: "from-rose-500 to-pink-600",
    icon: "🎁",
  },
];

const categories = ["الكل", "تصميم", "لوحات", "طباعة", "بنرات", "مطبوعات", "مالية", "استاندات", "تغليف"];

export default function Portfolio() {
  const [active, setActive] = useState("الكل");
  const filtered = active === "الكل" ? projects : projects.filter((p) => p.category === active);

  return (
    <section
      id="portfolio"
      className="py-20 lg:py-28 bg-gradient-to-b from-slate-900 via-sky-950 to-slate-900 relative overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 right-20 w-72 h-72 bg-pink-500/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-sky-500/30 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-yellow-500/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-yellow-300 px-4 py-2 rounded-full mb-4 font-semibold text-sm border border-white/20">
            <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
            معرض أعمالنا
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4">
            أعمال <span className="text-gradient">نفتخر بها</span>
          </h2>
          <div className="section-divider w-24 mx-auto mb-6"></div>
          <p className="text-lg text-slate-300 leading-relaxed">
            نماذج من أعمالنا السابقة التي تعكس خبرتنا وجودة خدماتنا في مجال الدعاية والإعلان والطباعة
          </p>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
                active === cat
                  ? "bg-gradient-to-l from-yellow-400 to-yellow-500 text-sky-950 shadow-lg shadow-yellow-500/30 scale-105"
                  : "bg-white/10 text-white hover:bg-white/20 border border-white/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((p, i) => (
            <article
              key={p.title}
              className="group relative bg-white/5 backdrop-blur-md rounded-3xl overflow-hidden border border-white/10 hover:border-yellow-400/50 transition-all duration-500 card-hover"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              {/* Image area with gradient + icon */}
              <div
                className={`relative h-48 bg-gradient-to-br ${p.color} flex items-center justify-center overflow-hidden`}
              >
                <div className="absolute inset-0 opacity-20">
                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
                      backgroundSize: "20px 20px",
                    }}
                  ></div>
                </div>
                <div className="text-7xl group-hover:scale-125 transition-transform duration-500 drop-shadow-2xl">
                  {p.icon}
                </div>
                <div className="absolute top-3 left-3 bg-black/40 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full">
                  {p.category}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-yellow-400 transition-colors">
                  {p.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed line-clamp-2">{p.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
