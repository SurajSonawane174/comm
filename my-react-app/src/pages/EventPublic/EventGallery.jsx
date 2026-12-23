import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useGesture } from '@use-gesture/react';
import { animated, useSpring, config } from '@react-spring/web';

/*
  DESIGN NOTES
  ------------
  Palette:  ivory #FAF8F3 · ink #16130F · oxblood #6E1423 (accent, sparing) ·
            aged gold #B08D34 (hairlines only) · stone #8B857A (secondary text)
  Type:     "Cormorant Garamond" for display/numerals, system sans for UI labels

  GRID
  ----
  CSS `columns-*` (the old approach) forces every image in a column to share
  the exact same width — only height varies. That reads flat and "gridded"
  no matter how premium the chrome around it looks.

  This version uses a real CSS Grid with a fixed row unit. Each tile:
    - gets a `gridRowEnd: span N` computed from its own aspect ratio once the
      image loads, so tall photos are genuinely taller, not just cropped.
    - some tiles are marked `size: 'lg'` and span 2 grid columns, so a few
      images are physically wider than the rest — real width variation,
      not just height variation.
  The result is an actual editorial, uneven layout instead of a uniform grid.
*/

const ROW = 8;   // px, the grid's row unit
const GAP = 20;  // px, must match the grid's `gap`

// --- Ultra-Thin Editorial Icons (Stroke Width 1) ---
const IconHeart = ({ liked, className = 'w-4 h-4 md:w-[18px] md:h-[18px]' }) => (
  <svg className={`${className} transition-all duration-500 ${liked ? 'text-[#B4384A] fill-[#B4384A] scale-110' : 'text-white fill-none'}`} viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
  </svg>
);
const IconExpand = () => (
  <svg className="w-[18px] h-[18px] text-white/80" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
  </svg>
);
const IconDownload = () => (
  <svg className="w-4 h-4 md:w-[18px] md:h-[18px] text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
  </svg>
);
const IconClose = () => (
  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M6 18L18 6M6 6l12 12" />
  </svg>
);
const IconCheck = () => (
  <svg className="w-3.5 h-3.5 text-[#16130F]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

const withParam = (url, key, value) => {
  const hasKey = new RegExp(`([?&])${key}=[^&]*`).test(url);
  return hasKey ? url.replace(new RegExp(`([?&])${key}=[^&]*`), `$1${key}=${value}`) : `${url}&${key}=${value}`;
};

// CRITICAL FIX: Delete height and crop params so the full view is never cropped
const getHighResUrl = (url) => {
  try {
    const urlObj = new URL(url);
    urlObj.searchParams.set('w', '2400');
    urlObj.searchParams.set('q', '100');
    urlObj.searchParams.delete('h');   // Remove height limit
    urlObj.searchParams.delete('fit'); // Remove crop command
    return urlObj.toString();
  } catch (e) {
    return withParam(withParam(url, 'w', 2400), 'q', 100);
  }
};
const getBlurUrl = (url) => withParam(withParam(withParam(url, 'w', 32), 'q', 40), 'blur', 40);

const CAPTIONS = {
  Wedding: ['The pheras', 'A quiet exchange', 'Under the mandap', 'The final round'],
  Haldi: ['Turmeric hands', 'Golden hour, literally', 'Laughter mid-ritual'],
  Engagement: ['The first yes', 'Rings exchanged'],
  Sangeet: ['Mid-step', 'The dance floor erupts', 'Rehearsed for weeks'],
  Mehendi: ['Still drying', 'Patterns and patience'],
  Reception: ['The entrance', 'First dance'],
};

// NOTE: reusing a small set of verified source photos with different crops
// (portrait / landscape / square) to guarantee working URLs in this demo —
// swap `url` for your own asset per item when wiring up real photos.
const BASE = {
  bride1: 'https://images.unsplash.com/photo-1519741497674-611481863552',
  haldi1: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a',
  engage1: 'https://images.unsplash.com/photo-1606800052052-a08af7148866',
  wedding2: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc',
  sangeet1: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74',
  haldi2: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622',
};
const shot = (base, w, h) => `${base}?w=${w}&h=${h}&fit=crop&q=80`;

const INITIAL_MEDIA = [
  { id: 1, category: 'Wedding', size: 'lg', url: shot(BASE.bride1, 1600, 950), liked: false, likesCount: 124 },
  { id: 2, category: 'Haldi', size: 'md', url: shot(BASE.haldi1, 800, 1100), liked: true, likesCount: 89 },
  { id: 3, category: 'Engagement', size: 'md', url: shot(BASE.engage1, 800, 800), liked: false, likesCount: 42 },
  { id: 4, category: 'Wedding', size: 'md', url: shot(BASE.wedding2, 800, 1050), liked: false, likesCount: 215 },
  { id: 5, category: 'Sangeet', size: 'md', url: shot(BASE.sangeet1, 800, 560), liked: false, likesCount: 56 },
  { id: 6, category: 'Haldi', size: 'md', url: shot(BASE.haldi2, 800, 900), liked: false, likesCount: 78 },
  { id: 7, category: 'Mehendi', size: 'md', url: shot(BASE.haldi1, 800, 600), liked: false, likesCount: 63 },
  { id: 8, category: 'Wedding', size: 'lg', url: shot(BASE.wedding2, 1600, 1000), liked: false, likesCount: 301 },
  { id: 9, category: 'Reception', size: 'md', url: shot(BASE.sangeet1, 800, 1000), liked: false, likesCount: 47 },
  { id: 10, category: 'Engagement', size: 'md', url: shot(BASE.engage1, 800, 560), liked: false, likesCount: 29 },
  { id: 11, category: 'Sangeet', size: 'lg', url: shot(BASE.sangeet1, 1600, 900), liked: false, likesCount: 112 },
  { id: 12, category: 'Haldi', size: 'md', url: shot(BASE.haldi2, 800, 1150), liked: false, likesCount: 84 },
  { id: 13, category: 'Wedding', size: 'md', url: shot(BASE.bride1, 800, 620), liked: false, likesCount: 198 },
  { id: 14, category: 'Mehendi', size: 'md', url: shot(BASE.haldi1, 800, 980), liked: false, likesCount: 51 },
];

export default function UltraPremiumGallery() {
  const { eventId } = useParams();
  const [activeCategory, setActiveCategory] = useState('All');
  const [isLoaded, setIsLoaded] = useState(false);
  const [viewerIndex, setViewerIndex] = useState(-1);
  const [loadedIds, setLoadedIds] = useState(() => new Set());
  const [selectMode, setSelectMode] = useState(false);
  const [selected, setSelected] = useState(() => new Set());
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0, visible: false });
  const [rowSpans, setRowSpans] = useState({});
  const [media, setMedia] = useState(INITIAL_MEDIA);

  const gridRef = useRef(null);
  const tileRefs = useRef({});
  const ratios = useRef({}); // id -> naturalHeight / naturalWidth

  useEffect(() => { setIsLoaded(true); window.scrollTo(0, 0); }, []);

  const categories = ['All', 'Engagement', 'Mehendi', 'Haldi', 'Sangeet', 'Wedding', 'Reception'];
  const filteredMedia = activeCategory === 'All' ? media : media.filter(item => item.category === activeCategory);
  const totalLikes = useMemo(() => media.reduce((sum, m) => sum + (m.liked ? 1 : 0), 0), [media]);

  const captionFor = (item, idx) => {
    const pool = CAPTIONS[item.category] || [];
    return pool[idx % Math.max(pool.length, 1)] || item.category;
  };

  // --- dynamic masonry: recompute each tile's row-span from its real aspect ratio + rendered width
  const recalcAll = useCallback(() => {
    setRowSpans(prev => {
      const next = { ...prev };
      Object.entries(tileRefs.current).forEach(([id, el]) => {
        const ratio = ratios.current[id];
        if (!el || !ratio) return;
        const width = el.getBoundingClientRect().width;
        if (!width) return;
        const height = width * ratio;
        next[id] = Math.max(6, Math.ceil((height + GAP) / (ROW + GAP)));
      });
      return next;
    });
  }, []);

  useEffect(() => {
    const el = gridRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    let raf;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(recalcAll);
    });
    ro.observe(el);
    return () => { ro.disconnect(); cancelAnimationFrame(raf); };
  }, [recalcAll]);

  useEffect(() => {
    const t = setTimeout(recalcAll, 0);
    return () => clearTimeout(t);
  }, [activeCategory, recalcAll]);

  const onImageLoad = useCallback((item, e) => {
    ratios.current[item.id] = e.target.naturalHeight / e.target.naturalWidth;
    setLoadedIds(prev => new Set(prev).add(item.id));
    recalcAll();
  }, [recalcAll]);

  const toggleLike = useCallback((id) => {
    setMedia(prev => prev.map(item => {
      if (item.id === id) {
        const isNowLiked = !item.liked;
        return { ...item, liked: isNowLiked, likesCount: item.likesCount + (isNowLiked ? 1 : -1) };
      }
      return item;
    }));
  }, []);

  const downloadImage = useCallback((url) => {
    const filename = `collection-${eventId}-${url.split('?')[0].split('/').pop()}.jpg`;
    const link = document.createElement('a');
    link.href = getHighResUrl(url);
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [eventId]);

  const toggleSelected = useCallback((id) => {
    setSelected(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  const downloadSelected = useCallback(() => {
    media.filter(m => selected.has(m.id)).forEach(m => downloadImage(m.url));
    setSelected(new Set());
    setSelectMode(false);
  }, [media, selected, downloadImage]);

  const closeViewer = () => setViewerIndex(-1);

  const viewerRef = useRef(null);
  const [{ x, y, zoom }, setSpring] = useSpring(() => ({ x: 0, y: 0, zoom: 1, config: config.slow }));
  const currentImage = viewerIndex >= 0 ? filteredMedia[viewerIndex] : null;

  const bindGesture = useGesture({
    onWheel: ({ event, delta: [, dy], memo: [, startZoom] = [, 1] }) => {
      if (viewerIndex < 0) return;
      event.preventDefault();
      const newZoom = Math.min(Math.max(1, startZoom + dy * -0.005), 5);
      setSpring({ zoom: newZoom });
      return [, newZoom];
    },
    onPinch: ({ event, offset: [d] }) => {
      if (viewerIndex < 0) return;
      event.preventDefault();
      setSpring({ zoom: 1 + d / 150 });
    },
    onDrag: ({ offset: [mx, my], active, event }) => {
      if (viewerIndex < 0) return;
      if (zoom.get() > 1) {
        event.stopPropagation();
        setSpring({ x: active ? mx : 0, y: active ? my : 0 });
      }
    }
  }, { drag: { from: () => [x.get(), y.get()] }, pinch: { scaleBounds: { min: 1, max: 5 } } });

  useEffect(() => {
    if (viewerIndex >= 0) setSpring({ x: 0, y: 0, zoom: 1 });
  }, [viewerIndex, setSpring]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (viewerIndex < 0) return;
      if (e.key === 'ArrowRight') setViewerIndex(prev => (prev + 1) % filteredMedia.length);
      if (e.key === 'ArrowLeft') setViewerIndex(prev => (prev - 1 + filteredMedia.length) % filteredMedia.length);
      if (e.key === 'Escape') closeViewer();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewerIndex, filteredMedia.length]);

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#16130F] font-sans selection:bg-[#16130F] selection:text-[#FAF8F3] relative">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,400&family=Inter:wght@300;400;500&display=swap');
        .font-display { font-family: 'Cormorant Garamond', serif; }
        html { scroll-behavior: smooth; }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(28px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fadeInUp { animation: fadeInUp 1.1s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-fill-both { animation-fill-mode: both; }
        .grain-overlay {
          position: fixed; inset: 0; pointer-events: none; z-index: 60; opacity: 0.035; mix-blend-mode: multiply;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
        }
        .cursor-follow { transition: transform 0.15s ease-out, opacity 0.3s ease; }
        .masonry-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          grid-auto-rows: ${ROW}px;
          gap: ${GAP}px;
        }
        @media (min-width: 640px)  { .masonry-grid { grid-template-columns: repeat(3, 1fr); } }
        @media (min-width: 1024px) { .masonry-grid { grid-template-columns: repeat(4, 1fr); } }
        @media (min-width: 1280px) { .masonry-grid { grid-template-columns: repeat(5, 1fr); } }
        @media (prefers-reduced-motion: reduce) {
          .animate-fadeInUp { animation: none; opacity: 1; }
        }
      `}</style>

      <div className="grain-overlay" />

      {/* Custom follow cursor — desktop only */}
      <div
        className="cursor-follow hidden md:flex fixed z-[70] w-16 h-16 rounded-full border border-[#B08D34]/50 items-center justify-center pointer-events-none"
        style={{
          left: cursorPos.x - 32,
          top: cursorPos.y - 32,
          opacity: cursorPos.visible ? 1 : 0,
          transform: `scale(${cursorPos.visible ? 1 : 0.6})`,
        }}
      >
        <span className="font-display italic text-[11px] tracking-wide text-[#B08D34]">view</span>
      </div>

      {/* Header */}
      <header className={`sticky top-0 z-40 bg-[#FAF8F3]/90 backdrop-blur-xl border-b border-[#16130F]/[0.06] transition-all duration-[1200ms] ease-out ${isLoaded ? 'opacity-100' : 'opacity-0 -translate-y-4'}`}>
        <div className="max-w-[1800px] mx-auto px-6 md:px-16 h-20 md:h-24 flex items-center justify-between">
          <Link to={`/event/${eventId}`} className="group flex flex-col">
            <h2 className="font-display text-2xl md:text-3xl tracking-[0.15em] text-[#16130F]/85 font-medium">
              R <span className="italic text-[#B08D34]/70 mx-2">&</span> P
            </h2>
          </Link>
          <div className="flex items-center gap-6 md:gap-8">
            {totalLikes > 0 && (
              <div className="hidden sm:flex items-center gap-2 text-[10px] tracking-[0.25em] uppercase text-[#8B857A]">
                <IconHeart liked className="w-3 h-3 text-[#B4384A] fill-[#B4384A]" />
                <span>{totalLikes} favorited</span>
              </div>
            )}
            <button
              onClick={() => { setSelectMode(v => !v); setSelected(new Set()); }}
              className="text-[9px] md:text-[10px] tracking-[0.3em] uppercase text-[#8B857A] hover:text-[#16130F] transition-colors duration-500"
            >
              {selectMode ? 'Cancel' : 'Select'}
            </button>
            <Link to={`/event/${eventId}/login`} className="group flex items-center gap-3 cursor-pointer">
              <span className="text-[9px] md:text-[10px] tracking-[0.3em] uppercase text-[#8B857A] transition-colors duration-500 group-hover:text-[#16130F]">Client Portal</span>
              <div className="w-1 h-1 bg-[#B08D34]/50 rounded-full group-hover:bg-[#B08D34] transition-colors duration-500" />
            </Link>
          </div>
        </div>
      </header>

      {/* Editorial hero */}
      <section className={`max-w-[1800px] mx-auto px-6 md:px-16 pt-16 md:pt-24 pb-10 transition-all duration-[1300ms] delay-150 ease-out ${isLoaded ? 'opacity-100 transform-none' : 'opacity-0 translate-y-6'}`}>
        <p className="text-[10px] tracking-[0.35em] uppercase text-[#B08D34] mb-5">The Collection</p>
        <h1 className="font-display italic text-4xl md:text-6xl leading-[1.05] text-[#16130F] max-w-2xl">
          Riya &amp; Param
        </h1>
        <div className="flex items-center gap-4 mt-6">
          <div className="w-10 h-[1px] bg-[#B08D34]/60" />
          <p className="text-[11px] md:text-xs tracking-[0.2em] uppercase text-[#8B857A]">
            Udaipur · November 2026 · {media.length} moments
          </p>
        </div>
      </section>

      {/* Filter navigation */}
      <div className={`max-w-[1800px] mx-auto px-6 md:px-16 mb-16 transition-all duration-[1300ms] delay-300 ease-out ${isLoaded ? 'opacity-100 transform-none' : 'opacity-0 translate-y-6'}`}>
        <div className="flex space-x-10 md:space-x-12 border-b border-[#16130F]/[0.06] pb-5 overflow-x-auto scrollbar-hide min-w-max">
          {categories.map((category) => (
            <button key={category} onClick={() => setActiveCategory(category)} className="relative group pb-2">
              <span className={`text-[10px] md:text-xs tracking-[0.25em] uppercase transition-colors duration-700 whitespace-nowrap ${activeCategory === category ? 'text-[#16130F]' : 'text-[#8B857A] group-hover:text-[#16130F]/70'}`}>{category}</span>
              <div className="absolute bottom-0 left-0 w-full h-[1px] bg-transparent">
                <div className={`absolute top-0 left-1/2 -translate-x-1/2 h-full bg-[#B08D34] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${activeCategory === category ? 'w-full' : 'w-0 group-hover:w-1/3'}`} />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Dynamic masonry grid — variable width AND height tiles */}
      <main className={`max-w-[1800px] mx-auto px-6 md:px-16 pb-40 transition-all duration-[1300ms] delay-500 ease-out ${isLoaded ? 'opacity-100 transform-none' : 'opacity-0 translate-y-8'}`}>
        <div ref={gridRef} className="masonry-grid">
          {filteredMedia.map((item, index) => {
            const isSelected = selected.has(item.id);
            const isImgLoaded = loadedIds.has(item.id);
            const span = rowSpans[item.id] || 45; // sensible default before measured
            return (
              <div
                key={item.id}
                ref={(el) => { tileRefs.current[item.id] = el; }}
                className="group animate-fadeInUp animate-fill-both"
                style={{
                  gridColumn: item.size === 'lg' ? 'span 2' : 'span 1',
                  gridRowEnd: `span ${span}`,
                  animationDelay: `${index * 90}ms`,
                }}
                onMouseMove={(e) => setCursorPos({ x: e.clientX, y: e.clientY, visible: !selectMode })}
                onMouseLeave={() => setCursorPos(prev => ({ ...prev, visible: false }))}
                onClick={() => selectMode ? toggleSelected(item.id) : setViewerIndex(index)}
                onDoubleClick={(e) => { e.stopPropagation(); if (!selectMode) toggleLike(item.id); }}
              >
                <div className={`relative w-full h-full overflow-hidden bg-[#16130F]/5 rounded-[2px] md:cursor-none cursor-pointer ${isSelected ? 'ring-1 ring-[#B08D34] ring-offset-2 ring-offset-[#FAF8F3]' : ''}`}>
                  {/* blur-up placeholder */}
                  <img
                    src={getBlurUrl(item.url)}
                    aria-hidden="true"
                    className={`absolute inset-0 w-full h-full object-cover scale-105 transition-opacity duration-700 ${isImgLoaded ? 'opacity-0' : 'opacity-100'}`}
                  />
                  <img
                    src={item.url}
                    alt={item.category}
                    onLoad={(e) => onImageLoad(item, e)}
                    className={`absolute inset-0 w-full h-full object-cover transform transition-all duration-[1800ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] pointer-events-none ${isImgLoaded ? 'opacity-100' : 'opacity-0'}`}
                    loading="lazy"
                  />

                  {selectMode && (
                    <div className={`absolute top-4 left-4 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 ${isSelected ? 'bg-[#B08D34]' : 'bg-white/25 backdrop-blur-sm border border-white/60'}`}>
                      {isSelected && <IconCheck />}
                    </div>
                  )}

                  {!selectMode && (
                    <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-in-out flex flex-col justify-between p-5 md:p-6">
                      <div className="self-end translate-y-4 group-hover:translate-y-0 transition-transform duration-700 ease-out opacity-0 group-hover:opacity-100">
                        <IconExpand />
                      </div>
                      <div className="flex items-end justify-between translate-y-2 group-hover:translate-y-0 transition-transform duration-700 ease-out opacity-0 group-hover:opacity-100">
                        <p className="font-display italic text-white text-sm md:text-base drop-shadow-md">
                          {captionFor(item, index)}
                        </p>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={(e) => { e.stopPropagation(); toggleLike(item.id); }}
                            className="transition-transform duration-300 hover:scale-110 focus:outline-none"
                          >
                            <IconHeart liked={item.liked} />
                          </button>
                          <span className="text-white text-xs tracking-widest font-light tabular-nums drop-shadow-md">
                            {item.likesCount}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Batch download bar */}
      <div className={`fixed bottom-0 inset-x-0 z-50 transition-all duration-500 ease-out ${selectMode && selected.size > 0 ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0 pointer-events-none'}`}>
        <div className="max-w-[1800px] mx-auto px-6 md:px-16 pb-6">
          <div className="bg-[#16130F] text-[#FAF8F3] rounded-[2px] px-6 md:px-8 py-4 flex items-center justify-between shadow-2xl">
            <span className="text-xs tracking-[0.2em] uppercase text-[#FAF8F3]/70">
              {selected.size} selected
            </span>
            <button onClick={downloadSelected} className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase hover:text-[#B08D34] transition-colors duration-300">
              <IconDownload /> Download
            </button>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {viewerIndex >= 0 && currentImage && (
        <div ref={viewerRef} className="fixed inset-0 z-[100] bg-[#0B0A08] flex flex-col select-none touch-none overflow-hidden" {...bindGesture()}>

          <div className="absolute top-0 inset-x-0 h-24 z-50 flex items-center justify-between px-6 md:px-12 bg-gradient-to-b from-black/60 to-transparent pointer-events-none">
            <div className="flex items-center gap-4 pointer-events-auto">
              <span className="font-display italic text-white/50 text-sm">
                {captionFor(currentImage, viewerIndex)}
              </span>
              <span className="hidden md:inline text-white/30 tracking-[0.3em] text-[9px] uppercase">
                {String(viewerIndex + 1).padStart(2, '0')} <span className="mx-2 font-light">/</span> {String(filteredMedia.length).padStart(2, '0')}
              </span>
            </div>

            <div className="flex items-center gap-6 md:gap-8 pointer-events-auto">
              <div className="flex items-center gap-3 group/like cursor-pointer" onClick={() => toggleLike(currentImage.id)}>
                <button className="focus:outline-none"><IconHeart liked={currentImage.liked} /></button>
                <span className="text-white/70 text-xs tracking-widest font-light tabular-nums transition-colors group-hover/like:text-white">
                  {currentImage.likesCount}
                </span>
              </div>
              <div className="w-[1px] h-4 bg-white/20" />
              <button onClick={() => downloadImage(currentImage.url)} className="text-white/60 hover:text-white transition-colors duration-300">
                <IconDownload />
              </button>
              <button onClick={closeViewer} className="text-white/60 hover:text-white transition-colors duration-300 ml-4">
                <IconClose />
              </button>
            </div>
          </div>

          <div className="flex-grow flex items-center justify-center relative overflow-hidden h-full w-full">
            <animated.img
              src={getHighResUrl(currentImage.url)}
              alt="Full view"
              className="max-h-[80vh] max-w-[95vw] object-contain cursor-grab active:cursor-grabbing shadow-2xl"
              style={{ x, y, scale: zoom, touchAction: 'none', willChange: 'transform' }}
              loading="eager"
              onDoubleClick={(e) => {
                e.stopPropagation();
                setSpring({ zoom: zoom.get() > 1 ? 1 : 2.5 });
              }}
            />

            <button onClick={() => setViewerIndex(prev => (prev - 1 + filteredMedia.length) % filteredMedia.length)} className="absolute left-4 md:left-12 p-4 text-white/30 hover:text-white transition-colors duration-500 group">
              <svg className="w-8 h-8 md:w-10 md:h-10 transform group-hover:-translate-x-2 transition-transform duration-500 ease-out" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.5} d="M15 19l-7-7 7-7" /></svg>
            </button>
            <button onClick={() => setViewerIndex(prev => (prev + 1) % filteredMedia.length)} className="absolute right-4 md:left-auto md:right-12 p-4 text-white/30 hover:text-white transition-colors duration-500 group">
              <svg className="w-8 h-8 md:w-10 md:h-10 transform group-hover:translate-x-2 transition-transform duration-500 ease-out" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.5} d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>

          {/* Filmstrip */}
          <div className="relative z-50 pb-6 md:pb-8 pt-2">
            <div className="flex justify-center gap-2 md:gap-3 overflow-x-auto scrollbar-hide px-6">
              {filteredMedia.map((item, i) => (
                <button
                  key={item.id}
                  onClick={() => setViewerIndex(i)}
                  className={`relative flex-shrink-0 w-14 h-14 md:w-16 md:h-16 overflow-hidden transition-all duration-300 ${i === viewerIndex ? 'opacity-100 ring-1 ring-[#B08D34]' : 'opacity-40 hover:opacity-70'}`}
                >
                  <img src={item.url} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
            <p className="text-center text-[9px] tracking-[0.25em] uppercase text-white/20 mt-4">
              Arrow keys to navigate · Esc to close · Double-tap to zoom
            </p>
          </div>
        </div>
      )}
    </div>
  );
}