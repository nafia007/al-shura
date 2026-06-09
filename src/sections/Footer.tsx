import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Facebook, Twitter, Instagram, Youtube, Send, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Resources', href: '#resources' },
    { name: 'Contact', href: '#contact' },
  ];

  const services = [
    'Spiritual Guidance',
    'Educational Programs',
    'Community Consultation',
    'Halal Certification',
    'Youth Programs',
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'YouTube' },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.footer-logo-wrap',
        { scale: 0.9, opacity: 0 },
        {
          scale: 1, opacity: 1, duration: 0.6, ease: 'elastic.out(1, 0.5)',
          scrollTrigger: { trigger: footerRef.current, start: 'top 90%', toggleActions: 'play none none reverse' }
        }
      );

      gsap.fromTo('.footer-col',
        { y: 20, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'expo.out',
          scrollTrigger: { trigger: footerRef.current, start: 'top 80%', toggleActions: 'play none none reverse' }
        }
      );

      gsap.fromTo('.newsletter-card',
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.7, ease: 'expo.out',
          scrollTrigger: { trigger: '.newsletter-card', start: 'top 95%', toggleActions: 'play none none reverse' }
        }
      );

    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setTimeout(() => { setIsSubscribed(false); setEmail(''); }, 3000);
    }
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer ref={footerRef} className="relative bg-[#004d2e] overflow-hidden">
      <div className="relative z-10 container-shura pt-16 md:pt-20 pb-8">
        {/* Main Grid */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8 md:gap-6 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-5 footer-col">
            <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('#home'); }} className="footer-logo-wrap inline-flex items-center gap-3 mb-4">
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/10 overflow-hidden flex items-center justify-center">
                <img src="/logo.jpg" alt="AL Shura Logo" className="w-full h-full object-contain" />
              </div>
              <div>
                <span className="font-playfair text-lg md:text-xl font-bold text-white block">AL Shura</span>
                <span className="font-arabic text-xs text-[#c9a227]">الشورى</span>
              </div>
            </a>
            <p className="text-white/60 text-xs md:text-sm leading-relaxed mb-5 max-w-xs">
              Dedicated to serving our community through spiritual guidance, education, and collective consultation rooted in authentic Islamic tradition.
            </p>
            <div className="flex gap-2">
              {socialLinks.map((social, index) => (
                <a key={index} href={social.href} aria-label={social.label}
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white/60 transition-all duration-300 hover:bg-[#c9a227]/20 hover:text-[#c9a227] hover:scale-110"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 footer-col">
            <h4 className="text-white font-semibold mb-4 text-sm">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                    className="text-white/60 hover:text-[#c9a227] transition-colors duration-300 text-xs md:text-sm flex items-center gap-1 group"
                  >
                    <ChevronRight className="w-3 h-3 opacity-0 -ml-3 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="md:col-span-2 footer-col">
            <h4 className="text-white font-semibold mb-4 text-sm">Services</h4>
            <ul className="space-y-2.5">
              {services.map((service, index) => (
                <li key={index}>
                  <span className="text-white/60 text-xs md:text-sm">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3 footer-col">
            <h4 className="text-white font-semibold mb-4 text-sm">Contact Us</h4>
            <div className="space-y-2 text-white/60 text-xs md:text-sm">
              <p>Cnr Athwood Rd & Alleman Rd</p>
              <p>Newfields, Cape Town</p>
              <p>South Africa</p>
              <p className="pt-2"><span className="text-[#c9a227]">Tel:</span> 021 691 1040</p>
              <p><span className="text-[#c9a227]">Email:</span> info@shura.org.za</p>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="newsletter-card bg-white/8 backdrop-blur-sm rounded-xl md:rounded-2xl p-5 md:p-6 mb-10 border border-white/10">
          <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
            <div className="md:flex-1">
              <h4 className="font-playfair text-lg md:text-xl font-bold text-white mb-1">Subscribe to Our Newsletter</h4>
              <p className="text-white/60 text-xs md:text-sm">Stay updated with our latest news, events, and resources.</p>
            </div>
            <form onSubmit={handleSubscribe} className="flex gap-2 md:w-auto">
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 md:w-56 px-4 py-3 bg-white/10 border border-white/15 rounded-lg text-white text-sm placeholder:text-white/40 focus:outline-none focus:border-[#c9a227] transition-colors duration-300"
                required
              />
              <button type="submit"
                className="px-4 md:px-6 py-3 bg-[#c9a227] text-white rounded-lg font-medium text-sm transition-all duration-300 hover:bg-[#b8941f] flex items-center gap-2 whitespace-nowrap"
              >
                {isSubscribed ? 'Subscribed!' : 'Subscribe'}
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="h-px bg-gradient-to-r from-transparent via-[#c9a227]/30 to-transparent mb-6" />
        <div className="flex flex-col md:flex-row justify-between items-center gap-3 text-white/40 text-xs">
          <p>© 2024 AL Shura. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-[#c9a227] transition-colors duration-300">Privacy Policy</a>
            <a href="#" className="hover:text-[#c9a227] transition-colors duration-300">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
