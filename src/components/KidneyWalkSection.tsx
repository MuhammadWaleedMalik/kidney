export default function KidneyWalkSection() {
  return (
    <section className="py-16 bg-gradient-to-br from-cyan-100 to-teal-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl font-bold text-gray-900 mb-6">
              Kidney Walk With Us
            </h2>

            <p className="text-lg text-gray-800 mb-4 leading-relaxed">
              Join thousands of others across the nation to raise awareness and fund innovation in kidney disease research, advocacy and transplantation.
            </p>

            <p className="text-lg text-gray-800 mb-8 leading-relaxed">
              Your walk builds hope for a future without suffering—for every person in this fight.
            </p>

            <button className="bg-white border-2 border-gray-900 text-gray-900 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition">
              Register Today
            </button>
          </div>

          <div>
            <img
              src="https://www.kidney.org/sites/default/files/2024-10/DSC_web-0665_2.jpg"
              alt="Kidney Walk participant"
              className="w-full rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
