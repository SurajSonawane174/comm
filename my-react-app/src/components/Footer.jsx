import React from 'react';

const Footer = () => {
  return (
    <footer className="pt-[150px] pb-[50px] px-[5%] text-center border-t border-white/10 bg-[#0a0a0a] reveal">
      
      {/* Massive Call to Action */}
      <h1 className="font-['Syncopate'] text-[clamp(2.5rem,8vw,7rem)] leading-none mb-[50px] text-white [-webkit-text-stroke:1px_rgba(255,255,255,0.2)]">
        LET'S CREATE<br />
        SOMETHING<br />
        TIMELESS.
      </h1>
      
      {/* Footer Bottom Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-center mt-[100px] pt-10 border-t border-white/5 text-[0.8rem] opacity-50 font-['Syncopate'] tracking-[2px] flex-wrap gap-5 text-center sm:text-left">
        <span>&copy; 2026 Aarambha Moments.</span>
        <span>All Rights Reserved.</span>
      </div>
      
    </footer>
  );
};

export default Footer;