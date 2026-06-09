import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Compass, BookOpen, Users, ArrowRight, Building2, Scale, HeartHandshake } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  const services = [
    {
      icon: Compass,
      title: 'Spiritual Guidance',
      description: 'One-on-one counseling, prayer guidance, and spiritual development programs led by qualified scholars.',
      color: '#006d42'
    },
    {
      icon: BookOpen,
      title: 'Educational Programs',
      description: 'Quranic studies, Islamic history courses, and youth education programs for all age groups.',
      color: '#c9a227'
    },
    {
      icon: Users,
      title: 'Community Consultation',
      description: 'Facilitating community discussions, mediating disputes, and providing Islamic perspectives on modern issues.',
      color: '#008f56'
    },
    {
      icon: Building2,
      title: 'Halal Certification',
      description: 'Western Cape Halaal Certifying Body providing certification services to businesses.',
      color: '#006d42'
    },
    {
      icon: Scale,
      title: 'Islamic Arbitration',
      description: 'Fair and just resolution of disputes according to Islamic principles.',
      color: '#c9a227'
    },
    {
      icon: HeartHandshake,
      title: 'Social Welfare',
      description: 'Supporting vulnerable community members through food programs and family support services.',
      color: '#008f56'
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.services-header',
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.6, ease: 'expo.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', toggleActions: 'play none none reverse' }
        }
      );

      gsap.fromTo('.service-card',
        (i: number) => ({
          y: i % 3 === 1 ? 50 : 30,
          opacity: 0
        }),
        {
          y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'expo.out',
          scrollTrigger: { trigger: '.services-grid', start: 'top 80%', toggleActions: 'play none none reverse' }
        }
      );

      gsap.fromTo('.service-icon-wrap',
        { scale: 0.5, opacity: 0 },
        {
          scale: 1, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'elastic.out(1, 0.5)',
          scrollTrigger: { trigger: '.services-grid', start: 'top 75%', toggleActions: 'play none none reverse' }
        }
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      id="services" 
      ref={sectionRef}
      className="py-20 md:py-28 relative overflow-hidden bg-[#f8f9fa]"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#e8f5f0]/40 via-transparent to-[#f4e4a6]/20" />

      <div className="absolute top-0 right-0 w-72 h-72 md:w-96 md:h-96 opacity-[0.03]">
        <svg viewBox="0 0 200 200" className="w-full h-full animate-rotate-slow">
          <path d="M100 10 L120 80 L190 100 L120 120 L100 190 L80 120 L10 100 L80 80 Z" fill="#006d42" />
        </svg>
      </div>

      <div className="container-shura relative z-10">
        {/* Header */}
        <div className="services-header text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-10 h-0.5 bg-[#c9a227]" />
            <span className="text-xs md:text-sm font-medium text-[#006d42] uppercase tracking-wider">
              Our Services
            </span>
            <div className="w-10 h-0.5 bg-[#c9a227]" />
          </div>
          <h2 className="font-playfair text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a1a1a] mb-3">
            Comprehensive <span className="text-[#006d42]">Islamic Services</span> For Our Community
          </h2>
          <p className="text-sm md:text-base text-[#4a4a4a]">
            We offer a range of services designed to support, educate, and empower our community members.
          </p>
        </div>

        {/* Grid */}
        <div className="services-grid grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="service-card group relative bg-white rounded-xl md:rounded-2xl p-6 md:p-8 shadow-md border border-[#e8f5f0] transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div 
                className="service-icon-wrap w-12 h-12 md:w-14 md:h-14 rounded-lg flex items-center justify-center mb-4 md:mb-5 transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: `${service.color}12` }}
              >
                <service.icon 
                  className="w-6 h-6 md:w-7 md:h-7"
                  style={{ color: service.color }}
                />
              </div>

              <h3 className="font-playfair text-lg md:text-xl font-bold text-[#1a1a1a] mb-2 group-hover:text-[#006d42] transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-xs md:text-sm text-[#4a4a4a] leading-relaxed mb-4">
                {service.description}
              </p>

              <button 
                onClick={() => scrollToSection('#contact')}
                className="flex items-center gap-1.5 text-xs md:text-sm font-medium text-[#006d42] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
              >
                Learn More
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <div className="absolute inset-0 rounded-xl md:rounded-2xl border-2 border-transparent group-hover:border-[#c9a227]/40 transition-colors duration-300 pointer-events-none" />
            </div>
          ))}
        </div>

        <div className="text-center mt-10 md:mt-14">
          <button 
            onClick={() => scrollToSection('#contact')}
            className="btn-primary inline-flex items-center gap-2 group text-sm"
          >
            View All Services
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-2" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;
