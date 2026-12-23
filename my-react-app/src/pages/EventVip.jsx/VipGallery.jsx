import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGesture } from '@use-gesture/react';
import { animated, useSpring, config } from '@react-spring/web';

/*
  VIP GALLERY (Tier 2)
  ---------------------
  Same visual language as the public gallery (ivory / ink / oxblood / aged
  gold, Cormorant Garamond display type) plus the two VIP-only features:

  1. Face filter rail — chips for each detected person. Selecting more
     people WIDENS the result set (any-selected-person match) by default,
     with an "All selected" toggle for the narrower intersection.
  2. Upload + "Find My Photos" (selfie scan) as floating actions, each in
     its own modal.
  3. Event category filter below the face rail.
  4. Like counters restored across the gallery.
*/

const ROW = 8;
const GAP = 20;

// ---------- Icons ----------
const IconClose = ({ className = 'w-6 h-6' }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M6 18L18 6M6 6l12 12" /></svg>
);
const IconUpload = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-8-4V4m0 0L8 8m4-4l4 4" /></svg>
);
const IconFace = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 9h.01M9 9h.01M9 15c.85.63 1.885 1 3 1s2.15-.37 3-1M12 3a9 9 0 100 18 9 9 0 000-18z" /></svg>
);
const IconCamera = () => (
  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><circle cx="12" cy="13" r="3.5" strokeWidth={1} /></svg>
);
const IconDownload = () => (
  <svg className="w-[18px] h-[18px] text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
);
const IconTrash = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M6 7h12M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2m-7 0l1 12a1 1 0 001 1h4a1 1 0 001-1l1-12" /></svg>
);
const IconCheck = () => (
  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
);
const IconHeart = ({ liked, className = 'w-4 h-4 md:w-[18px] md:h-[18px]' }) => (
  <svg className={`${className} transition-all duration-500 ${liked ? 'text-[#B4384A] fill-[#B4384A] scale-110' : 'text-white fill-none'}`} viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
  </svg>
);

const withParam = (url, key, value) => {
  const re = new RegExp(`([?&])${key}=[^&]*`);
  return re.test(url) ? url.replace(re, `$1${key}=${value}`) : `${url}&${key}=${value}`;
};
const highRes = (url) => withParam(withParam(url, 'w', 2400), 'q', 100);
const blurUrl = (url) => withParam(withParam(withParam(url, 'w', 32), 'q', 40), 'blur', 40);

// ---------- Mock data ----------
const PEOPLE = [
  { id: 'p1', name: 'Riya', role: 'Bride', avatar: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=200&h=200&fit=crop&q=80' },
  { id: 'p2', name: 'Param', role: 'Groom', avatar: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=200&h=200&fit=crop&q=80' },
  { id: 'p3', name: 'Meera', role: 'Sister', avatar: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=200&h=200&fit=crop&q=80' },
  { id: 'p4', name: 'Aryan', role: 'Cousin', avatar: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=200&h=200&fit=crop&q=80' },
  { id: 'p5', name: 'Kabir', role: 'Friend', avatar: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?w=200&h=200&fit=crop&q=80' },
  { id: 'p6', name: 'Sana', role: 'Cousin', avatar: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=200&h=200&fit=crop&q=80' },
];

const BASE = {
  bride1: 'https://images.unsplash.com/photo-1519741497674-611481863552',
  haldi1: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a',
  engage1: 'https://images.unsplash.com/photo-1606800052052-a08af7148866',
  wedding2: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc',
  sangeet1: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74',
  haldi2: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622',
};
const shot = (base, w, h) => `${base}?w=${w}&h=${h}&fit=crop&q=80`;

const PHOTOS = [
  { id: 1, category: 'Wedding', size: 'lg', url: shot(BASE.bride1, 1600, 950), faces: ['p1', 'p2'], liked: false, likesCount: 124 },
  { id: 2, category: 'Haldi', size: 'md', url: shot(BASE.haldi1, 800, 1100), faces: ['p1', 'p3'], liked: true, likesCount: 89 },
  { id: 3, category: 'Engagement', size: 'md', url: shot(BASE.engage1, 800, 800), faces: ['p1', 'p2'], liked: false, likesCount: 42 },
  { id: 4, category: 'Wedding', size: 'md', url: shot(BASE.wedding2, 800, 1050), faces: ['p2', 'p4'], liked: false, likesCount: 215 },
  { id: 5, category: 'Sangeet', size: 'md', url: shot(BASE.sangeet1, 800, 560), faces: ['p3', 'p5', 'p6'], liked: false, likesCount: 56 },
  { id: 6, category: 'Haldi', size: 'md', url: shot(BASE.haldi2, 800, 900), faces: ['p1'], liked: false, likesCount: 78 },
  { id: 7, category: 'Mehendi', size: 'md', url: shot(BASE.haldi1, 800, 600), faces: ['p1', 'p6'], liked: false, likesCount: 63 },
  { id: 8, category: 'Wedding', size: 'lg', url: shot(BASE.wedding2, 1600, 1000), faces: ['p1', 'p2', 'p3', 'p4'], liked: false, likesCount: 301 },
  { id: 9, category: 'Reception', size: 'md', url: shot(BASE.sangeet1, 800, 1000), faces: ['p2', 'p5'], liked: false, likesCount: 47 },
  { id: 10, category: 'Engagement', size: 'md', url: shot(BASE.engage1, 800, 560), faces: ['p2'], liked: false, likesCount: 29 },
  { id: 11, category: 'Sangeet', size: 'lg', url: shot(BASE.sangeet1, 1600, 900), faces: ['p4', 'p5', 'p6'], liked: false, likesCount: 112 },
  { id: 12, category: 'Haldi', size: 'md', url: shot(BASE.haldi2, 800, 1150), faces: ['p3', 'p1'], liked: false, likesCount: 84 },
  { id: 13, category: 'Wedding', size: 'md', url: shot(BASE.bride1, 800, 620), faces: ['p1', 'p2', 'p6'], liked: false, likesCount: 198 },
  { id: 14, category: 'Mehendi', size: 'md', url: shot(BASE.haldi1, 800, 980), faces: ['p3', 'p6'], liked: false, likesCount: 51 },
];

export default function VipGallery() {
  const { eventId } = useParams();
  const navigate = useNavigate();

  const [isLoaded, setIsLoaded] = useState(false);
  const [media, setMedia] = useState(PHOTOS); // Using state so we can track likes
  const [selectedPeople, setSelectedPeople] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All'); // Added Category Filter state
  const [matchMode, setMatchMode] = useState('any');
  const [viewerIndex, setViewerIndex] = useState(-1);
  const [loadedIds, setLoadedIds] = useState(() => new Set());
  const [rowSpans, setRowSpans] = useState({});
  const [showUpload, setShowUpload] = useState(false);
  const [showFindFaces, setShowFindFaces] = useState(false);

  const gridRef = useRef(null);
  const tileRefs = useRef({});
  const ratios = useRef({});

  const categories = ['All', 'Engagement', 'Mehendi', 'Haldi', 'Sangeet', 'Wedding', 'Reception'];

  useEffect(() => { setIsLoaded(true); window.scrollTo(0, 0); }, []);

  const peopleWithCounts = useMemo(
    () => PEOPLE.map(p => ({ ...p, count: media.filter(ph => ph.faces.includes(p.id)).length })),
    [media]
  );

  const filteredPhotos = useMemo(() => {
    let result = media;
    
    // 1. Filter by Category
    if (activeCategory !== 'All') {
      result = result.filter(ph => ph.category === activeCategory);
    }
    
    // 2. Filter by Faces
    if (selectedPeople.length > 0) {
      result = result.filter(ph =>
        matchMode === 'any'
          ? ph.faces.some(f => selectedPeople.includes(f))
          : selectedPeople.every(id => ph.faces.includes(id))
      );
    }

    return result;
  }, [media, selectedPeople, matchMode, activeCategory]);

  const totalLikes = useMemo(() => media.reduce((sum, m) => sum + (m.liked ? 1 : 0), 0), [media]);

  const toggleLike = useCallback((id) => {
    setMedia(prev => prev.map(item => {
      if (item.id === id) {
        const isNowLiked = !item.liked;
        return { ...item, liked: isNowLiked, likesCount: item.likesCount + (isNowLiked ? 1 : -1) };
      }
      return item;
    }));
  }, []);

  const togglePerson = useCallback((id) => {
    setSelectedPeople(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  }, []);

  const clearFilter = () => { setSelectedPeople([]); setMatchMode('any'); };

  // ---------- masonry sizing ----------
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
    const ro = new ResizeObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(recalcAll); });
    ro.observe(el);
    return () => { ro.disconnect(); cancelAnimationFrame(raf); };
  }, [recalcAll]);

  useEffect(() => { const t = setTimeout(recalcAll, 0); return () => clearTimeout(t); }, [filteredPhotos, recalcAll]);

  const onImageLoad = useCallback((item, e) => {
    ratios.current[item.id] = e.target.naturalHeight / e.target.naturalWidth;
    setLoadedIds(prev => new Set(prev).add(item.id));
    recalcAll();
  }, [recalcAll]);

  const downloadImage = useCallback((url, id) => {
    const link = document.createElement('a');
    link.href = highRes(url);
    link.download = `vip-collection-${eventId}-${id}.jpg`;
    document.body.appendChild(link); link.click(); document.body.removeChild(link);
  }, [eventId]);

  const handleLogout = () => {
    try { localStorage.removeItem('vipToken'); } catch (e) {}
    navigate(`/event/${eventId}`);
  };

  // ---------- lightbox ----------
  const [{ x, y, zoom }, setSpring] = useSpring(() => ({ x: 0, y: 0, zoom: 1, config: config.slow }));
  const currentPhoto = viewerIndex >= 0 ? filteredPhotos[viewerIndex] : null;
  const bindGesture = useGesture({
    onWheel: ({ event, delta: [, dy], memo: [, startZoom] = [, 1] }) => {
      if (viewerIndex < 0) return;
      event.preventDefault();
      const nz = Math.min(Math.max(1, startZoom + dy * -0.005), 5);
      setSpring({ zoom: nz });
      return [, nz];
    },
    onDrag: ({ offset: [mx, my], active, event }) => {
      if (viewerIndex < 0 || zoom.get() <= 1) return;
      event.stopPropagation();
      setSpring({ x: active ? mx : 0, y: active ? my : 0 });
    },
  }, { drag: { from: () => [x.get(), y.get()] } });

  useEffect(() => { if (viewerIndex >= 0) setSpring({ x: 0, y: 0, zoom: 1 }); }, [viewerIndex, setSpring]);

  useEffect(() => {
    const onKey = (e) => {
      if (viewerIndex < 0) return;
      if (e.key === 'ArrowRight') setViewerIndex(p => (p + 1) % filteredPhotos.length);
      if (e.key === 'ArrowLeft') setViewerIndex(p => (p - 1 + filteredPhotos.length) % filteredPhotos.length);
      if (e.key === 'Escape') setViewerIndex(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [viewerIndex, filteredPhotos.length]);

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#16130F] font-sans relative">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,400&family=Inter:wght@300;400;500&display=swap');
        .font-display { font-family: 'Cormorant Garamond', serif; }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fadeInUp { animation: fadeInUp 1s cubic-bezier(0.16,1,0.3,1) forwards; animation-fill-mode: both; }
        .masonry-grid { display: grid; grid-template-columns: repeat(2, 1fr); grid-auto-rows: ${ROW}px; gap: ${GAP}px; }
        @media (min-width: 640px)  { .masonry-grid { grid-template-columns: repeat(3, 1fr); } }
        @media (min-width: 1024px) { .masonry-grid { grid-template-columns: repeat(4, 1fr); } }
        @media (min-width: 1280px) { .masonry-grid { grid-template-columns: repeat(5, 1fr); } }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        @media (prefers-reduced-motion: reduce) { .animate-fadeInUp { animation: none; opacity: 1; } }
      `}</style>

      {/* Header */}
      <header className={`sticky top-0 z-40 bg-[#FAF8F3]/90 backdrop-blur-xl border-b border-[#16130F]/[0.06] transition-all duration-1000 ease-out ${isLoaded ? 'opacity-100' : 'opacity-0 -translate-y-4'}`}>
        <div className="max-w-[1800px] mx-auto px-6 md:px-16 h-20 md:h-24 flex items-center justify-between">
          <h2 className="font-display text-2xl md:text-3xl tracking-[0.15em] text-[#16130F]/85 font-medium">
            R <span className="italic text-[#B08D34]/70 mx-2">&</span> P
          </h2>
          <div className="flex items-center gap-4 md:gap-6">
            {totalLikes > 0 && (
              <div className="hidden sm:flex items-center gap-2 text-[10px] tracking-[0.25em] uppercase text-[#8B857A]">
                <IconHeart liked className="w-3 h-3 text-[#B4384A] fill-[#B4384A]" />
                <span>{totalLikes} favorited</span>
              </div>
            )}
            <span className="flex items-center gap-2 text-[9px] md:text-[10px] tracking-[0.25em] uppercase bg-[#16130F] text-[#FAF8F3] px-4 py-2 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B08D34]" /> Welcome, VIP Guest
            </span>
            <button onClick={handleLogout} className="text-[9px] md:text-[10px] tracking-[0.3em] uppercase text-[#8B857A] hover:text-[#16130F] transition-colors duration-500">
              Log Out
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className={`max-w-[1800px] mx-auto px-6 md:px-16 pt-14 md:pt-20 pb-8 transition-all duration-1000 delay-150 ease-out ${isLoaded ? 'opacity-100 transform-none' : 'opacity-0 translate-y-6'}`}>
        <p className="text-[10px] tracking-[0.35em] uppercase text-[#B08D34] mb-4">VIP Collection</p>
        <h1 className="font-display italic text-3xl md:text-5xl leading-[1.05] text-[#16130F] max-w-2xl">
          Every photo, sorted by who's in it
        </h1>
      </section>

      {/* Face filter rail */}
      <section className={`max-w-[1800px] mx-auto px-6 md:px-16 mb-4 transition-all duration-1000 delay-300 ease-out ${isLoaded ? 'opacity-100 transform-none' : 'opacity-0 translate-y-6'}`}>
        <p className="text-[10px] tracking-[0.25em] uppercase text-[#8B857A] mb-4">Filter by who's in the photo</p>
        <div className="flex gap-5 md:gap-6 overflow-x-auto scrollbar-hide pb-3">
          <button onClick={clearFilter} className="flex-shrink-0 flex flex-col items-center gap-2 group">
            <div className={`w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center border transition-all duration-300 ${selectedPeople.length === 0 ? 'border-[#16130F] bg-[#16130F] text-[#FAF8F3]' : 'border-[#16130F]/15 text-[#8B857A] hover:border-[#16130F]/40'}`}>
              <span className="text-[10px] tracking-widest uppercase">All</span>
            </div>
            <span className="text-[10px] tracking-wide text-[#8B857A]">{media.length} photos</span>
          </button>

          {peopleWithCounts.map((person) => {
            const isSelected = selectedPeople.includes(person.id);
            return (
              <button key={person.id} onClick={() => togglePerson(person.id)} className="flex-shrink-0 flex flex-col items-center gap-2">
                <div className={`relative w-14 h-14 md:w-16 md:h-16 rounded-full overflow-hidden transition-all duration-300 ${isSelected ? 'ring-2 ring-[#B08D34] ring-offset-2 ring-offset-[#FAF8F3]' : 'ring-1 ring-[#16130F]/10 opacity-70 hover:opacity-100'}`}>
                  <img src={person.avatar} alt={person.name} className="w-full h-full object-cover" />
                  {isSelected && (
                    <div className="absolute inset-0 bg-[#16130F]/20 flex items-start justify-end p-1">
                      <div className="w-4 h-4 rounded-full bg-[#B08D34] flex items-center justify-center text-white"><IconCheck /></div>
                    </div>
                  )}
                </div>
                <span className={`text-[10px] tracking-wide ${isSelected ? 'text-[#16130F]' : 'text-[#8B857A]'}`}>{person.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active filter summary */}
        {selectedPeople.length > 0 && (
          <div className="flex flex-wrap items-center gap-4 mt-3 pt-3 border-t border-[#16130F]/[0.06]">
            <span className="text-[11px] tracking-wide text-[#8B857A]">
              Showing photos {matchMode === 'any' ? 'with anyone selected' : 'with everyone selected together'}
            </span>
            <div className="flex items-center bg-[#16130F]/5 rounded-full p-1">
              <button onClick={() => setMatchMode('any')} className={`px-3 py-1 text-[10px] tracking-[0.15em] uppercase rounded-full transition-all duration-300 ${matchMode === 'any' ? 'bg-[#16130F] text-[#FAF8F3]' : 'text-[#8B857A]'}`}>Any</button>
              <button onClick={() => setMatchMode('all')} className={`px-3 py-1 text-[10px] tracking-[0.15em] uppercase rounded-full transition-all duration-300 ${matchMode === 'all' ? 'bg-[#16130F] text-[#FAF8F3]' : 'text-[#8B857A]'}`}>All</button>
            </div>
            <button onClick={clearFilter} className="text-[10px] tracking-[0.2em] uppercase text-[#B08D34] hover:text-[#16130F] transition-colors duration-300">Clear filter</button>
          </div>
        )}
      </section>

      {/* Category / Event Filter Navigation (ADDED) */}
      <section className={`max-w-[1800px] mx-auto px-6 md:px-16 mb-8 transition-all duration-1000 delay-[400ms] ease-out ${isLoaded ? 'opacity-100 transform-none' : 'opacity-0 translate-y-6'}`}>
        <p className="text-[10px] tracking-[0.25em] uppercase text-[#8B857A] mb-4 border-t border-[#16130F]/[0.06] pt-5">Filter by event</p>
        <div className="flex space-x-10 md:space-x-12 border-b border-[#16130F]/[0.06] pb-3 overflow-x-auto scrollbar-hide min-w-max">
          {categories.map((category) => (
            <button key={category} onClick={() => setActiveCategory(category)} className="relative group pb-2">
              <span className={`text-[10px] md:text-xs tracking-[0.25em] uppercase transition-colors duration-700 whitespace-nowrap ${activeCategory === category ? 'text-[#16130F]' : 'text-[#8B857A] group-hover:text-[#16130F]/70'}`}>{category}</span>
              <div className="absolute bottom-0 left-0 w-full h-[1px] bg-transparent">
                <div className={`absolute top-0 left-1/2 -translate-x-1/2 h-full bg-[#B08D34] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${activeCategory === category ? 'w-full' : 'w-0 group-hover:w-1/3'}`} />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <main className={`max-w-[1800px] mx-auto px-6 md:px-16 pb-40 transition-all duration-1000 delay-500 ease-out ${isLoaded ? 'opacity-100 transform-none' : 'opacity-0 translate-y-8'}`}>
        {filteredPhotos.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-display italic text-2xl text-[#16130F]/70 mb-3">No matching photos found</p>
            <p className="text-xs tracking-wide text-[#8B857A] mb-6">Try adjusting your face or event filters.</p>
            <button onClick={() => { setMatchMode('any'); setActiveCategory('All'); }} className="text-[10px] tracking-[0.25em] uppercase border-b border-[#B08D34] text-[#16130F] pb-1">Reset Filters</button>
          </div>
        ) : (
          <div ref={gridRef} className="masonry-grid">
            {filteredPhotos.map((item, index) => {
              const isImgLoaded = loadedIds.has(item.id);
              const span = rowSpans[item.id] || 45;
              return (
                <div
                  key={item.id}
                  ref={(el) => { tileRefs.current[item.id] = el; }}
                  className="group animate-fadeInUp cursor-pointer"
                  style={{ gridColumn: item.size === 'lg' ? 'span 2' : 'span 1', gridRowEnd: `span ${span}`, animationDelay: `${index * 80}ms` }}
                  onClick={() => setViewerIndex(index)}
                  onDoubleClick={(e) => { e.stopPropagation(); toggleLike(item.id); }}
                >
                  <div className="relative w-full h-full overflow-hidden bg-[#16130F]/5 rounded-[2px]">
                    <img src={blurUrl(item.url)} aria-hidden="true" className={`absolute inset-0 w-full h-full object-cover scale-105 transition-opacity duration-700 ${isImgLoaded ? 'opacity-0' : 'opacity-100'}`} />
                    <img
                      src={item.url}
                      alt={item.category}
                      onLoad={(e) => onImageLoad(item, e)}
                      className={`absolute inset-0 w-full h-full object-cover transition-all duration-[1500ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] ${isImgLoaded ? 'opacity-100' : 'opacity-0'}`}
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
                      
                      {/* Flex container to organize faces (left) and likes (right) */}
                      <div className="flex justify-between items-end w-full">
                        
                        {/* Faces */}
                        <div className="flex -space-x-2">
                          {item.faces.slice(0, 4).map(fid => {
                            const p = PEOPLE.find(pp => pp.id === fid);
                            return p ? <img key={fid} src={p.avatar} alt={p.name} className="w-6 h-6 rounded-full object-cover ring-2 ring-[#0B0A08]" /> : null;
                          })}
                        </div>
                        
                        {/* Like Counter (RESTORED) */}
                        <div className="flex items-center gap-2">
                          <button onClick={(e) => { e.stopPropagation(); toggleLike(item.id); }} className="transition-transform duration-300 hover:scale-110 focus:outline-none">
                            <IconHeart liked={item.liked} />
                          </button>
                          <span className="text-white text-xs tracking-widest font-light tabular-nums drop-shadow-md">
                            {item.likesCount}
                          </span>
                        </div>

                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Floating VIP actions */}
      <div className="fixed bottom-6 md:bottom-10 right-6 md:right-10 z-40 flex flex-col gap-3">
        <button onClick={() => setShowFindFaces(true)} className="flex items-center gap-3 bg-[#16130F] text-[#FAF8F3] pl-5 pr-6 py-3.5 rounded-full shadow-xl hover:bg-[#2A241C] transition-colors duration-300">
          <IconFace /><span className="text-[11px] tracking-[0.2em] uppercase">Find My Photos</span>
        </button>
        <button onClick={() => setShowUpload(true)} className="flex items-center gap-3 bg-[#B08D34] text-[#16130F] pl-5 pr-6 py-3.5 rounded-full shadow-xl hover:bg-[#c29d42] transition-colors duration-300">
          <IconUpload /><span className="text-[11px] tracking-[0.2em] uppercase">Upload Photos</span>
        </button>
      </div>

      {/* Lightbox */}
      {viewerIndex >= 0 && currentPhoto && (
        <div className="fixed inset-0 z-[100] bg-[#0B0A08] flex flex-col select-none touch-none overflow-hidden" {...bindGesture()}>
          <div className="absolute top-0 inset-x-0 h-20 z-50 flex items-center justify-between px-6 md:px-12 bg-gradient-to-b from-black/60 to-transparent">
            <span className="text-white/30 tracking-[0.3em] text-[9px] uppercase">
              {String(viewerIndex + 1).padStart(2, '0')} / {String(filteredPhotos.length).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-6">
              {/* Lightbox Like Button (RESTORED) */}
              <button onClick={() => toggleLike(currentPhoto.id)} className="flex items-center gap-2 focus:outline-none group/like">
                <IconHeart liked={currentPhoto.liked} />
                <span className="text-white/70 text-xs tracking-widest font-light tabular-nums transition-colors group-hover/like:text-white">{currentPhoto.likesCount}</span>
              </button>
              <div className="w-[1px] h-4 bg-white/20" />
              
              <button onClick={() => downloadImage(currentPhoto.url, currentPhoto.id)} className="text-white/60 hover:text-white transition-colors duration-300"><IconDownload /></button>
              <button onClick={() => setViewerIndex(-1)} className="text-white/60 hover:text-white transition-colors duration-300"><IconClose /></button>
            </div>
          </div>
          <div className="flex-grow flex items-center justify-center relative h-full w-full">
            <animated.img
              src={highRes(currentPhoto.url)}
              alt=""
              className="max-h-[85vh] max-w-[95vw] object-contain shadow-2xl"
              style={{ x, y, scale: zoom, touchAction: 'none' }}
              onDoubleClick={(e) => { e.stopPropagation(); setSpring({ zoom: zoom.get() > 1 ? 1 : 2.5 }); }}
            />
            <button onClick={() => setViewerIndex(p => (p - 1 + filteredPhotos.length) % filteredPhotos.length)} className="absolute left-4 md:left-12 p-4 text-white/30 hover:text-white transition-colors duration-500">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.5} d="M15 19l-7-7 7-7" /></svg>
            </button>
            <button onClick={() => setViewerIndex(p => (p + 1) % filteredPhotos.length)} className="absolute right-4 md:right-12 p-4 text-white/30 hover:text-white transition-colors duration-500">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.5} d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>
      )}

      {showUpload && <UploadModal onClose={() => setShowUpload(false)} />}
      {showFindFaces && (
        <FindFacesModal
          people={PEOPLE}
          onClose={() => setShowFindFaces(false)}
          onMatched={(matchedIds) => { setSelectedPeople(matchedIds); setMatchMode('any'); setShowFindFaces(false); }}
        />
      )}
    </div>
  );
}

// ---------------- Upload Photos Modal ----------------
function UploadModal({ onClose }) {
  const [files, setFiles] = useState([]); // [{ file, preview }]
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [done, setDone] = useState(false);
  const inputRef = useRef(null);

  const addFiles = (fileList) => {
    const next = Array.from(fileList)
      .filter(f => f.type.startsWith('image/'))
      .map(f => ({ file: f, preview: URL.createObjectURL(f) }));
    setFiles(prev => [...prev, ...next]);
  };

  const removeFile = (idx) => setFiles(prev => prev.filter((_, i) => i !== idx));

  const handleUpload = () => {
    if (files.length === 0) return;
    setUploading(true);
    // Replace with a real multipart upload to your API.
    setTimeout(() => { setUploading(false); setDone(true); }, 1400);
  };

  return (
    <div className="fixed inset-0 z-[110] bg-[#16130F]/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-[#FAF8F3] w-full max-w-lg rounded-[2px] p-8 md:p-10 relative" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-6 right-6 text-[#8B857A] hover:text-[#16130F] transition-colors"><IconClose className="w-5 h-5" /></button>

        {done ? (
          <div className="text-center py-8">
            <div className="w-12 h-12 rounded-full bg-[#B08D34]/15 text-[#B08D34] flex items-center justify-center mx-auto mb-5"><IconCheck /></div>
            <h3 className="font-display italic text-2xl text-[#16130F] mb-3">Upload successful!</h3>
            <p className="text-sm text-[#8B857A] leading-relaxed max-w-xs mx-auto">
              Your photos have been sent to the photographer for approval and will appear in the gallery soon.
            </p>
            <button onClick={onClose} className="mt-7 text-[10px] tracking-[0.25em] uppercase border-b border-[#16130F] pb-1">Close</button>
          </div>
        ) : (
          <>
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#B08D34] mb-2">VIP Upload</p>
            <h3 className="font-display italic text-2xl text-[#16130F] mb-6">Share your photos</h3>

            <div
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => { e.preventDefault(); setIsDragging(false); addFiles(e.dataTransfer.files); }}
              className={`border-dashed border-2 rounded-[2px] px-6 py-10 text-center transition-colors duration-300 ${isDragging ? 'border-[#B08D34] bg-[#B08D34]/5' : 'border-[#16130F]/15'}`}
            >
              <p className="text-sm text-[#8B857A] mb-4">Drag and drop photos here</p>
              <button onClick={() => inputRef.current?.click()} className="text-[10px] tracking-[0.25em] uppercase bg-[#16130F] text-[#FAF8F3] px-5 py-2.5 rounded-full">Select Files</button>
              <input ref={inputRef} type="file" accept="image/*" multiple className="hidden" onChange={(e) => addFiles(e.target.files)} />
            </div>

            {files.length > 0 && (
              <div className="grid grid-cols-4 gap-2 mt-6">
                {files.map((f, i) => (
                  <div key={i} className="relative aspect-square rounded-[2px] overflow-hidden group">
                    <img src={f.preview} alt="" className="w-full h-full object-cover" />
                    <button onClick={() => removeFile(i)} className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition-opacity duration-200">
                      <IconTrash />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <button
              onClick={handleUpload}
              disabled={files.length === 0 || uploading}
              className="w-full mt-7 text-[11px] tracking-[0.25em] uppercase bg-[#16130F] text-[#FAF8F3] py-3.5 rounded-full disabled:opacity-30 transition-opacity duration-300"
            >
              {uploading ? 'Uploading…' : `Upload to Event${files.length ? ` (${files.length})` : ''}`}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

// ---------------- Find My Photos Modal ----------------
function FindFacesModal({ people, onClose, onMatched }) {
  const [step, setStep] = useState('camera'); // 'camera' | 'scanning' | 'error'
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    navigator.mediaDevices?.getUserMedia?.({ video: { facingMode: 'user' } })
      .then(stream => {
        if (cancelled) { stream.getTracks().forEach(t => t.stop()); return; }
        streamRef.current = stream;
        if (videoRef.current) videoRef.current.srcObject = stream;
      })
      .catch(() => setStep('error'));
    return () => {
      cancelled = true;
      streamRef.current?.getTracks().forEach(t => t.stop());
    };
  }, []);

  const takeSelfie = () => {
    setStep('scanning');
    streamRef.current?.getTracks().forEach(t => t.stop());
    // Replace with a real call to your vision API; it should return matching person ids.
    setTimeout(() => {
      const matched = [people[0].id, people[2]?.id].filter(Boolean);
      onMatched(matched);
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-[110] bg-[#16130F]/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-[#0B0A08] text-[#FAF8F3] w-full max-w-md rounded-[2px] p-8 md:p-10 relative" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors"><IconClose className="w-5 h-5" /></button>

        <p className="text-[10px] tracking-[0.3em] uppercase text-[#B08D34] mb-2">VIP Feature</p>
        <h3 className="font-display italic text-2xl mb-6">Find my photos</h3>

        {step === 'error' && (
          <div className="text-center py-6">
            <p className="text-sm text-white/60 mb-5">Camera unavailable — check your browser permissions and try again.</p>
            <button onClick={onClose} className="text-[10px] tracking-[0.25em] uppercase border-b border-white/40 pb-1">Close</button>
          </div>
        )}

        {step === 'camera' && (
          <>
            <div className="relative aspect-square rounded-full overflow-hidden mx-auto w-48 md:w-56 bg-white/5 ring-1 ring-white/10">
              <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover scale-x-[-1]" />
            </div>
            <p className="text-center text-xs text-white/40 mt-5 mb-7">Center your face in frame, then take a selfie.</p>
            <button onClick={takeSelfie} className="w-full flex items-center justify-center gap-2 text-[11px] tracking-[0.25em] uppercase bg-[#B08D34] text-[#16130F] py-3.5 rounded-full">
              <IconCamera /> Take Selfie
            </button>
          </>
        )}

        {step === 'scanning' && (
          <div className="text-center py-10">
            <div className="w-10 h-10 border-2 border-white/15 border-t-[#B08D34] rounded-full animate-spin mx-auto mb-6" />
            <p className="text-xs tracking-[0.2em] uppercase text-white/50">Scanning event album…</p>
          </div>
        )}
      </div>
    </div>
  );
}