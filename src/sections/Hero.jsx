import { useEffect, useRef, useState } from 'react';
import { ArrowRight, HeartHandshake, Leaf } from 'lucide-react';

export default function Hero() {
  const sectionRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Simple fade-in on load
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const scrollToSection = (id) => {
    const normalizedId = typeof id === 'string' && id.startsWith('#') ? id.slice(1) : id;
    const element = document.getElementById(normalizedId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen h-[100svh] overflow-hidden"
      id="hero"
    >
      {/* Background Image */}
      <div 
        className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <img
          src="/images/hero-cow.jpg"
          alt="Indian Desi Cow"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-deep-brown/90 via-deep-brown/60 to-deep-brown/10" />

      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-start py-20 lg:py-28">
        <div className="w-full max-w-6xl px-6 sm:px-10 lg:px-12 xl:px-16">
          <div className="text-center lg:text-left space-y-6">
            {/* Badge */}
            <div className={`inline-flex items-center gap-3 bg-terracotta/15 border border-terracotta/25 rounded-full px-6 py-3 shadow-sm transition-all duration-700 delay-200 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              <div className="w-3 h-3 bg-terracotta rounded-full animate-pulse"></div>
              <span className="text-cream/90 text-base font-medium">DEVAKI SAHAYA HASTA SEVA SANSTE</span>
            </div>

            <h1
              className={`font-serif text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-cream leading-[1.05] transition-all duration-700 delay-300 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <span className="block">Preserving Indigenous Cattle</span>
              <span className="block mt-2 text-warm-sand">Empowering Farmers</span>
              <span className="block mt-2">Building Sustainable Agriculture</span>
            </h1>

            <p
              className={`text-lg md:text-xl text-cream/80 max-w-3xl mx-auto lg:mx-0 leading-relaxed transition-all duration-700 delay-500 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              At Devaki Foundation, we are dedicated to preserving India's indigenous cattle breeds while promoting sustainable, eco-friendly, and farmer-centered agricultural practices.
            </p>

            <div className={`flex flex-col sm:flex-row gap-4 pt-4 justify-center lg:justify-start transition-all duration-700 delay-700 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              <button
                onClick={() => scrollToSection('#why-it-matters')}
                type="button"
                className="group inline-flex items-center justify-center gap-3 bg-terracotta text-white px-8 py-4 rounded-full font-medium text-lg transition-all duration-300 hover:bg-terracotta/90 hover:shadow-2xl hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/60 focus-visible:ring-offset-2 focus-visible:ring-offset-deep-brown"
              >
                <Leaf className="w-5 h-5" />
                Explore Our Work
                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              
              <button
                onClick={() => scrollToSection('#donate')}
                type="button"
                className="group inline-flex items-center justify-center gap-3 bg-white/10 border border-white/20 text-white px-8 py-4 rounded-full font-medium text-lg transition-all duration-300 hover:bg-white/20 hover:shadow-2xl hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-deep-brown"
              >
                <HeartHandshake className="w-5 h-5" />
                Donate Now
                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </div>

      
    </section>
  );
}
