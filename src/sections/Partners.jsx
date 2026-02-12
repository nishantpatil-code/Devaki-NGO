import { useEffect, useRef, useState } from 'react';
import { Award, Heart, HandHeart, Leaf } from 'lucide-react';

const partners = [
  { name: 'Ministry of Agriculture', icon: <Award className="w-8 h-8" /> },
  { name: 'Animal Welfare Board', icon: <Heart className="w-8 h-8" /> },
  { name: 'Organic Farmers Assoc.', icon: <Leaf className="w-8 h-8" /> },
  { name: 'Gau Seva Foundation', icon: <HandHeart className="w-8 h-8" /> },
  { name: 'Rashtriya Gokul Mission', icon: <Award className="w-8 h-8" /> },
  { name: 'Veterinary University', icon: <Heart className="w-8 h-8" /> },
];

const supporters = [
  { count: '50+', label: 'Partner Organizations' },
  { count: '10,000+', label: 'Individual Supporters' },
  { count: '15', label: 'States Covered' },
  { count: '100+', label: 'Goshalas Supported' },
];

export default function Partners() {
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

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-gradient-to-b from-eggshell to-warm-sand/30"
      id="partners"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className={`text-center mb-20 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-deep-brown mb-4">
            Our Partners
          </h2>
          <h3 className="font-serif text-2xl md:text-3xl text-warm-sand mb-6">
            Stronger Together
          </h3>
          <p className="text-lg text-deep-brown/70 max-w-3xl mx-auto leading-relaxed">
            We collaborate with government bodies, educational institutions, and grassroots
            organizations to amplify our impact and create lasting change.
          </p>
        </div>

        {/* Stats Grid */}
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-8 mb-20 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`} style={{ transitionDelay: '200ms' }}>
          {supporters.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-terracotta mb-2">
                {stat.count}
              </div>
              <div className="text-sm text-deep-brown/70">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Partners Grid */}
        <div className={`grid md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`} style={{ transitionDelay: '400ms' }}>
          {partners.map((partner, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-8 border border-warm-sand/20 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sage-green/20 to-terracotta/20 flex items-center justify-center text-terracotta mb-6">
                {partner.icon}
              </div>
              <h3 className="font-serif text-xl font-bold text-deep-brown">
                {partner.name}
              </h3>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className={`text-center mt-16 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`} style={{ transitionDelay: '600ms' }}>
          <div className="inline-flex items-center gap-3 bg-terracotta/10 rounded-full px-6 py-3 border border-terracotta/20">
            <span className="text-terracotta font-medium">
              Join our network of partners in conservation
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
