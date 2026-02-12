import { Heart, Instagram, Facebook, Youtube } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Work', href: '#why-it-matters' },
  { label: 'Contact', href: '#contact' },
  { label: 'DONATE', href: '#donate' },
];

const socialLinks = [
  { icon: <Instagram className="w-5 h-5" />, href: 'https://www.instagram.com/devaki_foundation?igsh=NHY0NHR0am4zNXNv', label: 'Instagram' },
  { icon: <Facebook className="w-5 h-5" />, href: 'https://www.facebook.com/share/1WtjJYh9yG/?mibextid=wwXIfr', label: 'Facebook' },
  { icon: <Youtube className="w-5 h-5" />, href: 'http://www.youtube.com/@devakifoundation', label: 'YouTube' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative w-full bg-deep-brown text-cream overflow-hidden">
      {/* Texture: Noise Overlay */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/asfalt-light.png')]" />
      
      {/* Subtle Glow for Depth */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-terracotta/50 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 pt-24 pb-12">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="flex items-center gap-4 group cursor-pointer">
              <img 
                src="/images/logo_white.png" 
                alt="Devaki Foundation Logo" 
                className="w-32 h-32 object-contain transition-transform duration-500 group-hover:rotate-[10deg]" 
              />
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold tracking-tight uppercase leading-none">
                  DEVAKI SAHAYA HASTA <span className="text-terracotta">SEVA SANSTE</span>
                </span>
                <span className="text-[10px] tracking-[0.5em] text-cream/40 uppercase font-black mt-1">Gau-Seva Heritage</span>
              </div>
            </div>

            <p className="text-xl text-cream/70 leading-relaxed font-light max-w-md">
              Dedicated to the preservation of indigenous cattle and the empowerment of India's farming community through sustainable practices.
            </p>

            {/* Social Icons with Glassy Background */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-cream/60 hover:bg-terracotta hover:text-white hover:border-terracotta transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3 lg:pl-10">
            <h3 className="text-xs font-black uppercase tracking-[0.3em] text-terracotta mb-10">Explore</h3>
            <ul className="space-y-5">
              {navLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className={`group flex items-center transition-all duration-300 ${
                      link.label === 'DONATE'
                        ? 'text-terracotta hover:text-white font-bold'
                        : 'text-cream/50 hover:text-cream'
                    }`}
                  >
                    <span className="relative overflow-hidden font-medium tracking-wide uppercase text-sm">
                      {link.label}
                      <span className={`absolute bottom-0 left-0 w-full h-[1px] translate-x-[-105%] group-hover:translate-x-0 transition-transform duration-300 ${
                        link.label === 'DONATE' ? 'bg-white' : 'bg-terracotta'
                      }`} />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details in a Subtle Card */}
          <div className="lg:col-span-4">
            <div className="relative p-8 rounded-[2rem] bg-gradient-to-b from-white/[0.05] to-transparent border border-white/10 overflow-hidden">
              <h3 className="text-xs font-black uppercase tracking-[0.3em] text-terracotta mb-8">Reach Out</h3>
              <div className="space-y-8">
                <div className="group">
                  <span className="block text-[10px] uppercase font-bold text-white/20 tracking-widest mb-1">Email</span>
                  <a href="mailto:info@devaki.ngo" className="text-lg font-medium text-cream group-hover:text-terracotta transition-colors">info@devaki.ngo</a>
                </div>
                <div>
                  <span className="block text-[10px] uppercase font-bold text-white/20 tracking-widest mb-1">Direct Line</span>
                  <p className="text-lg font-medium text-cream">+91 87626 88442</p>
                </div>
                <div>
                  <span className="block text-[10px] uppercase font-bold text-white/20 tracking-widest mb-1">Headquarters</span>
                  <p className="text-sm font-medium leading-relaxed text-cream/60 uppercase tracking-tighter">
                    Sadalga, Taluk: Chikkodi<br /> 
                    Dist: Belagavi, 591239<br /> 
                    Karnataka, India 
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Simplified */}
        <div className="mt-24 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/20">
            © {currentYear} DEVAKI SAHAYA HASTA SEVA SANSTE
          </p>
          
          <div className="flex items-center gap-4 bg-white/[0.03] px-5 py-2 rounded-full border border-white/5">
             <span className="text-[10px] font-bold uppercase tracking-widest text-cream/30">Made for India</span>
             <Heart className="w-3 h-3 text-terracotta fill-terracotta" />
          </div>
        </div>
      </div>
    </footer>
  );
}