import React, { useState } from "react";
import { motion } from "framer-motion";
import logo from "../assets/logo.png";

const GalleryCard = ({ img }) => {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  const openInNewTab = () => {
    const url = new URL(window.location.origin + "/gallery-image");
    url.searchParams.append("src", img.src);
    url.searchParams.append("name", img.name || "");
    url.searchParams.append("title", img.title || "");
    window.open(url.toString(), "_blank");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openInNewTab();
    }
  };

  return (
    <div className="flex flex-col items-center group">
      <motion.div
        layout
        whileHover={{ scale: 0.98 }}
        transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
        className="relative overflow-hidden cursor-pointer w-full aspect-square border border-white/10 outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]/70"
        onClick={openInNewTab}
        onKeyDown={handleKeyDown}
        role="button"
        tabIndex={0}
        aria-label={img.title ? `Open ${img.title} gallery` : "Open photo"}
      >
        {/* Loading shimmer while the image is still fetching */}
        {!loaded && !failed && (
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-white/10 to-white/5 animate-pulse" />
        )}

        {failed ? (
          <div className="w-full h-full flex flex-col items-center justify-center bg-neutral-800 text-white/30 gap-2">
            <img src={logo} alt="" className="w-10 h-10 object-contain opacity-40" />
            <span className="font-['Syncopate'] text-[0.6rem] tracking-[3px] uppercase">
              Image unavailable
            </span>
          </div>
        ) : (
          <motion.img
            src={img.src}
            alt={img.title || img.name || "Gallery photo"}
            loading="lazy"
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
            className={`w-full h-full object-cover grayscale-[20%] transition-all duration-700 ease-out group-hover:grayscale-0 ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          />
        )}

        {/* Cinematic Overlay with Highlighted Logo - only when there's actually
            a title to show, so photos without one just get the zoom effect
            instead of darkening for no reason on hover. */}
        {img.title && !failed && (
          <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center backdrop-blur-[2px]"
          >
            <img
              src={logo}
              alt=""
              className="w-20 h-20 object-contain drop-shadow-[0_0_18px_rgba(212,175,55,0.7)] transition-transform duration-500 group-hover:scale-110"
            />
            <span className="text-[#d4af37] font-['Syncopate'] text-[0.65rem] tracking-[4px] uppercase mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
              View Gallery
            </span>
          </motion.div>
        )}
      </motion.div>

      {img.name && (
        <div className="mt-6 text-center">
          <p className="font-['Syncopate'] text-[0.85rem] md:text-[0.95rem] tracking-[2px] uppercase text-white transition-colors duration-300 group-hover:text-[#d4af37]">
            {img.name}
          </p>
          {/* Animated Gold Underline */}
          <div className="h-[1px] w-0 bg-[#d4af37] mx-auto mt-3 transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:w-full" />
        </div>
      )}
    </div>
  );
};

export default GalleryCard;