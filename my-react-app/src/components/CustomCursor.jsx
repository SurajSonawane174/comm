import React, { useEffect, useRef } from 'react';

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const auraRef = useRef(null);

  useEffect(() => {
    // 1. Disable on touch devices (phones/tablets)
    if (!window.matchMedia("(pointer: fine)").matches) return;

    // 2. Track mouse movement
    const moveCursor = (e) => {
      if (cursorRef.current && auraRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
        auraRef.current.style.left = `${e.clientX - 30}px`;
        auraRef.current.style.top = `${e.clientY - 30}px`;
      }
    };

    // 3. Handle hover states dynamically using Event Delegation
    const handleMouseOver = (e) => {
      const interactable = e.target.closest('a, button, .magnetic, .nav-link, .play-btn, .expand-trigger, .select-trigger, .filter-pill, .pub-filter-btn, .disc-item, .faq-question, .logo, .menu-toggle');
      
      if (interactable && auraRef.current) {
        auraRef.current.style.transform = 'scale(1.8)';
        auraRef.current.style.borderColor = '#d4af37';
        auraRef.current.style.backgroundColor = 'rgba(212, 175, 55, 0.05)';
      }
    };

    const handleMouseOut = (e) => {
      const interactable = e.target.closest('a, button, .magnetic, .nav-link, .play-btn, .expand-trigger, .select-trigger, .filter-pill, .pub-filter-btn, .disc-item, .faq-question, .logo, .menu-toggle');
      
      if (interactable && auraRef.current) {
        auraRef.current.style.transform = 'scale(1)';
        auraRef.current.style.borderColor = 'rgba(255,255,255,0.1)';
        auraRef.current.style.backgroundColor = 'transparent';
      }
    };

    // Attach global listeners
    window.addEventListener('mousemove', moveCursor);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  if (typeof window !== 'undefined' && !window.matchMedia("(pointer: fine)").matches) {
    return null;
  }

  return (
    <>
      {/* Tiny Core Dot */}
      <div 
        ref={cursorRef}
        className="fixed pointer-events-none z-[999999] w-2 h-2 bg-[#d4af37] rounded-full -translate-x-1/2 -translate-y-1/2 transition-transform duration-100 ease-out"
      ></div>

      {/* Outer Glow Aura */}
      <div 
        ref={auraRef}
        className="fixed pointer-events-none z-[999998] w-[60px] h-[60px] border border-white/10 rounded-full transition-all duration-300 ease-out"
      ></div>
    </>
  );
};

export default CustomCursor;