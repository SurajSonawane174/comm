import { useState, useEffect } from 'react';

const Lightbox = ({ 
  isOpen, 
  images, 
  currentIndex, 
  onClose, 
  onNavigate, 
  favorites, 
  onToggleFav, 
  notes, 
  onSaveNote 
}) => {
  const [isZoomed, setIsZoomed] = useState(false);
  const [currentNote, setCurrentNote] = useState('');
  const [showSavedMsg, setShowSavedMsg] = useState(false);

  // Update local note state when the image changes
  useEffect(() => {
    if (images[currentIndex]) {
      setCurrentNote(notes[images[currentIndex].id] || '');
      setIsZoomed(false); // Reset zoom on image change
    }
  }, [currentIndex, images, notes]);

  // Keyboard controls
  useEffect(() => {
    if (!isOpen) return;
    
    const handleKeyDown = (e) => {
      // Don't trigger shortcuts if typing in the textarea
      if (document.activeElement.tagName === 'TEXTAREA') {
        if (e.key === 'Escape') document.activeElement.blur();
        return;
      }
      
      switch(e.key.toLowerCase()) {
        case 'arrowright': onNavigate(1); break;
        case 'arrowleft': onNavigate(-1); break;
        case 'escape': onClose(); break;
        case 'z': setIsZoomed(prev => !prev); break;
        case 's': onToggleFav(images[currentIndex].id); break;
        default: break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentIndex, images, onNavigate, onClose, onToggleFav]);

  if (!isOpen || images.length === 0) return null;

  const currentImg = images[currentIndex];
  const isFav = favorites.includes(currentImg.id);

  const handleSaveNote = () => {
    onSaveNote(currentImg.id, currentNote);
    setShowSavedMsg(true);
    setTimeout(() => setShowSavedMsg(false), 2000);
  };

  return (
    <div id="lightbox" className="active" style={{ pointerEvents: 'all', opacity: 1 }}>
      <button className="lb-close magnetic" onClick={onClose}>✕</button>
      
      <div className="lb-layout">
        <div className="lb-main">
          <button className="lb-nav lb-prev magnetic" onClick={() => onNavigate(-1)}>‹</button>
          
          <div className="lb-img-container" onClick={() => setIsZoomed(!isZoomed)}>
            <img 
              src={currentImg.url} 
              className={`lb-img ${isZoomed ? 'zoomed' : ''}`} 
              alt="Enlarged view" 
            />
          </div>
          
          <button className="lb-nav lb-next magnetic" onClick={() => onNavigate(1)}>›</button>
          
          <div className="lb-toolbar">
            <button className="lb-tool-btn magnetic" onClick={() => setIsZoomed(!isZoomed)}>
              <span>⛶</span> <span className="hide-mobile">Zoom (Z)</span>
            </button>
            <button 
              className={`lb-tool-btn magnetic ${isFav ? 'active-fav' : ''}`} 
              onClick={() => onToggleFav(currentImg.id)}
            >
              <span>{isFav ? '♥' : '♡'}</span> 
              <span className="hide-mobile">{isFav ? 'Selected (S)' : 'Select (S)'}</span>
            </button>
            <button className="lb-tool-btn magnetic" onClick={() => alert('Downloading...')}>
              <span>⤓</span> <span className="hide-mobile">Download (D)</span>
            </button>
          </div>
        </div>

        <div className="lb-sidebar" style={{ transform: 'translateX(0)' }}>
          <span className="sidebar-tag">CLIENT DIRECTIVES</span>
          <h3 style={{ fontFamily: 'Syncopate', fontSize: '1rem', marginBottom: '10px' }}>RETOUCH NOTES</h3>
          <p style={{ color: 'var(--text-dim)', fontSize: '0.8rem' }}>Leave specific editing requests for this image here.</p>
          
          <div className="notes-area">
            <textarea 
              value={currentNote}
              onChange={(e) => setCurrentNote(e.target.value)}
              placeholder="e.g., Can you crop this tighter? Can we try this in black and white?"
            />
            <button className="btn-outline magnetic" style={{ width: '100%', padding: '15px' }} onClick={handleSaveNote}>
              Save Note
            </button>
            <span style={{ color: 'var(--gold)', fontSize: '0.7rem', textAlign: 'center', marginTop: '10px', opacity: showSavedMsg ? 1 : 0, transition: '0.3s' }}>
              NOTE SAVED ✓
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Lightbox;