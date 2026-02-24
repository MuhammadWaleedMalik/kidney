export default function HelpUnravelSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="https://www.kidney.org/sites/default/files/2025-11/istock-2171298094_embedded_v2.jpg"
              alt="Kidney health awareness"
              className="w-full rounded-lg"
            />
          </div>

          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Help us unravel the silent threat and rewrite the future of kidney health.
            </h2>

            <p className="text-lg text-gray-700 mb-6">
              This season of giving, you have the power to rewrite the odds for patients and families facing kidney disease. With your generosity, we're able to:
            </p>

            <ul className="space-y-4 mb-12">
              <li className="flex gap-3">
                <span className="text-orange-500 font-bold mt-1">•</span>
                <span className="text-gray-700">
                  Equip patients and families with knowledge, resources, and access to high-quality care.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-orange-500 font-bold mt-1">•</span>
                <span className="text-gray-700">
                  Advocate for policies that address disparities and prioritize kidney health for all.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-orange-500 font-bold mt-1">•</span>
                <span className="text-gray-700">
                  Fund research and technology to advance early detection, improve treatment, and expand transplant access.
                </span>
              </li>
            </ul>

            <div className="bg-orange-50 rounded-lg p-8">
              <div className="flex justify-center mb-4">
                <img
                  src="https://assets.classy.org/29646165/881b5ab6-cdf5-11ef-bbc5-0affe4d27aef.png"
                  alt="National Kidney Foundation"
                  className="h-12"
                />
              </div>

              <p className="text-center text-sm text-gray-600 mb-4">
                Your donation makes a direct impact
              </p>

              <button className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition">
                Donate Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
