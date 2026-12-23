import React from "react";
import { motion, AnimatePresence } from "framer-motion";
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

    return (
        <div className="mt-10 mb-10 flex flex-col w-screen items-center">
            <div className="text-start my-8">
                <p className="text-3xl font-none  text-gray-800">
                    <span className="font-none">
                        <span className="text-9xl font-none text-indigo-600">C</span>lients
                    </span>
                    <br />
                    <span>
                        <span className="text-8xl text-pink-500">E</span>motion
                    </span>
                </p>
                <p className="mt-4 text-lg text-gray-600 italic">
                    Capturing emotion is more important than capturing perfection
                </p>
            </div>


            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-20 w-[80%]"
            >
                {images.map((img) => (
                    <GalleryCard key={img.src} img={img} />
                ))}
            </motion.div>
        </div>

    );
};

export default Wedding;
