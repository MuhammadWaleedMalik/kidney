import { useState } from 'react';
import { Search, User, Globe } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import MegaMenu from './MegaMenu';

export default function Header() {
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [activeMenuItem, setActiveMenuItem] = useState<string | null>(null);

  const menuItems = [
    'Kidney Health',
    'Treatment & Support',
    'Transplantation',
    'For Professionals',
    'Take Action',
    'Ways to Give',
    'About NKF'
  ];

  const handleMenuItemClick = (item: string) => {
    if (item === 'Kidney Health' || item === 'Treatment & Support' || item === 'Transplantation' || item === 'For Professionals' || item === 'Take Action' || item === 'Ways to Give' || item === 'About NKF') {
      setIsMegaMenuOpen(!isMegaMenuOpen);
      setActiveMenuItem(item);
    }
  };

  const handleMenuItemHover = (item: string) => {
    if (item === 'Kidney Health' || item === 'Treatment & Support' || item === 'Transplantation' || item === 'For Professionals' || item === 'Take Action' || item === 'Ways to Give' || item === 'About NKF') {
      setIsMegaMenuOpen(true);
      setActiveMenuItem(item);
    }
  };

  const handleCloseMegaMenu = () => {
    setIsMegaMenuOpen(false);
    setActiveMenuItem(null);
  };

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center cursor-pointer" onClick={() => navigate('/')}>
            <img
              src="https://www.kidney.org/sites/default/files/logo_75.svg"
              alt="National Kidney Foundation 75th Anniversary"
              className="h-12"
            />
          </div>

          <div className="flex items-center gap-6">
            <button className="flex items-center gap-2 text-gray-700 hover:text-orange-600 transition">
              <Search size={18} />
              <span className="text-sm font-medium">Search</span>
            </button>

            {user ? (
              <div className="flex items-center gap-4">
                {user.role === 'admin' && (
                  <Link to="/admin" className="flex items-center gap-2 text-gray-700 hover:text-orange-600 transition">
                    <span className="text-sm font-medium">Admin Dashboard</span>
                  </Link>
                )}
                <button
                  onClick={logout}
                  className="flex items-center gap-2 text-gray-700 hover:text-orange-600 transition"
                >
                  <User size={18} />
                  <span className="text-sm font-medium">Logout ({user.name})</span>
                </button>
              </div>
            ) : (
              <Link to="/loginuser" className="flex items-center gap-2 text-gray-700 hover:text-orange-600 transition">
                <User size={18} />
                <span className="text-sm font-medium">Member Login</span>
              </Link>
            )}

            <button className="flex items-center gap-2 text-gray-700 hover:text-orange-600 transition">
              <Globe size={18} />
              <span className="text-sm font-medium">Recursos en Español</span>
            </button>

            <button className="bg-white border-2 border-orange-500 text-orange-600 px-6 py-2 rounded-full font-semibold hover:bg-orange-50 transition">
              Donate
            </button>
          </div>
        </div>

        <nav className="border-t border-gray-200 relative">
          <ul className="flex items-center justify-center gap-1 px-6">
            {menuItems.map((item) => (
              <li key={item}>
                <button
                  onClick={() => handleMenuItemClick(item)}
                  onMouseEnter={() => handleMenuItemHover(item)}
                  className={`px-4 py-4 font-medium text-sm flex items-center gap-1 transition ${activeMenuItem === item && isMegaMenuOpen
                    ? 'text-orange-600 bg-orange-50'
                    : 'text-gray-700 hover:text-orange-600'
                    }`}
                >
                  {item}
                  <svg
                    className={`w-4 h-4 transition-transform ${activeMenuItem === item && isMegaMenuOpen ? 'rotate-180' : ''
                      }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </li>
            ))}
          </ul>

          {/* Mega Menu - For all menu items with mega menus */}
          {(activeMenuItem === 'Kidney Health' || activeMenuItem === 'Treatment & Support' || activeMenuItem === 'Transplantation' || activeMenuItem === 'For Professionals' || activeMenuItem === 'Take Action' || activeMenuItem === 'Ways to Give' || activeMenuItem === 'About NKF') && (
            <MegaMenu isOpen={isMegaMenuOpen} onClose={handleCloseMegaMenu} activeMenu={activeMenuItem} />
          )}
        </nav>
      </div>
    </header>
  );
}
