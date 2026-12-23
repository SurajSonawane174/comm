import { useState, useEffect } from 'react';
import { photoData } from '../data/photos';

const Collections = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  // Basic scroll reveal for the grid items
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [activeFilter]); // Re-run when filter changes and grid re-renders

  const filteredPhotos = activeFilter === 'all' 
    ? photoData 
    : photoData.filter(p => p.type === activeFilter);

  return (
    <div className="spa-page">
      <div className="page-header">
        <h1>ARCHIVES</h1>
        <p>CURATED GALLERIES</p>
      </div>
      
      <div className="pub-filters">
        {['all', 'pre-wedding', 'wedding', 'editorial'].map(filter => (
          <button 
            key={filter}
            className={`pub-filter-btn magnetic ${activeFilter === filter ? 'active' : ''}`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="photo-strip" style={{ paddingBottom: '100px' }}>
        {filteredPhotos.map((photo) => (
          <div key={photo.id} className="photo-atom loaded reveal">
            <img src={photo.url} loading="lazy" alt={`Gallery ${photo.id}`} />
            <div className="photo-overlay"></div>
            <div className="expand-trigger magnetic" onClick={() => alert('Add Lightbox component here if desired!')}>⛶</div>
          </div>
        ))}
      </div>
      
      <footer className="massive-footer" style={{ padding: '50px 5%', border: 'none' }}>
        <div className="footer-bottom" style={{ marginTop: 0 }}><span>&copy; 2026 Aarambha Moments.</span></div>
      </footer>
    </div>
  );
};

export default Collections;