import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const starRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.5 });

      tl.fromTo('.hero-bg',
        { opacity: 0, scale: 1.1 },
        { opacity: 1, scale: 1, duration: 1.5, ease: 'power2.out' }
      );

      tl.fromTo('.arabic-accent',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out' },
        '-=1'
      );

      tl.fromTo('.headline-line',
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power4.out' },
        '-=0.5'
      );

      tl.fromTo('.subheadline',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'expo.out' },
        '-=0.4'
      );

      tl.fromTo('.hero-cta',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'expo.out' },
        '-=0.3'
      );

      tl.fromTo(starRef.current,
        { rotation: -180, scale: 0.5, opacity: 0 },
        { rotation: 0, scale: 1, opacity: 1, duration: 1.5, ease: 'expo.out' },
        '-=1'
      );

      ScrollTrigger.create({
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
        onUpdate: (self) => {
          const progress = self.progress;
          gsap.set('.headline-container', { y: -60 * progress });
          gsap.set('.subheadline', { y: -40 * progress });
          gsap.set(starRef.current, { rotation: 45 * progress, scale: 1 + 0.2 * progress });
          gsap.set('.hero-bg', { y: -80 * progress });
          gsap.set('.hero-content', { opacity: 1 - progress * 2 });
        }
      });

      gsap.to(starRef.current, {
        rotation: '+=360',
        duration: 60,
        repeat: -1,
        ease: 'none'
      });

      gsap.to('.inner-star', {
        rotation: '-=360',
        duration: 30,
        repeat: -1,
        ease: 'none'
      });

    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="hero-bg absolute inset-0 z-0">
        <img 
          src="/hero-bg.jpg" 
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#006d42]/92 via-[#004d2e]/88 to-[#006d42]/92" />
      </div>

      {/* Pattern Overlay */}
      <div className="absolute inset-0 z-[1] opacity-10">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="heroGrid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#c9a227" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#heroGrid)" />
        </svg>
      </div>

      {/* Gold Particles */}
      <div className="absolute inset-0 z-[2] pointer-events-none overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full bg-[#c9a227]/40"
            style={{
              left: `${5 + Math.random() * 90}%`,
              top: `${5 + Math.random() * 90}%`,
              animation: `float ${12 + Math.random() * 8}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="hero-content relative z-10 container-shura pt-28 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Text */}
          <div className="text-center lg:text-left">
            <div className="relative inline-block text-left">
              <div className="absolute -inset-4 bg-white/10 backdrop-blur-2xl rounded-3xl border border-white/20 shadow-2xl" />
              <div className="relative p-6 md:p-8">
                {/* Arabic */}
                <div className="arabic-accent mb-4">
                  <span className="font-arabic text-2xl md:text-3xl text-[#c9a227] drop-shadow-lg">الشورى</span>
                </div>

                {/* Headline - Fixed sizing to prevent overflow */}
                <div className="headline-container mb-6">
                  <h1 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-[1.15] drop-shadow-lg">
                    <span className="headline-line block">Guiding Communities</span>
                    <span className="headline-line block mt-1">
                      Through <span className="text-[#c9a227]">Islamic</span>
                    </span>
                    <span className="headline-line block text-[#c9a227] mt-1">Principles</span>
                  </h1>
                </div>

                {/* Subheadline */}
                <p className="subheadline text-base md:text-lg text-white/90 max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed font-medium drop-shadow-md">
                  Founded in 1968, AL Shura offers spiritual counseling, Quranic education, halal certification, and Islamic arbitration — serving as a trusted pillar of the South African Muslim community for over five decades.
                </p>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <button 
                    onClick={() => scrollToSection('#services')}
                    className="hero-cta btn-gold gold-shimmer flex items-center justify-center gap-2 group text-sm md:text-base"
                  >
                    Explore Our Services
                    <ArrowRight className="w-4 h-4 md:w-5 md:h-5 transition-transform duration-300 group-hover:translate-x-2" />
                  </button>
                  <button 
                    onClick={() => scrollToSection('#about')}
                    className="hero-cta px-5 py-3 md:px-6 md:py-3 border-2 border-white/40 bg-white/10 backdrop-blur-sm text-white rounded-lg font-medium text-sm md:text-base transition-all duration-300 hover:bg-white/20 hover:border-white/60"
                  >
                    Learn About Us
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Star */}
          <div className="hidden lg:flex items-center justify-center">
            <svg
              ref={starRef}
              viewBox="0 0 400 400"
              className="w-72 h-72 xl:w-96 xl:h-96"
            >
              <g className="outer-star">
                {[...Array(8)].map((_, i) => (
                  <path
                    key={i}
                    d="M200 20 L220 120 L200 200 L180 120 Z"
                    fill="none"
                    stroke="#c9a227"
                    strokeWidth="2"
                    opacity="0.5"
                    transform={`rotate(${i * 45} 200 200)`}
                  />
                ))}
              </g>
              <g className="middle-star">
                {[...Array(8)].map((_, i) => (
                  <path
                    key={i}
                    d="M200 60 L215 140 L200 200 L185 140 Z"
                    fill="none"
                    stroke="#c9a227"
                    strokeWidth="2.5"
                    opacity="0.7"
                    transform={`rotate(${i * 45 + 22.5} 200 200)`}
                  />
                ))}
              </g>
              <g className="inner-star">
                {[...Array(8)].map((_, i) => (
                  <path
                    key={i}
                    d="M200 100 L210 160 L200 200 L190 160 Z"
                    fill="#c9a227"
                    opacity="0.25"
                    transform={`rotate(${i * 45} 200 200)`}
                  />
                ))}
              </g>
              <circle cx="200" cy="200" r="25" fill="#c9a227" />
              <circle cx="200" cy="200" r="16" fill="#006d42" />
              <circle cx="200" cy="200" r="8" fill="#c9a227" />
            </svg>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <button 
          onClick={() => scrollToSection('#about')}
          className="text-white/50 hover:text-white transition-colors duration-300"
        >
          <ChevronDown className="w-6 h-6" />
        </button>
      </div>
    </section>
  );
};

export default Hero;
