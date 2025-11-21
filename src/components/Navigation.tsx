import { useState } from 'react';
import { Menu, X } from 'lucide-react';

type Page = 'home' | 'services' | 'gallery' | 'catalog' | 'contact' | 'about' | 'policy';

interface NavigationProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  scrolled: boolean;
}

const Navigation = ({ currentPage, setCurrentPage, scrolled }: NavigationProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home' as Page, label: 'Home' },
    { id: 'services' as Page, label: 'Services' },
    { id: 'gallery' as Page, label: 'Gallery' },
    { id: 'catalog' as Page, label: 'Catalog' },
    { id: 'about' as Page, label: 'About' },
    { id: 'contact' as Page, label: 'Contact' },
  ];

  const handleNavClick = (page: Page) => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#800020] shadow-lg' : 'bg-[#800020]/95'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0">
            <button
              onClick={() => handleNavClick('home')}
              className="hover:opacity-80 transition-opacity duration-300"
            >
              <img
                src="/C&M Banner 2025.png"
                alt="C & M Printing & Embroidery"
                className="h-16 w-auto"
              />
            </button>
          </div>

          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-lg font-semibold transition-all duration-300 ${
                  currentPage === item.id
                    ? 'text-[#FFD700] border-b-2 border-[#FFD700]'
                    : 'text-white hover:text-[#FFD700]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white hover:text-[#FFD700] transition-colors"
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-[#5a0016] border-t border-[#FFD700]/20">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors ${
                  currentPage === item.id
                    ? 'bg-[#FFD700] text-[#800020]'
                    : 'text-white hover:bg-[#800020] hover:text-[#FFD700]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
