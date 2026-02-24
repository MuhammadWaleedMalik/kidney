export default function Hero() {
  return (
    <section className="relative h-[600px] flex items-center">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://www.kidney.org/sites/default/files/2025-04/75_anniversary_hero_desktop_v3.jpg)'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/70 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-2xl">
          <h1 className="text-5xl font-bold text-gray-900 leading-tight mb-6">
            Together, we've made extraordinary progress over the last 75 years.
          </h1>

          <p className="text-xl text-gray-700 mb-8 leading-relaxed">
            The future of kidney health is ours to define. With your support, we can achieve even more.
          </p>

          <button className="bg-orange-500 text-white px-8 py-3 rounded-full font-semibold text-lg hover:bg-orange-600 transition shadow-lg">
            Donate Now
          </button>
        </div>
      </div>

      <div className="absolute right-0 top-1/2 -translate-y-1/2">
        <div className="bg-orange-500 text-white px-3 py-8 flex items-center justify-center">
          <div className="transform -rotate-90 whitespace-nowrap">
            <span className="flex items-center gap-2 text-sm font-semibold tracking-wider">
              <span className="w-2 h-2 bg-white rounded-full"></span>
              Screened
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
