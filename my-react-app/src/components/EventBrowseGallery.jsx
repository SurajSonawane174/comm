import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useParams } from "react-router-dom";
import {
    Heart,
    Download,
    X,
    ChevronLeft,
    ChevronRight,
    Maximize2,
    Home,
    Layers,
    ArrowUp,
} from "lucide-react";

// Placeholder mock records for event-level images
const eventImages = [
    "wedding1.jpg", "wedding2.jpg", "wedding3.jpg",
    "prewedding1.jpg", "prewedding2.jpg",
    "engagement1.jpg", "engagement2.jpg",
    "slider1.jpg", "slider2.jpg", "slider3.jpg", "slider4.jpg", "slider5.jpg"
];

const categories = {
    All: [
        "/images/wedding1.jpg",
        "/images/wedding2.jpg",
        "/images/wedding3.jpg",
        ...eventImages.map(img => `/images/${img}`)
    ],
    Wedding: [
        "/images/wedding1.jpg",
        "/images/wedding2.jpg",
        "/images/wedding3.jpg",
    ],
    PreWedding: [
        "/images/prewedding1.jpg",
        "/images/prewedding2.jpg",
    ],
    Engagement: [
        "/images/engagement1.jpg",
        "/images/engagement2.jpg",
    ],
    Other: [
        "/images/slider1.jpg",
        "/images/slider2.jpg",
        "/images/slider3.jpg",
        "/images/slider4.jpg",
        "/images/slider5.jpg"
    ]
};

export default function EventBrowseGallery() {
    const { eventId } = useParams();
    const [activeTab, setActiveTab] = useState("All");
    const [images, setImages] = useState([]);
    const [selected, setSelected] = useState(null);
    const [liked, setLiked] = useState(new Set());
    const [mouseX, setMouseX] = useState(0);
    const [showScrollTop, setShowScrollTop] = useState(false);
    const [instaHeart, setInstaHeart] = useState(null);

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMouseX(e.clientX);
        };
        const handleScroll = () => {
            if (window.scrollY > 400) {
                setShowScrollTop(true);
            } else {
                setShowScrollTop(false);
            }
        };

        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("scroll", handleScroll);
        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const showLeftArrow = mouseX < 200;
    const showRightArrow = mouseX > window.innerWidth - 200;

    useEffect(() => {
        const sources = activeTab === "Liked" 
            ? Array.from(liked).map(src => ({ src })) 
            : (categories[activeTab] || []).map(src => ({ src }));
        setImages(sources);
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

    const handleInstagramDoubleLike = (src, e) => {
        setLiked((prev) => {
            const updated = new Set(prev);
            if (!updated.has(src)) {
                updated.add(src);
            }
            return updated;
        });

        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        setInstaHeart({ id: Date.now(), x, y });

        setTimeout(() => {
            setInstaHeart(null);
        }, 800);
    };

    const nextImage = () => {
        if (selected === null || images.length === 0) return;
        setSelected((prev) => (prev + 1) % images.length);
    };

    const prevImage = () => {
        if (selected === null || images.length === 0) return;
        setSelected((prev) => (prev - 1 + images.length) % images.length);
    };

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (selected === null) return;
            if (e.key === "ArrowRight") nextImage();
            else if (e.key === "ArrowLeft") prevImage();
            else if (e.key === "Escape") setSelected(null);
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [selected, images]);

    return (
        <div className="w-[100vw] min-h-screen bg-[#0a0a0a] text-white flex flex-col items-center px-6 py-8 relative">
            
            {/* Navigation Icons (Back to Event Hub Dashboard) */}
            <div className="w-full max-w-[1500px] flex justify-between items-center px-4 mb-4">
                <Link 
                    to={`/event/${eventId}`} 
                    className="p-3 bg-black/60 border border-white/20 rounded-full hover:border-white transition-all duration-300 flex items-center gap-2 group cursor-pointer"
                >
                    <Home className="w-5 h-5 text-white transition-transform duration-300 group-hover:scale-110" />
                    <span className="font-['Syncopate'] text-[0.65rem] tracking-[2px] uppercase hidden sm:inline text-white/80 group-hover:text-white">Event Home</span>
                </Link>

                <Link 
                    to="/wedding" 
                    className="p-3 bg-black/60 border border-white/20 rounded-full hover:border-white transition-all duration-300 flex items-center gap-2 group cursor-pointer"
                >
                    <span className="font-['Syncopate'] text-[0.65rem] tracking-[2px] uppercase hidden sm:inline text-white/80 group-hover:text-white">Collections</span>
                    <Layers className="w-5 h-5 text-white transition-transform duration-300 group-hover:scale-110" />
                </Link>
            </div>

            <div className="text-center mb-6">
                <h1 className="font-['Syncopate'] text-[clamp(1.8rem,4vw,3rem)] text-white mt-3 tracking-[3px]">
                    EVENT GALLERY
                </h1>
            </div>

            {/* Static Sticky Category Tabs */}
            <div className="sticky top-6 z-40 bg-[#0a0a0a]/90 backdrop-blur-md py-4 w-full flex justify-center shadow-lg border-y border-white/5 mb-10">
                <div className="flex flex-wrap gap-4 justify-center relative max-w-4xl px-4">
                    {Object.keys(categories)
                        .concat("Liked")
                        .map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`relative px-5 py-2 font-['Syncopate'] text-[0.7rem] tracking-[2px] uppercase transition-all duration-300 cursor-pointer ${
                                    activeTab === tab ? "text-white" : "text-white/40 hover:text-white"
                                }`}
                            >
                                {tab === "Liked" && `(${liked.size})`} {tab}
                                {activeTab === tab && (
                                    <motion.div
                                        layoutId="underline"
                                        className="absolute left-0 right-0 -bottom-1 h-[2px] bg-white rounded"
                                    />
                                )}
                            </button>
                        ))}
                </div>
            </div>

            {/* Masonry Columns Asset Flow */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                    className="columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6 w-full max-w-[1500px]"
                >
                    {images.map((img, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ scale: 0.98 }}
                            transition={{ duration: 0.3 }}
                            className="relative overflow-hidden shadow-lg cursor-pointer rounded-sm border border-white/10 aspect-[4/5]"
                            onClick={() => setSelected(idx)}
                        >
                            <img
                                src={img.src}
                                alt={`Event element ${idx}`}
                                className="w-full h-full object-cover grayscale-[15%] hover:grayscale-0 transition-all duration-700 ease-out"
                            />

                            <div className="absolute inset-0 bg-black/50 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-5 justify-between">
                                <button
                                    className="p-3 bg-black/60 border border-white/20 rounded-full hover:border-white transition-all duration-300 cursor-pointer"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        toggleLike(img.src);
                                    }}
                                >
                                    <Heart className={`w-4 h-4 ${liked.has(img.src) ? "text-red-500 fill-red-500" : "text-white"}`} />
                                </button>
                                <button
                                    className="p-3 bg-black/60 border border-white/20 rounded-full hover:border-white transition-all duration-300 cursor-pointer"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        const link = document.createElement("a");
                                        link.href = img.src;
                                        link.download = `photo-${idx}.jpg`;
                                        link.click();
                                    }}
                                >
                                    <Download className="w-4 h-4 text-white" />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </AnimatePresence>

            {/* Scroll-to-Top Asset */}
            <AnimatePresence>
                {showScrollTop && (
                    <motion.button
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        onClick={scrollToTop}
                        className="fixed bottom-8 right-8 z-40 p-4 bg-black/80 border border-white/20 rounded-full hover:scale-110 shadow-2xl backdrop-blur-md cursor-pointer flex items-center justify-center"
                    >
                        <ArrowUp className="w-5 h-5 text-white" />
                    </motion.button>
                )}
            </AnimatePresence>

            {/* Lightbox Module */}
            <AnimatePresence>
                {selected !== null && images.length > 0 && (
                    <motion.div
                        className="fixed inset-0 bg-black/95 flex items-center justify-center z-[2000]"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <div className="relative w-[95%] h-[95%] flex items-center justify-center">
                            <div 
                                className="relative flex items-center justify-center max-h-full max-w-full overflow-hidden"
                                onDoubleClick={(e) => handleInstagramDoubleLike(images[selected].src, e)}
                            >
                                {instaHeart && (
                                    <motion.div
                                        initial={{ scale: 0, opacity: 0, rotate: -15 }}
                                        animate={{ scale: [0, 1.3, 1], opacity: [0, 1, 1], rotate: [-15, 10, 0] }}
                                        exit={{ scale: 1.5, opacity: 0, y: -40 }}
                                        transition={{ duration: 0.5 }}
                                        style={{ position: "absolute", left: instaHeart.x - 48, top: instaHeart.y - 48 }}
                                        className="z-50 pointer-events-none"
                                    >
                                        <Heart className="w-24 h-24 text-red-500 fill-red-500 drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)]" />
                                    </motion.div>
                                )}

                                <motion.img
                                    key={images[selected].src}
                                    src={images[selected].src}
                                    alt="lightbox-view"
                                    className="max-h-[85vh] max-w-[85vw] rounded-xl cursor-pointer select-none object-contain shadow-2xl"
                                />
                            </div>

                            {/* Controls */}
                            <div className="absolute inset-0 pointer-events-none">
                                <button onClick={() => setSelected(null)} className="absolute top-4 right-4 p-3 bg-black/60 border border-white/25 rounded-full pointer-events-auto cursor-pointer"><X className="w-5 h-5 text-white" /></button>
                                <button onClick={() => toggleLike(images[selected].src)} className="absolute bottom-6 right-6 p-3 bg-black/60 border border-white/25 rounded-full pointer-events-auto cursor-pointer"><Heart className={`w-5 h-5 ${liked.has(images[selected].src) ? "text-red-500 fill-red-500" : "text-white"}`} /></button>
                            </div>

                            {/* Arrows */}
                            {showLeftArrow && <button onClick={prevImage} className="bg-black/60 border border-white/20 p-3 rounded-full absolute left-4 top-1/2 -translate-y-1/2 z-10 cursor-pointer"><ChevronLeft className="w-6 h-6 text-white" /></button>}
                            {showRightArrow && <button onClick={nextImage} className="bg-black/60 border border-white/20 p-3 rounded-full absolute right-4 top-1/2 -translate-y-1/2 z-10 cursor-pointer"><ChevronRight className="w-6 h-6 text-white" /></button>}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}