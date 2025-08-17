import React from 'react';
import { Mail, MessageCircle, MapPin, Linkedin, Twitter, Facebook, Instagram, Youtube } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Footer = () => {
  const navigate = useNavigate();

  const handleNavigation = (path: string) => {
    window.scrollTo(0, 0);
    navigate(path);
  };

  const handleSocialResponsibilityClick = () => {
    navigate('/about');
    // Small delay to ensure page loads before scrolling
    setTimeout(() => {
      const element = document.getElementById('social-responsibility');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <footer className="bg-dark text-white">
      <div className="max-w-7xl mx-auto py-16 px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img 
                src="/bSafe logo NWA transperant.png" 
                alt="bSafe Logo" 
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="text-white/70 mb-6">
              bSafe Technology Inc. is a Delaware C-Corp company based in Palo Alto, specializing in personal safety solutions through innovative technology.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.linkedin.com/company/getbsafe/" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-bsafe-400 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="https://www.facebook.com/getbsafe" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-bsafe-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="https://www.instagram.com/get.bsafe/" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-bsafe-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="https://www.youtube.com/@Getbsafe" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-bsafe-400 transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
              <a href="https://www.tiktok.com/@getbsafe" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-bsafe-400 transition-colors">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                </svg>
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-6">Solutions</h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => handleNavigation('/product')}
                  className="text-white/70 hover:text-white transition-colors text-left"
                >
                  Product
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('/features')}
                  className="text-white/70 hover:text-white transition-colors text-left"
                >
                  Features
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('/how-it-works')}
                  className="text-white/70 hover:text-white transition-colors text-left"
                >
                  How it Works
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('/partnerships')}
                  className="text-white/70 hover:text-white transition-colors text-left"
                >
                  Partner with Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('/b2b')}
                  className="text-white/70 hover:text-white transition-colors text-left"
                >
                  B2B Customers
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('/contact')}
                  className="text-white/70 hover:text-white transition-colors text-left"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-6">Company</h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => handleNavigation('/about')}
                  className="text-white/70 hover:text-white transition-colors text-left"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('/our-team')}
                  className="text-white/70 hover:text-white transition-colors text-left"
                >
                  Team
                </button>
              </li>
                <li>
                <button
                  onClick={() => handleNavigation('/about')}
                  className="text-white/70 hover:text-white transition-colors text-left"
                >
                  History
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    navigate('/');
                    setTimeout(() => {
                      const element = document.getElementById('testimonials');
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                      }
                    }, 100);
                  }}
                  className="text-white/70 hover:text-white transition-colors text-left"
                >
                  Testimonials
                </button>
              </li>
               <li>
                <button
                  onClick={handleSocialResponsibilityClick}
                  className="text-white/70 hover:text-white transition-colors text-left"
                >
                  Social Responsibility
                </button>
              </li>
               <li>
                <button
                  onClick={() => handleNavigation('/for-investors')}
                  className="text-white/70 hover:text-white transition-colors text-left"
                >
                  For investors
                </button>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-bsafe-400 flex-shrink-0 mt-0.5" />
                <a href="mailto:rich.larsen@getbsafe.com" className="text-white/70 hover:text-white transition-colors">
                  rich.larsen@getbsafe.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle className="h-5 w-5 text-bsafe-400 flex-shrink-0 mt-0.5" />
                <button
                  onClick={() => handleNavigation('/contact')}
                  className="text-white/70 hover:text-white transition-colors text-left"
                >
                  Contact Sales for inquiries
                </button>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-bsafe-400 flex-shrink-0 mt-0.5" />
                <span className="text-white/70">Palo Alto, United States</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-white/50 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} bSafe Technology Inc. All rights reserved.
          </p>
          <div className="flex gap-6">
            <button
              onClick={() => handleNavigation('/privacy-policy')}
              className="text-white/50 hover:text-white text-sm transition-colors text-left"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => handleNavigation('/terms-and-cookies')}
              className="text-white/50 hover:text-white text-sm transition-colors text-left"
            >
              Terms of Use & Cookies
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;