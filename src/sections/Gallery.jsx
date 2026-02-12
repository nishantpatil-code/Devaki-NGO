import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

const galleryImages = [
  // {
  //   src: '/videos/Devaki.MOV',
  //   type: 'video',
  // },
  {
    src: '/images/20260204_122816.jpg',
    type: 'image',
  },
  {
    src: '/images/20260204_122707.jpg',
    type: 'image',
  },
  {
    src: '/videos/IMG_1163.MOV',
    type: 'video',
  },
  {
    src: '/images/IMG_1547.jpg',
    type: 'image',
  },
  {
    src: '/images/IMG_1548.jpg',
    type: 'image',
  },
  {
    src: '/videos/IMG_1200.MOV',
    type: 'video',
  },
  {
    src: '/images/20260204_122823.jpg',
    type: 'image',
  },
  {
    src: '/images/20260204_122621.jpg',
    type: 'image',
  },
];

export default function Gallery() {
  const sectionRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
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

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-gradient-to-b from-eggshell to-warm-sand/30"
      id="gallery"
    >
      {/* Texture Overlay - Keeps original BG but adds depth */}
      <div className="absolute inset-0 opacity-[0.15] pointer-events-none mix-blend-overlay">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <filter id="noiseFilter">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noiseFilter)" fill="transparent" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header - Refined Spacing */}
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}>
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-terracotta mb-4 block">Archive</span>
          <h2 className="font-serif text-4xl md:text-6xl font-bold text-deep-brown mb-4 tracking-tight">
            Visual Journey
          </h2>
          <h3 className="font-serif text-2xl md:text-3xl text-warm-sand mb-6 italic opacity-80">
            Moments of Grace
          </h3>
          <p className="text-lg text-deep-brown/60 max-w-2xl mx-auto leading-relaxed">
            Glimpses into the peaceful world of Desi cows and the lives they touch.
          </p>
        </div>

        {/* Main Gallery Frame */}
        <div className="relative max-w-5xl mx-auto">
          {/* Main Display Media */}
          <div className={`relative aspect-[16/9] rounded-[2.5rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(45,30,20,0.2)] transition-all duration-1000 ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`} style={{ transitionDelay: '200ms' }}>
            
            {/* Conditional Media Rendering */}
            {galleryImages[currentIndex].type === 'video' ? (
              <video
                key={currentIndex}
                src={galleryImages[currentIndex].src}
                controls
                autoPlay
                muted
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                poster={galleryImages[currentIndex].src.replace('.mp4', '.jpg')} // Fallback poster image
              />
            ) : (
              <img
                key={currentIndex}
                src={galleryImages[currentIndex].src}
                alt={galleryImages[currentIndex].title}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            )}

            {/* Gradient Mask for Readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-deep-brown/90 via-transparent to-black/10" />

            {/* Media Type Indicator */}
            <div className="absolute top-6 left-6">
              <div className="px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-[10px] font-bold text-white uppercase tracking-widest">
                {galleryImages[currentIndex].type === 'video' ? 'Video' : 'Photo'}
              </div>
            </div>

            {/* Floating Label (Top Right) */}
            <div className="absolute top-6 right-6">
               <div className="px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-[10px] font-bold text-white uppercase tracking-widest">
                 Frame {currentIndex + 1}
               </div>
            </div>

            {/* Bottom Info Section */}
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 text-white">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="max-w-xl">
                  <h3 className="font-serif text-3xl md:text-4xl font-bold mb-3 tracking-tight">
                    {galleryImages[currentIndex].title}
                  </h3>
                  <p className="text-white/70 text-lg leading-relaxed font-light">
                    {galleryImages[currentIndex].description}
                  </p>
                </div>
                
                {/* Navigation Buttons - Glassy Style */}
                <div className="flex gap-3">
                  <button
                    onClick={goToPrevious}
                    className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-terracotta hover:border-terracotta transition-all duration-300 flex items-center justify-center group"
                  >
                    <ChevronLeft className="w-6 h-6 transform group-hover:-translate-x-1 transition-transform" />
                  </button>

                  <button
                    onClick={goToNext}
                    className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-terracotta hover:border-terracotta transition-all duration-300 flex items-center justify-center group"
                  >
                    <ChevronRight className="w-6 h-6 transform group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Thumbnail Strip - Refined Design */}
          <div className={`flex gap-4 mt-10 justify-center transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`} style={{ transitionDelay: '400ms' }}>
            {galleryImages.map((media, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`relative group w-20 h-20 md:w-24 md:h-24 rounded-2xl overflow-hidden transition-all duration-500 ${
                  index === currentIndex
                    ? 'ring-4 ring-terracotta ring-offset-4 ring-offset-eggshell scale-105 shadow-xl'
                    : 'opacity-40 grayscale hover:opacity-100 hover:grayscale-0'
                }`}
              >
                {media.type === 'video' ? (
                  <video
                    src={media.src}
                    className="w-full h-full object-cover"
                    muted
                    preload="metadata"
                  />
                ) : (
                  <img
                    src={media.src}
                    alt={media.title}
                    className="w-full h-full object-cover"
                  />
                )}
                <div className={`absolute inset-0 bg-terracotta/20 transition-opacity duration-300 ${index === currentIndex ? 'opacity-0' : 'opacity-0 group-hover:opacity-100'}`} />
                {media.type === 'video' && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-6 h-6 bg-white/80 rounded-full flex items-center justify-center">
                      <ChevronRight className="w-3 h-3 text-deep-brown ml-0.5" />
                    </div>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Footer Text / Call to Action */}
        <div className={`text-center mt-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`} style={{ transitionDelay: '600ms' }}>
          <div className="inline-flex items-center gap-4 px-8 py-3 bg-white/40 backdrop-blur-sm border border-warm-sand/20 rounded-full">
            <div className="w-2 h-2 rounded-full bg-terracotta animate-pulse" />
            <span className="text-deep-brown font-bold text-xs uppercase tracking-[0.2em]">
              Every picture tells a story of conservation and compassion
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}