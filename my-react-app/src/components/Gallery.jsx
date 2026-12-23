import React, { useState, useEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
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

const allImages = [
    "a2slider1.jpg", "a2slider2.jpg", "a2slider3.jpg", "a2slider4.jpg", "a2slider5.jpg", "a2slider6.jpg", "a2slider7.jpg",
    "a3slider1.jpg", "a3slider2.jpg", "a3slider3.jpg", "a3slider4.jpg", "a3slider5.jpg", "a3slider6.jpg", "a3slider7.jpg",
    "a4slider1.jpg", "a4slider2.jpg", "a4slider3.jpg", "a4slider4.jpg", "a4slider5.jpg", "a4slider6.jpg", "a4slider7.jpg",
    "a5slider1.jpg", "a5slider2.jpg", "a5slider3.jpg", "a5slider4.jpg", "a5slider5.jpg",
    "a6slider1.jpg", "a6slider2.jpg", "a6slider3.jpg", "a6slider4.jpg", "a6slider5.jpg", "a6slider6.jpg", "a6slider7.jpg",
    "img1.jpg", "img1.webp", "slider1.jpg", "slider2.jpg", "slider3.jpg", "slider4.jpg", "slider5.jpg",
];

// De-duplicated so the "All" tab doesn't repeat the same photo twice
const categories = {
    All: Array.from(
        new Set([
            "/images/img1.webp",
            "/images/wedding1.jpg",
            "/images/wedding2.jpg",
            ...allImages.map((img) => `/images/${img}`),
        ])
    ),
    Wedding: [
        "/images/wedding1.jpg",
        "/images/wedding2.jpg",
        "/images/wedding3.jpg",
        "/images/a2slider1.jpg", "/images/a2slider2.jpg", "/images/a2slider3.jpg",
        "/images/a2slider4.jpg", "/images/a2slider5.jpg", "/images/a2slider6.jpg",
        "/images/a2slider7.jpg",
    ],
    PreWedding: [
        "/images/prewedding1.jpg", "/images/prewedding2.jpg",
        "/images/a3slider1.jpg", "/images/a3slider2.jpg", "/images/a3slider3.jpg",
        "/images/a3slider4.jpg", "/images/a3slider5.jpg", "/images/a3slider6.jpg",
        "/images/a3slider7.jpg",
    ],
    Engagement: [
        "/images/engagement1.jpg", "/images/engagement2.jpg",
        "/images/a4slider1.jpg", "/images/a4slider2.jpg", "/images/a4slider3.jpg",
        "/images/a4slider4.jpg", "/images/a4slider5.jpg", "/images/a4slider6.jpg",
        "/images/a4slider7.jpg",
    ],
    Other: [
        "/images/a5slider1.jpg", "/images/a5slider2.jpg", "/images/a5slider3.jpg",
        "/images/a5slider4.jpg", "/images/a5slider5.jpg",
        "/images/a6slider1.jpg", "/images/a6slider2.jpg", "/images/a6slider3.jpg",
        "/images/a6slider4.jpg", "/images/a6slider5.jpg", "/images/a6slider6.jpg",
        "/images/a6slider7.jpg",
        "/images/img1.jpg", "/images/img1.webp",
        "/images/slider1.jpg", "/images/slider2.jpg", "/images/slider3.jpg",
        "/images/slider4.jpg", "/images/slider5.jpg",
    ],
};

function GridImage({ src, alt }) {
    const [loaded, setLoaded] = useState(false);
    const [failed, setFailed] = useState(false);

    return (
        <div className="relative w-full">
            {!loaded && !failed && (
                <div className="absolute inset-0 bg-white/5 animate-pulse" />
            )}
            {failed ? (
                <div className="w-full aspect-[4/5] flex items-center justify-center bg-neutral-800 text-white/30 text-xs font-['Syncopate'] tracking-widest uppercase">
                    Unavailable
                </div>
            ) : (
                <img
                    src={src}
                    alt={alt}
                    loading="lazy"
                    onLoad={() => setLoaded(true)}
                    onError={() => setFailed(true)}
                    className={`w-full object-cover hover:rounded-xl transition-opacity duration-500 ${
                        loaded ? "opacity-100" : "opacity-0"
                    }`}
                />
            )}
        </div>
    );
}

export default function Gallery() {
    const [activeTab, setActiveTab] = useState("All");
    const [selected, setSelected] = useState(null);
    const [liked, setLiked] = useState(new Set());
    const [mouseX, setMouseX] = useState(0);
    const [showScrollTop, setShowScrollTop] = useState(false);
    const [instaHeart, setInstaHeart] = useState(null);

    // Current image list for the active tab. No preloading step needed here -
    // the browser handles loading via the <img> tags themselves (with lazy
    // loading), and orientation was being computed but never used anywhere.
    const images = useMemo(() => {
        const sources = activeTab === "Liked" ? Array.from(liked) : categories[activeTab] || [];
        return sources.map((src) => ({ src }));
    }, [activeTab, liked]);

    // Closing the lightbox on tab change avoids `selected` pointing at an
    // index that no longer exists once the image list swaps out.
    useEffect(() => {
        setSelected(null);
    }, [activeTab]);

    // Mouse position is only used to decide which lightbox arrow to show,
    // so we only listen for it while the lightbox is actually open - avoids
    // re-rendering the whole grid on every mouse pixel while just browsing.
    useEffect(() => {
        if (selected === null) return;
        const handleMouseMove = (e) => setMouseX(e.clientX);
        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, [selected]);

    useEffect(() => {
        const handleScroll = () => setShowScrollTop(window.scrollY > 400);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

    const showLeftArrow = selected !== null && mouseX < 200;
    const showRightArrow = selected !== null && mouseX > window.innerWidth - 200;

    const toggleLike = useCallback((src) => {
        setLiked((prev) => {
            const updated = new Set(prev);
            updated.has(src) ? updated.delete(src) : updated.add(src);
            return updated;
        });
    }, []);

    const handleInstagramDoubleLike = useCallback((src, e) => {
        setLiked((prev) => {
            if (prev.has(src)) return prev;
            const updated = new Set(prev);
            updated.add(src);
            return updated;
        });

        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        setInstaHeart({ id: Date.now(), x, y });
        setTimeout(() => setInstaHeart(null), 800);
    }, []);

    const nextImage = useCallback(() => {
        setSelected((prev) => (prev === null ? null : (prev + 1) % images.length));
    }, [images.length]);

    const prevImage = useCallback(() => {
        setSelected((prev) => (prev === null ? null : (prev - 1 + images.length) % images.length));
    }, [images.length]);

    const downloadImage = useCallback((src, idx) => {
        const link = document.createElement("a");
        link.href = src;
        link.download = `image-${idx}.jpg`;
        link.click();
    }, []);

    // Keyboard Shortcuts
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (selected === null) return;

            if (e.key === "ArrowRight") {
                nextImage();
            } else if (e.key === "ArrowLeft") {
                prevImage();
            } else if (e.key === "Escape") {
                setSelected(null);
            } else if (e.key.toLowerCase() === "f") {
                if (!document.fullscreenElement) {
                    document.documentElement.requestFullscreen().catch(() => {});
                } else {
                    document.exitFullscreen().catch(() => {});
                }
            } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
                e.preventDefault();
                const currentImg = images[selected];
                if (currentImg) downloadImage(currentImg.src, selected);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [selected, images, nextImage, prevImage, downloadImage]);

    const activeImage = selected !== null ? images[selected] : null;

    return (
        <div className="w-[100vw] min-h-screen bg-neutral-900 text-white flex flex-col items-center px-6 py-8 relative">

            {/* Top Navigation Control Icons (Home & Collections) */}
            <div className="w-full max-w-[1500px] flex justify-between items-center px-4 mb-4">
                <Link
                    to="/"
                    className="p-3 bg-black/60 border border-white/20 rounded-full hover:border-white transition-all duration-300 flex items-center gap-2 group cursor-pointer"
                    title="Go to Home"
                >
                    <Home className="w-5 h-5 text-white transition-transform duration-300 group-hover:scale-110" />
                    <span className="font-['Syncopate'] text-[0.65rem] tracking-[2px] uppercase hidden sm:inline text-white/80 group-hover:text-white">Home</span>
                </Link>

                <Link
                    to="/people"
                    className="p-3 bg-black/60 border border-white/20 rounded-full hover:border-white transition-all duration-300 flex items-center gap-2 group cursor-pointer"
                    title="Go to Collections"
                >
                    <span className="font-['Syncopate'] text-[0.65rem] tracking-[2px] uppercase hidden sm:inline text-white/80 group-hover:text-white">Collections</span>
                    <Layers className="w-5 h-5 text-white transition-transform duration-300 group-hover:scale-110" />
                </Link>
            </div>

            <div className="text-center mb-12">
                <h1 className="font-['Syncopate'] text-[clamp(2rem,4vw,3.5rem)] text-white mt-3 tracking-[3px]">
                    SELECTION GALLERY
                </h1>
            </div>

            {/* Cinematic Tabs */}
            <div className="flex flex-wrap gap-4 justify-center mb-12 relative max-w-4xl">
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
                            {tab === "Liked" && `(${liked.size}) `}{tab}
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
                {images.length > 0 ? (
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.4 }}
                        className="columns-2 md:columns-3 gap-4 space-y-4 w-[90vw]"
                    >
                        {images.map((img, idx) => (
                            <motion.div
                                key={img.src + idx}
                                whileHover={{ scale: 0.97, borderRadius: "1rem" }}
                                transition={{ duration: 0.2 }}
                                className="relative overflow-hidden shadow-lg cursor-pointer break-inside-avoid mb-4"
                                onClick={() => setSelected(idx)}
                            >
                                <GridImage
                                    src={img.src}
                                    alt={`${activeTab} photo ${idx + 1}`}
                                />

                                {/* Overlay + actions */}
                                <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity">
                                    <button
                                        aria-label={liked.has(img.src) ? "Unlike photo" : "Like photo"}
                                        className="absolute bottom-3 left-3 p-2 rounded-full shadow"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            toggleLike(img.src);
                                        }}
                                    >
                                        <Heart
                                            className={`w-5 h-5 ${liked.has(img.src) ? "text-red-500 fill-red-500" : "text-white"}`}
                                        />
                                    </button>

                                    <button
                                        aria-label="Download photo"
                                        className="absolute bottom-3 right-3 p-2 rounded-full shadow"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            downloadImage(img.src, idx);
                                        }}
                                    >
                                        <Download className="w-5 h-5 text-white" />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                ) : (
                    <motion.div
                        key="empty"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-24"
                    >
                        <p className="font-['Syncopate'] text-white/50 tracking-[2px] text-sm uppercase">
                            {activeTab === "Liked" ? "You haven't liked any photos yet" : "No photos in this collection"}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Scroll to Top Floating Button */}
            <AnimatePresence>
                {showScrollTop && (
                    <motion.button
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 20 }}
                        transition={{ duration: 0.3 }}
                        onClick={scrollToTop}
                        className="fixed bottom-8 right-8 z-40 p-4 bg-black/80 border border-white/20 rounded-full hover:border-white hover:scale-110 shadow-2xl backdrop-blur-md cursor-pointer group flex items-center justify-center"
                        title="Scroll to Top"
                    >
                        <ArrowUp className="w-5 h-5 text-white transition-transform duration-300 group-hover:-translate-y-1" />
                    </motion.button>
                )}
            </AnimatePresence>

            {/* Fullscreen Lightbox */}
            <AnimatePresence>
                {activeImage && (
                    <motion.div
                        className="fixed inset-0 bg-black/90 flex items-center justify-center z-50"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <div className="relative w-[95%] h-[95%] flex items-center justify-center">

                            <div
                                className="relative flex items-center justify-center max-h-full max-w-full overflow-hidden"
                                onDoubleClick={(e) => handleInstagramDoubleLike(activeImage.src, e)}
                            >
                                {instaHeart && (
                                    <motion.div
                                        initial={{ scale: 0, opacity: 0, rotate: -15 }}
                                        animate={{ scale: [0, 1.3, 1], opacity: [0, 1, 1], rotate: [-15, 10, 0] }}
                                        exit={{ scale: 1.5, opacity: 0, y: -40 }}
                                        transition={{ duration: 0.5, ease: "easeOut" }}
                                        style={{
                                            position: "absolute",
                                            left: instaHeart.x - 48,
                                            top: instaHeart.y - 48,
                                        }}
                                        className="z-50 pointer-events-none"
                                    >
                                        <Heart className="w-24 h-24 text-red-500 fill-red-500 drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)]" />
                                    </motion.div>
                                )}

                                <motion.img
                                    key={activeImage.src}
                                    src={activeImage.src}
                                    alt="Full view"
                                    className="max-h-[85vh] max-w-[85vw] rounded-xl cursor-pointer select-none object-contain"
                                    initial={{ opacity: 0, scale: 0.8, y: 50 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 1.2, y: -50 }}
                                    transition={{ type: "spring", stiffness: 120, damping: 20, mass: 0.8 }}
                                />
                            </div>

                            {/* Controls */}
                            <div className="top-4 left-4 flex gap-3">
                                <button
                                    aria-label="Close"
                                    onClick={() => setSelected(null)}
                                    className="absolute top-2 hover:scale-150 hover:rotate-90 transition-all duration-300 ease-out right-2 p-2 rounded-full cursor-pointer"
                                >
                                    <X className="w-5 h-5 text-white" />
                                </button>
                                <button
                                    aria-label={liked.has(activeImage.src) ? "Unlike photo" : "Like photo"}
                                    onClick={() => toggleLike(activeImage.src)}
                                    className="absolute bottom-2 hover:scale-150 transition-all duration-300 ease-out right-2 p-2 rounded-full cursor-pointer"
                                >
                                    <Heart
                                        className={`w-5 h-5 ${liked.has(activeImage.src) ? "text-red-500 fill-red-500" : "text-white"}`}
                                    />
                                </button>
                                <button
                                    aria-label="Download photo"
                                    className="absolute bottom-2 hover:scale-150 transition-all duration-300 ease-out left-2 p-2 rounded-full cursor-pointer"
                                    onClick={() => downloadImage(activeImage.src, selected)}
                                >
                                    <Download className="w-5 h-5 text-white" />
                                </button>
                                <button
                                    aria-label="Toggle fullscreen"
                                    onClick={() => {
                                        if (!document.fullscreenElement) {
                                            document.documentElement.requestFullscreen().catch(() => {});
                                        } else {
                                            document.exitFullscreen().catch(() => {});
                                        }
                                    }}
                                    className="absolute top-2 hover:scale-150 hover:rotate-90 transition-all duration-300 ease-out left-2 p-2 rounded-full cursor-pointer"
                                >
                                    <Maximize2 className="w-5 h-5 text-white" />
                                </button>
                            </div>

                            {/* Navigation */}
                            {showLeftArrow && (
                                <button
                                    aria-label="Previous photo"
                                    onClick={prevImage}
                                    className="bg-white/70 p-2 rounded-full absolute left-4 top-1/2 -translate-y-1/2 cursor-pointer"
                                >
                                    <ChevronLeft className="w-6 h-6 text-black" />
                                </button>
                            )}

                            {showRightArrow && (
                                <button
                                    aria-label="Next photo"
                                    onClick={nextImage}
                                    className="bg-white/70 p-2 rounded-full absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer"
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