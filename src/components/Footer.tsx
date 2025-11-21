import { Phone, Mail, MapPin, Clock, Facebook } from 'lucide-react';

type Page = 'home' | 'services' | 'gallery' | 'catalog' | 'contact' | 'about' | 'policy';

interface FooterProps {
  setCurrentPage: (page: Page) => void;
}

const Footer = ({ setCurrentPage }: FooterProps) => {
  return (
    <footer className="gradient-maroon text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div className="fade-in">
            <h3 className="text-2xl font-bold text-[#FFD700] mb-4">C &amp; M Printing &amp; Embroidery</h3>
            <p className="text-gray-200 leading-relaxed mb-4">
              Quality printing and embroidery services for all your custom apparel needs.
            </p>
            <a
              href="https://www.facebook.com/p/CM-Printing-Embroidery-Tanning-61550121691949/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 text-white hover:text-[#FFD700] transition-colors"
            >
              <Facebook size={24} />
              <span>Follow us on Facebook</span>
            </a>
          </div>

          <div className="fade-in">
            <h4 className="text-xl font-bold text-[#FFD700] mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone size={20} className="text-[#FFD700]" />
                <a href="tel:507-533-9201" className="hover:text-[#FFD700] transition-colors">
                  507-533-9201
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={20} className="text-[#FFD700]" />
                <a href="mailto:candmgraphic@gmail.com" className="hover:text-[#FFD700] transition-colors">
                  candmgraphic@gmail.com
                </a>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin size={20} className="text-[#FFD700] mt-1" />
                <span>120 S Main St<br />Stewartville, MN 55976</span>
              </div>
            </div>
          </div>

          <div className="fade-in">
            <h4 className="text-xl font-bold text-[#FFD700] mb-4">Business Hours</h4>
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <Clock size={20} className="text-[#FFD700]" />
                <span>Monday to Friday: 7 AM to 6 PM</span>
              </div>
              <div className="flex items-center space-x-3">
                <Clock size={20} className="text-[#FFD700]" />
                <span>Saturday: 9 AM to Noon</span>
              </div>
              <div className="flex items-center space-x-3">
                <Clock size={20} className="text-[#FFD700]" />
                <span>Sunday: Closed</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-300 mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} C &amp; M Printing &amp; Embroidery. All rights reserved.
          </p>
          <button
            onClick={() => setCurrentPage('policy')}
            className="text-[#FFD700] hover:text-white transition-colors font-medium"
          >
            Terms &amp; Policies
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
