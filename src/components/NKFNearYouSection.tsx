export default function NKFNearYouSection() {
  const cards = [
    {
      title: 'Volunteer',
      description: 'Volunteer your time and help bring positive change for patients, living donors and transplant recipients.',
      icon: 'https://www.kidney.org/sites/default/files/2024-08/Numbers_Icons-06.svg'
    },
    {
      title: 'Offices',
      description: 'Come see us! Connect with NKF staff in your area.',
      icon: 'https://www.kidney.org/sites/default/files/2024-08/Numbers_Icons-04.svg'
    },
    {
      title: 'Events',
      description: 'Learn more about opportunities to join us: celebrate, fundraise or take control of your kidney health at an event near you.',
      icon: 'https://www.kidney.org/sites/default/files/2024-08/Numbers_Icons-05.svg'
    }
  ];

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">NKF Near You</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {cards.map((card, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <div className="mb-6 h-24 w-24 flex items-center justify-center">
                <img src={card.icon} alt={card.title} className="w-full h-full object-contain" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{card.title}</h3>
              <p className="text-gray-600 leading-relaxed">{card.description}</p>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <a
            href="#"
            className="text-blue-600 font-semibold underline hover:text-blue-800 transition-colors"
          >
            National Kidney Foundation Vendor Directory
          </a>
        </div>
      </div>
    </section>
  );
}
