import React, { useState } from 'react';

const StyleMatcher = () => {
  const [activePills, setActivePills] = useState([]);
  const [isMatching, setIsMatching] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showProgress, setShowProgress] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const aestheticOptions = [
    'Moody', 'Editorial', 'Candid', 'Monochrome', 'Cinematic', 'Raw'
  ];

  const toggleAesthetic = (option) => {
    setActivePills((prev) =>
      prev.includes(option)
        ? prev.filter((p) => p !== option)
        : [...prev, option]
    );
  };

  const runMatcher = () => {
    if (activePills.length === 0) {
      alert("Please select at least one aesthetic.");
      return;
    }

    // Reset states for a new run
    setIsMatching(true);
    setShowResult(false);
    setShowProgress(true);
    setProgress(0);

    // 1. Start the progress bar filling (matches original setTimeout 100ms)
    setTimeout(() => {
      setProgress(100);
    }, 100);

    // 2. Output the result and trigger resets (matches original setTimeout 1600ms)
    setTimeout(() => {
      setShowResult(true);
      setProgress(0); // Snap the bar width back to 0
      
      // 3. Hide the container smoothly (matches original setTimeout 500ms)
      setTimeout(() => {
        setShowProgress(false);
        setIsMatching(false); // Re-enable the button
      }, 500);

    }, 1600);
  };

  return (
    <section id="style-matcher" className="py-[120px] px-[5%] bg-black border-t border-white/10 reveal">
      
      <div className="text-center mb-[60px]">
        <span className="text-[#d4af37] tracking-[5px] text-[0.8rem] font-['Syncopate'] uppercase">
          CURATION ALGORITHM
        </span>
        <h2 className="font-['Syncopate'] text-[clamp(1.8rem,5vw,3rem)] mt-2.5">
          Find Your Aesthetic
        </h2>
      </div>

      <div className="max-w-[800px] mx-auto text-center">
        <p className="text-[#888888] mb-10 text-[clamp(0.8rem,2vw,1rem)]">
          Select the words that resonate with your vision. Our engine will match you with the perfect gallery style.
        </p>

        {/* Pills Container */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          {aestheticOptions.map((option) => {
            const isActive = activePills.includes(option);
            return (
              <button
                key={option}
                onClick={() => toggleAesthetic(option)}
                className={`
                  magnetic py-2 px-[15px] rounded-[20px] text-[0.8rem] transition-all duration-300 uppercase font-['Outfit'] tracking-[1px] border
                  ${isActive 
                    ? 'bg-[#d4af37] border-[#d4af37] text-black' 
                    : 'bg-transparent border-white/10 text-[#888888] hover:border-white/50 hover:text-white'
                  }
                `}
              >
                {option}
              </button>
            );
          })}
        </div>

        {/* Progress Bar Container */}
        <div 
          className="h-[2px] w-full bg-white/5 mb-[30px] relative overflow-hidden transition-opacity duration-300"
          style={{ display: showProgress ? 'block' : 'none' }}
        >
          <div
            className="absolute left-0 top-0 h-full bg-[#d4af37] transition-[width] duration-[1500ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {/* Match Result Display - Exact match to your HTML string */}
        <div
          className={`
            transition-opacity duration-500 font-['Syncopate'] text-[#d4af37] tracking-[2px] text-[clamp(0.7rem,2vw,1rem)] leading-relaxed
            ${showResult ? 'opacity-100 mb-5' : 'opacity-0 h-0 overflow-hidden'}
          `}
        >
          PRIMARY MATCH: THE EDITORIAL PACKAGE<br />
          <span className="text-[0.6rem] text-[#888888]">CONFIDENCE SCORE: 94%</span>
        </div>

        {/* Action Button */}
        <button
          onClick={runMatcher}
          disabled={isMatching}
          className={`
            magnetic px-10 py-[15px] mt-5 font-['Syncopate'] text-[0.8rem] uppercase tracking-[2px] transition-colors duration-300 border
            ${isMatching 
              ? 'bg-transparent border-white/10 text-[#888888] cursor-not-allowed' 
              : 'bg-transparent border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37] hover:text-black cursor-pointer'
            }
          `}
        >
          Synthesize Match
        </button>
      </div>
      
    </section>
  );
};

export default StyleMatcher;