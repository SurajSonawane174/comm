import React from "react";
import { motion } from "framer-motion"; // ✅ Import motion
import logo from "../assets/logo.png";

const GalleryCard = ({ img }) => {
  const openInNewTab = () => {
    const url = new URL(window.location.origin + "/gallery-image");
    url.searchParams.append("src", img.src);
    url.searchParams.append("name", img.name);
    url.searchParams.append("title", img.title);
    window.open(url.toString(), "_blank"); // open in new tab
  };

  return (
    <div className="flex flex-col items-center">
      <motion.div
        layout
        whileHover={{ scale: 0.98 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="relative overflow-hidden shadow-md cursor-pointer group w-full aspect-square"
        onClick={openInNewTab} // open new tab
      >
        <motion.img
          src={img.src}
          alt={img.title || "gallery-image"}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
        />

        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 bg-black/40 flex items-center justify-center"
        >
          {img.title && <img src={logo} alt="logo" className="w-12 h-12" />}
        </motion.div>
      </motion.div>

      {img.name && (
        <p className="mt-5 text-lg font-semibold text-gray-800 dark:text-gray-500 text-center">
          {img.name}
        </p>
      )}
    </div>
  );
};

export default GalleryCard;
