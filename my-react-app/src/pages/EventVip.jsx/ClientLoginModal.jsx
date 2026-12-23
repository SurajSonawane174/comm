import { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

// --- Ultra-Thin Close Icon ---
const IconClose = () => (
  <svg className="w-6 h-6 text-[#16130F]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.5} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

export default function VipLogin() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const inputRef = useRef(null);

  // Auto-focus the input on mount
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const handlePinEnter = (e) => {
    // Only allow numbers
    const val = e.target.value.replace(/[^0-9]/g, '');
    
    if (val.length <= 4) {
      setPin(val);
      setError(false);
    }

    // Trigger authentication automatically when 4 digits are entered
    if (val.length === 4) {
      setIsAuthenticating(true);
      
      // Mock network delay (1 second) for a premium feel
      setTimeout(() => {
        if (val === '1234') { // Replace '1234' with your actual backend validation
          setIsAuthenticating(false);
          // REDIRECT TO VIP GALLERY
          navigate(`/event/${eventId}/gallery/vip`); 
        } else {
          setIsAuthenticating(false);
          setError(true);
          // Auto-clear PIN after a short delay on error
          setTimeout(() => {
            setPin('');
            setError(false);
            if (inputRef.current) inputRef.current.focus();
          }, 800);
        }
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] flex flex-col items-center justify-center animate-fadeIn selection:bg-[#B08D34] selection:text-white relative">
      
      {/* Custom Keyframes */}
      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-8px); }
          50% { transform: translateX(8px); }
          75% { transform: translateX(-8px); }
        }
        .animate-fadeIn { animation: fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-shake { animation: shake 0.4s cubic-bezier(0.36, 0.07, 0.19, 0.97) both; }
        
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,400&family=Inter:wght@300;400&display=swap');
        .font-display { font-family: 'Cormorant Garamond', serif; }
      `}</style>

      {/* Close/Back Button - Redirects back to public gallery */}
      <button 
        onClick={() => navigate(`/event/${eventId}/gallery`)} 
        disabled={isAuthenticating}
        className="absolute top-8 right-8 md:top-12 md:right-12 p-4 text-[#16130F]/40 hover:text-[#16130F] transition-colors duration-500 disabled:opacity-0"
      >
        <IconClose />
      </button>

      {/* Content Container */}
      <div className={`flex flex-col items-center text-center transition-transform duration-500 ${isAuthenticating ? 'scale-95 opacity-80' : 'scale-100 opacity-100'}`}>
        
        <p className="text-[10px] tracking-[0.4em] uppercase text-[#B08D34] mb-6">
          Client Portal
        </p>
        
        <h2 className="font-display italic text-4xl md:text-5xl text-[#16130F] mb-16 font-light">
          Private Access
        </h2>
        
        {/* Input Area */}
        <div className={`relative ${error ? 'animate-shake' : ''}`}>
          <input 
            ref={inputRef}
            type="password"
            inputMode="numeric"
            disabled={isAuthenticating}
            value={pin}
            onChange={handlePinEnter}
            placeholder="••••"
            className={`bg-transparent border-b border-[#16130F]/20 text-center text-5xl md:text-6xl tracking-[0.5em] w-64 md:w-80 pb-4 outline-none transition-colors duration-500 font-light placeholder:text-[#16130F]/10 disabled:opacity-50
              ${error ? 'border-[#B4384A] text-[#B4384A]' : 'text-[#16130F] focus:border-[#B08D34]'}`}
          />
          
          {/* Status Messages */}
          <div className="absolute top-full left-0 w-full mt-6 flex justify-center h-4">
            <p className={`text-[9px] tracking-widest uppercase transition-all duration-500 absolute ${error ? 'text-[#B4384A] opacity-100 transform translate-y-0' : 'opacity-0 transform -translate-y-2'}`}>
              Incorrect PIN
            </p>
            <p className={`text-[9px] tracking-widest uppercase text-[#B08D34] transition-all duration-500 absolute ${isAuthenticating && !error ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-2'}`}>
              Authenticating...
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}