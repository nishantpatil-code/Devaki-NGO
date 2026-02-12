import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'HOME', href: '#hero' },
  { label: 'ABOUT US', href: '#about' },
  { label: 'OUR WORK', href: '#why-it-matters' },
  { label: 'CONTACT', href: '#contact' },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href) => {
    setIsMobileMenuOpen(false);
    
    // Special handling for HOME link - scroll to very top
    if (href === '#hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-eggshell/95 shadow-lg py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <button
              onClick={() => scrollToSection('#hero')}
              className="flex items-center gap-3 group ml-8"
            >
              <div
                className="w-32 h-20 flex items-center justify-center transition-all duration-300 overflow-hidden relative"
              >
                {/* Image container with absolute positioning */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <img 
                    src="/images/logo_black.png" 
                    alt="Devaki Foundation Logo" 
                    className="w-[180%] h-[180%] object-contain scale-[1.2]"

                  />
                </div>
              </div>
              <span
                className={`font-serif text-xl font-bold transition-colors duration-300 ${
                  isScrolled ? 'text-deep-brown' : 'text-white'
                }`}
              >
                DEVAKI FOUNDATION
              </span>
            </button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link, index) => (
                <button
                  key={index}
                  onClick={() => scrollToSection(link.href)}
                  className={`relative font-medium text-sm transition-colors duration-300 group ${
                    isScrolled
                      ? 'text-deep-brown hover:text-terracotta'
                      : 'text-white/90 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${
                      isScrolled ? 'bg-terracotta' : 'bg-white'
                    }`}
                  />
                </button>
              ))}
              <button
                onClick={() => scrollToSection('#solutions')}
                className={`px-6 py-2.5 rounded-full font-medium text-sm transition-all duration-300 ${
                  isScrolled
                    ? 'border border-deep-brown text-deep-brown hover:bg-deep-brown hover:text-white'
                    : 'border border-white text-white hover:bg-white hover:text-deep-brown'
                }`}
              >
                GET INVOLVED
              </button>
              <button
                onClick={() => scrollToSection('#donate')}
                className={`px-6 py-2.5 rounded-full font-medium text-sm transition-all duration-300 ${
                  isScrolled
                    ? 'bg-terracotta text-white hover:bg-terracotta/90'
                    : 'bg-white/20 text-white hover:bg-white/30'
                }`}
              >
                DONATE
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`md:hidden w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
                isScrolled
                  ? 'bg-deep-brown text-white'
                  : 'bg-white/20 text-white'
              }`}
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-500 ${
          isMobileMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-deep-brown/95"
          onClick={() => setIsMobileMenuOpen(false)}
        />
        <div className="relative h-full flex flex-col items-center justify-center gap-6">
          {/* Mobile Logo - also updated */}
          <div className="flex items-center gap-3 mb-8 ml-8">
            <div className="w-32 h-20 flex items-center justify-center overflow-hidden relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <img 
                  src="/images/IMG_1146.JPG-removebg-preview.png" 
                  alt="Devaki Foundation Logo" 
                  className="w-[160%] h-[160%] object-contain scale-[1.1]"
                />
              </div>
            </div>
            <span className="font-serif text-xl font-bold text-white">
              DEVAKI FOUNDATION
            </span>
          </div>
          
          {navLinks.map((link, index) => (
            <button
              key={index}
              onClick={() => scrollToSection(link.href)}
              className="font-serif text-2xl text-cream hover:text-warm-sand transition-colors duration-300"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => scrollToSection('#solutions')}
            className="mt-4 px-8 py-3 border border-white text-white rounded-full font-medium hover:bg-white hover:text-deep-brown transition-colors duration-300"
          >
            GET INVOLVED
          </button>
          <button
            onClick={() => scrollToSection('#donate')}
            className="mt-2 px-8 py-3 bg-terracotta text-white rounded-full font-medium"
          >
            DONATE NOW
          </button>
        </div>
      </div>
    </>
  );
}