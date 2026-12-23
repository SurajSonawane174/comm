import React from "react";
import { motion } from "framer-motion";
import GalleryCard from "./GalleryCard";

const Wedding = () => {
    const images = [
        { src: "/images/slider3.jpg", title: "A5 Slider 1", path: "/gallery/a5/1", name: "Pranali Weds Karan" },
        { src: "/images/a5slider2.jpg", title: "A5 Slider 2", path: "/gallery/a5/2", name: "Anjali Weds Rohan" },
        { src: "/images/a3slider6.jpg", title: "A5 Slider 3", path: "/gallery/a5/3", name: "Sneha Weds Rahul" },
        { src: "/images/a4slider3.jpg", title: "Sample Image 1", path: "/gallery/sample1", name: "Bride Weds Groom" },
        { src: "/images/a5slider5.jpg", title: "A5 Slider 5", path: "/gallery/a5/5", name: "Komal Weds Nikhil" },
        { src: "/images/a6slider7.jpg", title: "A6 Slider 7", path: "/gallery/a6/7", name: "Priya Weds Sagar" },
        { src: "/images/img1.webp", title: "Sample Image 2", path: "/gallery/sample2", name: "Bride Weds Groom" },
    ];

    // --- FRAMER MOTION VARIANTS ---
    // Controls the staggered cascading effect for the grid
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15 // Delay between each card animating in
            }
        }
    };

    // Controls the animation for each individual card
    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { 
            opacity: 1, 
            y: 0, 
            transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] } 
        }
    };

    return (
        <div className="min-h-screen bg-[#0a0a0a] pt-[150px] pb-[100px] px-[5%] flex flex-col items-center">
            
            {/* Cinematic Header */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="text-center mb-[80px] max-w-3xl"
            >
                <span className="text-[#d4af37] tracking-[5px] text-[0.8rem] font-['Syncopate'] uppercase">
                    The Archive
                </span>
                <h1 className="font-['Syncopate'] text-[clamp(2rem,5vw,4rem)] text-white mt-4 mb-6 leading-tight">
                    FEATURED COLLECTIONS
                </h1>
                <p className="text-[#888888] text-[1.1rem] font-light italic tracking-wide">
                    "Capturing emotion is more important than capturing perfection."
                </p>
            </motion.div>

            {/* Staggered Grid */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-16 w-full max-w-[1400px]"
            >
                {images.map((img, index) => (
                    <motion.div key={index} variants={itemVariants}>
                        {/* Assuming GalleryCard handles its own internal styling well, 
                            we just wrap it in a motion div to control how it enters the page */}
                        <GalleryCard img={img} />
                    </motion.div>
                ))}
            </motion.div>

        </div>
    );
};

export default Wedding;