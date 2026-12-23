import React from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import logo from "../assets/logo.png"; // Ensure this path matches your project structure

const GalleryImage = () => {
  const [searchParams] = useSearchParams();
  const src = searchParams.get("src");
  const name = searchParams.get("name");
  const title = searchParams.get("title");
  const navigate = useNavigate();

  if (!src) {
    return (
      <div className="h-screen w-screen bg-[#0a0a0a] flex items-center justify-center text-white font-['Syncopate'] tracking-[2px]">
        No image selected
      </div>
    );
  }

  return (
    <div className="h-screen w-screen relative overflow-hidden bg-[#0a0a0a]">
      {/* Background Image with a subtle cinematic zoom effect */}
      <motion.img 
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: [0.23, 1, 0.32, 1] }}
        className="h-full w-full object-cover filter brightness-[85%]" 
        src={src} 
        alt={title || "Aarambha Gallery Image"} 
      />

      {/* Luxury Cinematic Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/30 backdrop-blur-[3px] flex flex-col items-center justify-center text-center px-5"
      >
        {/* Highlighted Logo */}
        <motion.img 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          src={logo} 
          alt="Aarambha Logo" 
          className="w-16 h-16 md:h-20 object-contain mb-6 drop-shadow-[0_0_20px_rgba(255,255,255,0.4)]" 
        />

        {/* Studio Subtitle */}
        <motion.span 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-white/80 font-['Syncopate'] text-[0.7rem] md:text-[0.8rem] tracking-[6px] uppercase mb-3"
        >
          Aarambha Moments
        </motion.span>

        {/* Couple/Event Name */}
        <motion.h1 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-white font-['Syncopate'] text-[clamp(1.5rem,4vw,3rem)] tracking-[3px] uppercase mb-8 max-w-4xl"
        >
          {name || title}
        </motion.h1>

        {/* Custom Luxury Action Button */}
        <motion.button 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="group relative px-8 py-4 border border-white bg-transparent text-white font-['Syncopate'] text-[0.75rem] tracking-[3px] uppercase transition-all duration-500 hover:bg-white hover:text-black cursor-pointer overflow-hidden flex items-center gap-3"
          onClick={(e) => {
            e.preventDefault();
            navigate("/gallery"); // Navigates back to your collections page
          }}
        >
          <span className="relative z-10 flex items-center gap-3">
            View Full Gallery <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </motion.button>
      </motion.div>
    </div>
  );
};

export default GalleryImage;