import { useEffect, useRef, useState } from 'react';
import { Heart } from 'lucide-react';

export default function About() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-24 lg:py-40 bg-eggshell overflow-hidden"
      id="about"
    >
      {/* Background Subtle Accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-warm-sand/5 -skew-x-12 translate-x-1/2 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Image Side - Layered Composition */}
          <div
            className={`relative order-2 lg:order-1 transition-all duration-[1200px] cubic-bezier(0.2, 0.8, 0.2, 1) ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'
            }`}
          >
            {/* Background Decorative Box */}
            <div className="absolute -top-6 -left-6 w-64 h-64 border-2 border-terracotta/20 rounded-3xl -z-10 hidden lg:block" />
            
            <div className="relative group overflow-hidden rounded-[2.5rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)]">
              <img
                src="/images/IMG_1547.jpg"
                alt="Our story image"
                className="w-full h-[550px] lg:h-[700px] object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-deep-brown/40 via-transparent to-transparent opacity-60" />

              {/* Floating Badge - Glassmorphism */}
              <div className="absolute bottom-2 left-2 right-2 bg-white/90 backdrop-blur-md rounded-3xl p-3 shadow-2xl border border-white/50 transition-transform duration-500 group-hover:-translate-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-terracotta/10 flex items-center justify-center text-terracotta">
                    <Heart className="w-5 h-5 fill-terracotta/20" />
                  </div>
                  <div>
                    <div className="font-serif text-base font-bold text-deep-brown">
                      DEVAKI Foundation
                    </div>
                    <div className="text-[10px] font-medium text-warm-sand tracking-wide uppercase">
                      Indigenous Cattle Conservation
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle Dot Pattern */}
            <div className="absolute -bottom-10 -right-10 w-40 h-40 opacity-20 pointer-events-none hidden lg:block" 
                 style={{ backgroundImage: 'radial-gradient(#8B4513 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
          </div>

          {/* Content Side */}
          <div className="order-1 lg:order-2">
            <div className="space-y-8">
              <div className={`transition-all duration-700 delay-500 ${isVisible ? 'opacity-100' : 'opacity-0 translate-y-8'}`}>
                <h2 className="font-serif text-5xl lg:text-7xl font-bold text-deep-brown mb-6 leading-[1.1]">
                  Our Story
                </h2>
                <h3 className="font-serif text-2xl lg:text-3xl text-deep-brown italic leading-snug">
                  Building a Future Rooted in Compassion
                </h3>
              </div>

              {/* Staggered Paragraphs */}
              <div className="space-y-6">
                {[
                  "DEVAKI Foundation was born from a simple yet powerful realization: saving India’s indigenous cattle means saving farmers, traditions, and the future of sustainable agriculture.",
                  "In rural villages where desi breeds are disappearing, DEVAKI provides compassionate veterinary care, ethical breeding, and conservation support. We combine traditional wisdom with modern science to improve animal health, preserve native genetics, and restore farmer livelihoods.",
                  "From mobile veterinary camps to A2 milk awareness and shelter for abandoned cattle, every effort is rooted in dignity and sustainability. Our mission is to build a thriving rural ecosystem where cattle are cared for, farmers prosper, and nature is respected for generations to come."
                ].map((text, i) => (
                  <p 
                    key={i}
                    className={`text-lg lg:text-xl text-deep-brown/75 leading-relaxed transition-all duration-700 ${
                      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                    }`}
                    style={{ transitionDelay: `${700 + (i * 150)}ms` }}
                  >
                    {text}
                  </p>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}