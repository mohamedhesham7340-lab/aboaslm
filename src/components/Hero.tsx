import Logo from "./Logo";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden hero-pattern pt-20"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-10 w-72 h-72 bg-pink-500/20 rounded-full blur-3xl animate-float"></div>
        <div
          className="absolute bottom-1/4 left-10 w-96 h-96 bg-yellow-400/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 w-80 h-80 bg-sky-400/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        ></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        {/* Logo display */}
        <div className="animate-fade-in-up mb-8 flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-yellow-400/30 blur-3xl rounded-full animate-pulse-glow"></div>
            <div className="relative w-40 h-40 md:w-52 md:h-52 lg:w-60 lg:h-60 animate-float">
              <Logo showText={false} className="w-full h-full" />
            </div>
          </div>
        </div>

        {/* Title */}
        <div className="animate-fade-in-up delay-200">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-4 drop-shadow-2xl">
            وكالة أبو أسلم
          </h1>
          <div className="inline-flex items-center gap-2 mb-6 px-5 py-2 rounded-full glass">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-blink"></span>
            <p className="text-sm md:text-base font-semibold text-white/90">
              للخدمات الطباعة والدعاية والإعلان
            </p>
          </div>
        </div>

        {/* English subtitle */}
        <p
          className="animate-fade-in-up delay-300 text-lg md:text-2xl font-bold tracking-widest mb-10"
          style={{ letterSpacing: "0.3em" }}
        >
          <span className="cmyk-c">A</span>
          <span className="cmyk-m">b</span>
          <span className="cmyk-y">o</span>{" "}
          <span className="text-white">Aslm</span>{" "}
          <span className="text-white/80">·</span>{" "}
          <span className="text-white">Printing</span>{" "}
          <span className="text-yellow-400">&</span>{" "}
          <span className="text-white">Advertising</span>
        </p>

        {/* Description */}
        <p className="animate-fade-in-up delay-400 max-w-3xl mx-auto text-base md:text-xl text-white/80 leading-relaxed mb-10">
          نقدم لك أفضل خدمات <span className="text-yellow-400 font-bold">الطباعة</span> و
          <span className="text-pink-400 font-bold"> الدعاية</span> و
          <span className="text-sky-300 font-bold"> الإعلان</span> بأعلى جودة وأسرع وقت وبأفضل
          الأسعار في المحلة الكبرى - الغربية
        </p>

        {/* CTA Buttons */}
        <div className="animate-fade-in-up delay-500 flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <a
            href="https://wa.me/201020362371?text=السلام%20عليكم،%20أرغب%20في%20الاستفسار%20عن%20خدمات%20الدعاية%20والإعلان"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-3 bg-gradient-to-l from-green-500 to-green-600 hover:from-green-400 hover:to-green-500 text-white font-bold px-8 py-4 rounded-full text-lg shadow-2xl shadow-green-500/40 transition-all duration-300 hover:scale-105 hover:shadow-green-400/60"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
            </svg>
            تواصل عبر واتساب
            <span className="absolute -top-1 -left-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-300 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-400"></span>
            </span>
          </a>
          <a
            href="#services"
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white font-bold px-8 py-4 rounded-full text-lg border-2 border-white/30 transition-all duration-300 hover:scale-105"
          >
            تصفح خدماتنا
            <svg className="w-5 h-5 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
            </svg>
          </a>
        </div>

        {/* Quick contact chips */}
        <div className="animate-fade-in-up delay-700 flex flex-wrap items-center justify-center gap-3">
          <a
            href="tel:+201020362371"
            className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-white text-sm font-semibold hover:bg-white/20 transition"
          >
            <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.05-.24c1.12.37 2.33.57 3.54.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.21.2 2.42.57 3.54a1 1 0 0 1-.24 1.05l-2.21 2.2z" />
            </svg>
            0102 036 2371
          </a>
          <a
            href="tel:+201062232580"
            className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-white text-sm font-semibold hover:bg-white/20 transition"
          >
            <svg className="w-4 h-4 text-sky-300" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.05-.24c1.12.37 2.33.57 3.54.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.21.2 2.42.57 3.54a1 1 0 0 1-.24 1.05l-2.21 2.2z" />
            </svg>
            0106 223 2580
          </a>
          <a
            href="mailto:aboaslmads10@gmail.com"
            className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-white text-sm font-semibold hover:bg-white/20 transition"
          >
            <svg className="w-4 h-4 text-pink-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
            </svg>
            aboaslmads10@gmail.com
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center p-1.5">
            <div className="w-1.5 h-2 bg-yellow-400 rounded-full animate-blink"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
