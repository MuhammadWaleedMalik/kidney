export default function HomDialysisSection() {
  const stats = [
    {
      id: 1,
      label: "1 in 3",
      icon: "https://www.kidney.org/sites/default/files/2024-08/Numbers_Icons-01_0.svg",
      text: "1 in 3 adults in the U.S. are at risk for kidney disease.",
    },
    {
      id: 2,
      label: "+90K",
      icon: "https://www.kidney.org/sites/default/files/2024-08/Numbers_Icons-02_0.svg",
      text: "90K people are on the kidney waitlist, and 12 die every day.",
    },
    {
      id: 3,
      label: "1 in 7",
      icon: "https://www.kidney.org/sites/default/files/2024-08/Numbers_Icons-03_0.svg",
      text: "1 in 7 U.S. adults have kidney disease, and 90% don't know it.",
    },
  ];

  return (
    <section className="py-16 bg-orange-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img
              src="https://www.kidney.org/sites/default/files/2025-10/homedialysis_hero_meta-image.jpg"
              alt="Home dialysis"
              className="w-full rounded-lg"
            />
          </div>

          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Considering home dialysis?
            </h2>

            <p className="text-lg text-gray-700 mb-8">
              Take our quick quiz to see whether home dialysis could be a good option for you or someone you love.
            </p>

            <button className="bg-orange-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-orange-600 transition">
              Take the Quiz
            </button>
          </div>
        </div>

        <div className="mb-12">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Kidney Disease At-a-glance
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat) => (
              <div key={stat.id} className="text-center">
                <div className="flex justify-center mb-6">
                  <img
                    src={stat.icon}
                    alt={stat.label}
                    className="w-24 h-24 object-contain"
                  />
                </div>
                <p className="text-gray-700 font-medium">
                  {stat.text}
                </p>
              </div>
            ))}
          </div>

          <p className="text-center text-sm text-gray-500 mt-8">
            *Please note that these numbers are approximations and may change often.
          </p>
        </div>
      </div>
    </section>
  );
}
