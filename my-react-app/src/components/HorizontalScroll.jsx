import React, { useEffect, useRef } from 'react';

const HorizontalScroll = () => {
  const wrapperRef = useRef(null);
  const trackRef = useRef(null);

  const cards = [
    {
      id: 1,
      title: 'WEDDING',
      img: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800'
    },
    {
      id: 2,
      title: 'TRADITIONAL',
      img: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800'
    },
    {
      id: 3,
      title: 'ENGAGEMENT',
      img: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800'
    },
    {
      id: 4,
      title: 'PRE-WEDDING',
      img: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=800'
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (!wrapperRef.current || !trackRef.current) return;
      
      // If we are on mobile (< 768px), disable the horizontal math
      if (window.innerWidth < 768) {
        trackRef.current.style.transform = `none`;
        return;
      }

      // Desktop horizontal math
      const rect = wrapperRef.current.getBoundingClientRect();
      const scrollProgress = -rect.top / (rect.height - window.innerHeight);

      if (scrollProgress >= 0 && scrollProgress <= 1) {
        const maxScroll = trackRef.current.scrollWidth - window.innerWidth + 100;
        trackRef.current.style.transform = `translateX(-${scrollProgress * maxScroll}px)`;
      }
    };

    // Listen to both scroll and resize events
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll);
    
    // Initial check on mount
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <section 
      ref={wrapperRef} 
      // Mobile: normal height. Desktop (md): 300vh for scroll space
      className="relative h-auto md:h-[300vh] bg-black" 
      id="scroll-wrapper"
    >
      {/* Mobile: standard block. Desktop (md): sticky pinning */}
      <div className="md:sticky md:top-0 md:h-screen flex items-center overflow-hidden py-20 md:py-0">
        
        <div 
          ref={trackRef} 
          // Mobile: flex-column (stacked). Desktop (md): flex-row (horizontal)
          className="flex flex-col md:flex-row gap-10 md:gap-[50px] px-[5vw] md:px-[10vw] will-change-transform w-full md:w-auto" 
          id="scroll-track"
        >
          {cards.map((card) => (
            <div 
              key={card.id} 
              // Mobile: full width. Desktop (md): 600px wide
              className="w-full md:w-[600px] h-[60vh] md:h-[80vh] max-h-[800px] shrink-0 relative overflow-hidden group"
            >
              <img 
                src={card.img} 
                loading="lazy" 
                alt={card.title}
                // Mobile: fully visible. Desktop (md): desaturated until hover
                className="w-full h-full object-cover opacity-80 md:opacity-50 md:saturate-0 transition-all duration-[800ms] ease-out group-hover:opacity-100 group-hover:saturate-100 group-hover:scale-105"
              />
              <h3 className="absolute bottom-10 left-10 font-['Syncopate'] text-2xl mix-blend-difference text-white pointer-events-none">
                {card.title}
              </h3>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default HorizontalScroll;