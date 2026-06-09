import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Calendar, BookOpen, Newspaper, Video, FileText } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Resources = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'article', label: 'Articles' },
    { id: 'guide', label: 'Guides' },
    { id: 'news', label: 'News' },
    { id: 'event', label: 'Events' },
  ];

  const resources = [
    {
      id: 1,
      title: 'Understanding Shura in Modern Governance',
      type: 'article',
      date: 'Feb 15, 2024',
      image: '/community-2.jpg',
      excerpt: 'Exploring the principles of Islamic consultation and their relevance in contemporary community leadership.',
      icon: FileText
    },
    {
      id: 2,
      title: 'The Five Pillars: A Complete Guide',
      type: 'guide',
      date: 'Feb 10, 2024',
      image: '/community-1.jpg',
      excerpt: 'A comprehensive guide to understanding and practicing the five pillars of Islam in daily life.',
      icon: BookOpen
    },
    {
      id: 3,
      title: 'Community Iftar Dinner Recap',
      type: 'event',
      date: 'Feb 5, 2024',
      image: '/shura-centre.jpg',
      excerpt: 'Highlights from our annual community iftar gathering that brought together over 500 community members.',
      icon: Calendar
    },
    {
      id: 4,
      title: 'Islamic Finance Principles Explained',
      type: 'article',
      date: 'Jan 28, 2024',
      image: '/building.jpg',
      excerpt: 'An introduction to the fundamental principles of Islamic finance and ethical investment.',
      icon: FileText
    },
    {
      id: 5,
      title: 'Youth Program Launch Announcement',
      type: 'news',
      date: 'Jan 20, 2024',
      image: '/community-1.jpg',
      excerpt: 'Introducing our new comprehensive youth development program focused on leadership.',
      icon: Newspaper
    },
    {
      id: 6,
      title: 'Quranic Studies Workshop Series',
      type: 'guide',
      date: 'Jan 15, 2024',
      image: '/community-2.jpg',
      excerpt: 'Join our 12-week workshop series exploring the meanings and teachings of the Holy Quran.',
      icon: Video
    }
  ];

  const filteredResources = activeFilter === 'all' 
    ? resources 
    : resources.filter(r => r.type === activeFilter);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.resources-header',
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.6, ease: 'expo.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', toggleActions: 'play none none reverse' }
        }
      );

      gsap.fromTo('.filter-tab',
        { scale: 0.9, opacity: 0 },
        {
          scale: 1, opacity: 1, duration: 0.4, stagger: 0.06, ease: 'elastic.out(1, 0.5)',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', toggleActions: 'play none none reverse' }
        }
      );

      gsap.fromTo('.resource-card',
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'expo.out',
          scrollTrigger: { trigger: '.resources-grid', start: 'top 85%', toggleActions: 'play none none reverse' }
        }
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    gsap.fromTo('.resource-card',
      { scale: 0.95, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.4, stagger: 0.06, ease: 'expo.out' }
    );
  }, [activeFilter]);

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      article: 'bg-[#006d42]',
      guide: 'bg-[#c9a227]',
      news: 'bg-[#008f56]',
      event: 'bg-[#004d2e]'
    };
    return colors[type] || 'bg-[#006d42]';
  };

  return (
    <section 
      id="resources" 
      ref={sectionRef}
      className="py-20 md:py-28 relative overflow-hidden bg-white"
    >
      <div className="absolute inset-0 geometric-pattern opacity-25" />

      <div className="container-shura relative z-10">
        {/* Header */}
        <div className="resources-header text-center max-w-2xl mx-auto mb-10">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-10 h-0.5 bg-[#c9a227]" />
            <span className="text-xs md:text-sm font-medium text-[#006d42] uppercase tracking-wider">Resources</span>
            <div className="w-10 h-0.5 bg-[#c9a227]" />
          </div>
          <h2 className="font-playfair text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a1a1a] mb-3">
            Knowledge <span className="text-[#006d42]">&</span> <span className="text-[#c9a227]">Insights</span>
          </h2>
          <p className="text-sm md:text-base text-[#4a4a4a]">
            Explore our collection of articles, guides, and educational materials.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-10">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`filter-tab px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-all duration-300 ${
                activeFilter === filter.id
                  ? 'bg-[#006d42] text-white shadow-md'
                  : 'bg-[#f8f9fa] text-[#4a4a4a] hover:bg-[#e8f5f0] hover:text-[#006d42]'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="resources-grid grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredResources.map((resource) => (
            <article
              key={resource.id}
              className="resource-card group relative bg-white rounded-xl overflow-hidden shadow-md border border-[#e8f5f0] transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Image */}
              <div className="relative h-44 md:h-48 overflow-hidden">
                <img 
                  src={resource.image}
                  alt={resource.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] md:text-xs font-medium text-white uppercase tracking-wider ${getTypeColor(resource.type)}`}>
                  {resource.type}
                </div>
              </div>

              {/* Content */}
              <div className="p-4 md:p-5">
                <div className="flex items-center gap-1.5 text-[10px] md:text-xs text-[#4a4a4a]/60 mb-2">
                  <Calendar className="w-3 h-3" />
                  {resource.date}
                </div>
                <h3 className="font-playfair text-sm md:text-base font-bold text-[#1a1a1a] mb-2 group-hover:text-[#006d42] transition-colors duration-300 line-clamp-2">
                  {resource.title}
                </h3>
                <p className="text-xs md:text-sm text-[#4a4a4a] leading-relaxed line-clamp-2 mb-3">
                  {resource.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-[#006d42]">
                    <resource.icon className="w-3.5 h-3.5" />
                    <span className="text-[10px] md:text-xs font-medium uppercase">{resource.type}</span>
                  </div>
                  <span className="flex items-center gap-1 text-[10px] md:text-xs font-medium text-[#006d42] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Read <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-10">
          <button className="btn-primary inline-flex items-center gap-2 group text-sm">
            Browse All Resources
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-2" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Resources;
