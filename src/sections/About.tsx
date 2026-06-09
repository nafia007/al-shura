import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Calendar, Users, Heart } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  const stats = [
    { icon: Calendar, value: 56, suffix: '+', label: 'Years of Service' },
    { icon: Users, value: 50, suffix: '+', label: 'Community Programs' },
    { icon: Heart, value: 10000, suffix: '+', label: 'Lives Impacted' },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.about-label',
        { x: -20, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 0.6, ease: 'expo.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', toggleActions: 'play none none reverse' }
        }
      );

      gsap.fromTo('.about-headline span',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: 'expo.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', toggleActions: 'play none none reverse' }
        }
      );

      gsap.fromTo('.about-body',
        { y: 20, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.6, ease: 'power2.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none reverse' }
        }
      );

      gsap.fromTo('.about-cta',
        { scale: 0.9, opacity: 0 },
        {
          scale: 1, opacity: 1, duration: 0.5, ease: 'elastic.out(1, 0.5)',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 65%', toggleActions: 'play none none reverse' }
        }
      );

      gsap.fromTo('.about-image-wrap',
        { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
        {
          clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 1, ease: 'power4.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none reverse' }
        }
      );

      gsap.fromTo('.stats-card',
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, ease: 'expo.out',
          scrollTrigger: { trigger: statsRef.current, start: 'top 90%', toggleActions: 'play none none reverse' }
        }
      );

      const counters = document.querySelectorAll('.stat-value');
      counters.forEach((counter) => {
        const target = parseInt(counter.getAttribute('data-value') || '0');
        gsap.fromTo(counter,
          { innerText: 0 },
          {
            innerText: target, duration: 2, ease: 'expo.out', snap: { innerText: 1 },
            scrollTrigger: { trigger: statsRef.current, start: 'top 85%', toggleActions: 'play none none reverse' }
          }
        );
      });

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
        onUpdate: (self) => {
          gsap.set('.about-img', { y: 30 - 60 * self.progress });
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
      id="about" 
      ref={sectionRef}
      className="py-20 md:py-28 relative overflow-hidden bg-white"
    >
      <div className="absolute inset-0 geometric-pattern opacity-40" />

      <div className="container-shura relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left - Content */}
          <div className="order-2 lg:order-1">
            <div className="about-label flex items-center gap-3 mb-5">
              <div className="w-10 h-0.5 bg-[#c9a227]" />
              <span className="text-xs md:text-sm font-medium text-[#006d42] uppercase tracking-wider">
                About AL Shura
              </span>
            </div>

            <h2 className="about-headline font-playfair text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a1a1a] leading-tight mb-5">
              <span className="inline-block">Serving Our</span>{' '}
              <span className="inline-block">Community With</span>{' '}
              <span className="inline-block text-[#006d42]">Wisdom</span>{' '}
              <span className="inline-block text-[#c9a227]">& Compassion</span>
            </h2>

            <div className="about-body space-y-3 text-[#4a4a4a] leading-relaxed mb-6 text-sm md:text-base">
              <p>
                For over five decades, <strong className="text-[#006d42]">AL Shura (Majlisush Shura Al-Islami)</strong> has been a beacon of Islamic guidance 
                in South Africa. Founded in 1968, we are a Faith-Based Non-Profit Organization (NPO 101-011).
              </p>
              <p>
                We operate within the framework of Shari'ah in accordance with the Holy Quran, Sunnah, 
                Ijmaa' and Qiyaas, with due reference to the Four Sunni Schools of Islamic Jurisprudence.
              </p>
              <p>
                Our mission is to assist, establish and maintain Islamic institutions, re-establish Islamic 
                values among Muslims, and work collaboratively to empower our community.
              </p>
            </div>

            <button 
              onClick={() => scrollToSection('#services')}
              className="about-cta btn-primary flex items-center gap-2 group text-sm"
            >
              Discover Our Story
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-2" />
            </button>
          </div>

          {/* Right - Image */}
          <div className="order-1 lg:order-2 relative">
            <div className="about-image-wrap relative rounded-2xl overflow-hidden shadow-xl">
              <div className="about-img">
                <img 
                  src="/community-1.jpg" 
                  alt="AL Shura community gathering"
                  className="w-full h-64 md:h-80 lg:h-96 object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#006d42]/20 to-transparent" />
            </div>

            {/* Gold corner accents */}
            <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-[#c9a227]" />
            <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-[#c9a227]" />

            {/* Stats Card */}
            <div 
              ref={statsRef}
              className="absolute -bottom-6 -left-4 lg:-left-8 bg-white rounded-xl shadow-lg p-4 border border-[#e8f5f0]"
            >
              <div className="flex gap-4 md:gap-6">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <stat.icon className="w-5 h-5 text-[#006d42] mx-auto mb-1" />
                    <div className="font-playfair text-xl font-bold text-[#1a1a1a]">
                      <span className="stat-value" data-value={stat.value}>0</span>
                      <span className="text-[#c9a227] text-sm">{stat.suffix}</span>
                    </div>
                    <div className="text-[10px] md:text-xs text-[#4a4a4a]">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
