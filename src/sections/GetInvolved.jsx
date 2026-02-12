import { useEffect, useRef, useState } from "react";
import { HandHeart, Users, Building2, ArrowRight } from "lucide-react";

const helpOptions = [
  {
    icon: <HandHeart className="w-8 h-8" />,
    title: "Donate",
    description:
      "Support medical care, breeding programs, and long-term conservation work.",
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Volunteer",
    description:
      "Join camps, awareness drives, and on-ground field activities.",
  },
  {
    icon: <Building2 className="w-8 h-8" />,
    title: "Partner",
    description:
      "CSR, NGO, and institutional partnerships to scale our impact.",
  },
];

export default function Solutions() {
  const [visibleCards, setVisibleCards] = useState(new Set());
  const containerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute("data-index"));
            setVisibleCards((prev) => new Set([...prev, index]));
          }
        });
      },
      { threshold: 0.2 }
    );

    const cards = containerRef.current?.querySelectorAll(".help-card");
    cards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="solutions"
      className="relative w-full py-24 lg:py-32 bg-gradient-to-b from-eggshell to-warm-sand/30 overflow-hidden"
    >
      {/* Background Pattern - Keeping original opacity/style */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12" ref={containerRef}>
        {/* Header */}
        <div className="text-center mb-24 transition-all duration-1000">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-deep-brown mb-6">
            How You Can Help
          </h2>
          <p className="text-lg text-deep-brown/70 max-w-2xl mx-auto leading-relaxed">
            Your support helps us protect indigenous cattle and empower rural
            communities across India.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {helpOptions.map((item, index) => (
            <div
              key={index}
              data-index={index}
              className={`help-card group relative bg-white rounded-[2rem] p-10 text-center
              border border-warm-sand/20 shadow-lg
              transition-all duration-1000 cubic-bezier(0.4, 0, 0.2, 1)
              hover:-translate-y-4 hover:shadow-2xl
              ${
                visibleCards.has(index)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-16"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Animated Icon Container */}
              <div className="relative w-20 h-20 mx-auto mb-8 rounded-2xl
              bg-gradient-to-br from-sage-green/20 to-terracotta/20
              flex items-center justify-center text-terracotta
              transition-all duration-500 group-hover:rotate-[10deg] group-hover:scale-110">
                {item.icon}
                {/* Secondary glow on hover */}
                <div className="absolute inset-0 rounded-2xl bg-terracotta/10 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
              </div>

              {/* Title */}
              <h3 className="font-serif text-2xl font-bold text-deep-brown mb-4 group-hover:text-terracotta transition-colors duration-300">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-deep-brown/70 leading-relaxed mb-10 min-h-[4.5rem]">
                {item.description}
              </p>

              {/* Button - Added Arrow interaction */}
              <button
                onClick={() => {
                  if (index === 0) {
                    // Donate button - go to Donate section
                    window.scrollTo({ top: document.getElementById('donate').offsetTop, behavior: 'smooth' });
                  } else {
                    // Other buttons - go to Contact section
                    window.scrollTo({ top: document.getElementById('contact').offsetTop, behavior: 'smooth' });
                  }
                }}
                className="group/btn flex items-center justify-center gap-2 mx-auto px-8 py-3.5 rounded-full
                bg-terracotta text-white font-bold
                hover:bg-terracotta/90 hover:gap-4
                transition-all duration-300 shadow-md hover:shadow-terracotta/40"
              >
                Get Involved
                <ArrowRight className="w-5 h-5 transition-transform" />
              </button>

              {/* Replaced Dot with a more integrated design element */}
              <div className="absolute -top-2 -right-2 w-16 h-16 bg-sage-green/5 rounded-full 
              transition-all duration-700 group-hover:scale-150 group-hover:bg-sage-green/10" />
              
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-12 h-1 bg-warm-sand/10 rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}