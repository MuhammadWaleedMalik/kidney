import { useState } from 'react';

interface MegaMenuProps {
    isOpen: boolean;
    onClose: () => void;
    activeMenu: string;
}

export default function MegaMenu({ isOpen, onClose, activeMenu }: MegaMenuProps) {
    if (!isOpen) return null;

    // State for Kidney Health submenu
    const [kidneyHealthTab, setKidneyHealthTab] = useState('Kidney Topics');

    // Render Kidney Health Menu
    const renderKidneyHealthMenu = () => (
        <div className="grid grid-cols-12 gap-8">
            {/* Left Sidebar Navigation - Beige Background */}
            <div className="col-span-3 bg-amber-50 rounded-lg p-6">
                <nav className="space-y-2">
                    <button
                        onClick={() => setKidneyHealthTab('Kidney Topics')}
                        className={`w-full flex items-center justify-between px-4 py-3 text-gray-800 rounded-md transition group ${kidneyHealthTab === 'Kidney Topics' ? 'bg-orange-500 text-white' : 'hover:bg-orange-100'
                            }`}
                    >
                        <span className="font-semibold">Kidney Topics</span>
                        <svg className={`w-4 h-4 ${kidneyHealthTab === 'Kidney Topics' ? 'text-white' : 'text-gray-400 group-hover:text-orange-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>

                    <button
                        onClick={() => setKidneyHealthTab('News & Stories')}
                        className={`w-full flex items-center justify-between px-4 py-3 text-gray-800 rounded-md transition group ${kidneyHealthTab === 'News & Stories' ? 'bg-orange-500 text-white' : 'hover:bg-orange-100'
                            }`}
                    >
                        <span className="font-semibold">News & Stories</span>
                        <svg className={`w-4 h-4 ${kidneyHealthTab === 'News & Stories' ? 'text-white' : 'text-gray-400 group-hover:text-orange-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>

                    <button
                        onClick={() => setKidneyHealthTab('Assess Your Kidney Health')}
                        className={`w-full flex items-center justify-between px-4 py-3 text-gray-800 rounded-md transition group ${kidneyHealthTab === 'Assess Your Kidney Health' ? 'bg-orange-500 text-white' : 'hover:bg-orange-100'
                            }`}
                    >
                        <span className="font-semibold">Assess Your Kidney Health</span>
                        <svg className={`w-4 h-4 ${kidneyHealthTab === 'Assess Your Kidney Health' ? 'text-white' : 'text-gray-400 group-hover:text-orange-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>

                    <button
                        onClick={() => setKidneyHealthTab('Diet & Nutrition')}
                        className={`w-full flex items-center justify-between px-4 py-3 text-gray-800 rounded-md transition group ${kidneyHealthTab === 'Diet & Nutrition' ? 'bg-orange-500 text-white' : 'hover:bg-orange-100'
                            }`}
                    >
                        <span className="font-semibold">Diet & Nutrition</span>
                        <svg className={`w-4 h-4 ${kidneyHealthTab === 'Diet & Nutrition' ? 'text-white' : 'text-gray-400 group-hover:text-orange-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </nav>
            </div>

            {/* Middle Section - Dynamic Content based on selected tab */}
            <div className="col-span-6">
                {kidneyHealthTab === 'Kidney Topics' && (
                    <div className="grid grid-cols-2 gap-8">
                        {/* Featured Topics */}
                        <div>
                            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">
                                Featured Topics
                            </h3>
                            <nav className="space-y-3">
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Chronic Kidney Disease (CKD)
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Estimated Glomerular Filtration Rate (eGFR)
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Stages of Chronic Kidney Disease (CKD)
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Tests to Check Your Kidney Health
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Understanding Your Lab Values and Other CKD Health Numbers
                                </a>

                                <a href="#" className="inline-flex items-center text-orange-600 font-semibold hover:text-orange-700 mt-4 border-b-2 border-orange-600 pb-1">
                                    See All Kidney Topics
                                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </a>
                            </nav>
                        </div>

                        {/* Browse by Category */}
                        <div>
                            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">
                                Browse by Category
                            </h3>
                            <nav className="space-y-3">
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Diet and nutrition
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Diseases and conditions
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Prevention, daily life, and wellbeing
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Tests and procedures
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Treatment and therapies
                                </a>
                            </nav>
                        </div>
                    </div>
                )}

                {kidneyHealthTab === 'News & Stories' && (
                    <div className="grid grid-cols-2 gap-8">
                        {/* Related News & Stories */}
                        <div>
                            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">
                                Related News & Stories
                            </h3>
                            <nav className="space-y-3">
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Why Early Kidney CKD Testing Matters and How Medicare Quality Programs Can Help
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    2025 Steelers Fan of the Year Turns Kidney Disease into a Life-Saving Mission
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    What Medicare Drug and Plan Changes Mean for Kidney Disease Care in 2027
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    "Kidney Disease Will Never Have Me": How a College Community Rallied Around Its Beloved President
                                </a>

                                <a href="#" className="inline-flex items-center text-orange-600 font-semibold hover:text-orange-700 mt-4 border-b-2 border-orange-600 pb-1">
                                    See All News & Stories
                                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </a>
                            </nav>
                        </div>

                        {/* Browse by Type */}
                        <div>
                            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">
                                Browse by Type
                            </h3>
                            <nav className="space-y-3">
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Prevention & Awareness
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Patient Education
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Patient Stories
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Advocacy
                                </a>
                            </nav>
                        </div>
                    </div>
                )}

                {kidneyHealthTab === 'Assess Your Kidney Health' && (
                    <div className="space-y-6">
                        {/* NKF Patient Journey */}
                        <div className="flex gap-4 items-start">
                            <div className="flex-shrink-0 w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                                <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                            </div>
                            <div className="flex-1">
                                <h4 className="font-bold text-gray-900 mb-1">NKF Patient Journey</h4>
                                <p className="text-sm text-gray-600">
                                    Answer a few questions and we will provide you with information about your kidney health.
                                </p>
                            </div>
                        </div>

                        {/* Know Your Risk */}
                        <div className="flex gap-4 items-start">
                            <div className="flex-shrink-0 w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                                <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                                </svg>
                            </div>
                            <div className="flex-1">
                                <h4 className="font-bold text-gray-900 mb-1">Know Your Risk</h4>
                                <p className="text-sm text-gray-600">
                                    Answer a few simple questions to find out if you are one of the 33% of adults in the U.S. who is at risk for kidney disease.
                                </p>
                            </div>
                        </div>

                        {/* CKD Basics Course */}
                        <div className="flex gap-4 items-start">
                            <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                </svg>
                            </div>
                            <div className="flex-1">
                                <h4 className="font-bold text-gray-900 mb-1">CKD Basics Course</h4>
                                <p className="text-sm text-gray-600">
                                    Learn about the basics of kidney disease, how it is measured, and what happens if you have kidney failure.
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {kidneyHealthTab === 'Diet & Nutrition' && (
                    <div className="grid grid-cols-2 gap-8">
                        {/* Featured Topics */}
                        <div>
                            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">
                                Featured Topics
                            </h3>
                            <nav className="space-y-3">
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Nutrition and Kidney Disease, Stages 1-5 (Not on Dialysis)
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Phosphorus and Your CKD Diet
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Potassium in Your CKD Diet
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    CKD Diet: How much protein is the right amount?
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Sodium and Your CKD Diet: How to Spice Up Your Cooking
                                </a>

                                <a href="#" className="inline-flex items-center text-orange-600 font-semibold hover:text-orange-700 mt-4 border-b-2 border-orange-600 pb-1">
                                    See all Diet & Nutrition Topics
                                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </a>
                            </nav>
                        </div>

                        {/* Tools & Resources */}
                        <div>
                            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">
                                Tools & Resources
                            </h3>
                            <div className="space-y-4">
                                {/* Recipe Finder */}
                                <div className="flex gap-3 items-start">
                                    <div className="flex-shrink-0 w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                                        <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                        </svg>
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-bold text-gray-900 mb-1">Recipe Finder</h4>
                                        <p className="text-sm text-gray-600">
                                            Nutrition is key to managing kidney disease and your overall health.
                                        </p>
                                    </div>
                                </div>

                                {/* Find a Dietitian */}
                                <div className="flex gap-3 items-start">
                                    <div className="flex-shrink-0 w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                                        <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-bold text-gray-900 mb-1">Find a Dietitian</h4>
                                        <p className="text-sm text-gray-600">
                                            Looking for guidance on a kidney-friendly diet? Find a dietitian in your area.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Right Section - Featured Content Card */}
            <div className="col-span-3">
                <div className="bg-gradient-to-br from-orange-400 via-red-400 to-pink-400 rounded-lg overflow-hidden shadow-lg">
                    <img
                        src="https://www.kidney.org/sites/default/files/styles/mega_menu_image_/public/2024-05/%F0%9F%8E%9B%20Fixed%20Aspect%20Ratio%20Spacer%20%28Variants%29.png?h=38c6aecc&itok=oGl8M5sR"
                        alt="Hot Topics in Kidney Health"
                        className="w-full h-40 object-cover"
                    />
                    <div className="p-4 bg-white">
                        <h4 className="font-bold text-gray-900 mb-2">
                            Hot topics in kidney health podcast
                        </h4>
                        <p className="text-sm text-gray-600 leading-relaxed">
                            Tune in for the latest research and perspectives on kidney health from NKF.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );

    // State for Treatment & Support submenu
    const [treatmentSupportTab, setTreatmentSupportTab] = useState('Dialysis');

    // Render Treatment & Support Menu
    const renderTreatmentSupportMenu = () => (
        <div className="grid grid-cols-12 gap-8">
            {/* Left Sidebar Navigation - Beige Background */}
            <div className="col-span-3 bg-amber-50 rounded-lg p-6">
                <nav className="space-y-2">
                    <button
                        onClick={() => setTreatmentSupportTab('Dialysis')}
                        className={`w-full flex items-center justify-between px-4 py-3 text-gray-800 rounded-md transition group ${treatmentSupportTab === 'Dialysis' ? 'bg-orange-500 text-white' : 'hover:bg-orange-100'
                            }`}
                    >
                        <span className="font-semibold">Dialysis</span>
                        <svg className={`w-4 h-4 ${treatmentSupportTab === 'Dialysis' ? 'text-white' : 'text-gray-400 group-hover:text-orange-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>

                    <button
                        onClick={() => setTreatmentSupportTab('Transplant')}
                        className={`w-full flex items-center justify-between px-4 py-3 text-gray-800 rounded-md transition group ${treatmentSupportTab === 'Transplant' ? 'bg-orange-500 text-white' : 'hover:bg-orange-100'
                            }`}
                    >
                        <span className="font-semibold">Transplant</span>
                        <svg className={`w-4 h-4 ${treatmentSupportTab === 'Transplant' ? 'text-white' : 'text-gray-400 group-hover:text-orange-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>

                    <button
                        onClick={() => setTreatmentSupportTab('Clinical Trials')}
                        className={`w-full flex items-center justify-between px-4 py-3 text-gray-800 rounded-md transition group ${treatmentSupportTab === 'Clinical Trials' ? 'bg-orange-500 text-white' : 'hover:bg-orange-100'
                            }`}
                    >
                        <span className="font-semibold">Clinical Trials</span>
                        <svg className={`w-4 h-4 ${treatmentSupportTab === 'Clinical Trials' ? 'text-white' : 'text-gray-400 group-hover:text-orange-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>

                    <button
                        onClick={() => setTreatmentSupportTab('Healthcare Resources')}
                        className={`w-full flex items-center justify-between px-4 py-3 text-gray-800 rounded-md transition group ${treatmentSupportTab === 'Healthcare Resources' ? 'bg-orange-500 text-white' : 'hover:bg-orange-100'
                            }`}
                    >
                        <span className="font-semibold">Healthcare Resources</span>
                        <svg className={`w-4 h-4 ${treatmentSupportTab === 'Healthcare Resources' ? 'text-white' : 'text-gray-400 group-hover:text-orange-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>

                    <button
                        onClick={() => setTreatmentSupportTab('Wellness')}
                        className={`w-full flex items-center justify-between px-4 py-3 text-gray-800 rounded-md transition group ${treatmentSupportTab === 'Wellness' ? 'bg-orange-500 text-white' : 'hover:bg-orange-100'
                            }`}
                    >
                        <span className="font-semibold">Wellness</span>
                        <svg className={`w-4 h-4 ${treatmentSupportTab === 'Wellness' ? 'text-white' : 'text-gray-400 group-hover:text-orange-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>

                    <button
                        onClick={() => setTreatmentSupportTab('Community Connection')}
                        className={`w-full flex items-center justify-between px-4 py-3 text-gray-800 rounded-md transition group ${treatmentSupportTab === 'Community Connection' ? 'bg-orange-500 text-white' : 'hover:bg-orange-100'
                            }`}
                    >
                        <span className="font-semibold">Community Connection</span>
                        <svg className={`w-4 h-4 ${treatmentSupportTab === 'Community Connection' ? 'text-white' : 'text-gray-400 group-hover:text-orange-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </nav>
            </div>

            {/* Middle Section - Dynamic Content */}
            <div className="col-span-6">
                {treatmentSupportTab === 'Dialysis' && (
                    <div className="grid grid-cols-2 gap-8">
                        <div>
                            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">
                                Featured Topics
                            </h3>
                            <nav className="space-y-3">
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Dialysis
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Hemodialysis
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Peritoneal Dialysis
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Home Dialysis
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Coping Effectively
                                </a>
                                <a href="#" className="inline-flex items-center text-orange-600 font-semibold hover:text-orange-700 mt-4 border-b-2 border-orange-600 pb-1">
                                    See all Dialysis Topics
                                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </a>
                            </nav>
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">
                                Related News & Stories
                            </h3>
                            <nav className="space-y-3">
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Study Sheds Light on Transportation Barriers in Dialysis and Why Patient Voices Matter
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    From World Traveler to Dialysis Chair: Lessons in Not Giving Up
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    How the Ransome Family Is Raising Awareness about Childhood Kidney Disease
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Strength in Sharing: "There's Power in Telling Your Kidney Story."
                                </a>
                                <a href="#" className="inline-flex items-center text-orange-600 font-semibold hover:text-orange-700 mt-4 border-b-2 border-orange-600 pb-1">
                                    See All News & Stories
                                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </a>
                            </nav>
                        </div>
                    </div>
                )}

                {treatmentSupportTab === 'Transplant' && (
                    <div className="grid grid-cols-2 gap-8">
                        <div>
                            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">
                                Featured Topics
                            </h3>
                            <nav className="space-y-3">
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Kidney Transplant
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Kidney Xenotransplantation
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    The Kidney Transplant Waitlist
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Life with a Kidney Transplant
                                </a>
                                <a href="#" className="inline-flex items-center text-orange-600 font-semibold hover:text-orange-700 mt-4 border-b-2 border-orange-600 pb-1">
                                    See all Transplant Topics
                                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </a>
                            </nav>
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">
                                Related News & Stories
                            </h3>
                            <nav className="space-y-3">
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    "Kidney Disease Will Never Have Me": How a College Community Rallied Around Its Beloved President
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    What to Know About Kidney Transplant Donor Requirements
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Kidney Failure Hit Overnight—And in a Country Where He Didn't Speak the Language
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    How a Golf Course Friendship Turned into a Life-Saving Kidney Donation
                                </a>
                                <a href="#" className="inline-flex items-center text-orange-600 font-semibold hover:text-orange-700 mt-4 border-b-2 border-orange-600 pb-1">
                                    See All News & Stories
                                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </a>
                            </nav>
                        </div>
                    </div>
                )}

                {treatmentSupportTab === 'Clinical Trials' && (
                    <div className="grid grid-cols-2 gap-8">
                        <div>
                            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">
                                Featured Topics
                            </h3>
                            <nav className="space-y-3">
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Clinical Trials
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Are Clinical Trials Safe?
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Finding out More about Clinical Trials
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Kidney Disease Clinical Trial Directory
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Who Can Participate in a Clinical Trial
                                </a>
                                <a href="#" className="inline-flex items-center text-orange-600 font-semibold hover:text-orange-700 mt-4 border-b-2 border-orange-600 pb-1">
                                    See all Clinical Trial Topics
                                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </a>
                            </nav>
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">
                                Related News & Stories
                            </h3>
                            <nav className="space-y-3">
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    What You Should Know About Complement 3 Glomerulopathy (C3G)
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Clinical Trials for Pig-to-Human Kidney Transplantation Are Here
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Basic Science, Clinical Research, and Kidney Disease Treatments
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Kidney Disease Clinical Trials: Are They Right for You?
                                </a>
                                <a href="#" className="inline-flex items-center text-orange-600 font-semibold hover:text-orange-700 mt-4 border-b-2 border-orange-600 pb-1">
                                    See All News & Stories
                                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </a>
                            </nav>
                        </div>
                    </div>
                )}

                {treatmentSupportTab === 'Healthcare Resources' && (
                    <div className="space-y-6">
                        <div className="flex gap-4 items-start pb-6 border-b border-gray-200">
                            <div className="flex-shrink-0 w-16 h-16">
                                <svg className="w-full h-full text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                            </div>
                            <div className="flex-1">
                                <h4 className="font-bold text-gray-900 mb-2">Insurance</h4>
                                <p className="text-sm text-gray-600">
                                    Insurance doesn't have to be overwhelming. Learn about insurance options and choosing a plan that is right for you.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4 items-start pb-6 border-b border-gray-200">
                            <div className="flex-shrink-0 w-16 h-16">
                                <svg className="w-full h-full text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                            </div>
                            <div className="flex-1">
                                <h4 className="font-bold text-gray-900 mb-2">Coping and Self-care</h4>
                                <p className="text-sm text-gray-600">
                                    Implementing coping strategies and practicing self-care are essential components in effectively managing illness and promoting overall health and well-being.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4 items-start">
                            <div className="flex-shrink-0 w-16 h-16">
                                <svg className="w-full h-full text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                            </div>
                            <div className="flex-1">
                                <h4 className="font-bold text-gray-900 mb-2">Vaccine Information</h4>
                                <p className="text-sm text-gray-600">
                                    As a dialysis patient or transplant recipient you may be wondering — are vaccines safe for me? Do I need them?
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {treatmentSupportTab === 'Wellness' && (
                    <div className="space-y-6">
                        <div className="flex gap-4 items-start pb-6 border-b border-gray-200">
                            <div className="flex-shrink-0 w-16 h-16">
                                <svg className="w-full h-full text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                </svg>
                            </div>
                            <div className="flex-1">
                                <h4 className="font-bold text-gray-900 mb-2">Nutrition</h4>
                                <p className="text-sm text-gray-600">
                                    Learn about a kidney-friendly diet, so you can stay healthy with kidney disease whether you are at home or dining out.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4 items-start pb-6 border-b border-gray-200">
                            <div className="flex-shrink-0 w-16 h-16">
                                <svg className="w-full h-full text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <div className="flex-1">
                                <h4 className="font-bold text-gray-900 mb-2">Exercise</h4>
                                <p className="text-sm text-gray-600">
                                    Exercise is important for everyone, especially for people with kidney disease.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4 items-start">
                            <div className="flex-shrink-0 w-16 h-16">
                                <svg className="w-full h-full text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                </svg>
                            </div>
                            <div className="flex-1">
                                <h4 className="font-bold text-gray-900 mb-2">Sexual Health</h4>
                                <p className="text-sm text-gray-600">
                                    Kidney disease can affect your sexuality in many ways — from hormones, nerves, energy levels, even medicine.
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {treatmentSupportTab === 'Community Connection' && (
                    <div className="space-y-5">
                        <div className="flex gap-3 items-start">
                            <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                                </svg>
                            </div>
                            <div className="flex-1">
                                <h4 className="font-bold text-gray-900 mb-1">NKF Cares</h4>
                                <p className="text-sm text-gray-600">
                                    Offering support for people affected by kidney disease, organ donation, or transplantation.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-3 items-start">
                            <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <div className="flex-1">
                                <h4 className="font-bold text-gray-900 mb-1">Local and National Events</h4>
                                <p className="text-sm text-gray-600">
                                    Attend a National Kidney Foundation event close to you.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-3 items-start">
                            <div className="flex-shrink-0 w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                            </div>
                            <div className="flex-1">
                                <h4 className="font-bold text-gray-900 mb-1">NKF Peers</h4>
                                <p className="text-sm text-gray-600">
                                    Where kidney patients are connected with trained mentors who have been there themselves.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-3 items-start">
                            <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                                </svg>
                            </div>
                            <div className="flex-1">
                                <h4 className="font-bold text-gray-900 mb-1">Become a Patient Advocate</h4>
                                <p className="text-sm text-gray-600">
                                    Add your voice to Voices for Kidney Health.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-3 items-start">
                            <div className="flex-shrink-0 w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                                <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div className="flex-1">
                                <h4 className="font-bold text-gray-900 mb-1">Online Communities</h4>
                                <p className="text-sm text-gray-600">
                                    Where patients and caregivers can share experiences, ask questions, and get answers.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-3 items-start">
                            <div className="flex-shrink-0 w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                                <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                </svg>
                            </div>
                            <div className="flex-1">
                                <h4 className="font-bold text-gray-900 mb-1">Patient Stories</h4>
                                <p className="text-sm text-gray-600">
                                    Read empowering stories from patients and their loved ones.
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Right Section - Featured Content Card */}
            <div className="col-span-3">
                <div className="bg-gradient-to-br from-teal-400 via-blue-400 to-indigo-400 rounded-lg overflow-hidden shadow-lg">
                    <img
                        src="http://kidney.org/sites/default/files/styles/mega_menu_image_/public/2024-07/beautiful-business-woman-at-the-airport-leaving-on-2023-11-27-05-16-18-utc_0.jpg?h=cb2e5c5a&itok=BaOFry84"
                        alt="Do you need support?"
                        className="w-full h-40 object-cover"
                    />
                    <div className="p-4 bg-white">
                        <h4 className="font-bold text-gray-900 mb-2">
                            Do you need support?
                        </h4>
                        <p className="text-sm text-gray-600 leading-relaxed">
                            NKF PEERS is a program where kidney patients, living donors, or care partners can connect over the phone with a trained mentor.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );

    // State for Transplantation submenu
    const [transplantationTab, setTransplantationTab] = useState('Receiving a Kidney Transplant');

    // Render Transplantation Menu
    const renderTransplantationMenu = () => (
        <div className="grid grid-cols-12 gap-8">
            {/* Left Sidebar Navigation - Beige Background */}
            <div className="col-span-3 bg-amber-50 rounded-lg p-6">
                <nav className="space-y-2">
                    <button
                        onClick={() => setTransplantationTab('Receiving a Kidney Transplant')}
                        className={`w-full flex items-center justify-between px-4 py-3 text-gray-800 rounded-md transition group ${transplantationTab === 'Receiving a Kidney Transplant' ? 'bg-orange-500 text-white' : 'hover:bg-orange-100'
                            }`}
                    >
                        <span className="font-semibold">Receiving a Kidney Transplant</span>
                        <svg className={`w-4 h-4 ${transplantationTab === 'Receiving a Kidney Transplant' ? 'text-white' : 'text-gray-400 group-hover:text-orange-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>

                    <button
                        onClick={() => setTransplantationTab('Donating a Kidney')}
                        className={`w-full flex items-center justify-between px-4 py-3 text-gray-800 rounded-md transition group ${transplantationTab === 'Donating a Kidney' ? 'bg-orange-500 text-white' : 'hover:bg-orange-100'
                            }`}
                    >
                        <span className="font-semibold">Donating a Kidney</span>
                        <svg className={`w-4 h-4 ${transplantationTab === 'Donating a Kidney' ? 'text-white' : 'text-gray-400 group-hover:text-orange-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </nav>
            </div>

            {/* Content Area - Dynamic based on tab */}
            {transplantationTab === 'Receiving a Kidney Transplant' && (
                <>
                    {/* Middle Section - Featured Topics & Cards 1/2 */}
                    <div className="col-span-6 grid grid-cols-2 gap-8">
                        {/* Featured Topics */}
                        <div>
                            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">
                                Featured Topics
                            </h3>
                            <nav className="space-y-3">
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Kidney Transplant
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    The Kidney Transplant Waitlist
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Getting a Kidney Transplant
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Getting a Living Donor Kidney Transplant
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Life with a Kidney Transplant
                                </a>

                                <a href="#" className="inline-flex items-center text-orange-600 font-semibold hover:text-orange-700 mt-4 border-b-2 border-orange-600 pb-1">
                                    See all Transplantation Topics
                                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </a>
                            </nav>
                        </div>

                        {/* Cards 1 & 2 */}
                        <div className="space-y-6">
                            {/* Card 1 */}
                            <div className="flex gap-3 items-start">
                                <div className="flex-shrink-0 w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">Find a Transplant Workshop</h4>
                                    <p className="text-sm text-gray-600">
                                        Join us at a live event near you to learn more with The Big Ask, The Big Give.
                                    </p>
                                </div>
                            </div>

                            {/* Card 2 */}
                            <div className="flex gap-3 items-start">
                                <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">Learn More About Kidney Transplant</h4>
                                    <p className="text-sm text-gray-600">
                                        Dive deep with videos and patient stories in the Kidney Learning Center.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Section - Card 3 */}
                    <div className="col-span-3">
                        <div className="bg-gradient-to-br from-green-400 to-blue-500 rounded-lg overflow-hidden shadow-lg h-full">
                            {/* Using a placeholder gradient or potentially the previous image if available, but staying safe with gradient + text if I don't have the specific URL. 
                                 However, previous turn had an image for "Resources & Get Involved" which was:
                                 https://www.kidney.org/sites/default/files/styles/mega_menu_image_/public/2024-07/clip-gny-group--no-sign-DSC06784-copy-%282%29.jpg?h=6b305570&itok=Z5Zy5d8q
                                 I'll use that.
                             */}
                            <img
                                src="https://www.kidney.org/sites/default/files/styles/mega_menu_image_/public/2024-07/clip-gny-group--no-sign-DSC06784-copy-%282%29.jpg?h=6b305570&itok=Z5Zy5d8q"
                                alt="Resources & Get Involved"
                                className="w-full h-40 object-cover"
                            />
                            <div className="p-4 bg-white h-full">
                                <h4 className="font-bold text-gray-900 mb-2">
                                    Resources & Get Involved
                                </h4>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    Get connected for support on your transplant journey.
                                </p>
                            </div>
                        </div>
                    </div>
                </>
            )}

            {transplantationTab === 'Donating a Kidney' && (
                <>
                    {/* Middle Section - Featured Topics & Cards 1/2 */}
                    <div className="col-span-6 grid grid-cols-2 gap-8">
                        {/* Featured Topics */}
                        <div>
                            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">
                                Featured Topics
                            </h3>
                            <nav className="space-y-3">
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Becoming a Living Donor
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Making the Decision to Donate
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Living Kidney Donor Evaluation
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    Living Donor Finances and Insurance
                                </a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                    What to Expect After Donation
                                </a>

                                <a href="#" className="inline-flex items-center text-orange-600 font-semibold hover:text-orange-700 mt-4 border-b-2 border-orange-600 pb-1">
                                    See all Kidney Donation Topics
                                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </a>
                            </nav>
                        </div>

                        {/* Cards 1 & 2 */}
                        <div className="space-y-6">
                            {/* Card 1 */}
                            <div className="flex gap-3 items-start">
                                <div className="flex-shrink-0 w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">Learn More About Living Donation</h4>
                                    <p className="text-sm text-gray-600">
                                        Dive deep with videos and donor stories in the Kidney Learning Center.
                                    </p>
                                </div>
                            </div>

                            {/* Card 2 */}
                            <div className="flex gap-3 items-start">
                                <div className="flex-shrink-0 w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">Ready to take the next step?</h4>
                                    <p className="text-sm text-gray-600">
                                        Get started with information on how to connect with a transplant center.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Section - Card 3 */}
                    <div className="col-span-3">
                        <div className="bg-gradient-to-br from-orange-400 to-red-500 rounded-lg overflow-hidden shadow-lg h-full">
                            <img
                                src="https://www.kidney.org/sites/default/files/styles/mega_menu_image_/public/2024-06/Transplant_Mega_Menu_Image_Donating.jpg?h=6b305570&itok=1g1g1g1g"
                                // Used a made-up guess for the Donating image based on pattern, but if broken I'll swap to placeholder. 
                                // Actually, better to use a solid gradient if I don't know the URL.
                                // Reverting to a gradient placeholder for safety:
                                onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.parentElement?.classList.add('bg-gray-200'); }}
                                alt="Resources & Get Involved"
                                className="w-full h-40 object-cover"
                            />
                            <div className="p-4 bg-white h-full">
                                <h4 className="font-bold text-gray-900 mb-2">
                                    Resources & Get Involved
                                </h4>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    Get connected with others who have donated a kidney.
                                </p>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );

    // State for For Professionals submenu
    const [professionalsTab, setProfessionalsTab] = useState('Professional Membership');

    // Render For Professionals Menu
    const renderForProfessionalsMenu = () => (
        <div className="grid grid-cols-12 gap-8">
            {/* Left Sidebar Navigation - Orange Background */}
            <div className="col-span-3 bg-amber-50 rounded-lg p-6">
                <nav className="space-y-2">
                    <button
                        onClick={() => setProfessionalsTab('Professional Membership')}
                        className={`w-full flex items-center justify-between px-4 py-3 text-gray-800 rounded-md transition group ${professionalsTab === 'Professional Membership' ? 'bg-orange-500 text-white' : 'hover:bg-orange-100'
                            }`}
                    >
                        <span className="font-semibold text-left">Professional Membership</span>
                        <svg className={`w-4 h-4 flex-shrink-0 ${professionalsTab === 'Professional Membership' ? 'text-white' : 'text-gray-400 group-hover:text-orange-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>

                    <button
                        onClick={() => setProfessionalsTab('Continuing Education')}
                        className={`w-full flex items-center justify-between px-4 py-3 text-gray-800 rounded-md transition group ${professionalsTab === 'Continuing Education' ? 'bg-orange-500 text-white' : 'hover:bg-orange-100'
                            }`}
                    >
                        <span className="font-semibold text-left">Continuing Education</span>
                        <svg className={`w-4 h-4 flex-shrink-0 ${professionalsTab === 'Continuing Education' ? 'text-white' : 'text-gray-400 group-hover:text-orange-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>

                    <button
                        onClick={() => setProfessionalsTab('Research')}
                        className={`w-full flex items-center justify-between px-4 py-3 text-gray-800 rounded-md transition group ${professionalsTab === 'Research' ? 'bg-orange-500 text-white' : 'hover:bg-orange-100'
                            }`}
                    >
                        <span className="font-semibold text-left">Research</span>
                        <svg className={`w-4 h-4 flex-shrink-0 ${professionalsTab === 'Research' ? 'text-white' : 'text-gray-400 group-hover:text-orange-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>

                    <button
                        onClick={() => setProfessionalsTab('CKDintercept')}
                        className={`w-full flex items-center justify-between px-4 py-3 text-gray-800 rounded-md transition group ${professionalsTab === 'CKDintercept' ? 'bg-orange-500 text-white' : 'hover:bg-orange-100'
                            }`}
                    >
                        <span className="font-semibold text-left">CKDintercept</span>
                        <svg className={`w-4 h-4 flex-shrink-0 ${professionalsTab === 'CKDintercept' ? 'text-white' : 'text-gray-400 group-hover:text-orange-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>

                    <button
                        onClick={() => setProfessionalsTab('KDOQI')}
                        className={`w-full flex items-center justify-between px-4 py-3 text-gray-800 rounded-md transition group ${professionalsTab === 'KDOQI' ? 'bg-orange-500 text-white' : 'hover:bg-orange-100'
                            }`}
                    >
                        <span className="font-semibold text-left">Kidney Disease Outcomes Quality Initiative (KDOQI)</span>
                        <svg className={`w-4 h-4 flex-shrink-0 ${professionalsTab === 'KDOQI' ? 'text-white' : 'text-gray-400 group-hover:text-orange-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>

                    <button
                        onClick={() => setProfessionalsTab('Clinical Tools')}
                        className={`w-full flex items-center justify-between px-4 py-3 text-gray-800 rounded-md transition group ${professionalsTab === 'Clinical Tools' ? 'bg-orange-500 text-white' : 'hover:bg-orange-100'
                            }`}
                    >
                        <span className="font-semibold text-left">Clinical Tools</span>
                        <svg className={`w-4 h-4 flex-shrink-0 ${professionalsTab === 'Clinical Tools' ? 'text-white' : 'text-gray-400 group-hover:text-orange-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </nav>
            </div>

            {/* Content Area - Dynamic based on tab */}
            <div className="col-span-9">
                {professionalsTab === 'Professional Membership' && (
                    <div className="grid grid-cols-3 gap-6">
                        {/* Become a Member */}
                        <div className="flex items-start gap-3">
                            <div className="flex-shrink-0 w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
                                </svg>
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900 mb-1">Become a Member</h4>
                                <p className="text-sm text-gray-600">
                                    Learn more about all the benefits a NKF membership can provide.
                                </p>
                            </div>
                        </div>

                        {/* FNKF */}
                        <div className="flex items-start gap-3">
                            <div className="flex-shrink-0 w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                                <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                                </svg>
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900 mb-1">Fellowship of the National Kidney Foundation</h4>
                                <p className="text-sm text-gray-600">
                                    FNKF recognizes professionals for service to NKF.
                                </p>
                            </div>
                        </div>

                        {/* Member Login */}
                        <div className="flex items-start gap-3">
                            <div className="flex-shrink-0 w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                                <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900 mb-1">Member Login</h4>
                                <p className="text-sm text-gray-600">
                                    We are multidisciplinary. We are clinicians and researchers. We are advocates.
                                </p>
                            </div>
                        </div>

                        {/* NSW-C */}
                        <div className="flex items-start gap-3">
                            <div className="flex-shrink-0 w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                                <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                                </svg>
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900 mb-1">NSW-C</h4>
                                <p className="text-sm text-gray-600">
                                    The first national credentialed classification for nephrology social work.
                                </p>
                            </div>
                        </div>

                        {/* Access to NKF Journals */}
                        <div className="flex items-start gap-3">
                            <div className="flex-shrink-0 w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                                <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                </svg>
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900 mb-1">Access to NKF Journals</h4>
                                <p className="text-sm text-gray-600">
                                    NKF's journals feature the latest research in clinical nephrology.
                                </p>
                            </div>
                        </div>

                        {/* NKF Professional Councils */}
                        <div className="flex items-start gap-3">
                            <div className="flex-shrink-0 w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900 mb-1">NKF Professional Councils</h4>
                                <p className="text-sm text-gray-600">
                                    Representative bodies of NKF's professional membership.
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {professionalsTab === 'Continuing Education' && (
                    <div className="grid grid-cols-3 gap-6">
                        {/* Professional Education Resource Center */}
                        <div className="flex items-start gap-3">
                            <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                </svg>
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900 mb-1">Professional Education Resource Center</h4>
                                <p className="text-sm text-gray-600">
                                    CME/CE courses designed for professionals committed to improving patient outcomes.
                                </p>
                            </div>
                        </div>

                        {/* Kidney Commute Podcast */}
                        <div className="flex items-start gap-3">
                            <div className="flex-shrink-0 w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                                <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                                </svg>
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900 mb-1">Kidney Commute Podcast</h4>
                                <p className="text-sm text-gray-600">
                                    Providing connection through education and serving as an innovative opportunity to fulfill CE requirements.
                                </p>
                            </div>
                        </div>

                        {/* Spring Clinical Meetings */}
                        <div className="flex items-start gap-3">
                            <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                                </svg>
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900 mb-1">Spring Clinical Meetings</h4>
                                <p className="text-sm text-gray-600">
                                    NKF’s premiere educational event for the interprofessional kidney health team.
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {professionalsTab === 'Research' && (
                    <div className="grid grid-cols-2 gap-8">
                        {/* Funding Section */}
                        <div>
                            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Funding</h3>
                            <div className="space-y-6">
                                <div className="flex gap-3 items-start">
                                    <div className="flex-shrink-0 w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                                        <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 mb-1">Grants</h4>
                                        <p className="text-sm text-gray-600">Access information on available grants and open applications.</p>
                                    </div>
                                </div>
                                <div className="flex gap-3 items-start">
                                    <div className="flex-shrink-0 w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                                        <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 mb-1">NKF Innovation Fund</h4>
                                        <p className="text-sm text-gray-600">Learn about our game changing impact investment initiative.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Latest Research Section */}
                        <div>
                            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Latest Research</h3>
                            <div className="space-y-6">
                                <div className="flex gap-3 items-start">
                                    <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 mb-1">Research Connect</h4>
                                        <p className="text-sm text-gray-600">Find resources to connect you with patients and data for your research.</p>
                                    </div>
                                </div>
                                <div className="flex gap-3 items-start">
                                    <div className="flex-shrink-0 w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                                        <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 mb-1">NKF’s Family of Journals</h4>
                                        <p className="text-sm text-gray-600">NKF's journals feature the latest research in clinical nephrology.</p>
                                    </div>
                                </div>
                                <div className="flex gap-3 items-start">
                                    <div className="flex-shrink-0 w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                                        <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 mb-1">Research</h4>
                                        <p className="text-sm text-gray-600">Access grant opportunities, KDOQI Clinical Practice Guidelines, and clinical trial information.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {professionalsTab === 'CKDintercept' && (
                    <div className="grid grid-cols-2 gap-8">
                        <div>
                            <h4 className="font-bold text-gray-900 mb-2">What is CKDintercept?</h4>
                            <p className="text-sm text-gray-600 leading-relaxed mb-6">
                                A groundbreaking initiative from the National Kidney Foundation to improve chronic kidney disease (CKD) testing, recognition, and management in primary care.
                            </p>

                            <div className="space-y-6">
                                <div className="flex gap-3 items-start">
                                    <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                                        <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 mb-1">Learn More About CKDintercept</h4>
                                        <p className="text-sm text-gray-600">Only 10% of people living with CKD are aware that they have CKD.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="flex gap-3 items-start">
                                <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">CKDintercept National Overview</h4>
                                    <p className="text-sm text-gray-600">NKF and partners will develop local road maps to drive a cultural shift in primary care.</p>
                                </div>
                            </div>
                            <div className="flex gap-3 items-start">
                                <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">CKD Change Package</h4>
                                    <p className="text-sm text-gray-600">A systematic approach to transform CKD care, advance health equity, and improve health care quality.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {professionalsTab === 'KDOQI' && (
                    <div className="grid grid-cols-2 gap-8">
                        <div>
                            <h4 className="font-bold text-gray-900 mb-2">What is KDOQI?</h4>
                            <p className="text-sm text-gray-600 leading-relaxed mb-6">
                                KDOQI (Kidney Disease Outcomes Quality Initiative) is world renowned for improving the diagnosis and treatment of kidney disease, these guidelines have changed the practices of healthcare professionals and improved thousands of lives.
                            </p>

                            <h4 className="font-bold text-gray-500 text-sm uppercase mb-3">Tools & Resources</h4>
                            <ul className="space-y-2 mb-6">
                                <li><a href="#" className="text-gray-800 hover:text-orange-600 text-sm font-medium">Guidelines and Commentaries</a></li>
                                <li><a href="#" className="text-gray-800 hover:text-orange-600 text-sm font-medium">Guideline Development Process</a></li>
                                <li><a href="#" className="text-gray-800 hover:text-orange-600 text-sm font-medium">Patient Centered Quality Measures</a></li>
                                <li><a href="#" className="text-orange-600 hover:text-orange-700 text-sm font-semibold inline-flex items-center">
                                    Learn more about KDOQI
                                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                                </a></li>
                            </ul>
                        </div>

                        <div className="space-y-6">
                            <div className="flex gap-3 items-start">
                                <div className="flex-shrink-0 w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">Vascular Access Guidelines And Implementation Tools</h4>
                                    <p className="text-sm text-gray-600">Comprehensive slide decks created by interdisciplinary experts.</p>
                                </div>
                            </div>
                            <div className="flex gap-3 items-start">
                                <div className="flex-shrink-0 w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">KDOQI App</h4>
                                    <p className="text-sm text-gray-600">Download now to access guidelines and commentaries at your fingertips.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {professionalsTab === 'Clinical Tools' && (
                    <div className="grid grid-cols-2 gap-8">
                        <div>
                            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Featured Tools</h3>
                            <nav className="space-y-3">
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">CKD Heat Map</a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">Kidney Disease Stages</a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">Medium Cut-Off Dialyzers for Expanded Hemodialysis</a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">Phosphorus for Dialysis Patients</a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">CKD Change Package</a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">The Interconnectedness of CKD, Systemic Inflammation, and ASCVD</a>
                                <a href="#" className="inline-flex items-center text-orange-600 font-semibold hover:text-orange-700 mt-4 border-b-2 border-orange-600 pb-1">
                                    See all Clinician Tools
                                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </a>
                            </nav>
                        </div>

                        <div className="space-y-6">
                            <div className="flex gap-3 items-start">
                                <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">eGFR Calculator</h4>
                                    <p className="text-sm text-gray-600">Use our GFR calculators to estimate GFR for adults or children.</p>
                                </div>
                            </div>
                            <div className="flex gap-3 items-start">
                                <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">Living Donation Business Case Toolkit</h4>
                                    <p className="text-sm text-gray-600">Learn more about how to grow your living kidney donation program.</p>
                                </div>
                            </div>
                            <div className="flex gap-3 items-start">
                                <div className="flex-shrink-0 w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">KDOQI App</h4>
                                    <p className="text-sm text-gray-600">Download now to access guidelines and commentaries at your fingertips.</p>
                                </div>
                            </div>
                            <div className="flex gap-3 items-start">
                                <div className="flex-shrink-0 w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">Vascular Access Guidelines And Implementation Tools</h4>
                                    <p className="text-sm text-gray-600">Comprehensive slide decks created by interdisciplinary experts.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );

    // State for Take Action submenu
    const [takeActionTab, setTakeActionTab] = useState('Fundraising Events');

    // State for Ways to Give submenu
    const [waysToGiveTab, setWaysToGiveTab] = useState('Donate Online');

    // Render Take Action Menu
    const renderTakeActionMenu = () => (
        <div className="grid grid-cols-12 gap-8">
            {/* Left Sidebar Navigation - Orange Background */}
            <div className="col-span-3 bg-amber-50 rounded-lg p-6">
                <nav className="space-y-2">
                    <button
                        onClick={() => setTakeActionTab('Fundraising Events')}
                        className={`w-full flex items-center justify-between px-4 py-3 text-gray-800 rounded-md transition group ${takeActionTab === 'Fundraising Events' ? 'bg-orange-500 text-white' : 'hover:bg-orange-100'
                            }`}
                    >
                        <span className="font-semibold text-left">Fundraising Events</span>
                        <svg className={`w-4 h-4 flex-shrink-0 ${takeActionTab === 'Fundraising Events' ? 'text-white' : 'text-gray-400 group-hover:text-orange-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>

                    <button
                        onClick={() => setTakeActionTab('Fundraise Your Way')}
                        className={`w-full flex items-center justify-between px-4 py-3 text-gray-800 rounded-md transition group ${takeActionTab === 'Fundraise Your Way' ? 'bg-orange-500 text-white' : 'hover:bg-orange-100'
                            }`}
                    >
                        <span className="font-semibold text-left">Fundraise Your Way</span>
                        <svg className={`w-4 h-4 flex-shrink-0 ${takeActionTab === 'Fundraise Your Way' ? 'text-white' : 'text-gray-400 group-hover:text-orange-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>

                    <button
                        onClick={() => setTakeActionTab('Corporate Support')}
                        className={`w-full flex items-center justify-between px-4 py-3 text-gray-800 rounded-md transition group ${takeActionTab === 'Corporate Support' ? 'bg-orange-500 text-white' : 'hover:bg-orange-100'
                            }`}
                    >
                        <span className="font-semibold text-left">Corporate Support</span>
                        <svg className={`w-4 h-4 flex-shrink-0 ${takeActionTab === 'Corporate Support' ? 'text-white' : 'text-gray-400 group-hover:text-orange-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>

                    <button
                        onClick={() => setTakeActionTab('Volunteer')}
                        className={`w-full flex items-center justify-between px-4 py-3 text-gray-800 rounded-md transition group ${takeActionTab === 'Volunteer' ? 'bg-orange-500 text-white' : 'hover:bg-orange-100'
                            }`}
                    >
                        <span className="font-semibold text-left">Volunteer</span>
                        <svg className={`w-4 h-4 flex-shrink-0 ${takeActionTab === 'Volunteer' ? 'text-white' : 'text-gray-400 group-hover:text-orange-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>

                    <button
                        onClick={() => setTakeActionTab('Advocacy')}
                        className={`w-full flex items-center justify-between px-4 py-3 text-gray-800 rounded-md transition group ${takeActionTab === 'Advocacy' ? 'bg-orange-500 text-white' : 'hover:bg-orange-100'
                            }`}
                    >
                        <span className="font-semibold text-left">Advocacy</span>
                        <svg className={`w-4 h-4 flex-shrink-0 ${takeActionTab === 'Advocacy' ? 'text-white' : 'text-gray-400 group-hover:text-orange-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </nav>
            </div>

            {/* Right Section - Content Areas */}
            <div className="col-span-9">
                {takeActionTab === 'Fundraising Events' && (
                    <div className="grid grid-cols-3 gap-6">
                        {/* Kidney Walk Card */}
                        <div className="group cursor-pointer">
                            <div className="overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow">
                                <img
                                    src="https://www.kidney.org/sites/default/files/styles/mega_menu_image_/public/2025-05/denver14-1.jpg?h=b3660f0d&itok=VSNxGjBm"
                                    alt="Kidney Walk"
                                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                                <div className="p-4 bg-white">
                                    <h4 className="font-bold text-gray-900 mb-2">Kidney Walk</h4>
                                    <p className="text-sm text-gray-600 leading-relaxed">
                                        Participate in NKF's Kidney Walk and fundraise to make a lasting impact. Find a Walk near you.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* NKF Golf Classic Card */}
                        <div className="group cursor-pointer">
                            <div className="overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow">
                                <img
                                    src="https://www.kidney.org/sites/default/files/styles/mega_menu_image_/public/2025-05/scottcampbellphoto-650-1.jpg?h=82f92a78&itok=mLH7GXkD"
                                    alt="NKF Golf Classic"
                                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                                <div className="p-4 bg-white">
                                    <h4 className="font-bold text-gray-900 mb-2">NKF Golf Classic</h4>
                                    <p className="text-sm text-gray-600 leading-relaxed">
                                        Join thousands of professionals at the Premier Amateur Golf Event for Charity.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Social Events Card */}
                        <div className="group cursor-pointer">
                            <div className="overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow">
                                <img
                                    src="https://www.kidney.org/sites/default/files/styles/mega_menu_image_/public/2025-05/nkf_jazz_gala_2018-58-1.jpg?h=82f92a78&itok=O0BUv8Nt"
                                    alt="Social Events"
                                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                                <div className="p-4 bg-white">
                                    <h4 className="font-bold text-gray-900 mb-2">Social Events</h4>
                                    <p className="text-sm text-gray-600 leading-relaxed">
                                        Attend premier culinary events or honor those who help drive life-changing breakthroughs.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {takeActionTab === 'Fundraise Your Way' && (
                    <div className="grid grid-cols-2 gap-8">
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">Kidney Your Way</h4>
                                    <p className="text-sm text-gray-600">Create a personalized fundraiser — from bake sales to birthday donations.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">Team Kidney</h4>
                                    <p className="text-sm text-gray-600">Join a community of supporters and run, bike, or walk for kidney health.</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-orange-500">
                            <h4 className="font-bold text-gray-900 mb-2">Need Inspiration?</h4>
                            <p className="text-sm text-gray-600 mb-4">Check out our fundraising toolkit for creative ideas and resources to get started.</p>
                            <a href="#" className="text-orange-600 font-semibold hover:underline">Get the Toolkit &rarr;</a>
                        </div>
                    </div>
                )}

                {takeActionTab === 'Corporate Support' && (
                    <div className="grid grid-cols-2 gap-8 h-full">
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">Corporate Partners</h4>
                                    <p className="text-sm text-gray-600">Partner with NKF to improve the lives of kidney patients everywhere.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">Circle of Excellence</h4>
                                    <p className="text-sm text-gray-600">Recognition for employers supporting living organ donation.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">Wellness Solutions</h4>
                                    <p className="text-sm text-gray-600">Bring kidney health awareness and education to your workplace.</p>
                                </div>
                            </div>
                        </div>

                        {/* Featured Card */}
                        <div className="bg-gradient-to-br from-green-500 to-teal-600 rounded-lg overflow-hidden shadow-lg">
                            <img
                                src="https://www.kidney.org/sites/default/files/styles/mega_menu_image_/public/2024-06/Corporate_Support_Mega_Menu.jpg"
                                alt="Corporate Support"
                                className="w-full h-40 object-cover"
                                onError={(e) => {
                                    e.currentTarget.src = "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=400";
                                }}
                            />
                            <div className="p-4 bg-white">
                                <h4 className="font-bold text-gray-900 mb-1 text-sm">Empower Your Workplace</h4>
                                <p className="text-xs text-gray-600 leading-relaxed">
                                    Discover how your company can partner with NKF to make a real difference.
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {takeActionTab === 'Volunteer' && (
                    <div className="grid grid-cols-2 gap-8 h-full">
                        <div>
                            <h4 className="font-bold text-gray-900 mb-2">Share Your Time & Talent</h4>
                            <p className="text-sm text-gray-600 leading-relaxed mb-6">
                                NKF volunteers are at the heart of our mission. Join thousands of individuals working together to spread awareness and create change.
                            </p>
                            <nav className="space-y-3 mb-6">
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">Find Volunteer Opportunities</a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">NKF Peer Mentor Program</a>
                                <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">Medical & Professional Volunteerism</a>
                            </nav>
                            <div className="bg-orange-50 p-6 rounded-lg">
                                <h4 className="font-bold text-orange-800 mb-2 italic text-sm">"Volunteering with NKF gave me a voice I didn't know I had."</h4>
                                <p className="text-xs text-orange-700">— Maria, Kidney Transplant Recipient</p>
                            </div>
                        </div>

                        {/* Featured Card */}
                        <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-lg overflow-hidden shadow-lg">
                            <img
                                src="https://www.kidney.org/sites/default/files/styles/mega_menu_image_/public/2024-06/Volunteer_Mega_Menu.jpg"
                                alt="Volunteer with NKF"
                                className="w-full h-40 object-cover"
                                onError={(e) => {
                                    e.currentTarget.src = "https://images.unsplash.com/photo-1559027615-cd2673bbb752?auto=format&fit=crop&q=80&w=400";
                                }}
                            />
                            <div className="p-4 bg-white">
                                <h4 className="font-bold text-gray-900 mb-1 text-sm">Make an Impact</h4>
                                <p className="text-xs text-gray-600 leading-relaxed">
                                    Become an NKF volunteer and help us transform kidney health for everyone.
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {takeActionTab === 'Advocacy' && (
                    <div className="grid grid-cols-2 gap-8 h-full">
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">Be an Advocate</h4>
                                    <p className="text-sm text-gray-600">Raise your voice to influence kidney-related public policy.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">Voices for Kidney Health</h4>
                                    <p className="text-sm text-gray-600">Join our community of advocates dedicated to improving lives.</p>
                                </div>
                            </div>
                            <div className="space-y-2 pt-2">
                                <h4 className="font-bold text-gray-900 text-xs uppercase tracking-wide">Resources</h4>
                                <nav className="grid grid-cols-1 gap-1">
                                    <a href="#" className="text-gray-800 hover:text-orange-600 text-sm font-medium transition flex items-center gap-1">
                                        Advocacy Toolkit <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                                    </a>
                                    <a href="#" className="text-gray-800 hover:text-orange-600 text-sm font-medium transition flex items-center gap-1">
                                        Contact Your Representatives <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                                    </a>
                                    <a href="#" className="text-gray-800 hover:text-orange-600 text-sm font-medium transition flex items-center gap-1">
                                        Legislative Priorities <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                                    </a>
                                </nav>
                            </div>
                        </div>

                        {/* Featured Card */}
                        <div className="bg-gradient-to-br from-blue-600 to-red-600 rounded-lg overflow-hidden shadow-lg">
                            <img
                                src="https://www.kidney.org/sites/default/files/styles/mega_menu_image_/public/2024-06/Advocacy_Mega_Menu.jpg"
                                alt="Voices for Kidney Health"
                                className="w-full h-40 object-cover"
                                onError={(e) => {
                                    e.currentTarget.src = "https://images.unsplash.com/photo-1541870230285-05560a240821?auto=format&fit=crop&q=80&w=400";
                                }}
                            />
                            <div className="p-4 bg-white">
                                <h4 className="font-bold text-gray-900 mb-1 text-sm">Become a Power Advocate</h4>
                                <p className="text-xs text-gray-600 leading-relaxed">
                                    Your voice can make a difference. Join us in Washington and beyond.
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );

    // Render Ways to Give Menu
    const renderWaysToGiveMenu = () => (
        <div className="grid grid-cols-12 gap-8">
            {/* Left Sidebar Navigation - Orange Background */}
            <div className="col-span-3 bg-amber-50 rounded-lg p-6">
                <nav className="space-y-2">
                    <button
                        onClick={() => setWaysToGiveTab('Donate Online')}
                        className={`w-full flex items-center justify-between px-4 py-3 text-gray-800 rounded-md transition group ${waysToGiveTab === 'Donate Online' ? 'bg-orange-500 text-white' : 'hover:bg-orange-100'
                            }`}
                    >
                        <span className="font-semibold text-left">Donate Online</span>
                        <svg className={`w-4 h-4 flex-shrink-0 ${waysToGiveTab === 'Donate Online' ? 'text-white' : 'text-gray-400 group-hover:text-orange-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>

                    <button
                        onClick={() => setWaysToGiveTab('Philanthropy')}
                        className={`w-full flex items-center justify-between px-4 py-3 text-gray-800 rounded-md transition group ${waysToGiveTab === 'Philanthropy' ? 'bg-orange-500 text-white' : 'hover:bg-orange-100'
                            }`}
                    >
                        <span className="font-semibold text-left">Philanthropy</span>
                        <svg className={`w-4 h-4 flex-shrink-0 ${waysToGiveTab === 'Philanthropy' ? 'text-white' : 'text-gray-400 group-hover:text-orange-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>

                    <button
                        onClick={() => setWaysToGiveTab('More Ways to Give')}
                        className={`w-full flex items-center justify-between px-4 py-3 text-gray-800 rounded-md transition group ${waysToGiveTab === 'More Ways to Give' ? 'bg-orange-500 text-white' : 'hover:bg-orange-100'
                            }`}
                    >
                        <span className="font-semibold text-left">More Ways to Give</span>
                        <svg className={`w-4 h-4 flex-shrink-0 ${waysToGiveTab === 'More Ways to Give' ? 'text-white' : 'text-gray-400 group-hover:text-orange-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </nav>
            </div>

            {/* Right Section - Content Area */}
            <div className="col-span-9">
                {waysToGiveTab === 'Donate Online' && (
                    <div className="grid grid-cols-3 gap-6">
                        {/* Become a Monthly Donor Card */}
                        <div className="group cursor-pointer">
                            <div className="overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow">
                                <img
                                    src="https://www.kidney.org/sites/default/files/styles/mega_menu_image_/public/2025-05/istock-1265315806.jpg?h=82f92a78&itok=EhREI3Hs"
                                    alt="Become a Monthly Donor"
                                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                                <div className="p-4 bg-white">
                                    <h4 className="font-bold text-gray-900 mb-2">Become a Monthly Donor</h4>
                                    <p className="text-sm text-gray-600 leading-relaxed">
                                        Support critical programs in the fight against kidney disease.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Donate Now Card */}
                        <div className="group cursor-pointer">
                            <div className="overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow">
                                <img
                                    src="https://www.kidney.org/sites/default/files/styles/mega_menu_image_/public/2025-05/stocksy_txpe437f581opt200_originaldelivery_3087613-1.jpg?h=82f92a78&itok=LIIjxc75"
                                    alt="Donate Now"
                                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                                <div className="p-4 bg-white">
                                    <h4 className="font-bold text-gray-900 mb-2">Donate Now</h4>
                                    <p className="text-sm text-gray-600 leading-relaxed">
                                        Your gift today will help revolutionize kidney health.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Memorial Giving Card */}
                        <div className="group cursor-pointer">
                            <div className="overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow">
                                <img
                                    src="https://www.kidney.org/sites/default/files/styles/mega_menu_image_/public/2025-05/celebrate_loved_one-3.jpeg?h=ef2d6e95&itok=TAYW7_vo"
                                    alt="Memorial Giving"
                                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                                <div className="p-4 bg-white">
                                    <h4 className="font-bold text-gray-900 mb-2">Memorial Giving</h4>
                                    <p className="text-sm text-gray-600 leading-relaxed">
                                        Create a fundraiser in honor of your loved one.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {waysToGiveTab === 'Philanthropy' && (
                    <div className="grid grid-cols-2 gap-8 h-full">
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1 text-sm">Major Gifts</h4>
                                    <p className="text-sm text-gray-600">Make an investment in the future of kidney care and innovation.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1 text-sm">Planned Giving</h4>
                                    <p className="text-sm text-gray-600">Leave a legacy that will help kidney patients for generations to come.</p>
                                </div>
                            </div>
                            <div className="bg-teal-50 p-4 rounded-lg border-l-4 border-teal-500">
                                <h4 className="font-bold text-teal-900 mb-1 text-sm">Impact Partnerships</h4>
                                <p className="text-xs text-teal-800 mb-2">Discover how your foundation can drive measurable impact.</p>
                                <a href="#" className="text-xs text-teal-700 font-bold hover:underline">Learn More &rarr;</a>
                            </div>
                        </div>

                        {/* Featured Card */}
                        <div className="bg-gradient-to-br from-teal-500 to-indigo-600 rounded-lg overflow-hidden shadow-lg">
                            <img
                                src="https://www.kidney.org/sites/default/files/styles/mega_menu_image_/public/2024-06/Philanthropy_Mega_Menu.jpg"
                                alt="Philanthropy with NKF"
                                className="w-full h-40 object-cover"
                                onError={(e) => {
                                    e.currentTarget.src = "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&q=80&w=400";
                                }}
                            />
                            <div className="p-4 bg-white">
                                <h4 className="font-bold text-gray-900 mb-1 text-sm">Leave a Lasting Legacy</h4>
                                <p className="text-xs text-gray-600 leading-relaxed">
                                    Your transformational gift can change the course of kidney disease forever.
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {waysToGiveTab === 'More Ways to Give' && (
                    <div className="grid grid-cols-3 gap-6">
                        <div className="space-y-4">
                            <h4 className="font-bold text-gray-900 text-sm uppercase">Asset Giving</h4>
                            <nav className="space-y-2">
                                <a href="#" className="block text-gray-700 hover:text-orange-600 text-sm transition">Stock & Securities</a>
                                <a href="#" className="block text-gray-700 hover:text-orange-600 text-sm transition">Crypto Donations</a>
                                <a href="#" className="block text-gray-700 hover:text-orange-600 text-sm transition">Real Estate</a>
                            </nav>
                        </div>
                        <div className="space-y-4">
                            <h4 className="font-bold text-gray-900 text-sm uppercase">Workplace Giving</h4>
                            <nav className="space-y-2">
                                <a href="#" className="block text-gray-700 hover:text-orange-600 text-sm transition">Matching Gifts</a>
                                <a href="#" className="block text-gray-700 hover:text-orange-600 text-sm transition">Employee Giving</a>
                                <a href="#" className="block text-gray-700 hover:text-orange-600 text-sm transition">CFC #10524</a>
                            </nav>
                        </div>
                        <div className="space-y-4">
                            <h4 className="font-bold text-gray-900 text-sm uppercase">Shopping Rewards</h4>
                            <nav className="space-y-2">
                                <a href="#" className="block text-gray-700 hover:text-orange-600 text-sm transition">Vehicle Donation</a>
                                <a href="#" className="block text-gray-700 hover:text-orange-600 text-sm transition">Ebay for Charity</a>
                            </nav>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );

    // Render About NKF Menu
    const renderAboutNKFMenu = () => (
        <div className="grid grid-cols-12 gap-8">
            {/* Main Content Columns */}
            <div className="col-span-9 grid grid-cols-3 gap-8">
                {/* Organization */}
                <div>
                    <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4 border-b border-gray-100 pb-2">
                        Organization
                    </h3>
                    <nav className="space-y-3">
                        <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                            Diversity, Equity, Inclusion
                        </a>
                        <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                            Press Room
                        </a>
                        <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                            Careers
                        </a>
                        <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                            Contact Us
                        </a>
                        <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                            Kidney Disease: Fact Sheet
                        </a>
                        <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                            Local Offices
                        </a>
                    </nav>
                </div>

                {/* Our Mission & Governance */}
                <div className="space-y-8">
                    <div>
                        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4 border-b border-gray-100 pb-2">
                            Our Mission
                        </h3>
                        <nav className="space-y-3">
                            <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                Kidney Equity for All
                            </a>
                            <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                NKF Leadership
                            </a>
                        </nav>
                    </div>
                    <div>
                        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4 border-b border-gray-100 pb-2">
                            Governance
                        </h3>
                        <nav className="space-y-3">
                            <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                Board of Directors
                            </a>
                            <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                Medical Advisory Board
                            </a>
                            <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                Financials & Reports
                            </a>
                        </nav>
                    </div>
                </div>

                {/* Connect */}
                <div>
                    <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4 border-b border-gray-100 pb-2">
                        Connect
                    </h3>
                    <div className="space-y-4">
                        <div className="bg-orange-50 p-4 rounded-lg">
                            <h4 className="font-bold text-gray-900 mb-1 text-sm">Newsletter Sign-up</h4>
                            <p className="text-xs text-gray-600 mb-3">Stay informed with the latest kidney health news.</p>
                            <button className="text-xs bg-orange-500 text-white px-3 py-1.5 rounded font-semibold hover:bg-orange-600 transition">
                                Join Now
                            </button>
                        </div>
                        <nav className="space-y-3">
                            <a href="#" className="block text-gray-800 hover:text-orange-600 font-medium transition">
                                NKF Social
                            </a>
                        </nav>
                    </div>
                </div>
            </div>

            {/* Right Section - Featured Content Card */}
            <div className="col-span-3">
                <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg overflow-hidden shadow-lg">
                    <img
                        src="https://www.kidney.org/sites/default/files/styles/mega_menu_image_/public/2024-06/NKF_About_Us_Equity.jpg"
                        alt="Kidney Equity for All"
                        className="w-full h-40 object-cover"
                        onError={(e) => {
                            e.currentTarget.src = "https://images.unsplash.com/photo-1576091160550-217359f42f8c?auto=format&fit=crop&q=80&w=400";
                        }}
                    />
                    <div className="p-4 bg-white">
                        <h4 className="font-bold text-gray-900 mb-2">
                            Kidney Equity for All
                        </h4>
                        <p className="text-sm text-gray-600 leading-relaxed">
                            A comprehensive initiative to improve the lives of the 37 million U.S. adults living with kidney disease.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <>
            {/* Overlay */}
            <div
                className="fixed inset-0 bg-black bg-opacity-20 z-40"
                onClick={onClose}
            />

            {/* Mega Menu Content */}
            <div className="absolute left-0 right-0 top-full bg-white shadow-2xl z-50 border-t-4 border-orange-500">
                <div className="max-w-7xl mx-auto px-6 py-8">
                    {activeMenu === 'Kidney Health' && renderKidneyHealthMenu()}
                    {activeMenu === 'Treatment & Support' && renderTreatmentSupportMenu()}
                    {activeMenu === 'Transplantation' && renderTransplantationMenu()}
                    {activeMenu === 'For Professionals' && renderForProfessionalsMenu()}
                    {activeMenu === 'Take Action' && renderTakeActionMenu()}
                    {activeMenu === 'Ways to Give' && renderWaysToGiveMenu()}
                    {activeMenu === 'About NKF' && renderAboutNKFMenu()}
                </div>

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-6 text-gray-400 hover:text-gray-600 transition"
                    aria-label="Close menu"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
        </>
    );
}
