import { useEffect } from 'react';

const Films = () => {
  
  // Reusable scroll reveal logic for this page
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
  }, []);

  const handlePlay = (title) => {
    alert(`Playing ${title}... (Video player integration goes here)`);
  };

  return (
    <div className="spa-page">
      <div className="page-header reveal">
        <h1>MOTION</h1>
        <p>CINEMATIC WEDDING FILMS</p>
      </div>

      <div className="film-hero reveal">
        <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=1600" loading="lazy" alt="Featured Film" />
        <div className="play-btn magnetic" onClick={() => handlePlay('THE SHARMA ROYALE')}>▶</div>
        <h2 style={{ position: 'absolute', bottom: '20px', left: '20px', fontFamily: 'Syncopate', fontSize: 'clamp(1.2rem, 3vw, 2rem)', zIndex: 2 }}>
          THE SHARMA ROYALE
        </h2>
      </div>

      <div className="film-grid">
        {[
          { title: 'JAMES & SARAH', img: '1519741497674-611481863552' },
          { title: 'A TUSCAN DREAM', img: '1511285560929-80b456fea0bc' },
          { title: 'THE ENGAGEMENT', img: '1520854221256-17451cc331bf' },
          { title: 'EDITORIAL MOTION', img: '1606216794074-735e91aa2c92' }
        ].map((film, idx) => (
          <div key={idx} className="film-card reveal">
            <img src={`https://images.unsplash.com/photo-${film.img}?w=800`} loading="lazy" alt={film.title} />
            <div className="play-btn magnetic" onClick={() => handlePlay(film.title)}>▶</div>
            <h3>{film.title}</h3>
          </div>
        ))}
      </div>
      
      <footer className="massive-footer reveal" style={{ padding: '50px 5%', border: 'none' }}>
        <div className="footer-bottom" style={{ marginTop: 0 }}><span>&copy; 2026 Aarambha Moments.</span></div>
      </footer>
    </div>
  );
};

export default Films;