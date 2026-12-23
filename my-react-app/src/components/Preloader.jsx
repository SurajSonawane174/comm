import React, { useState, useEffect } from 'react';

const Preloader = () => {
  // State to control visibility and animations
  const [barWidth, setBarWidth] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const [isRemoved, setIsRemoved] = useState(false);

  useEffect(() => {
    // 1. Instantly start the loading bar (after 100ms)
    const barTimer = setTimeout(() => {
      setBarWidth(100);
    }, 100);

    // 2. Trigger the fade-out CSS class (after 1800ms)
    const fadeTimer = setTimeout(() => {
      setIsFading(true);
    }, 1800);

    // 3. Completely remove the component from the DOM (after 2600ms)
    const removeTimer = setTimeout(() => {
      setIsRemoved(true);
    }, 2600);

    // Cleanup timers
    return () => {
      clearTimeout(barTimer);
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  // If the timer is done, render nothing (removes it from the page)
  if (isRemoved) return null;

  return (
    <>
      {/* Inject custom keyframe for the glowing text effect */}
      <style>
        {`
          @keyframes pulseText {
            0% { opacity: 0.3; }
            100% { opacity: 1; text-shadow: 0 0 20px rgba(255,255,255,0.2); }
          }
        `}
      </style>
      
      <div 
        id="preloader" 
        className={`fixed inset-0 bg-[#030303] z-[99999] flex flex-col items-center justify-center transition-opacity duration-[800ms] ease-in-out ${
          isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <div 
          className="font-['Syncopate'] text-[clamp(1.5rem,5vw,2rem)] tracking-[15px] text-white mb-[30px] text-center ml-[15px]"
          style={{ animation: 'pulseText 1.5s infinite alternate' }}
        >
          AARAMBHA
        </div>
        
        <div className="w-[200px] h-[1px] bg-white/10 relative overflow-hidden">
          <div 
            className="absolute left-0 top-0 h-full bg-[#d4af37] transition-[width] duration-[1500ms] ease-[cubic-bezier(0.25,1,0.5,1)]"
            style={{ width: `${barWidth}%` }}
          ></div>
        </div>
      </div>
    </>
  );
};

export default Preloader;