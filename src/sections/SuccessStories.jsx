import { useEffect, useRef, useState } from 'react';
import { Quote, User, MapPin, BadgeCheck } from 'lucide-react';

const stories = [
  {
    id: 1,
    title: 'From Near Extinction to Thriving Herd',
    farmer: 'Ramesh Patel',
    village: 'Gujarat',
    story: 'When I started with just 2 Gir cows, my neighbors laughed. Today, I have 50 healthy Desi cows, and my organic farm yields have tripled. The cow dung and urine have transformed my barren land into fertile soil.',
    impact: '50 cows rescued',
    image: '/images/farmer-1.jpg',
  },
  {
    id: 2,
    title: 'A2 Milk Changed Everything',
    farmer: 'Priya Sharma',
    village: 'Rajasthan',
    story: 'My child was lactose intolerant until we switched to A2 milk from our Tharparkar cow. Now I supply A2 milk to 200+ families in my city. The demand is growing every month.',
    impact: '200+ families served',
    image: '/images/farmer-2.jpg',
  },
  {
    id: 3,
    title: 'Traditional Medicine Saved My Farm',
    farmer: 'Vijay Kumar',
    village: 'Uttar Pradesh',
    story: 'Chemical fertilizers were destroying my soil and profits. Switching to Panchagavya and cow-based farming practices cut my costs by 70% while improving crop quality.',
    impact: '70% cost reduction',
    image: '/images/farmer-3.jpg',
  },
];

export default function SuccessStories() {
  const sectionRef = useRef(null);
  const [visibleCards, setVisibleCards] = useState([]);

  useEffect(() => {
    const observers = [];
    
    stories.forEach((_, index) => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleCards(prev => [...new Set([...prev, index])]);
          }
        },
        { threshold: 0.3 }
      );

      const element = document.getElementById(`story-card-${index}`);
      if (element) {
        observer.observe(element);
      }
      observers.push(observer);
    });

    return () => observers.forEach(obs => obs.disconnect());
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-gradient-to-b from-warm-sand/30 to-eggshell overflow-hidden"
      id="success-stories"
    >
      {/* Texture Layer: Does not change color, adds organic grain */}
      <div className="absolute inset-0 opacity-[0.2] pointer-events-none mix-blend-overlay">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <filter id="noiseFilter">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noiseFilter)" fill="transparent" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header - Identical Position/Text */}
        <div className="text-center mb-20">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-deep-brown mb-4 tracking-tight">
            Success Stories
          </h2>
          <h3 className="font-serif text-2xl md:text-3xl text-warm-sand mb-6">
            Real Impact, Real Lives
          </h3>
          <p className="text-lg text-deep-brown/70 max-w-3xl mx-auto leading-relaxed">
            Meet the farmers and families whose lives have been transformed through
            our Desi cow conservation programs. These stories represent the true
            power of sustainable agriculture.
          </p>
        </div>

        {/* Stories Grid - Identical Position */}
        <div className="grid md:grid-cols-3 gap-8">
          {stories.map((story, index) => (
            <div
              key={story.id}
              id={`story-card-${index}`}
              className={`group relative bg-white rounded-[2rem] shadow-[0_15px_40px_-15px_rgba(0,0,0,0.1)] border border-warm-sand/10 transition-all duration-1000 ease-[cubic-bezier(0.2,1,0.3,1)] hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.15)] hover:-translate-y-2 ${
                visibleCards.includes(index)
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Image Treatment */}
              <div className="relative h-52 overflow-hidden rounded-t-[2rem]">
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10" />
                <div className="absolute inset-0 flex items-center justify-center z-20">
                  <div className="w-16 h-16 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-500">
                    <Quote className="w-7 h-7 text-terracotta fill-terracotta/10" />
                  </div>
                </div>
                {/* Mock Image Placeholder with subtle organic color */}
                <div className="w-full h-full bg-[#E5E1DA] mix-blend-multiply" />
              </div>

              {/* Content Area - Identical Text/Positions */}
              <div className="p-8">
                <h3 className="font-serif text-xl font-bold text-deep-brown mb-4 group-hover:text-terracotta transition-colors duration-300">
                  {story.title}
                </h3>

                <p className="text-deep-brown/70 leading-relaxed mb-6 text-sm italic">
                  "{story.story}"
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action - Identical Position/Text */}
        <div className="mt-20 text-center">
          <div className="inline-flex items-center gap-3 bg-white/50 backdrop-blur-sm rounded-full px-8 py-4 border border-warm-sand/30 shadow-sm">
            <span className="text-deep-brown font-semibold text-sm tracking-wide">
              Join the growing community of successful Desi cow farmers
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}