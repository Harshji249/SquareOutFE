import { useState } from "react";
import { Menu, X, Phone, Mail, Compass } from "lucide-react";
import logo from "../public/logo.jpg";

interface NavbarProps {
  isScrolled: boolean;
}

const Navbar = ({ isScrolled }: NavbarProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white shadow-lg" : "bg-white/95 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-2">
            <img src={logo} alt="" style={{ height: 50, width: 150 }} />
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#trips"
              className="text-gray-700 hover:text-cyan-500 transition-colors font-medium"
            >
              Trips
            </a>
            <a
              href="#destinations"
              className="text-gray-700 hover:text-cyan-500 transition-colors font-medium"
            >
              Destinations
            </a>
            <a
              href="#about"
              className="text-gray-700 hover:text-cyan-500 transition-colors font-medium"
            >
              About Us
            </a>
            <a
              href="#testimonials"
              className="text-gray-700 hover:text-cyan-500 transition-colors font-medium"
            >
              Reviews
            </a>
            <a
              href="#contact"
              className="text-gray-700 hover:text-cyan-500 transition-colors font-medium"
            >
              Contact
            </a>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <a
              href="tel:+919876543210"
              className="flex items-center space-x-2 text-gray-700 hover:text-cyan-500 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="text-sm font-medium">+91 98765 43210</span>
            </a>
            <button className="bg-yellow-400 text-gray-900 px-6 py-2 rounded-full font-semibold hover:bg-yellow-500 transition-colors shadow-md">
              Book Now
            </button>
          </div>

          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-6 space-y-4">
            <a
              href="#trips"
              className="block text-gray-700 hover:text-cyan-500 transition-colors font-medium py-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Trips
            </a>
            <a
              href="#destinations"
              className="block text-gray-700 hover:text-cyan-500 transition-colors font-medium py-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Destinations
            </a>
            <a
              href="#about"
              className="block text-gray-700 hover:text-cyan-500 transition-colors font-medium py-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About Us
            </a>
            <a
              href="#testimonials"
              className="block text-gray-700 hover:text-cyan-500 transition-colors font-medium py-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Reviews
            </a>
            <a
              href="#contact"
              className="block text-gray-700 hover:text-cyan-500 transition-colors font-medium py-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact
            </a>
            <div className="pt-4 space-y-3">
              <a
                href="tel:+919876543210"
                className="flex items-center space-x-2 text-gray-700 hover:text-cyan-500 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span className="text-sm font-medium">+91 93158 97826</span>
              </a>
              <button className="w-full bg-yellow-400 text-gray-900 px-6 py-3 rounded-full font-semibold hover:bg-yellow-500 transition-colors shadow-md">
                Book Now
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
