import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, ChevronDown, User, Users, TrendingUp } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [aboutDropdownOpen, setAboutDropdownOpen] = useState(false);
  const [dropdownTimeout, setDropdownTimeout] = useState<NodeJS.Timeout | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigation = (path: string) => {
    window.scrollTo(0, 0);
    navigate(path);
    setMobileMenuOpen(false);
    closeDropdown();
  };
  const scrollToSection = (sectionId: string) => {
    if (location.pathname !== '/') {
      // If not on home page, navigate to home first
      window.location.href = `/#${sectionId}`;
      return;
    }
    
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  const handleDropdownEnter = () => {
    if (dropdownTimeout) {
      clearTimeout(dropdownTimeout);
      setDropdownTimeout(null);
    }
    setAboutDropdownOpen(true);
  };

  const handleDropdownLeave = () => {
    const timeout = setTimeout(() => {
      setAboutDropdownOpen(false);
    }, 150);
    setDropdownTimeout(timeout);
  };

  const closeDropdown = () => {
    setAboutDropdownOpen(false);
    if (dropdownTimeout) {
      clearTimeout(dropdownTimeout);
      setDropdownTimeout(null);
    }
  };

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 px-6 py-4 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md'
          : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3">
          <img 
            src="/logo blue.png" 
            alt="bSafe Logo" 
            className="h-10 w-10 object-contain"
          />
          <span className="text-2xl font-display font-bold text-dark">
            <span className="text-bsafe-600">b</span>Safe
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <button
            onClick={() => handleNavigation('/product')}
            className="text-dark/80 hover:text-bsafe-600 transition-colors font-medium"
          >
           Product
          </button>
          <button
            onClick={() => handleNavigation('/features')}
            className="text-dark/80 hover:text-bsafe-600 transition-colors font-medium"
          >
            Features
          </button>
          <button
            onClick={() => handleNavigation('/how-it-works')}
            className="text-dark/80 hover:text-bsafe-600 transition-colors font-medium"
          >
            How It Works
          </button>
          <button
            onClick={() => handleNavigation('/partnerships')}
            className="text-dark/80 hover:text-bsafe-600 transition-colors font-medium"
          >
            Partner With Us
          </button>
          <button
            onClick={() => handleNavigation('/b2b')}
            className="text-dark/80 hover:text-bsafe-600 transition-colors font-medium"
          >
            B2B
          </button>
          <button
            onClick={() => handleNavigation('/partner-portal')}
            className="text-dark/80 hover:text-bsafe-600 transition-colors font-medium"
          >
            Partner Portal
          </button>
          
          {/* About Us Dropdown */}
          <div 
            className="relative group"
            onMouseEnter={handleDropdownEnter}
            onMouseLeave={handleDropdownLeave}
          >
            <button 
              className="flex items-center gap-1 text-dark/80 hover:text-bsafe-600 transition-colors font-medium py-2"
              onClick={() => setAboutDropdownOpen(!aboutDropdownOpen)}
            >
              About Us
              <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${aboutDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            
            <motion.div
              className={`absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 ${
                aboutDropdownOpen ? 'block' : 'hidden'
              }`}
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={aboutDropdownOpen ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onMouseEnter={handleDropdownEnter}
              onMouseLeave={handleDropdownLeave}
            >
              <button
                onClick={() => handleNavigation('/about')}
                className="flex gap-3 px-4 py-3 text-dark/80 hover:text-bsafe-600 hover:bg-bsafe-50 transition-all duration-200 group/item w-full text-left"
              >
                <div className="w-8 h-8 bg-bsafe-50 rounded-lg flex items-center justify-center group-hover/item:bg-bsafe-100 transition-colors">
                  <User className="h-4 w-4 text-bsafe-600" />
                </div>
                <div>
                  <div className="font-medium text-left">About Us</div>
                  <div className="text-xs text-dark/60">Our story and mission</div>
                </div>
              </button>
              <button
                onClick={() => handleNavigation('/our-team')}
                className="flex items-center gap-3 px-4 py-3 text-dark/80 hover:text-bsafe-600 hover:bg-bsafe-50 transition-all duration-200 group/item w-full text-left"
              >
                <div className="w-8 h-8 bg-bsafe-50 rounded-lg flex items-center justify-center group-hover/item:bg-bsafe-100 transition-colors">
                  <Users className="h-4 w-4 text-bsafe-600" />
                </div>
                <div>
                  <div className="font-medium text-left">Our Team</div>
                  <div className="text-xs text-dark/60">Meet our experts</div>
                </div>
              </button>
              <button
                onClick={() => handleNavigation('/for-investors')}
                className="flex items-center gap-3 px-4 py-3 text-dark/80 hover:text-bsafe-600 hover:bg-bsafe-50 transition-all duration-200 group/item w-full text-left"
              >
                <div className="w-8 h-8 bg-bsafe-50 rounded-lg flex items-center justify-center group-hover/item:bg-bsafe-100 transition-colors">
                  <TrendingUp className="h-4 w-4 text-bsafe-600" />
                </div>
                <div>
                  <div className="font-medium text-left">For Investors</div>
                  <div className="text-xs text-dark/60">Investment opportunity</div>
                </div>
              </button>
            </motion.div>
          </div>
          
          <button
            onClick={() => handleNavigation('/contact')}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-medium transition-colors shadow-md hover:shadow-lg"
          >
            Contact Us
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-dark"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? 
            <X className="h-7 w-7" /> : 
            <Menu className="h-7 w-7" />
          }
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div 
          className="md:hidden absolute top-full left-0 right-0 bg-white shadow-lg"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex flex-col space-y-4 p-6">
            <button
              onClick={() => handleNavigation('/product')}
              className="text-dark/80 hover:text-bsafe-600 transition-colors font-medium py-2 text-left"
            >
              Product
            </button>
            <button
              onClick={() => handleNavigation('/features')}
              className="text-dark/80 hover:text-bsafe-600 transition-colors font-medium py-2 text-left"
            >
              Features
            </button>
            <button
              onClick={() => handleNavigation('/how-it-works')}
              className="text-dark/80 hover:text-bsafe-600 transition-colors font-medium py-2 text-left"
            >
              How It Works
            </button>
            
            <button
              onClick={() => handleNavigation('/partnerships')}
              className="text-dark/80 hover:text-bsafe-600 transition-colors font-medium py-2 text-left"
            >
              Partner With Us
            </button>
            
            <button
              onClick={() => handleNavigation('/b2b')}
              className="text-dark/80 hover:text-bsafe-600 transition-colors font-medium py-2 text-left"
            >
              B2B
            </button>
            
            <button
              onClick={() => handleNavigation('/partner-portal')}
              className="text-dark/80 hover:text-bsafe-600 transition-colors font-medium py-2 text-left"
            >
              Partner Portal
             </button>
            
            {/* Mobile About Us Section */}
            <div className="border-t border-gray-200 pt-4">
              <div className="text-dark/60 text-sm font-medium mb-3">About Us</div>
              <div className="pl-4 space-y-3">
                <button
                  onClick={() => handleNavigation('/about')}
                  className="flex items-center gap-3 text-dark/80 hover:text-bsafe-600 transition-colors font-medium py-2 text-left"
                >
                  <User className="h-4 w-4" />
                  About Us
                </button>
                <button
                  onClick={() => handleNavigation('/our-team')}
                  className="flex items-center gap-3 text-dark/80 hover:text-bsafe-600 transition-colors font-medium py-2 text-left"
                >
                  <Users className="h-4 w-4" />
                  Our Team
                </button>
                <button
                  onClick={() => handleNavigation('/for-investors')}
                  className="flex items-center gap-3 text-dark/80 hover:text-bsafe-600 transition-colors font-medium py-2 text-left"
                >
                  <TrendingUp className="h-4 w-4" />
                  For Investors
                </button>
              </div>
            </div>
          
            <button
              onClick={() => handleNavigation('/contact')}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-medium transition-colors w-full text-left"
            >
              Contact Us
            </button>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;