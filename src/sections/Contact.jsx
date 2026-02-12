import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Check, Loader2 } from 'lucide-react';
import emailjs from 'emailjs-com';

export default function Contact() {
  const [formState, setFormState] = useState('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormState('loading');

    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          setFormState('success');
          setTimeout(() => {
            setFormState('idle');
            setFormData({ name: '', email: '', message: '' });
          }, 3000);
        },
        (error) => {
          console.error('EmailJS Error:', error);
          alert('Failed to send message. Please try again.');
          setFormState('idle');
        }
      );
  };

  return (
    <section className="relative w-full py-24 lg:py-32 bg-[#FAF9F6] overflow-hidden" id="contact">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-terracotta/5 rounded-full blur-3xl" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16 lg:mb-24">
          <span className="text-terracotta font-bold tracking-widest uppercase text-sm mb-4 block">Get In Touch</span>
          <h2 className="font-serif text-5xl md:text-7xl font-bold text-deep-brown mb-6 tracking-tight">
            Join The Movement
          </h2>
          <h3 className="font-serif text-2xl md:text-3xl text-terracotta/80 mb-8 italic">
            Together We Can Make A Difference
          </h3>
          <p className="text-lg text-deep-brown/70 max-w-2xl mx-auto leading-relaxed">
            Reach out to support our mission. Whether you have questions or want to volunteer, we'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-stretch">
          {/* Contact Info - Left Side (4 columns) */}
          <div className="lg:col-span-5 space-y-4 order-2 lg:order-1">
            <div className="bg-white/50 backdrop-blur-sm p-8 rounded-3xl border border-deep-brown/5 shadow-sm h-full flex flex-col justify-center">
              <h4 className="font-serif text-2xl text-deep-brown mb-8 font-bold">Contact Information</h4>
              
              <div className="space-y-8">
                <div className="group flex items-start gap-5">
                  <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-terracotta/10 flex items-center justify-center text-terracotta transition-colors group-hover:bg-terracotta group-hover:text-white">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-deep-brown/40 font-bold mb-1">Email us</p>
                    <span className="text-lg font-medium text-deep-brown">info@devaki.ngo</span>
                  </div>
                </div>

                <div className="group flex items-start gap-5">
                  <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-terracotta/10 flex items-center justify-center text-terracotta transition-colors group-hover:bg-terracotta group-hover:text-white">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-deep-brown/40 font-bold mb-1">Call us</p>
                    <span className="text-lg font-medium text-deep-brown">+91 87626 88442</span>
                  </div>
                </div>

                <div className="group flex items-start gap-5">
                  <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-terracotta/10 flex items-center justify-center text-terracotta transition-colors group-hover:bg-terracotta group-hover:text-white">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-deep-brown/40 font-bold mb-1">Our Location</p>
                    <span className="text-lg font-medium text-deep-brown leading-snug block">
                      SADALGA, Taluk: CHIKKODI,<br />Dist: BELAGAVI, 591239<br /> KARNATAKA, INDIA
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form - Right Side (7 columns) */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="bg-white p-8 md:p-12 rounded-[2rem] shadow-xl shadow-deep-brown/5 border border-deep-brown/5">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-deep-brown/60 ml-1">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="name"
                      className="w-full px-6 py-4 rounded-2xl border border-gray-100 bg-gray-50/50 outline-none focus:bg-white focus:ring-2 focus:ring-terracotta/20 focus:border-terracotta transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-deep-brown/60 ml-1">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="email@example.com"
                      className="w-full px-6 py-4 rounded-2xl border border-gray-100 bg-gray-50/50 outline-none focus:bg-white focus:ring-2 focus:ring-terracotta/20 focus:border-terracotta transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-deep-brown/60 ml-1">Your Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="How can we help you?"
                    className="w-full px-6 py-4 rounded-2xl border border-gray-100 bg-gray-50/50 outline-none focus:bg-white focus:ring-2 focus:ring-terracotta/20 focus:border-terracotta transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={formState === 'loading'}
                  className={`w-full py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all transform active:scale-[0.98] shadow-lg ${
                    formState === 'loading'
                      ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                      : formState === 'success'
                      ? 'bg-green-600 text-white shadow-green-200'
                      : 'bg-terracotta text-white hover:shadow-terracotta/30 hover:-translate-y-1'
                  }`}
                >
                  {formState === 'loading' ? (
                    <Loader2 className="animate-spin w-6 h-6" />
                  ) : formState === 'success' ? (
                    <Check className="w-6 h-6" />
                  ) : (
                    <Send className="w-5 h-5" />
                  )}

                  {formState === 'loading'
                    ? 'Sending Message...'
                    : formState === 'success'
                    ? 'Message Sent Successfully!'
                    : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}