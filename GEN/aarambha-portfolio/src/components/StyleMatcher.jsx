import React, { useState } from 'react';

// The available style keywords
const aesthetics = [
  'Moody', 'Editorial', 'Candid', 
  'Monochrome', 'Cinematic', 'Raw'
];

const StyleMatcher = () => {
  const [selectedStyles, setSelectedStyles] = useState([]);
  const [isSynthesizing, setIsSynthesizing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState('');

  // Handle clicking a filter pill
  const toggleAesthetic = (style) => {
    // Reset the result if they change their mind
    setResult('');
    setProgress(0);

    if (selectedStyles.includes(style)) {
      setSelectedStyles(selectedStyles.filter(s => s !== style));
    } else {
      setSelectedStyles([...selectedStyles, style]);
    }
  };

  // The simulated "Algorithm"
  const runMatcher = () => {
    if (selectedStyles.length === 0) {
      alert("Please select at least one aesthetic first.");
      return;
    }

    setIsSynthesizing(true);
    setResult('');
    setProgress(0);

    // Simulate a loading process to make it feel like a complex algorithm
    setTimeout(() => setProgress(35), 200);
    setTimeout(() => setProgress(80), 800);
    setTimeout(() => {
      setProgress(100);
      
      // Wait for the progress bar animation to finish before showing result
      setTimeout(() => {
        setIsSynthesizing(false);
        determineMatch(selectedStyles);
      }, 500);
      
    }, 1500);
  };

  // Logic to determine what text to show based on selected pills
  const determineMatch = (styles) => {
    const has = (keyword) => styles.includes(keyword);

    if (has('Moody') && has('Cinematic')) {
      setResult("MATCH FOUND: THE AUTEUR EXPERIENCE");
    } else if (has('Editorial') || has('Monochrome')) {
      setResult("MATCH FOUND: THE HIGH-FASHION EDIT");
    } else if (has('Candid') && has('Raw')) {
      setResult("MATCH FOUND: THE DOCUMENTARY APPROACH");
    } else {
      setResult("MATCH FOUND: THE SIGNATURE BLEND");
    }
  };

  return (
    <section 
      id="style-matcher" 
      className="reveal" 
      style={{ padding: '120px 5%', background: '#000', borderTop: '1px solid var(--border)' }}
    >
      <div className="section-header">
        <span>CURATION ALGORITHM</span>
        <h2>Find Your Aesthetic</h2>
      </div>
      
      <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-dim)', marginBottom: '40px', fontSize: 'clamp(0.8rem, 2vw, 1rem)' }}>
          Select the words that resonate with your vision. Our engine will match you with the perfect gallery style.
        </p>
        
        {/* Pills Container */}
        <div 
          className="pill-container" 
          style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center', marginBottom: '40px' }}
        >
          {aesthetics.map((style) => (
            <button 
              key={style}
              className={`filter-pill magnetic ${selectedStyles.includes(style) ? 'active' : ''}`}
              onClick={() => toggleAesthetic(style)}
              // I added some inline styles here to handle the 'active' state visually, 
              // but you can move this to your CSS file!
              style={{
                backgroundColor: selectedStyles.includes(style) ? 'var(--gold)' : 'transparent',
                color: selectedStyles.includes(style) ? '#000' : '#fff',
                borderColor: selectedStyles.includes(style) ? 'var(--gold)' : 'rgba(255,255,255,0.2)'
              }}
            >
              {style}
            </button>
          ))}
        </div>

        {/* Progress Bar Container */}
        <div style={{ 
          height: '2px', 
          width: '100%', 
          background: 'var(--glass)', 
          marginBottom: '30px', 
          position: 'relative', 
          overflow: 'hidden',
          display: (isSynthesizing || progress > 0) ? 'block' : 'none' 
        }}>
          <div style={{ 
            position: 'absolute', 
            left: 0, 
            top: 0, 
            height: '100%', 
            width: `${progress}%`, 
            background: 'var(--gold)', 
            transition: 'width 0.5s cubic-bezier(0.23, 1, 0.32, 1)' 
          }}></div>
        </div>

        {/* Result Display */}
        <div style={{ 
          opacity: result ? 1 : 0, 
          transition: 'opacity 0.5s ease', 
          fontFamily: 'Syncopate', 
          color: 'var(--gold)', 
          letterSpacing: '2px', 
          fontSize: 'clamp(0.7rem, 2vw, 1rem)',
          minHeight: '24px' // Keeps layout stable even when empty
        }}>
          {result}
        </div>
        
        {/* Trigger Button */}
        <button 
          className="btn btn-outline magnetic" 
          style={{ marginTop: '20px' }} 
          onClick={runMatcher}
          disabled={isSynthesizing}
        >
          {isSynthesizing ? 'Analyzing...' : 'Synthesize Match'}
        </button>
      </div>
    </section>
  );
};

export default StyleMatcher;