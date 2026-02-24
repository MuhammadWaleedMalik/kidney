import { Facebook, Instagram, Linkedin, Twitter, Music, Youtube } from 'lucide-react';
import { useState } from 'react';

export default function Footer() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    zipCode: '',
    primaryConnection: '',
    typeOfConnection: '',
    causeOfCKD: '',
    transplantType: '',
    livingDonorType: '',
    dialysisType: '',
    professionalCategory: '',
    subspecialty: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <footer className="bg-gray-50 pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Vendor Directory Link */}
        <div className="text-center mb-12 pb-8 border-b border-gray-200">
          <a href="#" className="text-blue-600 font-semibold underline hover:text-blue-800">
            National Kidney Foundation Vendor Directory
          </a>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-blue-600 hover:text-blue-800">About Us</a></li>
              <li><a href="#" className="text-blue-600 hover:text-blue-800">Careers</a></li>
              <li><a href="#" className="text-blue-600 hover:text-blue-800">Contact Us</a></li>
              <li><a href="#" className="text-blue-600 hover:text-blue-800">National Partners</a></li>
              <li><a href="#" className="text-blue-600 hover:text-blue-800">Our Store</a></li>
              <li><a href="#" className="text-blue-600 hover:text-blue-800">Press Room</a></li>
              <li><a href="#" className="text-blue-600 hover:text-blue-800">Recursos en Español</a></li>
            </ul>
          </div>

          {/* Connect with Us Form */}
          <div className="md:col-span-2">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Connect with Us</h3>
            <p className="text-gray-600 mb-4 text-sm">Get emails from NKF</p>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className="px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className="px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <input
                type="email"
                name="email"
                placeholder="email@address.com"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="text"
                name="zipCode"
                placeholder="Zip Code"
                value={formData.zipCode}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <select
                name="primaryConnection"
                value={formData.primaryConnection}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-600"
              >
                <option value="">- Primary Connection to Kidney Disease</option>
                <option value="patient">Patient</option>
                <option value="caregiver">Caregiver</option>
                <option value="professional">Healthcare Professional</option>
              </select>

              <select
                name="typeOfConnection"
                value={formData.typeOfConnection}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-600"
              >
                <option value="">- Type of Connection to Kidney Disease</option>
              </select>

              <select
                name="causeOfCKD"
                value={formData.causeOfCKD}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-600"
              >
                <option value="">- Cause of CKD</option>
              </select>

              <select
                name="transplantType"
                value={formData.transplantType}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-600"
              >
                <option value="">- Transplant Type</option>
              </select>

              <select
                name="livingDonorType"
                value={formData.livingDonorType}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-600"
              >
                <option value="">- Living Donor Type</option>
              </select>

              <select
                name="dialysisType"
                value={formData.dialysisType}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-600"
              >
                <option value="">- Dialysis Type</option>
              </select>

              <select
                name="professionalCategory"
                value={formData.professionalCategory}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-600"
              >
                <option value="">- Professional Category</option>
              </select>

              <select
                name="subspecialty"
                value={formData.subspecialty}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-600"
              >
                <option value="">- Subspecialty</option>
              </select>

              <button
                type="submit"
                className="w-full px-4 py-2 border-2 border-orange-500 text-orange-500 font-semibold rounded hover:bg-orange-50 transition-colors"
              >
                Submit
              </button>
            </form>
          </div>

          {/* Give to NKF & Help */}
          <div>
            <div className="mb-8">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Give to NKF</h3>
              <p className="text-gray-600 text-sm mb-4">Contribute to our mission with a general, memorial, or honor donation.</p>
              <button className="px-6 py-2 border-2 border-orange-500 text-orange-500 font-semibold rounded hover:bg-orange-50 transition-colors">
                Donate
              </button>
            </div>

            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Need help? Call NKF CARES</h3>
              <p className="text-gray-600 text-sm mb-2">855-NKF-CARES (855-653-2273)</p>
              <p className="text-gray-600 text-sm">M-F 9:00am - 7:00pm</p>
            </div>
          </div>
        </div>

        {/* Social Media & Copyright */}
        <div className="border-t border-gray-300 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-600 text-sm mb-4 md:mb-0">
              <p>30 East 33rd Street, New York, NY 10016</p>
              <p>© 2025 National Kidney Foundation, Inc.</p>
            </div>

            <div className="flex gap-4 mb-4 md:mb-0 text-sm">
              <a href="#" className="text-blue-600 hover:text-blue-800">Legal & Copyright</a>
              <a href="#" className="text-blue-600 hover:text-blue-800">Privacy Policy</a>
              <a href="#" className="text-blue-600 hover:text-blue-800">State fundraising notices</a>
            </div>

            <div className="flex gap-4">
              <a href="#" className="text-gray-600 hover:text-gray-900">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-600 hover:text-gray-900">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-600 hover:text-gray-900">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-600 hover:text-gray-900">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-gray-600 hover:text-gray-900">
                <Music size={20} />
              </a>
              <a href="#" className="text-gray-600 hover:text-gray-900">
                <Youtube size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
