export default function StoriesSection() {
  const stories = [
    {
      id: 1,
      image: "https://www.kidney.org/sites/default/files/styles/original/public/2026-01/justin-ballew.png?itok=t79Q-LK3",
      title: "Kidney Failure Hit Overnight—And in a Country Where He Didn't Speak the Language",
    },
    {
      id: 2,
      image: "https://www.kidney.org/sites/default/files/styles/original/public/2025-12/andrea_captain.png?itok=fa7Htjfr",
      title: "A Daughter's Kidney Journey and the Family Behind Her",
    },
    {
      id: 3,
      image: "https://www.kidney.org/sites/default/files/styles/original/public/2025-12/bobby_trevor-1.png?itok=AmFjTFgT",
      title: "How a Golf Course Friendship Turned into a Life-Saving Kidney Donation",
    },
    {
      id: 4,
      image: "https://www.kidney.org/sites/default/files/styles/original/public/2025-11/famous-faces.png?itok=VLYaz7Ob",
      title: "Famous Faces, Real Stories: Celebrities Bring Attention to Kidney Disease",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-gray-900 text-center mb-16">
          Stories of Impact and Hope
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {stories.map((story) => (
            <button
              key={story.id}
              className="group text-left hover:opacity-80 transition"
            >
              <div className="relative overflow-hidden rounded-lg mb-4">
                <img
                  src={story.image}
                  alt={story.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-orange-500 transition">
                {story.title}
              </h3>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
