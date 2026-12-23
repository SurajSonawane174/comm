import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, Link } from "react-router-dom";
import { Home, Layers, Search, Images } from "lucide-react";

// Sample data for individual people (replace with your actual portraits and image arrays).
// `tag` is used for the filter chips below the header - group people however makes
// sense for your shoot (side of the family, role in the wedding, etc).
const peopleData = [
  {
    id: "ananya",
    name: "Ananya",
    role: "Bride",
    tag: "Bride's Side",
    coverImg: "/images/ananya1.jpg",
    images: ["/images/ananya1.jpg", "/images/ananya2.jpg", "/images/ananya3.jpg", "/images/ananya4.jpg"],
  },
  {
    id: "aarav",
    name: "Aarav",
    role: "Groom",
    tag: "Groom's Side",
    coverImg: "/images/aarav1.jpg",
    images: ["/images/aarav1.jpg", "/images/aarav2.jpg", "/images/aarav3.jpg"],
  },
  {
    id: "sneha",
    name: "Sneha",
    role: "Bridesmaid",
    tag: "Bride's Side",
    coverImg: "/images/sneha1.jpg",
    images: ["/images/sneha1.jpg", "/images/sneha2.jpg"],
  },
  {
    id: "rohan",
    name: "Rohan",
    role: "Best Man",
    tag: "Groom's Side",
    coverImg: "/images/rohan1.jpg",
    images: ["/images/rohan1.jpg", "/images/rohan2.jpg", "/images/rohan3.jpg"],
  },
  {
    id: "meera",
    name: "Meera",
    role: "Mother of the Bride",
    tag: "Family",
    coverImg: "/images/meera1.jpg",
    images: ["/images/meera1.jpg", "/images/meera2.jpg"],
  },
  {
    id: "kabir",
    name: "Kabir",
    role: "Father of the Groom",
    tag: "Family",
    coverImg: "/images/kabir1.jpg",
    images: ["/images/kabir1.jpg", "/images/kabir2.jpg"],
  },
  {
    id: "shreya",
    name: "Shreya",
    role: "Flower Girl",
    tag: "Family",
    coverImg: "/images/shreya1.jpg",
    images: ["/images/shreya1.jpg", "/images/shreya2.jpg"],
  },
  {
    id: "vipul",
    name: "Vipul",
    role: "Groomsman",
    tag: "Groom's Side",
    coverImg: "/images/vipul1.jpg",
    images: ["/images/vipul1.jpg", "/images/vipul2.jpg", "/images/vipul3.jpg"],
  },
];

const ALL_TAG = "All";

// Falls back to a monogram if a cover photo is missing or fails to load,
// so a broken path doesn't leave a blank hole in the grid.
function getInitials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

const gridVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

function PortraitCard({ person, onOpen }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.3 }}
      role="button"
      tabIndex={0}
      aria-label={`View ${person.name}'s gallery`}
      onClick={() => onOpen(person)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen(person);
        }
      }}
      className="flex flex-col items-center cursor-pointer group outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded-3xl p-2"
    >
      {/* Portrait */}
      <div className="relative w-56 h-56 md:w-64 md:h-64 rounded-full overflow-hidden border-2 border-white/20 group-hover:border-white transition-all duration-500 shadow-2xl">
        {!imgFailed ? (
          <img
            src={person.coverImg}
            alt={person.name}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 ease-out"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-neutral-700 to-neutral-900">
            <span className="font-['Syncopate'] text-2xl text-white/70 tracking-widest">
              {getInitials(person.name)}
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300" />

        {/* Photo count badge */}
        <div className="absolute bottom-2 right-2 flex items-center gap-1 bg-black/70 border border-white/20 rounded-full px-2.5 py-1 backdrop-blur-sm opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
          <Images className="w-3 h-3 text-white/80" />
          <span className="text-[0.65rem] text-white/80 font-medium">{person.images.length}</span>
        </div>
      </div>

      {/* Name and role */}
      <h3 className="font-['Syncopate'] text-[1rem] tracking-[2px] mt-6 text-white text-center group-hover:text-white/80 transition-colors">
        {person.name}
      </h3>
      <span className="text-[0.75rem] font-light text-white/50 tracking-[1px] uppercase mt-1">
        {person.role}
      </span>

      {/* Animated underline on hover */}
      <span className="block h-px w-0 bg-white/60 mt-2 group-hover:w-10 transition-all duration-500 ease-out" />
    </motion.div>
  );
}

export default function PeopleGallery() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState(ALL_TAG);

  const tags = useMemo(() => {
    const unique = Array.from(new Set(peopleData.map((p) => p.tag)));
    return [ALL_TAG, ...unique];
  }, []);

  const filteredPeople = useMemo(() => {
    return peopleData.filter((p) => {
      const matchesTag = activeTag === ALL_TAG || p.tag === activeTag;
      const matchesSearch = p.name.toLowerCase().includes(search.trim().toLowerCase());
      return matchesTag && matchesSearch;
    });
  }, [search, activeTag]);

  const openPerson = (person) => {
    navigate(`/person/${person.id}`, { state: { person } });
  };

  return (
    <div className="w-[100vw] min-h-screen bg-neutral-900 text-white flex flex-col items-center px-6 py-8 relative">

      {/* Top Navigation Control Icons */}
      <div className="w-full max-w-[1500px] flex justify-between items-center px-4 mb-4">
        <Link
          to="/"
          className="p-3 bg-black/60 border border-white/20 rounded-full hover:border-white transition-all duration-300 flex items-center gap-2 group cursor-pointer"
          title="Go to Home"
        >
          <Home className="w-5 h-5 text-white transition-transform duration-300 group-hover:scale-110" />
          <span className="font-['Syncopate'] text-[0.65rem] tracking-[2px] uppercase hidden sm:inline text-white/80 group-hover:text-white">
            Home
          </span>
        </Link>

        <Link
          to="/wedding"
          className="p-3 bg-black/60 border border-white/20 rounded-full hover:border-white transition-all duration-300 flex items-center gap-2 group cursor-pointer"
          title="Go to Collections"
        >
          <span className="font-['Syncopate'] text-[0.65rem] tracking-[2px] uppercase hidden sm:inline text-white/80 group-hover:text-white">
            Collections
          </span>
          <Layers className="w-5 h-5 text-white transition-transform duration-300 group-hover:scale-110" />
        </Link>
      </div>

      {/* Header */}
      <div className="text-center mb-10 mt-4">
        <span className="text-white/60 tracking-[6px] text-[0.75rem] font-['Syncopate'] uppercase">
          Featured Portraits
        </span>
        <h1 className="font-['Syncopate'] text-[clamp(2rem,4vw,3.5rem)] text-white mt-3 tracking-[3px]">
          PEOPLE & FACES
        </h1>
      </div>

      {/* Search */}
      <div className="relative mb-6 w-full max-w-xs">
        <Search className="w-4 h-4 text-white/40 absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name…"
          className="w-full bg-black/40 border border-white/15 focus:border-white/50 rounded-full pl-10 pr-4 py-2.5 text-sm text-white placeholder-white/30 outline-none transition-colors duration-300"
        />
      </div>

      {/* Tag filter chips */}
      <div className="flex flex-wrap justify-center gap-2 mb-14 max-w-2xl">
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveTag(tag)}
            className={`px-4 py-1.5 rounded-full text-[0.7rem] font-['Syncopate'] tracking-[1.5px] uppercase border transition-all duration-300 ${
              activeTag === tag
                ? "bg-white text-black border-white"
                : "bg-transparent text-white/60 border-white/20 hover:border-white/60 hover:text-white"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Grid */}
      <AnimatePresence mode="wait">
        {filteredPeople.length > 0 ? (
          <motion.div
            key={`${activeTag}-${search}`}
            variants={gridVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 max-w-[1400px] w-full px-4 mb-20"
          >
            {filteredPeople.map((person) => (
              <PortraitCard key={person.id} person={person} onOpen={openPerson} />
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
              No one matches that search
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}