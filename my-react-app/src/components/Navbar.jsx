import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from "react-router-dom"; // ✅ Added useLocation
import logo from "../assets/logo.png";
import { useAuth } from "../context/AuthContext";

const SCROLL_THRESHOLD = 80;
const DIRECTION_DEADZONE = 4;

const Navbar = () => {
  // --- STATE ---
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isCompact, setIsCompact] = useState(false); 
  const [isHidden, setIsHidden] = useState(false);   
  const navigate = useNavigate();
  const location = useLocation(); // ✅ Used to check current page
  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  const { user } = useAuth();

  // --- SCROLL BEHAVIOR ---
  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const updateScrollState = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;

      setIsCompact(currentY > SCROLL_THRESHOLD);

      if (currentY <= SCROLL_THRESHOLD) {
        setIsHidden(false);
      } else if (Math.abs(delta) > DIRECTION_DEADZONE) {
        setIsHidden(delta > 0); 
      }

      lastScrollY.current = currentY;
      ticking.current = false;
    };

    const onScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(updateScrollState);
        ticking.current = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (isHidden) setIsMobileNavOpen(false);
  }, [isHidden]);

  // ✅ NEW: Automatically smooth scroll if URL has a hash when page loads (e.g. returning from /wedding to /#testimonials)
  useEffect(() => {
    if (location.pathname === '/' && location.hash) {
      setTimeout(() => {
        const id = location.hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, [location]);

  // --- HANDLERS ---
  const toggleMobileNav = () => {
    setIsMobileNavOpen(!isMobileNavOpen);
  };

  // ✅ NEW: Custom handler to check if link is a section hash or a full page route
  const handleNavClick = (e, path) => {
    e.preventDefault();
    setIsMobileNavOpen(false);

    if (path.startsWith('#')) {
      // It's a section link
      if (location.pathname === '/') {
        // Already on home page, just scroll to it
        const id = path.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        // On another page, navigate to home + hash
        navigate(`/${path}`);
      }
    } else {
      // Normal page link
      navigate(`/${path}`);
      window.scrollTo(0, 0); // Reset scroll to top
    }
  };

  const navLinks = [
    { path: '', label: 'Home' },
    { path: 'wedding', label: 'Weddings' },
    { path: 'films', label: 'Films' },
    { path: '#testimonials', label: 'Testimonials' },
    { path: '#booking', label: 'Contact Us' },
  ];

  return (
    <>
      {/* Mobile Dark Overlay */}
      <div
        onClick={() => setIsMobileNavOpen(false)}
        className={`fixed inset-0 bg-black/80 z-[998] backdrop-blur-[5px] transition-opacity duration-400 md:hidden ${
          isMobileNavOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      ></div>

      {/* Outer wrapper */}
      <nav
        className={`fixed top-0 left-0 w-full z-[1000] flex justify-center transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          isHidden ? '-translate-y-full' : 'translate-y-0'
        } ${!isCompact ? 'bg-gradient-to-b from-black/80 via-black/40 to-transparent pb-10' : ''}`}
      >
        {/* Inner capsule */}
        <div
          className={`color-black flex justify-between items-center w-full transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
            isCompact
              ? 'mt-3 md:mt-4 mx-3 md:mx-0 md:w-auto md:min-w-[650px] max-w-5xl rounded-full bg-[#0a0a0a]/50 backdrop-blur-xl border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.6)] px-5 md:px-8 py-2.5 md:py-3'
              : 'mt-0 mx-0 rounded-none bg-bg-[#0a0a0a]/95 border border-transparent shadow-none p-[20px_25px] md:p-8'
          }`}
        >
          {/* Logo */}
          <div
            className="magnetic cursor-pointer relative z-[1002] flex items-center"
            onClick={(e) => handleNavClick(e, '')} // ✅ Updated to use new handler
          >
            <img
              src={logo}
              alt="Aarambha Logo"
              className={`object-contain transition-all duration-500 hover:scale-105 ${
                isCompact ? 'h-8 md:h-9' : 'h-10 md:h-12'
              }`}
            />
          </div>

          {/* Mobile Hamburger Menu Toggle */}
          <div
            className="magnetic flex md:hidden flex-col gap-[6px] cursor-pointer z-[1002] relative p-[10px]"
            onClick={toggleMobileNav}
          >
            <div className={`w-[30px] h-[2px] transition-all duration-400 ease-[cubic-bezier(0.23,1,0.32,1)] ${isMobileNavOpen ? 'translate-y-[8px] rotate-45 bg-white' : 'bg-[#d4af37]'}`}></div>
            <div className={`w-[30px] h-[2px] transition-all duration-400 ease-[cubic-bezier(0.23,1,0.32,1)] ${isMobileNavOpen ? 'opacity-0 bg-white' : 'bg-[#d4af37]'}`}></div>
            <div className={`w-[30px] h-[2px] transition-all duration-400 ease-[cubic-bezier(0.23,1,0.32,1)] ${isMobileNavOpen ? '-translate-y-[8px] -rotate-45 bg-white' : 'bg-[#d4af37]'}`}></div>
          </div>

          {/* Navigation Links + Profile Icon */}
          <div
            className={`
              fixed md:static top-0 right-0 h-screen md:h-auto w-[280px] md:w-auto bg-[#050505] md:bg-transparent border-l border-white/10 md:border-none flex flex-col md:flex-row justify-center md:justify-end items-start md:items-center p-10 md:p-0 z-[1001] transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]
              ${isMobileNavOpen ? 'translate-x-0 shadow-[-10px_0_50px_rgba(0,0,0,0.8)]' : 'translate-x-full md:translate-x-0'}
            `}
          >
            {navLinks.map((link) => (
              // ✅ Switched to standard <a> tag with onClick to intercept routing
              <a
                key={link.path}
                href={`/${link.path}`}
                onClick={(e) => handleNavClick(e, link.path)}
                className="magnetic font-['Syncopate'] text-[1rem] md:text-[0.7rem] tracking-[3px] uppercase text-white no-underline my-5 md:my-0 md:ml-[30px] opacity-80 transition-all duration-300 p-[10px] cursor-pointer hover:opacity-100 hover:text-[#d4af37] drop-shadow-md"
              >
                {link.label}
              </a>
            ))}

            <Link
              to={user ? "/profile" : "/login"}
              onClick={() => setIsMobileNavOpen(false)}
              className="magnetic my-5 md:my-0 md:ml-[30px] p-[10px] flex items-center justify-center transition-all duration-300 hover:scale-110"
              title={user ? "Go to Profile" : "Log In"}
            >
              {user && user.profilePic ? (
                <img 
                  src={user.profilePic} 
                  alt="Profile" 
                  className="w-8 h-8 md:w-7 md:h-7 rounded-full border border-[#d4af37] object-cover"
                />
              ) : (
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="1.5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  className={`w-8 h-8 md:w-6 md:h-6 transition-colors duration-300 ${user ? 'text-[#d4af37]' : 'text-white hover:text-[#d4af37]'}`}
                >
                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              )}
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;