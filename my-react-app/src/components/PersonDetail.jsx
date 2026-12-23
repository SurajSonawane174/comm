import React from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, ArrowLeft, Download } from "lucide-react";

export default function PersonDetail() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const person = state?.person;

  if (!person) {
    return (
      <div className="w-screen h-screen bg-neutral-900 text-white flex flex-col items-center justify-center font-['Syncopate']">
        <p className="mb-4">No person data found.</p>
        <button 
          onClick={() => navigate("/people")}
          className="px-6 py-2 border border-white rounded-full hover:bg-white hover:text-black transition-colors"
        >
          Back to People
        </button>
      </div>
    );
  }

  return (
    <div className="w-[100vw] min-h-screen bg-neutral-900 text-white flex flex-col items-center px-6 py-8 relative">
      
      {/* Top Nav Controls */}
      <div className="w-full max-w-[1500px] flex justify-between items-center px-4 mb-8">
        <button 
          onClick={() => navigate(-1)} 
          className="p-3 bg-black/60 border border-white/20 rounded-full hover:border-white transition-all duration-300 flex items-center gap-2 group cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5 text-white transition-transform duration-300 group-hover:-translate-x-1" />
          <span className="font-['Syncopate'] text-[0.65rem] tracking-[2px] uppercase hidden sm:inline text-white/80">Back</span>
        </button>

        <Link 
          to="/" 
          className="p-3 bg-black/60 border border-white/20 rounded-full hover:border-white transition-all duration-300 flex items-center gap-2 group cursor-pointer"
        >
          <Home className="w-5 h-5 text-white transition-transform duration-300 group-hover:scale-110" />
          <span className="font-['Syncopate'] text-[0.65rem] tracking-[2px] uppercase hidden sm:inline text-white/80">Home</span>
        </Link>
      </div>

      {/* Header Info */}
      <div className="text-center mb-12">
        <span className="text-white/60 tracking-[6px] text-[0.75rem] font-['Syncopate'] uppercase">
          {person.role}
        </span>
        <h1 className="font-['Syncopate'] text-[clamp(2rem,4vw,3.5rem)] text-white mt-3 tracking-[3px]">
          {person.name}
        </h1>
      </div>

      {/* Grid of Images for this specific person */}
      <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6 w-full max-w-[1500px] mb-20">
        {person.images.map((imgSrc, idx) => (
          <motion.div
            key={idx}
            whileHover={{ scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className="relative overflow-hidden rounded-sm border border-white/10 aspect-[4/5] group"
          >
            <img
              src={imgSrc}
              alt={`${person.name} ${idx}`}
              className="w-full h-full object-cover grayscale-[15%] group-hover:grayscale-0 transition-all duration-700 ease-out group-hover:scale-105"
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}