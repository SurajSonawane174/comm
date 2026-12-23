import React from "react";
import { motion } from "framer-motion";
import { useNavigate, useParams } from "react-router-dom";
import { ScanFace, UploadCloud, Image as ImageIcon, Sparkles } from "lucide-react";

export default function EventLanding() {
  const navigate = useNavigate();
  const { eventId } = useParams(); // E.g., 'rohan-sneha'

  // In a real app, you would fetch this data based on the eventId
  const eventDetails = {
    coupleNames: "Rohan & Sneha",
    subtitle: "The Wedding Celebration",
    date: "August 24, 2026",
    coverImg: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800", // High contrast cinematic shot
  };

  // Framer Motion variants for staggered entrance
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 120 } }
  };

  return (
    <div className="w-full min-h-screen bg-[#0a0a0a] text-white relative overflow-hidden flex flex-col justify-end">
      
      {/* Cinematic Background Image */}
      <div className="absolute inset-0 z-0">
        <motion.img 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          src={eventDetails.coverImg} 
          alt="Wedding Cover" 
          className="w-full h-full object-cover filter brightness-[70%] grayscale-[20%]"
        />
        {/* Heavy gradient to ensure text readability on mobile */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent"></div>
        <div className="absolute inset-0 bg-black/20"></div> {/* Extra dimming */}
      </div>

      {/* Content Container (Pushed to bottom for easy thumb access) */}
      <div className="relative z-10 w-full px-6 pb-12 pt-20 flex flex-col items-center">
        
        {/* Event Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center mb-10 w-full"
        >
          <span className="flex items-center justify-center gap-2 text-white/70 tracking-[4px] text-[0.65rem] font-['Syncopate'] uppercase mb-4">
            <Sparkles className="w-3 h-3" /> Aarambha Events
          </span>
          <h1 className="font-['Syncopate'] text-[clamp(2rem,8vw,3rem)] text-white leading-tight tracking-[2px]">
            {eventDetails.coupleNames}
          </h1>
          <p className="text-white/60 tracking-[2px] text-[0.75rem] font-light uppercase mt-3">
            {eventDetails.subtitle} &bull; {eventDetails.date}
          </p>
        </motion.div>

        {/* Action Buttons Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="w-full max-w-sm flex flex-col gap-4"
        >
          {/* Primary Action: Facial Recognition */}
          <motion.button
            variants={itemVariants}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate(`/event/${eventId}/find-me`)}
            className="w-full relative overflow-hidden group bg-white text-black px-6 py-5 rounded-xl flex items-center justify-between shadow-[0_0_30px_rgba(255,255,255,0.15)]"
          >
            <div className="flex flex-col items-start text-left">
              <span className="font-['Syncopate'] font-bold text-[0.9rem] tracking-[1px] uppercase">
                Find My Photos
              </span>
              <span className="text-[0.7rem] opacity-70 mt-1">
                Scan your face to see your memories
              </span>
            </div>
            <div className="bg-black/5 p-3 rounded-full group-hover:rotate-12 transition-transform duration-300">
              <ScanFace className="w-6 h-6" />
            </div>
          </motion.button>

          {/* Secondary Action: Guest Uploads */}
          <motion.button
            variants={itemVariants}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate(`/event/${eventId}/upload`)}
            className="w-full bg-black/60 backdrop-blur-md border border-white/20 text-white px-6 py-5 rounded-xl flex items-center justify-between hover:border-white transition-colors duration-300"
          >
            <div className="flex flex-col items-start text-left">
              <span className="font-['Syncopate'] text-[0.8rem] tracking-[1px] uppercase">
                Upload Candids
              </span>
              <span className="text-[0.7rem] text-white/50 mt-1">
                Share your photos with the couple
              </span>
            </div>
            <div className="bg-white/10 p-3 rounded-full">
              <UploadCloud className="w-5 h-5 text-white" />
            </div>
          </motion.button>

          {/* Tertiary Action: View Full Gallery */}
          <motion.button
            variants={itemVariants}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate(`/event/${eventId}/gallery`)}
            className="w-full bg-black/60 backdrop-blur-md border border-white/10 text-white px-6 py-4 rounded-xl flex items-center justify-between hover:border-white/40 transition-colors duration-300"
          >
            <div className="flex items-center gap-3">
              <ImageIcon className="w-4 h-4 text-white/70" />
              <span className="font-['Syncopate'] text-[0.7rem] tracking-[1px] uppercase text-white/90">
                Browse Full Gallery
              </span>
            </div>
          </motion.button>
        </motion.div>

      </div>
    </div>
  );
}