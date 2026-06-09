import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2, ClipboardCheck, FileText, ShieldCheck, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const HalalPage = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  const criteria = [
    {
      icon: ClipboardCheck,
      title: 'Source of Ingredients',
      description: 'All ingredients must be sourced from halal-approved suppliers and verified through our inspection process.'
    },
    {
      icon: ShieldCheck,
      title: 'Processing Standards',
      description: 'Production facilities must maintain separate halal production lines and prevent cross-contamination with haram substances.'
    },
    {
      icon: FileText,
      title: 'Documentation',
      description: 'Complete supply chain documentation must be provided for all ingredients and production batches.'
    },
    {
      icon: CheckCircle2,
      title: 'Continuous Monitoring',
      description: 'Regular audits and inspections are conducted to ensure ongoing compliance with halal standards.'
    }
  ];

  const process = [
    { step: '01', title: 'Application', description: 'Submit your application with required documentation' },
    { step: '02', title: 'Inspection', description: 'On-site inspection of facilities and processes' },
    { step: '03', title: 'Verification', description: 'Review of all ingredients and supply chain' },
    { step: '04', title: 'Certification', description: 'Issuance of halal certificate upon approval' }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.halal-hero',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'expo.out' }
      );

      gsap.fromTo('.criteria-card',
        () => ({ y: 30, opacity: 0 }),
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'expo.out',
          scrollTrigger: { trigger: '.criteria-grid', start: 'top 80%', toggleActions: 'play none none reverse' } }
      );

      gsap.fromTo('.process-step',
        () => ({ x: -20, opacity: 0 }),
        { x: 0, opacity: 1, duration: 0.5, stagger: 0.15, ease: 'expo.out',
          scrollTrigger: { trigger: '.process-grid', start: 'top 80%', toggleActions: 'play none none reverse' } }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="halal" 
      ref={sectionRef}
      className="py-20 md:py-28 relative overflow-hidden bg-gradient-to-br from-[#f8f9fa] to-[#e8f5f0]"
    >
      <div className="absolute inset-0 geometric-pattern opacity-20" />

      <div className="container-shura relative z-10">
        <div className="halal-hero text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-0.5 bg-[#c9a227]" />
            <span className="text-xs md:text-sm font-bold text-[#006d42] uppercase tracking-wider drop-shadow-sm">
              Certification
            </span>
            <div className="w-10 h-0.5 bg-[#c9a227]" />
          </div>
          <h2 className="font-playfair text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a1a1a] leading-tight mb-4 drop-shadow-sm">
            HALAAL Certification <span className="text-[#006d42]">Criteria</span>
          </h2>
          <p className="text-sm md:text-base text-[#1a1a1a] leading-relaxed font-medium drop-shadow-sm">
            Our Western Cape Halaal Certifying Body ensures that all certified products meet the highest standards of Islamic dietary requirements.
          </p>
        </div>

        <div className="criteria-grid grid sm:grid-cols-2 gap-6 md:gap-8 mb-20 md:mb-24">
          {criteria.map((item, index) => (
            <div
              key={index}
              className="criteria-card group relative bg-white/60 backdrop-blur-xl rounded-xl md:rounded-2xl p-6 md:p-8 shadow-lg border border-white/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div 
                className="w-12 h-12 md:w-14 md:h-14 rounded-lg flex items-center justify-center mb-4 md:mb-5 transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: '#006d4212' }}
              >
                <item.icon 
                  className="w-6 h-6 md:w-7 md:h-7"
                  style={{ color: '#006d42' }}
                />
              </div>

              <h3 className="font-playfair text-lg md:text-xl font-bold text-[#1a1a1a] mb-2 group-hover:text-[#006d42] transition-colors duration-300 drop-shadow-sm">
                {item.title}
              </h3>
              <p className="text-xs md:text-sm text-[#1a1a1a] leading-relaxed font-medium">
                {item.description}
              </p>

              <div className="absolute inset-0 rounded-xl md:rounded-2xl border-2 border-transparent group-hover:border-[#c9a227]/40 transition-colors duration-300 pointer-events-none" />
            </div>
          ))}
        </div>

        <div className="relative bg-white/40 backdrop-blur-2xl rounded-2xl md:rounded-3xl p-8 md:p-12 mb-12 border border-white/60 shadow-xl">
          <h3 className="font-playfair text-xl md:text-2xl font-bold text-[#1a1a1a] mb-8 text-center drop-shadow-sm">
            Certification <span className="text-[#006d42]">Process</span>
          </h3>

          <div className="process-grid grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((step) => (
              <div key={step.step} className="process-step relative">
                <div className="text-5xl font-playfair font-bold text-[#c9a227]/40 mb-2">{step.step}</div>
                <h4 className="font-playfair text-lg font-bold text-[#1a1a1a] mb-1 drop-shadow-sm">{step.title}</h4>
                <p className="text-xs md:text-sm text-[#1a1a1a] leading-relaxed font-medium">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <button className="btn-primary inline-flex items-center gap-2 group text-sm">
            Apply for Certification
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-2" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HalalPage;
