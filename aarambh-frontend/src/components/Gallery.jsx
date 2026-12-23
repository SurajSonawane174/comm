import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Heart,
    Download,
    X,
    ChevronLeft,
    ChevronRight,
    Maximize2,
} from "lucide-react";
const allImages = [
    "a2slider1.jpg", "a2slider2.jpg", "a2slider3.jpg", "a2slider4.jpg", "a2slider5.jpg", "a2slider6.jpg", "a2slider7.jpg",
    "a3slider1.jpg", "a3slider2.jpg", "a3slider3.jpg", "a3slider4.jpg", "a3slider5.jpg", "a3slider6.jpg", "a3slider7.jpg",
    "a4slider1.jpg", "a4slider2.jpg", "a4slider3.jpg", "a4slider4.jpg", "a4slider5.jpg", "a4slider6.jpg", "a4slider7.jpg",
    "a5slider1.jpg", "a5slider2.jpg", "a5slider3.jpg", "a5slider4.jpg", "a5slider5.jpg",
    "a6slider1.jpg", "a6slider2.jpg", "a6slider3.jpg", "a6slider4.jpg", "a6slider5.jpg", "a6slider6.jpg", "a6slider7.jpg",
    "img1.jpg", "img1.webp", "slider1.jpg", "slider2.jpg", "slider3.jpg", "slider4.jpg", "slider5.jpg",
    "a2slider1.jpg", "a3slider1.jpg", "a4slider1.jpg", "a5slider1.jpg", "a6slider1.jpg"
];
const categories = {
    All: [
        "/images/img1.webp",
        "/images/wedding2.jpg",
        "/images/img1.webp",
        "/images/img1.webp",
        "/images/wedding2.jpg",
        "/images/wedding1.jpg",
        "/images/img1.webp",
        // Adding all images from allImages
        ...allImages.map(img => `/images/${img}`)
    ],
    Wedding: [
        "/images/wedding1.jpg",
        "/images/wedding2.jpg",
        "/images/wedding3.jpg",
        "/images/a2slider1.jpg", "/images/a2slider2.jpg", "/images/a2slider3.jpg",
        "/images/a2slider4.jpg", "/images/a2slider5.jpg", "/images/a2slider6.jpg",
        "/images/a2slider7.jpg"
    ],
    PreWedding: [
        "/images/prewedding1.jpg", "/images/prewedding2.jpg",
        "/images/a3slider1.jpg", "/images/a3slider2.jpg", "/images/a3slider3.jpg",
        "/images/a3slider4.jpg", "/images/a3slider5.jpg", "/images/a3slider6.jpg",
        "/images/a3slider7.jpg"
    ],
    Engagement: [
        "/images/engagement1.jpg", "/images/engagement2.jpg",
        "/images/a4slider1.jpg", "/images/a4slider2.jpg", "/images/a4slider3.jpg",
        "/images/a4slider4.jpg", "/images/a4slider5.jpg", "/images/a4slider6.jpg",
        "/images/a4slider7.jpg"
    ],
    Other: [
            "/images/a5slider1.jpg", "/images/a5slider2.jpg", "/images/a5slider3.jpg",
            "/images/a5slider4.jpg", "/images/a5slider5.jpg",
            "/images/a6slider1.jpg", "/images/a6slider2.jpg", "/images/a6slider3.jpg",
            "/images/a6slider4.jpg", "/images/a6slider5.jpg", "/images/a6slider6.jpg",
            "/images/a6slider7.jpg",
            "/images/img1.jpg", "/images/img1.webp",
        "/images/slider1.jpg", "/images/slider2.jpg", "/images/slider3.jpg",
        "/images/slider4.jpg", "/images/slider5.jpg"
    ]
};

export default function Gallery() {
    const [activeTab, setActiveTab] = useState("All");
    const [images, setImages] = useState([]);
    const [selected, setSelected] = useState(null);
    const [liked, setLiked] = useState(new Set());
    // Add this state for mouse position
    const [mouseX, setMouseX] = useState(0);

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMouseX(e.clientX);
        };
        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    // Then in your lightbox navigation, replace hoverSide logic with this:
    const showLeftArrow = mouseX < 200; // 100px from left edge
    const showRightArrow = mouseX > window.innerWidth - 200; // 100px from right edge

    // detect orientation
    useEffect(() => {
        const loadImages = async () => {
            const sources =
                activeTab === "Liked"
                    ? Array.from(liked)
                    : categories[activeTab] || [];

            const loaded = await Promise.all(
                sources.map(
                    (src) =>
                        new Promise((resolve) => {
                            const img = new Image();
                            img.src = src;
                            img.onload = () => {
                                resolve({
                                    src,
                                    orientation: img.width > img.height ? "landscape" : "portrait",
                                });
                            };
                            img.onerror = () => {
                                resolve({ src, orientation: "landscape" });
                            };
                        })
                )
            );
            setImages(loaded);
        };

        loadImages();
    }, [activeTab, liked]);

    const toggleLike = (src) => {
        setLiked((prev) => {
            const updated = new Set(prev);
            if (updated.has(src)) {
                updated.delete(src);
            } else {
                updated.add(src);
            }
            return updated;
        });
    };

    const nextImage = () => {
        if (selected === null) return;
        setSelected((prev) => (prev + 1) % images.length);
    };

    const prevImage = () => {
        if (selected === null) return;
        setSelected((prev) => (prev - 1 + images.length) % images.length);
    };

    return (
        <div className="w-[100vw] min-h-screen bg-neutral-900 text-white flex flex-col items-center px-6 py-8">
            {/* Heading */}
            <h1 className="text-3xl font-bold mb-6">Selection Gallery</h1>

            {/* Tabs */}
            <div className="flex gap-4 justify-center mb-6 relative">
                {Object.keys(categories)
                    .concat("Liked")
                    .map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`relative px-4 py-2 rounded-xl transition-colors font-medium ${activeTab === tab
                                ? "text-white"
                                : "text-gray-400 hover:text-gray-200"
                                }`}
                        >
                            {tab}
                            {activeTab === tab && (
                                <motion.div
                                    layoutId="underline"
                                    className="absolute left-0 right-0 -bottom-1 h-[2px] bg-white rounded"
                                />
                            )}
                        </button>
                    ))}
            </div>

            {/* Gallery Content */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                    className="columns-2 md:columns-3 gap-4 space-y-4 w-full w-[78vw]"
                >
                    {images.map((img, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ scale: 0.97, borderRadius: "1rem" }}
                            transition={{ duration: 0.2 }}
                            className="relative overflow-hidden     shadow-lg cursor-pointer"
                            onClick={() => setSelected(idx)}
                        >
                            <img
                                src={img.src}
                                alt={`${activeTab} ${idx}`}
                                className="w-full object-cover hover:rounded-xl"
                            />

                            {/* Overlay + actions */}
                            <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity">
                                <button
                                    className="absolute bottom-3 left-3  p-2 rounded-full shadow"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        toggleLike(img.src);
                                    }}
                                >
                                    <Heart
                                        className={`w-5 h-5 ${liked.has(img.src) ? "text-red-500 fill-red-500" : "text-white"
                                            }`}
                                    />
                                </button>

                                <button
                                    className="absolute bottom-3 right-3  p-2 rounded-full shadow"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        const link = document.createElement("a");
                                        link.href = img.src;
                                        link.download = `image-${idx}.jpg`;
                                        link.click();
                                    }}
                                >
                                    <Download className="w-5 h-5 text-white" />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </AnimatePresence>

            {/* Fullscreen Lightbox */}
            <AnimatePresence>
                {selected !== null && (
                    <motion.div
                        className="fixed inset-0 bg-black/90 flex items-center justify-center z-50"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <div className="relative w-[90%] h-[90%] flex items-center justify-center">
                            <motion.img
                                key={images[selected].src}
                                src={images[selected].src}
                                alt="fullview"
                                className="max-h-full max-w-full rounded-xl absolute"
                                initial={{ opacity: 0, scale: 0.8, y: 50 }}   // starts smaller, slightly down, tilted
                                animate={{ opacity: 1, scale: 1, y: 0 }}       // fade in, normal scale & rotation
                                exit={{ opacity: 0, scale: 1.2, y: -50 }}      // fade out, zoom out, slide up, rotate
                                transition={{
                                    type: "spring",       // natural spring animation
                                    stiffness: 120,
                                    damping: 20,
                                    mass: 0.8
                                }}
                            />


                            {/* Controls */}
                            <div className=" top-4 left-4 flex gap-3">
                                <button
                                    onClick={() => setSelected(null)}
                                    className="absolute top-2 hover:scale-150 hover:rotate-90 transition-all duration-300 ease-out right-2 p-2 rounded-full"
                                >
                                    <X className="w-5 h-5 text-white" />
                                </button>
                                <button
                                    onClick={() => toggleLike(images[selected].src)}
                                    className=" absolute bottom-2 hover:scale-150  transition-all duration-300 ease-out right-2 p-2 rounded-full"
                                >
                                    <Heart
                                        className={`w-5 h-5 ${liked.has(images[selected].src)
                                            ? "text-red-500 fill-red-500"
                                            : "text-white"
                                            }`}
                                    />
                                </button>
                                <button
                                    className="absolute bottom-2 hover:scale-150  transition-all duration-300 ease-out left-2 p-2 rounded-full"
                                    onClick={() => {
                                        const link = document.createElement("a");
                                        link.href = images[selected].src;
                                        link.download = `image-${selected}.jpg`;
                                        link.click();
                                    }}
                                >
                                    <Download className="w-5 h-5 text-white" />
                                </button>
                                <button
                                    onClick={() => document.documentElement.requestFullscreen()}
                                    className="absolute top-2 hover:scale-150 hover:rotate-90  transition-all duration-300 ease-out left-2 p-2 rounded-full"
                                >
                                    <Maximize2 className="w-5 h-5 text-white" />
                                </button>
                            </div>

                            {/* Navigation */}
                            {/* Left arrow */}
                            {showLeftArrow && (
                                <button
                                    onClick={prevImage}
                                    className="bg-white/70 p-2 rounded-full absolute left-4 top-1/2 -translate-y-1/2"
                                >
                                    <ChevronLeft className="w-6 h-6 text-black" />
                                </button>
                            )}

                            {/* Right arrow */}
                            {showRightArrow && (
                                <button
                                    onClick={nextImage}
                                    className="bg-white/70 p-2 rounded-full absolute right-4 top-1/2 -translate-y-1/2"
                                >
                                    <ChevronRight className="w-6 h-6 text-black" />
                                </button>
                            )}

                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
