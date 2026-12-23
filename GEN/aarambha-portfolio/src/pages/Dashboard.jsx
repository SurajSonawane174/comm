import { useState, useMemo } from 'react';
import { photoData } from '../data/photos';
import Lightbox from '../components/Lightbox';

const Dashboard = () => {
  // --- STATE ---
  const [currentTab, setCurrentTab] = useState('all'); // 'all' or 'fav'
  const [activeFilters, setActiveFilters] = useState({ person: null, stage: null });
  const [favorites, setFavorites] = useState([]); // Array of IDs
  const [notes, setNotes] = useState({}); // Object: { [id]: "note text" }
  
  // Lightbox State
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // --- DERIVED STATE (Filters) ---
  const filteredPhotos = useMemo(() => {
    let list = currentTab === 'all' ? photoData : photoData.filter(p => favorites.includes(p.id));
    
    if (activeFilters.person) list = list.filter(p => p.person === activeFilters.person);
    if (activeFilters.stage) list = list.filter(p => p.stage === activeFilters.stage);
    
    return list;
  }, [currentTab, activeFilters, favorites]);

  // --- ACTIONS ---
  const toggleFilter = (category, value) => {
    setActiveFilters(prev => ({
      ...prev,
      [category]: prev[category] === value ? null : value
    }));
  };

  const resetFilters = () => setActiveFilters({ person: null, stage: null });

  const toggleFav = (id, e) => {
    if (e) e.stopPropagation();
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]
    );
  };

  const selectAll = () => setFavorites(filteredPhotos.map(p => p.id));
  const clearSelection = () => setFavorites([]);

  // --- LIGHTBOX CONTROLS ---
  const openLightbox = (index, e) => {
    e.stopPropagation();
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const navigateLightbox = (dir) => {
    let newIndex = lightboxIndex + dir;
    if (newIndex < 0) newIndex = filteredPhotos.length - 1;
    if (newIndex >= filteredPhotos.length) newIndex = 0;
    setLightboxIndex(newIndex);
  };

  const saveNote = (id, text) => {
    setNotes(prev => ({ ...prev, [id]: text }));
  };

  return (
    <div className="spa-page">
      <div className="portal-grid">
        
        {/* SIDEBAR */}
        <aside className="portal-sidebar">
          <span className="sidebar-tag" style={{ color: '#fff', fontSize: '0.8rem' }}>THE SHARMA WEDDING</span>
          <p style={{ color: 'var(--text-dim)', fontSize: '0.8rem', marginBottom: '30px' }}>ID: SHARMA_W_01</p>
          
          <div className="filter-group">
            <span className="sidebar-tag">SUBJECT FOCUS</span>
            <div className="pill-container">
              {['bride', 'groom', 'family'].map(person => (
                <button 
                  key={person}
                  className={`filter-pill magnetic ${activeFilters.person === person ? 'active' : ''}`}
                  onClick={() => toggleFilter('person', person)}
                >
                  {person === 'bride' ? 'The Bride' : person === 'groom' ? 'The Groom' : 'Family'}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <span className="sidebar-tag">CHRONOLOGY</span>
            <div className="pill-container">
              {['pre-wedding', 'ceremony', 'reception'].map(stage => (
                <button 
                  key={stage}
                  className={`filter-pill magnetic ${activeFilters.stage === stage ? 'active' : ''}`}
                  onClick={() => toggleFilter('stage', stage)}
                >
                  {stage.replace('-', ' ')}
                </button>
              ))}
            </div>
          </div>

          <div className="portal-actions-row">
            <button className="btn-outline magnetic" style={{ padding: '10px', fontSize: '0.6rem', flex: 1 }} onClick={selectAll}>Select All</button>
            <button className="btn-outline magnetic" style={{ padding: '10px', fontSize: '0.6rem', flex: 1, borderColor: '#333', color: '#888' }} onClick={clearSelection}>Clear</button>
          </div>

          <div className="portal-actions-row">
            <button className="btn-accent magnetic" style={{ padding: '15px', flex: 1, border: 'none', fontFamily: 'Syncopate', letterSpacing: '2px' }} onClick={resetFilters}>RESET</button>
            <button className="btn-outline magnetic" style={{ padding: '15px', flex: 1 }} onClick={() => alert('Syncing Selection...')}>SUBMIT</button>
          </div>
        </aside>

        {/* MAIN GRID */}
        <main>
          <div className="tab-system">
            <div className={`tab-link magnetic ${currentTab === 'all' ? 'active' : ''}`} onClick={() => setCurrentTab('all')}>
              MASTER ARCHIVE ({photoData.length})
            </div>
            <div className={`tab-link magnetic ${currentTab === 'fav' ? 'active' : ''}`} onClick={() => setCurrentTab('fav')}>
              YOUR SELECTION ({favorites.length})
            </div>
          </div>
          
          <div className="photo-strip" style={{ padding: 0 }}>
            {filteredPhotos.map((photo, index) => {
              const isFav = favorites.includes(photo.id);
              const hasNote = notes[photo.id] && notes[photo.id].trim() !== "";

              return (
                <div key={photo.id} className="photo-atom loaded reveal active">
                  <img src={photo.url} loading="lazy" alt={`Shot ${photo.id}`} />
                  <div className="photo-overlay"></div>
                  <div className="expand-trigger magnetic" onClick={(e) => openLightbox(index, e)}>⛶</div>
                  
                  {hasNote && (
                    <div style={{ position: 'absolute', top: '15px', left: '15px', background: 'var(--gold)', color: '#000', fontSize: '0.6rem', fontFamily: 'Syncopate', padding: '5px 10px', borderRadius: '20px', pointerEvents: 'none' }}>
                      NOTE ADDED
                    </div>
                  )}
                  
                  <div 
                    className={`select-trigger magnetic ${isFav ? 'active' : ''}`} 
                    onClick={(e) => toggleFav(photo.id, e)}
                  >
                    {isFav ? '♥' : '+'}
                  </div>
                </div>
              );
            })}
          </div>
        </main>
      </div>

      <Lightbox 
        isOpen={lightboxOpen}
        images={filteredPhotos}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxOpen(false)}
        onNavigate={navigateLightbox}
        favorites={favorites}
        onToggleFav={toggleFav}
        notes={notes}
        onSaveNote={saveNote}
      />
    </div>
  );
};

export default Dashboard;