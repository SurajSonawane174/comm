import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X, Film as FilmIcon } from "lucide-react";

const filmsData = [
  {
    id: 0,
    title: "THE SHARMA ROYALE",
    duration: "04:32",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=1600",
    videoUrl: null,
    featured: true,
  },
  {
    id: 1,
    title: "JAMES & SARAH",
    duration: "03:15",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800",
    videoUrl: null,
  },
  {
    id: 2,
    title: "A TUSCAN DREAM",
    duration: "05:04",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800",
    videoUrl: null,
  },
  {
    id: 3,
    title: "THE ENGAGEMENT",
    duration: "02:48",
    image: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=800",
    videoUrl: null,
  },
  {
    id: 4,
    title: "EDITORIAL MOTION",
    duration: "03:57",
    image: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800",
    videoUrl: null,
  },
];

// Small isolated ticking clock so its per-second re-render never touches
// the rest of the page - just a bit of on-set atmosphere in the letterbox bar.
function LiveTimecode() {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const id = setInterval(() => setElapsed(Math.floor((Date.now() - start) / 1000)), 1000);
    return () => clearInterval(id);
  }, []);

  const h = String(Math.floor(elapsed / 3600)).padStart(2, "0");
  const m = String(Math.floor((elapsed % 3600) / 60)).padStart(2, "0");
  const s = String(elapsed % 60).padStart(2, "0");

  return (
    <span className="fg-mono flex items-center gap-2 text-white/50 text-[0.6rem] tracking-[2px]">
      <span className="w-1.5 h-1.5 rounded-full bg-[var(--rec)] animate-pulse" />
      REC {h}:{m}:{s}
    </span>
  );
}

function VideoModal({ film, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!film) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-6"
      onClick={onClose}
    >
      <button
        aria-label="Close"
        onClick={onClose}
        className="absolute top-6 right-6 p-2 rounded-full hover:scale-125 hover:rotate-90 transition-all duration-300"
      >
        <X className="w-6 h-6 text-white" />
      </button>

      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: "spring", stiffness: 140, damping: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl"
      >
        <div className="relative aspect-video w-full rounded-xl overflow-hidden border border-white/10 bg-neutral-900 shadow-2xl">
          {film.videoUrl ? (
            <video src={film.videoUrl} controls autoPlay className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-center px-6">
              <FilmIcon className="w-10 h-10 text-white/30" />
              <p className="fg-syn text-white/50 text-xs tracking-[2px] uppercase">
                This film is still in the edit suite
              </p>
            </div>
          )}
        </div>
        <div className="flex items-center justify-between mt-4">
          <h3 className="fg-syn text-white text-sm md:text-base tracking-[2px]">{film.title}</h3>
          <span className="fg-mono text-white/40 text-xs tracking-[2px]">{film.duration}:00</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Films() {
  const featuredFilm = filmsData.find((f) => f.featured) || filmsData[0];
  const [activeId, setActiveId] = useState(featuredFilm.id);
  const [selectedFilm, setSelectedFilm] = useState(null);

  const handlePlay = useCallback((film) => setSelectedFilm(film), []);
  const closeModal = useCallback(() => setSelectedFilm(null), []);
  const resetAmbient = useCallback(() => setActiveId(featuredFilm.id), [featuredFilm.id]);

  return (
    <main className="relative min-h-screen bg-[#0a0a0a] text-white overflow-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&display=swap');
        :root { --rec: #ff4438; }
        .fg-mono { font-family: 'IBM Plex Mono', monospace; }
        .fg-syn { font-family: 'Syncopate', sans-serif; }

        .grain::after {
          content: "";
          position: absolute;
          inset: 0;
          opacity: 0.05;
          mix-blend-mode: overlay;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
        }

        @media (prefers-reduced-motion: reduce) {
          * { animation-duration: 0.001ms !important; transition-duration: 0.001ms !important; }
        }

        @keyframes sweep {
          0% { background-position: 120% 0; }
          100% { background-position: -20% 0; }
        }
      `}</style>

      {/* Letterbox bars - cinema-frame the whole page */}
      <div className="fixed top-0 left-0 right-0 h-6 md:h-8 bg-black z-30 flex items-center justify-between px-4 md:px-8">
        <span className="fg-mono text-white/40 text-[0.55rem] md:text-[0.6rem] tracking-[2px] uppercase hidden sm:inline">
          Aarambha Motion — Reel 004
        </span>
        <LiveTimecode />
      </div>
      <div
        className="fixed bottom-0 left-0 right-0 h-4 md:h-5 bg-black z-30"
        style={{
          backgroundImage: "radial-gradient(circle, #0a0a0a 35%, transparent 36%)",
          backgroundSize: "16px 100%",
          backgroundPosition: "8px center",
        }}
      />

      {/* Ambient backdrop */}
      <div className="fixed inset-0 z-0 grain">
        {filmsData.map((film) => (
          <motion.img
            key={film.id}
            src={film.image}
            alt=""
            aria-hidden="true"
            initial={false}
            animate={{ opacity: activeId === film.id ? 1 : 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ))}
        {/* Vignette + readability gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.55) 100%), linear-gradient(to bottom, rgba(0,0,0,0.82), rgba(0,0,0,0.7) 40%, rgba(0,0,0,0.9))",
          }}
        />
      </div>

      <div className="relative z-10 pt-16 md:pt-20 pb-14 px-6 md:px-16">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-14 md:mb-20"
        >
          <p className="text-white/50 tracking-[6px] text-[0.7rem] fg-syn uppercase mb-3">
            Cinematic Wedding Films
          </p>
          <h1 className="fg-syn text-[clamp(2.5rem,7vw,5.5rem)] tracking-[4px] text-white leading-none">
            MOTION
          </h1>
          <p className="fg-mono text-white/30 text-[0.65rem] tracking-[2px] uppercase mt-4">
            {String(filmsData.length).padStart(2, "0")} films on this reel
          </p>
        </motion.div>

        {/* Index list */}
        <div className="max-w-[1400px] mx-auto border-t border-white/10" onMouseLeave={resetAmbient}>
          {filmsData.map((film, idx) => {
            const isActive = activeId === film.id;
            return (
              <motion.div
                key={film.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => setActiveId(film.id)}
                onClick={() => handlePlay(film)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handlePlay(film);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`Play ${film.title}`}
                className="group relative flex items-center gap-4 md:gap-8 py-7 md:py-10 border-b border-white/10 cursor-pointer outline-none focus-visible:bg-white/5 overflow-hidden"
              >
                {/* Oversized ghost numeral - ties the list back to a physical reel counter */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute right-2 md:right-6 top-1/2 -translate-y-1/2 font-black leading-none transition-all duration-700"
                  style={{
                    fontSize: "clamp(4rem, 13vw, 10rem)",
                    fontFamily: "'Syncopate', sans-serif",
                    color: "transparent",
                    WebkitTextStroke: isActive ? "1px rgba(255,255,255,0.35)" : "1px rgba(255,255,255,0.08)",
                  }}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>

                <span
                  className={`fg-mono relative text-xs md:text-sm tracking-[2px] tabular-nums transition-colors duration-500 ${
                    isActive ? "text-white" : "text-white/30"
                  }`}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>

                <h2
                  className={`relative flex-1 fg-syn text-[clamp(1.3rem,4vw,2.6rem)] tracking-[2px] transition-all duration-500 ${
                    isActive ? "text-white translate-x-2 md:translate-x-4" : "text-white/40"
                  }`}
                  style={
                    isActive
                      ? {
                          backgroundImage:
                            "linear-gradient(110deg, #fff 30%, #fff8 50%, #fff 70%)",
                          backgroundSize: "220% 100%",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          animation: "sweep 2.2s ease-in-out infinite",
                        }
                      : undefined
                  }
                >
                  {film.title}
                </h2>

                {film.featured && (
                  <span
                    className={`relative hidden sm:inline fg-mono text-[0.6rem] tracking-[2px] uppercase border rounded-full px-3 py-1 transition-all duration-500 ${
                      isActive ? "opacity-100 text-white border-white/40" : "opacity-0 border-white/20"
                    }`}
                  >
                    Featured
                  </span>
                )}

                {isActive && (
                  <span className="relative hidden md:flex items-center gap-1.5 fg-mono text-[0.6rem] tracking-[2px] uppercase text-[var(--rec)]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--rec)] animate-pulse" />
                    Now Playing
                  </span>
                )}

                <span
                  className={`relative fg-mono text-xs md:text-sm tracking-[2px] tabular-nums transition-colors duration-500 ${
                    isActive ? "text-white/70" : "text-white/25"
                  }`}
                >
                  {film.duration}
                </span>

                <span
                  className={`relative flex items-center justify-center w-9 h-9 md:w-11 md:h-11 rounded-full border transition-all duration-500 ${
                    isActive
                      ? "border-white bg-white text-black scale-100 opacity-100"
                      : "border-white/20 text-white/40 scale-90 opacity-0 sm:opacity-100"
                  }`}
                >
                  <Play className="w-3.5 h-3.5 md:w-4 md:h-4 fill-current ml-0.5" />
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* Footer */}
        <footer className="w-full text-center mt-20">
          <span className="text-white/30 fg-syn text-[0.7rem] tracking-[2px]">
            &copy; 2026 Aarambha Moments.
          </span>
        </footer>
      </div>

      <AnimatePresence>
        {selectedFilm && <VideoModal film={selectedFilm} onClose={closeModal} />}
      </AnimatePresence>
    </main>
  );
}