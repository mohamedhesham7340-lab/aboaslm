import Logo from "./Logo";

const links = {
  services: [
    "طباعة رقمية وأوفست",
    "لوحات إعلانية",
    "بنرات ورول أب",
    "تصميم جرافيك",
    "استيكرات وملصقات",
    "فواتير وسندات",
    "كروت شخصية",
    "تغليف وهدايا",
  ],
  quick: [
    { label: "الرئيسية", href: "#home" },
    { label: "خدماتنا", href: "#services" },
    { label: "أعمالنا", href: "#portfolio" },
    { label: "من نحن", href: "#about" },
    { label: "تواصل معنا", href: "#contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white pt-16 pb-6 relative overflow-hidden">
      {/* Top accent */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-500 via-pink-500 to-yellow-500"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Logo />
            <p className="mt-4 text-slate-400 text-sm leading-relaxed">
              مكتب متخصص في خدمات الدعاية والإعلان والطباعة في المحلة الكبرى - الغربية. نقدم
              حلولاً إبداعية متكاملة بأعلى جودة وأفضل سعر منذ أكثر من 15 عاماً.
            </p>
            <div className="flex items-center gap-3 mt-5">
              <a
                href="https://wa.me/201020362371"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-green-600 hover:bg-green-500 flex items-center justify-center text-white transition hover:scale-110"
                aria-label="واتساب"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24z" />
                </svg>
              </a>
              <a
                href="tel:+201020362371"
                className="w-10 h-10 rounded-full bg-sky-600 hover:bg-sky-500 flex items-center justify-center text-white transition hover:scale-110"
                aria-label="اتصل"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.05-.24c1.12.37 2.33.57 3.54.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.21.2 2.42.57 3.54a1 1 0 0 1-.24 1.05l-2.21 2.2z" />
                </svg>
              </a>
              <a
                href="mailto:aboaslmads10@gmail.com"
                className="w-10 h-10 rounded-full bg-pink-600 hover:bg-pink-500 flex items-center justify-center text-white transition hover:scale-110"
                aria-label="بريد"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-blue-600 hover:bg-blue-500 flex items-center justify-center text-white transition hover:scale-110"
                aria-label="فيسبوك"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-yellow-400">روابط سريعة</h3>
            <ul className="space-y-2">
              {links.quick.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-slate-400 hover:text-yellow-300 text-sm transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-yellow-400">خدماتنا</h3>
            <ul className="space-y-2">
              {links.services.slice(0, 6).map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-slate-400 hover:text-yellow-300 text-sm transition-colors"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-yellow-400">تواصل معنا</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2 text-slate-400">
                <svg
                  className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-1"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z" />
                </svg>
                <span>
                  شارع العامرية الرئيسي
                  <br />
                  بجوار مسجد الحاج عاطف عامر
                  <br />
                  المحلة الكبرى - الغربية
                </span>
              </li>
              <li>
                <a
                  href="tel:+201020362371"
                  className="flex items-center gap-2 text-slate-400 hover:text-yellow-300 transition"
                >
                  <svg
                    className="w-4 h-4 text-yellow-400 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.05-.24c1.12.37 2.33.57 3.54.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.21.2 2.42.57 3.54a1 1 0 0 1-.24 1.05l-2.21 2.2z" />
                  </svg>
                  0102 036 2371
                </a>
              </li>
              <li>
                <a
                  href="tel:+201062232580"
                  className="flex items-center gap-2 text-slate-400 hover:text-yellow-300 transition"
                >
                  <svg
                    className="w-4 h-4 text-yellow-400 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.05-.24c1.12.37 2.33.57 3.54.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.21.2 2.42.57 3.54a1 1 0 0 1-.24 1.05l-2.21 2.2z" />
                  </svg>
                  0106 223 2580
                </a>
              </li>
              <li>
                <a
                  href="mailto:aboaslmads10@gmail.com"
                  className="flex items-center gap-2 text-slate-400 hover:text-yellow-300 transition break-all"
                >
                  <svg
                    className="w-4 h-4 text-yellow-400 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                  aboaslmads10@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm text-center md:text-right">
            © {new Date().getFullYear()} وكالة أبو أسلم للدعاية والإعلان والطباعة. جميع الحقوق محفوظة.
          </p>
          <p className="text-slate-500 text-xs text-center md:text-left">
            صُنع بـ ❤️ في المحلة الكبرى - الغربية - مصر
          </p>
        </div>
      </div>
    </footer>
  );
}
