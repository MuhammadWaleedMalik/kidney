export default function LatestNewsSection() {
  const newsItems = [
    {
      id: 1,
      image: "https://www.kidney.org/sites/default/files/styles/original/public/hhs_building_600x400.jpg?itok=RZyitWbl",
      title: "HHS Reforms Will Strengthen Transplant System for 90,000+ Waiting Patients",
      tag: "UNITED STATES",
    },
    {
      id: 2,
      image: "https://www.kidney.org/sites/default/files/styles/original/public/kevin-speaking-congress.jpg?itok=cQH0mZtQ",
      title: "Bipartisan OPTN Action Will Strengthen U.S. Transplant System",
    },
    {
      id: 3,
      image: "https://www.kidney.org/sites/default/files/styles/original/public/2025-03/research_test-tube_mobile_v1.jpg?itok=NNwX2l85",
      title: "New NKF Paper on At-Home CKD Testing",
    },
    {
      id: 4,
      image: "https://www.kidney.org/sites/default/files/styles/original/public/egfr_600x400_0.jpg?itok=c8DbxQWb",
      title: "NKF Awarded the 2025 Friends of Pathology Award",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">
          Latest News
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {newsItems.map((item) => (
            <button
              key={item.id}
              className="group text-left hover:opacity-80 transition"
            >
              <div className="relative overflow-hidden rounded-lg mb-4">
                {item.tag && (
                  <div className="absolute top-4 left-4 bg-gray-800 text-white text-xs font-semibold px-3 py-1 rounded">
                    {item.tag}
                  </div>
                )}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-orange-500 transition leading-snug">
                {item.title}
              </h3>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
