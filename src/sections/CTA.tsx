import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Mail, Phone, MapPin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const CTA = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.cta-bg',
        { scale: 1.05, opacity: 0 },
        {
          scale: 1, opacity: 1, duration: 1.2, ease: 'power2.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', toggleActions: 'play none none reverse' }
        }
      );

      gsap.fromTo('.cta-headline span',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power4.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 65%', toggleActions: 'play none none reverse' }
        }
      );

      gsap.fromTo('.cta-subheadline',
        { y: 20, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.6, ease: 'expo.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 60%', toggleActions: 'play none none reverse' }
        }
      );

      gsap.fromTo('.cta-btn',
        { y: 20, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'expo.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 55%', toggleActions: 'play none none reverse' }
        }
      );

      gsap.fromTo('.contact-item',
        { y: 20, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'expo.out',
          scrollTrigger: { trigger: '.contact-info', start: 'top 90%', toggleActions: 'play none none reverse' }
        }
      );

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
        onUpdate: (self) => {
          gsap.set('.cta-bg', { y: -60 * self.progress });
        }
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      id="contact" 
      ref={sectionRef}
      className="relative min-h-[80vh] md:min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="cta-bg absolute inset-0 z-0">
        <img 
          src="/building.jpg" 
          alt="AL Shura Building"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-br from-[#004d2e]/92 via-[#006d42]/88 to-[#004d2e]/92" />

      {/* Subtle glow */}
      <div className="absolute inset-0 z-[2] opacity-20">
        <div className="absolute top-1/3 left-1/3 w-64 h-64 md:w-96 md:h-96 bg-[#c9a227]/20 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-shura py-20 md:py-28">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="cta-headline font-playfair text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-4 md:mb-6">
            <span className="inline-block">Join Our</span>{' '}
            <span className="inline-block text-[#c9a227]">Community</span>{' '}
            <span className="inline-block">Today</span>
          </h2>

          <p className="cta-subheadline text-sm md:text-lg text-white/75 max-w-xl mx-auto mb-8 md:mb-10 leading-relaxed">
            Be part of a thriving community dedicated to spiritual growth, learning, and mutual support. 
            Together, we build a stronger future.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center mb-12 md:mb-16">
            <button 
              onClick={() => window.open('mailto:info@shura.org.za', '_blank')}
              className="cta-btn px-6 py-3 md:px-8 md:py-4 bg-[#c9a227] text-white rounded-xl font-semibold text-sm md:text-base transition-all duration-300 hover:bg-[#b8941f] hover:shadow-lg hover:-translate-y-0.5 flex items-center justify-center gap-2 group"
            >
              Get Started
              <ArrowRight className="w-4 h-4 md:w-5 md:h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <button 
              onClick={() => scrollToSection('#contact')}
              className="cta-btn px-6 py-3 md:px-8 md:py-4 border-2 border-white/25 text-white rounded-xl font-semibold text-sm md:text-base transition-all duration-300 hover:bg-white/10 hover:border-white/40"
            >
              Contact Us
            </button>
          </div>

          {/* Contact Info */}
          <div className="contact-info grid sm:grid-cols-3 gap-4 md:gap-6 max-w-2xl mx-auto">
            <div className="contact-item flex items-center gap-3 bg-white/8 backdrop-blur-sm rounded-xl p-3 md:p-4 border border-white/10">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#c9a227]/20 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-4 h-4 md:w-5 md:h-5 text-[#c9a227]" />
              </div>
              <div className="text-left">
                <div className="text-[10px] md:text-xs text-white/50">Address</div>
                <div className="text-white text-xs md:text-sm leading-tight">Newfields, Cape Town</div>
              </div>
            </div>

            <div className="contact-item flex items-center gap-3 bg-white/8 backdrop-blur-sm rounded-xl p-3 md:p-4 border border-white/10">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#c9a227]/20 flex items-center justify-center flex-shrink-0">
                <Phone className="w-4 h-4 md:w-5 md:h-5 text-[#c9a227]" />
              </div>
              <div className="text-left">
                <div className="text-[10px] md:text-xs text-white/50">Phone</div>
                <div className="text-white text-xs md:text-sm">021 691 1040</div>
              </div>
            </div>

            <div className="contact-item flex items-center gap-3 bg-white/8 backdrop-blur-sm rounded-xl p-3 md:p-4 border border-white/10">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#c9a227]/20 flex items-center justify-center flex-shrink-0">
                <Mail className="w-4 h-4 md:w-5 md:h-5 text-[#c9a227]" />
              </div>
              <div className="text-left">
                <div className="text-[10px] md:text-xs text-white/50">Email</div>
                <div className="text-white text-xs md:text-sm">info@shura.org.za</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
