import { useEffect, useRef, useState } from 'react';
import {
  Sprout,
  Repeat,
  Stethoscope,
  Milk,
  Tractor,
  Leaf,
} from 'lucide-react';

const timelineEvents = [
  {
    era: 'Breeding & Conservation',
    title: 'Breeding & Conservation',
    description:
      'Preserving and improving indigenous cattle breeds through selective breeding and genetic conservation.',
    icon: <Sprout className="w-6 h-6" />,
    side: 'left',
  },
  {
    era: 'Natural Mating',
    title: 'Natural Mating Services',
    description:
      'Promoting natural mating using high-quality desi bulls for better genetic outcomes.',
    icon: <Repeat className="w-6 h-6" />,
    side: 'right',
  },
  {
    era: 'Animal Care',
    title: 'Cattle Health Check-ups',
    description:
      'Regular veterinary check-ups ensuring disease-free, healthy, and productive cattle.',
    icon: <Stethoscope className="w-6 h-6" />,
    side: 'left',
  },
  {
    era: 'Dairy Awareness',
    title: 'A2 Milk Promotion',
    description:
      'Encouraging A2 milk testing and helping farmers add value to their milk production.',
    icon: <Milk className="w-6 h-6" />,
    side: 'right',
  },
  {
    era: 'Eco Farming',
    title: 'Bull-Driven Farming',
    description:
      'Promoting eco-friendly farming using bulls for various agricultural activities.',
    icon: <Tractor className="w-6 h-6" />,
    side: 'left',
  },
  {
    era: 'Sustainable Living',
    title: 'Holistic Dairy Farming',
    description:
      'Integrating traditional wisdom with modern dairy farming practices.',
    icon: <Leaf className="w-6 h-6" />,
    side: 'right',
  },
];

export default function Timeline() {
  const [visibleCards, setVisibleCards] = useState(new Set());
  const containerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(
              entry.target.getAttribute('data-index')
            );
            setVisibleCards((prev) => new Set([...prev, index]));
          }
        });
      },
      { threshold: 0.4 }
    );

    const elements =
      containerRef.current?.querySelectorAll('.timeline-item');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full py-24 lg:py-32 bg-gradient-to-b from-eggshell to-warm-sand/30 overflow-hidden"
      id="timeline"
    >
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-sage-green/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-terracotta/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">

        {/* Header */}
        <div className="text-center mb-24">
          <h3 className="font-serif text-3xl md:text-5xl font-bold text-deep-brown mb-4">
            What We Do
          </h3>
          <div className="w-24 h-1 bg-terracotta mx-auto rounded-full opacity-50" />
        </div>

        {/* Timeline Container */}
        <div className="relative">

          {/* Center Line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-[2px] h-full bg-warm-sand/20">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-sage-green via-terracotta to-sage-green opacity-30" />
          </div>

          <div className="space-y-16 md:space-y-24">

            {timelineEvents.map((event, index) => {
              const isVisible = visibleCards.has(index);

              return (
                <div
                  key={index}
                  data-index={index}
                  className="timeline-item relative flex flex-col md:flex-row items-center justify-between"
                >
                  {/* Card */}
                  <div
                    className={`w-full md:w-[45%] group ${
                      event.side === 'left'
                        ? 'md:text-right order-2 md:order-1'
                        : 'md:text-left order-2 md:order-3'
                    }`}
                  >
                    <div
                      className={`transition-all duration-1000 ${
                        isVisible
                          ? 'opacity-100 translate-x-0 translate-y-0'
                          : `opacity-0 translate-y-10 ${
                              event.side === 'left'
                                ? 'md:-translate-x-20'
                                : 'md:translate-x-20'
                            }`
                      }`}
                    >
                      <div className="bg-white rounded-[2rem] p-8 shadow-md border border-warm-sand/10 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">

                        <div
                          className={`flex items-center gap-4 mb-4 ${
                            event.side === 'left'
                              ? 'md:flex-row-reverse'
                              : 'flex-row'
                          }`}
                        >
                          <div className="w-14 h-14 shrink-0 rounded-2xl bg-sage-green/10 flex items-center justify-center text-terracotta group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                            {event.icon}
                          </div>

                          <div>
                            <span className="block text-xs font-bold text-terracotta uppercase tracking-[0.2em]">
                              {event.era}
                            </span>
                            <h4 className="font-serif text-2xl font-bold text-deep-brown mt-1">
                              {event.title}
                            </h4>
                          </div>
                        </div>

                        <p className="text-deep-brown/70 leading-relaxed text-lg">
                          {event.description}
                        </p>

                      </div>
                    </div>
                  </div>

                  {/* Center Dot */}
                  <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 flex items-center justify-center z-10 order-1 md:order-2">
                    <div
                      className={`relative transition-all duration-700 ${
                        isVisible ? 'scale-100' : 'scale-0'
                      }`}
                    >
                      <div
                        className={`w-6 h-6 rounded-full border-4 border-white shadow-xl ${
                          isVisible
                            ? 'bg-terracotta'
                            : 'bg-warm-sand'
                        }`}
                      />
                      <div
                        className={`absolute inset-0 w-6 h-6 bg-terracotta rounded-full animate-ping opacity-20 ${
                          isVisible ? 'block' : 'hidden'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Spacer */}
                  <div className="hidden md:block w-[45%] order-3 md:order-1" />

                </div>
              );
            })}

          </div>
        </div>
      </div>
    </section>
  );
}
