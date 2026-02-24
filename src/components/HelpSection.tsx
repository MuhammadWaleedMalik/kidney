import { ArrowUp } from 'lucide-react';

interface Card {
  id: string;
  title: string;
  icon: string;
}

const cards: Card[] = [
  {
    id: 'patient',
    title: 'Patient',
    icon: 'https://www.kidney.org/modules/custom/nkf_identity_selector/icons/Self_Identification_Icons_Patient_Main.svg',
  },
  {
    id: 'professional',
    title: 'Medical Professional',
    icon: 'https://www.kidney.org/modules/custom/nkf_identity_selector/icons/Self_Identification_Icons_Professional_Main.svg',
  },
  {
    id: 'advocate',
    title: 'Advocate',
    icon: 'https://www.kidney.org/modules/custom/nkf_identity_selector/icons/Self_Identification_Icons_Advocate_Main.svg',
  },
  {
    id: 'corporate',
    title: 'Corporate Partner',
    icon: 'https://www.kidney.org/modules/custom/nkf_identity_selector/icons/Self_Identification_Icons_Corporate_Main.svg',
  },
];

export default function HelpSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-900 mb-12">
            How can we help?
          </h2>
          <p className="text-2xl font-semibold text-gray-900 mb-16">
            I am a...
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {cards.map((card) => (
            <button
              key={card.id}
              className="group p-8 bg-white border border-gray-200 rounded-lg hover:shadow-lg transition-shadow duration-300 text-center cursor-pointer"
            >
              <div className="flex justify-center mb-6">
                <img
                  src={card.icon}
                  alt={card.title}
                  className="w-16 h-16 object-contain group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900">
                {card.title}
              </h3>
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 flex flex-col items-center justify-center w-16 h-20 bg-white border border-gray-300 rounded-lg hover:shadow-md transition-shadow duration-300 group"
      >
        <ArrowUp className="w-5 h-5 text-gray-700 group-hover:text-orange-500 transition-colors" />
        <span className="text-xs text-gray-700 group-hover:text-orange-500 transition-colors mt-1 text-center font-medium">
          Back to<br />Top
        </span>
      </button>
    </section>
  );
}
