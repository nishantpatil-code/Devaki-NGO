import { useEffect, useRef, useState } from "react";
import { Heart, Users, CreditCard, Smartphone, ChevronRight, Check, ShieldCheck } from "lucide-react";
import PaymentService from "../PaymentService";

export default function Donate() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState("5,000");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [address, setAddress] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleDonate = async () => {
    const amount = parseInt(selectedAmount.replace(/,/g, ''), 10);
    if (!amount || amount <= 0) {
      alert('Please enter a valid amount');
      return;
    }
    if (!name || !email || !mobile) {
      alert('Please fill in name, email, and mobile number');
      return;
    }
    try {
      const result = await PaymentService.initiatePayment(amount, {
        title: 'Donation',
        email,
        contact: mobile,
        userName: name,
      });
      alert('Payment successful! Thank you for your donation.');
      // Handle success, maybe redirect or show success message
    } catch (error) {
      alert('Payment failed: ' + error.message);
    }
  };

  const donationImpact = [
    { icon: <Heart className="w-6 h-6" />, title: "Protect Desi Cows", desc: "Providing nutrition and safe shelter." },
    { icon: <Users className="w-6 h-6" />, title: "Medical Care", desc: "Expert veterinary treatment & vaccines." },
  ];

  const amounts = ["1,000", "5,000", "10,000", "25,000"];

  return (
    <section ref={sectionRef} id="donate" className="py-20 lg:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className={`grid lg:grid-cols-2 gap-16 items-center transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          
          {/* Left Side: Story & Trust */}
          {/* Left Side: Content */}
          <div>
            <span className="text-terracotta font-bold tracking-widest text-sm uppercase mb-4 block">Devaki Foundation</span>
            <h2 className="font-serif text-5xl font-bold text-deep-brown mb-6 leading-tight">
              Small Acts, <br/><span className="text-terracotta">Giant Impact.</span>
            </h2>
            <p className="text-lg text-deep-brown/70 mb-10 max-w-md">
              Your contribution ensures the survival of India's sacred cattle and supports the farmers who guard them.
            </p>
            
            <div className="space-y-6">
              {donationImpact.map((item, i) => (
                <div key={i} className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-warm-sand/30 text-terracotta flex items-center justify-center group-hover:bg-terracotta group-hover:text-white transition-colors duration-300">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-deep-brown">{item.title}</h4>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: Donation Terminal */}
          <div className="relative">
            {/* Soft Shadow Glow */}
            <div className="absolute -inset-10 bg-terracotta/5 blur-[100px] rounded-full" />
            
            <div className="relative bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-terracotta/5 p-8 md:p-12">
              
              <h3 className="font-serif text-2xl font-bold text-deep-brown mb-2">Support Our Mission</h3>
              
              <div className="space-y-6">
                {/* Amount Selection Grid */}
                <div className="grid grid-cols-2 gap-4">
                  {amounts.map((amt) => (
                    <button
                      key={amt}
                      onClick={() => setSelectedAmount(amt)}
                      className={`group relative py-5 rounded-2xl border-2 transition-all duration-300 font-bold text-lg ${
                        selectedAmount === amt 
                        ? "border-terracotta bg-terracotta/5 text-terracotta shadow-md" 
                        : "border-warm-sand text-deep-brown/60 hover:border-terracotta/30"
                      }`}
                    >
                      ₹{amt}
                      {selectedAmount === amt && (
                        <div className="absolute top-3 right-3">
                          <Check className="w-4 h-4" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>

                {/* Custom Input */}
                <div className="relative mt-4">
                  <div className="absolute left-5 top-1/2 -translate-y-1/2 text-deep-brown/30 font-bold text-lg">₹</div>
                  <input 
                    type="number" 
                    placeholder="Enter custom amount"
                    onChange={(e) => setSelectedAmount(e.target.value)}
                    className="w-full bg-warm-sand/10 border-2 border-transparent focus:border-terracotta/20 focus:bg-white transition-all rounded-2xl py-5 pl-12 pr-6 outline-none font-bold text-deep-brown text-lg"
                  />
                </div>

                {/* Donor Information Fields */}
                <div className="space-y-4 mt-6">
                  <div>
                    <label className="block text-sm font-medium text-deep-brown mb-1">Name</label>
                    <input 
                      type="text" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full bg-warm-sand/10 border-2 border-transparent focus:border-terracotta/20 focus:bg-white transition-all rounded-2xl py-3 px-4 outline-none text-deep-brown"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-deep-brown mb-1">Email</label>
                    <input 
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="w-full bg-warm-sand/10 border-2 border-transparent focus:border-terracotta/20 focus:bg-white transition-all rounded-2xl py-3 px-4 outline-none text-deep-brown"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-deep-brown mb-1">Mobile No</label>
                    <input 
                      type="tel" 
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="Enter your mobile number"
                      className="w-full bg-warm-sand/10 border-2 border-transparent focus:border-terracotta/20 focus:bg-white transition-all rounded-2xl py-3 px-4 outline-none text-deep-brown"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-deep-brown mb-1">Address</label>
                    <textarea 
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Enter your address"
                      rows="3"
                      className="w-full bg-warm-sand/10 border-2 border-transparent focus:border-terracotta/20 focus:bg-white transition-all rounded-2xl py-3 px-4 outline-none text-deep-brown resize-none"
                    />
                  </div>
                </div>

                {/* Final CTA */}
                <button onClick={handleDonate} className="w-full bg-terracotta text-white font-bold py-6 rounded-2xl border-2 border-white/30 shadow-xl shadow-terracotta/30 hover:bg-brown-700 hover:border-white/50 hover:shadow-2xl hover:shadow-terracotta/40 active:translate-y-0 transition-all flex items-center justify-center gap-3 text-xl mt-4">
                  Donate Now <ChevronRight className="w-6 h-6" />
                </button>

                {/* Payment & Trust Footer */}
                <div className="pt-8 flex flex-col items-center gap-4 border-t border-warm-sand mt-6">
                  <div className="flex items-center gap-6 opacity-40 grayscale hover:grayscale-0 transition-all">
                    <Smartphone className="w-6 h-6" />
                    <CreditCard className="w-6 h-6" />
                    <span className="font-serif font-black text-xs tracking-widest italic">UPI / CARDS / NET</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}





