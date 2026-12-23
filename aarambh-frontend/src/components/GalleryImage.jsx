import React from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {Link, useNavigate} from 'react-router-dom'


const GalleryImage = () => {
  const [searchParams] = useSearchParams();
  const src = searchParams.get("src");
  const name = searchParams.get("name");
  const title = searchParams.get("title");
  const navigate = useNavigate();
  if (!src) return <p>No image selected</p>;

  return (
    <div className="h-screen w-screen relative group">
      <img className="h-[100vh] w-[100vw] object-cover" src={src} alt={title || "image"} />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 3 }}
        className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center"
      >
        <p className="text-white font-bold text-xl">Aarambh Studios</p>
        <p className="text-white mt-1 text-lg">{name}</p>
        <button className="mt-3 flex items-center gap-2 px-4 py-2 border border-white text-white font-semibold transition-all duration-300 hover:bg-white hover:text-black" 
        onClick={(e) => {
          e.preventDefault();
          navigate("/gallery");
        }}
        >
          View Photos <ArrowRight size={16} />
        </button>
      </motion.div>
    </div>
  );
};

export default GalleryImage;
