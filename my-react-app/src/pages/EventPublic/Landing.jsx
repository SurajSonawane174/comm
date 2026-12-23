import { useNavigate, useParams } from 'react-router-dom';

export default function EventLanding() {
  const { eventId } = useParams();
  const navigate = useNavigate();

  return (
    <div className="relative min-h-[100dvh] w-full bg-[#030303] overflow-hidden flex items-center justify-center font-sans text-white select-none">
      
      {/* 
        Custom Keyframes for the elegant un-blur entrance 
        Tailwind handles the delays via arbitrary values below
      */}
      <style>{`
        @keyframes revealUp {
          0% { opacity: 0; transform: translateY(15px); filter: blur(5px); }
          100% { opacity: 1; transform: translateY(0); filter: blur(0); }
        }
        .animate-reveal { 
          animation: revealUp 2s cubic-bezier(0.16, 1, 0.3, 1) forwards; 
          opacity: 0; 
        }
      `}</style>

      {/* Background with ultra-slow breathing zoom */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-40 transition-transform duration-[30000ms] ease-out scale-100 hover:scale-110"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1519741497674-611481863552?w=2001&q=87')" }}
      />
      
      {/* Deep vignette to keep the center readable */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/80" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.6)_100%)]" />

      {/* 
        Main Center Container 
        Everything is stacked vertically in the exact center of the screen
      */}
      <div className="relative z-20 flex flex-col items-center text-center px-4 max-w-5xl mx-auto">
        
        {/* Delicate vertical line leading into the text (classic editorial touch) */}
        <div 
          className="w-px h-12 bg-gradient-to-b from-transparent to-white/30 mb-8 animate-reveal"
          style={{ animationDelay: '800ms' }}
        />

        {/* Pre-Heading */}
        <p 
          className="text-[9px] md:text-[11px] tracking-[0.4em] text-white/60 uppercase mb-6 animate-reveal"
          style={{ animationDelay: '600ms' }}
        >
          The Wedding Collection
        </p>

        {/* Main Title */}
        <h1 
          className="text-6xl md:text-8xl lg:text-9xl font-serif font-light tracking-wide animate-reveal"
          style={{ animationDelay: '1000ms' }}
        >
          Rahul <span className="text-4xl md:text-6xl lg:text-7xl italic font-extralight text-white/40 mx-4">&</span> Priya
        </h1>
        
        {/* Date & Location Group */}
        <div 
          className="mt-8 flex flex-col items-center gap-3 animate-reveal"
          style={{ animationDelay: '1400ms' }}
        >
          <p className="text-[10px] md:text-xs tracking-[0.5em] text-white/50 uppercase">
            December Twelfth, Two Thousand Twenty Six
          </p>
          <p className="text-[9px] md:text-[10px] tracking-[0.3em] text-white/40 uppercase">
            Pune, Maharashtra
          </p>
        </div>
        
        {/* 
          The Button
          Moved directly under the text with a long delay so it's the final thing to appear
        */}
        <div 
          className="mt-16 animate-reveal"
          style={{ animationDelay: '1800ms' }}
        >
          <button 
            onClick={() => navigate(`/event/${eventId}/gallery`)}
            className="group flex flex-col items-center gap-3 py-3 px-6 cursor-pointer"
          >
            <span className="text-[10px] md:text-xs tracking-[0.3em] text-white/60 uppercase transition-colors duration-500 group-hover:text-white">
              Enter Collection
            </span>
            
            {/* Expanding Underline Effect */}
            <div className="relative w-full h-[1px] bg-white/20">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 h-full w-0 bg-white transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full" />
            </div>
          </button>
        </div>

      </div>
    </div>
  );
}