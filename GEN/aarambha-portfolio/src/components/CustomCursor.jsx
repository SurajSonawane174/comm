import React, { useEffect, useRef } from 'react';
// import './CustomCursor.css';

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const auraRef = useRef(null);

  useEffect(() => {
    // 1. Only run logic if the device has a fine pointer (not a touch screen)
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const cursor = cursorRef.current;
    const aura = auraRef.current;

    // 2. Track mouse movement
    const moveCursor = (e) => {
      // Using left/top exactly as your original code did
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
      aura.style.left = `${e.clientX - 30}px`;
      aura.style.top = `${e.clientY - 30}px`;
    };

    // 3. Handle hover states via Event Delegation
    const handleMouseOver = (e) => {
      // This matches your original selector list
      const interactables = 'a, button, .magnetic, .nav-link, .play-btn, .expand-trigger, .select-trigger, .filter-pill, .pub-filter-btn, .disc-item, .faq-question, .logo, .menu-toggle';
      
      if (e.target.closest(interactables)) {
        aura.classList.add('aura-active');
      }
    };

    const handleMouseOut = (e) => {
      const interactables = 'a, button, .magnetic, .nav-link, .play-btn, .expand-trigger, .select-trigger, .filter-pill, .pub-filter-btn, .disc-item, .faq-question, .logo, .menu-toggle';
      
      if (e.target.closest(interactables)) {
        aura.classList.remove('aura-active');
      }
    };

    // Attach listeners
    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mouseout', handleMouseOut);

    // Cleanup listeners on unmount
    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  return (
    <>
      <div id="cursor" ref={cursorRef}></div>
      <div id="cursor-aura" ref={auraRef}></div>
    </>
  );
};

export default CustomCursor;