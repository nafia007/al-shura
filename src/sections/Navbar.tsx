import { useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ChevronRight } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Home', href: '/', type: 'page' as const },
    { name: 'About', href: '#about', type: 'section' as const },
    { name: 'Services', href: '#services', type: 'section' as const },
    { name: 'Resources', href: '#resources', type: 'section' as const },
    { name: 'Halal', href: '/halal', type: 'page' as const },
    { name: 'Contact', href: '#contact', type: 'section' as const },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.2 });
    
    tl.fromTo('.navbar', 
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'expo.out' }
    )
    .fromTo('.nav-logo',
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.6, ease: 'elastic.out(1, 0.5)' },
      '-=0.4'
    )
    .fromTo('.nav-link',
      { y: -20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.4, stagger: 0.1, ease: 'expo.out' },
      '-=0.3'
    )
    .fromTo('.nav-cta',
      { x: 30, scale: 0.9, opacity: 0 },
      { x: 0, scale: 1, opacity: 1, duration: 0.5, ease: 'expo.out' },
      '-=0.2'
    );
  }, [location.pathname]);

  const scrollToSection = (href: string) => {
    setTimeout(() => {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
    setIsMobileMenuOpen(false);
  };

  const handleNavClick = (e: React.MouseEvent, link: { href: string; type: string }) => {
    if (link.type === 'section') {
      e.preventDefault();
      if (location.pathname !== '/') {
        navigate('/' + link.href);
      } else {
        scrollToSection(link.href);
      }
    }
  };

  return (
    <nav className={`navbar fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled 
        ? 'bg-white/90 backdrop-blur-xl shadow-lg py-3' 
        : 'bg-white/10 backdrop-blur-md border-b border-white/10 py-5'
    }`}>
      <div className="container-shura">
        <div className="flex items-center justify-between">
          <Link 
            to="/" 
            className="nav-logo flex items-center gap-3 group"
          >
            <div className="relative w-14 h-14 flex items-center justify-center overflow-hidden rounded-full bg-white/10">
              <img 
                src="/logo.jpg" 
                alt="AL Shura Logo" 
                className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <div className="flex flex-col">
              <span className={`font-playfair text-xl font-bold transition-colors duration-300 ${
                isScrolled ? 'text-[#1a1a1a]' : 'text-white'
              }`}>
                AL Shura
              </span>
              <span className="font-arabic text-xs text-[#c9a227]">الشورى</span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={(e) => handleNavClick(e, link)}
                className={`nav-link relative text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 drop-shadow-sm ${
                  isScrolled ? 'text-[#1a1a1a] hover:text-[#006d42]' : 'text-white hover:text-white'
                }`}
              >
                {link.name}
                <span className="absolute -bottom-1 left-1/2 w-0 h-0.5 bg-[#c9a227] transition-all duration-300 group-hover:w-full -translate-x-1/2" />
              </Link>
            ))}
          </div>

          <div className="hidden lg:block">
            <button 
              onClick={() => scrollToSection('#contact')}
              className="nav-cta btn-gold gold-shimmer flex items-center gap-2 text-sm"
            >
              Get Involved
              <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors duration-300 ${
              isScrolled ? 'text-[#1a1a1a]' : 'text-white'
            }`}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        <div className={`lg:hidden overflow-hidden transition-all duration-500 ${
          isMobileMenuOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'
        }`}>
          <div className="bg-white/70 backdrop-blur-2xl rounded-2xl shadow-2xl p-6 space-y-4 border border-white/50">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={(e) => handleNavClick(e, link)}
                className="block text-[#1a1a1a] hover:text-[#006d42] font-semibold py-2 transition-colors duration-300"
              >
                {link.name}
              </Link>
            ))}
            <button 
              onClick={() => scrollToSection('#contact')}
              className="w-full btn-gold flex items-center justify-center gap-2 mt-4"
            >
              Get Involved
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
