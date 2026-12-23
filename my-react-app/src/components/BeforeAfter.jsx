import React, { useState, useRef } from 'react';

const BeforeAfter = () => {
  // Set initial slider position to 50%
  const [sliderPos, setSliderPos] = useState(50);
  const sliderRef = useRef(null);

  const handleMove = (event) => {
    if (!sliderRef.current) return;

    // Get clientX from either mouse or touch event
    const clientX = event.touches ? event.touches[0].clientX : event.clientX;
    
    const rect = sliderRef.current.getBoundingClientRect();
    let x = clientX - rect.left;
    
    // Clamp the value so it doesn't go outside the container
    if (x < 0) x = 0;
    if (x > rect.width) x = rect.width;
    
    // Convert to percentage and update state
    const position = (x / rect.width) * 100;
    setSliderPos(position);
  };

  return (
    <section id="ba-section" className="py-[100px] px-[5%] bg-black reveal">
      
      <div className="text-center mb-[60px] pt-[50px]">
        <span className="text-[#d4af37] tracking-[5px] text-[0.8rem] font-['Syncopate'] uppercase">
          THE PROCESS
        </span>
        <h2 className="font-['Syncopate'] text-[clamp(1.8rem,5vw,3rem)] mt-2.5">
          The Art of the Edit
        </h2>
      </div>

      <div 
        ref={sliderRef}
        // Tailwind handles the mobile vs desktop height automatically (h-[40vh] md:h-[70vh])
        className="relative w-full max-w-[1200px] h-[40vh] md:h-[70vh] max-h-[700px] mx-auto overflow-hidden border border-white/10 touch-pan-y cursor-ew-resize"
        onMouseMove={handleMove}
        onTouchMove={handleMove}
      >
        {/* Before Image (Grayscale / Desaturated) */}
        <div 
          className="absolute inset-0 w-full h-full bg-cover bg-center pointer-events-none"
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=1200&sat=-100&auto=format&fit=crop')" 
          }}
        ></div>
        
        {/* After Image (Colored) - Width is controlled by React State */}
        <div 
          className="absolute inset-y-0 left-0 h-full bg-cover bg-center pointer-events-none border-r-2 border-[#d4af37]"
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=1200&auto=format&fit=crop')",
            width: `${sliderPos}%`
          }}
        ></div>
        
        {/* Interactive Handle */}
        <div 
          className="absolute top-1/2 w-[50px] h-[50px] bg-[#030303] border-2 border-[#d4af37] rounded-full flex justify-center items-center pointer-events-none shadow-[0_0_20px_rgba(0,0,0,0.5)] -translate-x-1/2 -translate-y-1/2 transition-colors duration-300"
          style={{ left: `${sliderPos}%` }}
        >
          {/* Mimics your CSS ::before pseudo-element */}
          <span className="text-[#d4af37] text-2xl tracking-[-2px] leading-none mb-1">
            ‹›
          </span>
        </div>
      </div>

    </section>
  );
};

export default BeforeAfter;