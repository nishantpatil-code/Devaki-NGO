import { useEffect, useRef, useState } from 'react';

export default function WhoWeAreSection() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-gradient-to-b from-eggshell to-warm-sand/30"
      id="who-we-are"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="relative max-w-5xl mx-auto px-6 lg:px-12 text-center">

        {/* Eyebrow */}
        <div
          className={`mb-6 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <span className="inline-flex items-center gap-2 
          bg-terracotta/10 text-terracotta 
          px-5 py-2 rounded-full font-medium tracking-wide">
            <span className="w-2 h-2 bg-terracotta rounded-full"></span>
            Who We Are
          </span>
        </div>

        {/* Content (from WhoWeAre component) */}
        <div
          className={`transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <p className="text-3xl md:text-4xl text-deep-brown font-light leading-relaxed mb-6">
            Devaki Foundation works at the <span className="font-semibold text-terracotta">grassroots level</span> to conserve <span className="font-semibold text-terracotta">desi cattle breeds</span>, support farmers with <span className="font-semibold text-terracotta">affordable services</span>, and integrate <span className="font-semibold text-terracotta">traditional knowledge</span> with modern veterinary science.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <div className="inline-flex items-center gap-2 bg-terracotta/10 text-terracotta px-4 py-2 rounded-full">
              <span className="w-2 h-2 bg-terracotta rounded-full"></span>
              <span className="text-sm font-medium">Conservation</span>
            </div>
            <div className="inline-flex items-center gap-2 bg-sage-green/10 text-sage-green px-4 py-2 rounded-full">
              <span className="w-2 h-2 bg-sage-green rounded-full"></span>
              <span className="text-sm font-medium">Farmer Support</span>
            </div>
            <div className="inline-flex items-center gap-2 bg-warm-sand/40 text-deep-brown px-4 py-2 rounded-full">
              <span className="w-2 h-2 bg-warm-sand rounded-full"></span>
              <span className="text-sm font-medium">Traditional Wisdom</span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          className={`mx-auto mt-12 h-[3px] w-24 
          bg-terracotta rounded-full
          transition-all duration-700 delay-600 ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
          }`}
        ></div>
      </div>
    </section>
  );
}
