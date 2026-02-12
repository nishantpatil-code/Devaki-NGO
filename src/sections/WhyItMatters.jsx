import { useEffect, useRef, useState } from "react";
import {
  ShieldPlus,
  Tractor,
  HeartPulse,
  Home,
  Star,
  ChevronDown,
  Leaf,
  Dna,
  TestTube,
  Stethoscope,
  Truck,
  Users,
} from "lucide-react";

/* ================= DATA (Same as original) ================= */
const stats = [
  { icon: <ShieldPlus className="w-8 h-8" />, label: "Indigenous Breeds Protected" },
  { icon: <Tractor className="w-8 h-8" />, label: "Farmers Supported", highlight: true },
  { icon: <HeartPulse className="w-8 h-8" />, label: "Animals Treated" },
  { icon: <Home className="w-8 h-8" />, label: "Villages Reached" },
];

const programs = [
  { title: "Breeding & Conservation", icon: <Dna className="w-5 h-5" />, content: "We preserve and improve indigenous cattle breeds through selective breeding and genetic conservation to maintain purity and long-term sustainability." },
  { title: "Desi Natural Mating Service", icon: <Leaf className="w-5 h-5" />, content: "We promote natural mating using high-quality desi bulls, offering farmers a cost-effective alternative to artificial insemination." },
  { title: "Desi Bull Straw Station", icon: <TestTube className="w-5 h-5" />, content: "We support artificial insemination using desi bull semen, focusing on A2 milk producing breeds." },
  { title: "A2 Milk Testing", icon: <TestTube className="w-5 h-5" />, content: "We encourage A2 milk testing, create awareness of its health benefits, and help farmers add value to their milk." },
  { title: "Cattle Health Check-ups", icon: <Stethoscope className="w-5 h-5" />, content: "Regular veterinary check-ups ensure disease-free, healthy, and productive cattle." },
  { title: "Remote Veterinary Services", icon: <Truck className="w-5 h-5" />, content: "Mobile veterinary services, first aid, and door-to-door treatment in rural areas." },
  { title: "Village Camp Testing", icon: <Home className="w-5 h-5" />, content: "Temporary camps for livestock testing, vaccination, and farmer education." },
];

const serviceGroups = [
  { title: "Veterinary Services", icon: <Stethoscope className="w-6 h-6" />, items: ["OPD Services", "ICU Services", "Vaccination", "Diagnostic Test Kits", "Veterinary Equipment", "EVS Ambulance"] },
  { title: "Cattle Care Services", icon: <Home className="w-6 h-6" />, items: ["Day Hostel Facility", "Feeding & Watering", "Exercise & Monitoring", "Wards for Sick Animals"] },
  { title: "Farmer Support Services", icon: <Users className="w-6 h-6" />, items: ["Bulls on Rent", "Machine Rent & Services", "Insurance Services"] },
];

export default function WhyItMatters() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [openIndex, setOpenIndex] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="why-it-matters" className="relative w-full py-24 lg:py-32 bg-gradient-to-b from-warm-sand/30 to-eggshell overflow-hidden">
      
      {/* Subtle Background Flourish */}
      <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none transition-opacity duration-1000 ${visible ? "opacity-100" : "opacity-0"}`}>
        <div className="absolute top-[-5%] left-[-10%] w-[500px] h-[500px] bg-terracotta/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] right-[-10%] w-[400px] h-[400px] bg-deep-brown/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* ================= MAIN CONTENT SPLIT ================= */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-32">
          
          {/* Left Column: Programs Accordion */}
          <div className={`transition-all duration-1000 delay-300 ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}>
            <div className="mb-10 inline-flex items-center gap-4">
               <div className="h-[2px] w-12 bg-terracotta rounded-full" />
               <h3 className="font-serif text-3xl md:text-4xl font-bold text-deep-brown">Core Programs</h3>
            </div>
            
            <div className="space-y-4">
              {programs.map((item, index) => (
                <div key={index} className={`overflow-hidden rounded-2xl border transition-all duration-300 ${openIndex === index ? "border-terracotta/30 bg-white shadow-xl" : "border-warm-sand/20 bg-white/50 hover:bg-white"}`}>
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="w-full flex items-center justify-between p-6 text-left group"
                  >
                    <div className="flex items-center gap-5">
                      <div className={`p-3 rounded-xl transition-all duration-300 ${openIndex === index ? "bg-terracotta text-white shadow-lg shadow-terracotta/20" : "bg-terracotta/5 text-terracotta"}`}>
                        {item.icon}
                      </div>
                      <span className="font-bold text-deep-brown text-lg">{item.title}</span>
                    </div>
                    <ChevronDown className={`w-5 h-5 transition-transform duration-500 ${openIndex === index ? "rotate-180 text-terracotta" : "text-deep-brown/20"}`} />
                  </button>

                  <div className={`transition-all duration-500 ease-in-out ${openIndex === index ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}`}>
                    <div className="px-6 pb-6 text-deep-brown/70 text-base leading-relaxed border-t border-warm-sand/5 pt-5 ml-[68px]">
                      {item.content}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Service Groups */}
          <div className={`space-y-8 transition-all duration-1000 delay-500 ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}>
            {serviceGroups.map((group, i) => (
              <div
                key={i}
                className="group relative bg-white rounded-3xl p-8 border border-warm-sand/20 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-500"
              >
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 shrink-0 rounded-2xl bg-terracotta/5 flex items-center justify-center text-terracotta group-hover:bg-terracotta group-hover:text-white transition-all duration-500">
                    {group.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-serif text-2xl font-bold text-deep-brown mb-5 group-hover:text-terracotta transition-colors">
                      {group.title}
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                      {group.items.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-3 text-deep-brown/60 text-sm font-medium hover:text-deep-brown transition-colors">
                          <div className="w-1.5 h-1.5 rounded-full bg-terracotta/30 group-hover:bg-terracotta transition-all duration-300" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* ================= HEADER ================= */}
        <div className={`text-center mb-24 transition-all duration-1000 transform ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <h2 className="font-serif text-4xl md:text-6xl font-bold text-deep-brown mb-6 leading-tight">
            Our Impact on <span className="text-terracotta">Rural Communities</span>
          </h2>
          <p className="text-xl text-deep-brown/70 max-w-3xl mx-auto leading-relaxed">
            By protecting native cattle and supporting farmers, we help build a healthier rural economy and a sustainable future.
          </p>
        </div>

        {/* ================= STATS ================= */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-32">
          {stats.map((item, index) => (
            <div
              key={index}
              className={`group relative p-8 rounded-[2.5rem] border transition-all duration-700 
              ${item.highlight ? "bg-terracotta text-white border-terracotta shadow-2xl shadow-terracotta/20 scale-105" : "bg-white/80 backdrop-blur-sm border-warm-sand/30 hover:border-terracotta/40"}
              ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3
                ${item.highlight ? "bg-white/20" : "bg-terracotta/10 text-terracotta"}`}>
                {item.icon}
              </div>
              <p className="text-lg font-bold leading-snug tracking-tight">{item.label}</p>
              {item.highlight && <Star className="absolute top-6 right-6 w-5 h-5 text-white/40 animate-pulse" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}