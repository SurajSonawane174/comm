import React from 'react';

const Hero = () => {
  return (
    <section className="h-screen flex flex-col items-center justify-center relative overflow-hidden px-5 group">
      
      {/* Background Image with Hover Effects */}
      <img 
        src="https://images.unsplash.com/photo-1532712938310-34cb3982ef74?w=1920" 
        loading="lazy" 
        className="absolute inset-0 w-full h-full object-cover opacity-30 grayscale transition-all duration-1000 ease-out group-hover:opacity-50 group-hover:grayscale-0 group-hover:scale-[1.02]" 
        alt="Kinetic Photography" 
      />
      
      {/* Hollow text that fills on hover */}
      <div className="font-['Syncopate'] text-[clamp(2.5rem,10vw,10rem)] leading-[0.8] text-center z-10 pointer-events-none reveal">
        <span className="block text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.3)] transition-all duration-[600ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:text-white group-hover:[-webkit-text-stroke:0]">
          AARAMBHA
        </span>
        <span className="block text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.3)] transition-all duration-[600ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:text-white group-hover:[-webkit-text-stroke:0]">
          PHOTOGRAPHY
        </span>
      </div>
      
      {/* Subtitle */}
      <p 
        className="mt-5 tracking-[clamp(5px,2vw,10px)] font-thin opacity-50 text-center z-10 reveal text-white" 
      >
        PHOTOGRAPHY FOR THE FUTURE
      </p>
      
    </section>
  );
};

export default Hero;