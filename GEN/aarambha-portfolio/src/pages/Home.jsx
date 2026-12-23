import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import PricingSection from '../components/PricingSection';
import Testimonials from '../components/Testimonials';
import StyleMatcher from '../components/StyleMatcher';
import ContactSection from '../components/ContactSection';
const Home = () => {
  // --- REFS FOR SCROLL EFFECTS ---
  const scrollWrapperRef = useRef(null);
  const scrollTrackRef = useRef(null);
  const baSliderRef = useRef(null);
  const [sliderPos, setSliderPos] = useState(50);
  const [activeFaq, setActiveFaq] = useState(null);
  const [activeDiscBg, setActiveDiscBg] = useState(1);

  // --- SCROLL REVEAL & HORIZONTAL SCROLL EFFECT ---
  useEffect(() => {
    // 1. Intersection Observer for elements fading in (.reveal)
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // 2. Horizontal Scroll Logic
    const handleScroll = () => {
      if (window.innerWidth > 768 && scrollWrapperRef.current && scrollTrackRef.current) {
        const rect = scrollWrapperRef.current.getBoundingClientRect();
        const scrollProgress = -rect.top / (rect.height - window.innerHeight);
        
        if (scrollProgress >= 0 && scrollProgress <= 1) {
          const maxScroll = scrollTrackRef.current.scrollWidth - window.innerWidth + 100;
          scrollTrackRef.current.style.transform = `translateX(-${scrollProgress * maxScroll}px)`;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  // --- BEFORE/AFTER SLIDER LOGIC ---
  const handleSliderMove = (clientX) => {
    if (!baSliderRef.current) return;
    const rect = baSliderRef.current.getBoundingClientRect();
    let x = clientX - rect.left;
    x = Math.max(0, Math.min(x, rect.width)); // Constrain to bounds
    setSliderPos((x / rect.width) * 100);
  };

  return (
    <div className="spa-page">
      {/* HERO SECTION */}
      <section className="hero">
        <img src="https://images.unsplash.com/photo-1532712938310-34cb3982ef74?w=1920" loading="lazy" className="hero-bg" alt="Kinetic Photography" />
        <div className="hero-title reveal">
          <span>AARAMBHA</span>
          <span>PHOTOGRAPHY</span>
        </div>
        <p className="reveal" style={{ marginTop: '20px', letterSpacing: 'clamp(5px, 2vw, 10px)', fontWeight: 100, opacity: 0.5, textAlign: 'center' }}>
          PHOTOGRAPHY FOR THE FUTURE
        </p>
      </section>

      {/* INFINITE MARQUEE */}
      <div className="ticker-wrap">
        {[1, 2].map(i => (
          <div key={i} className="ticker">
            <span className="ticker-item">AARAMBHA MOMENTS <span>//</span></span>
            <span className="ticker-item">AVAILABLE WORLDWIDE <span>//</span></span>
            <span className="ticker-item">LIMITED COMMISSIONS <span>//</span></span>
            <span className="ticker-item">AARAMBHA MOMENTS <span>//</span></span>
            <span className="ticker-item">AVAILABLE WORLDWIDE <span>//</span></span>
            <span className="ticker-item">LIMITED COMMISSIONS <span>//</span></span>
          </div>
        ))}
      </div>

      {/* STORY SECTION */}
      <section className="story-section reveal">
        <div className="story-grid">
          <div className="story-content reveal">
            <h3 style={{ fontFamily: 'Playfair Display', fontStyle: 'italic', fontSize: 'clamp(2rem, 5vw, 3rem)', color: 'var(--gold)', marginBottom: '20px' }}>The Udaipur Sequence</h3>
            <p style={{ color: '#ccc', fontWeight: 300, lineHeight: 1.8, marginBottom: '30px', fontSize: '1.1rem' }}>A 72-hour visual diary blending architectural majesty with intimate, stolen glances. Shot entirely on medium format and vintage glass.</p>
            <Link to="/collections" className="btn btn-outline magnetic">View Case Study</Link>
          </div>
          <div style={{ position: 'relative' }} className="reveal">
            <img src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1200" loading="lazy" className="story-img-large" alt="Editorial sequence" />
            <img src="https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=800" loading="lazy" className="story-img-small" alt="Details" />
          </div>
        </div>
      </section>

      {/* DISCIPLINES (INTERACTIVE BACKGROUNDS) */}
      <section className="disciplines-section reveal">
        <div className={`disc-bg ${activeDiscBg === 1 ? 'active' : ''}`} style={{ backgroundImage: "url('https://images.unsplash.com/photo-1519741497674-611481863552?w=1920')" }}></div>
        <div className={`disc-bg ${activeDiscBg === 2 ? 'active' : ''}`} style={{ backgroundImage: "url('https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=1920')" }}></div>
        <div className={`disc-bg ${activeDiscBg === 3 ? 'active' : ''}`} style={{ backgroundImage: "url('https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1920')" }}></div>
        
        <div className="disc-list">
          <div className="disc-item magnetic" onPointerEnter={() => setActiveDiscBg(1)}><span>01</span> WEDDINGS</div>
          <div className="disc-item magnetic" onPointerEnter={() => setActiveDiscBg(2)}><span>02</span> EDITORIAL</div>
          <div className="disc-item magnetic" onPointerEnter={() => setActiveDiscBg(3)}><span>03</span> DESTINATION</div>
        </div>
      </section>

      {/* HORIZONTAL SCROLL SECTION */}
      <section className="horizontal-scroll-wrapper reveal" ref={scrollWrapperRef}>
        <div className="horizontal-scroll-container">
          <div className="horizontal-scroll-track" ref={scrollTrackRef}>
            {[
              { title: 'WEDDING', img: '1519741497674-611481863552' },
              { title: 'TRADITIONAL', img: '1511795409834-ef04bbd61622' },
              { title: 'ENGAGEMENT', img: '1583939003579-730e3918a45a' },
              { title: 'PRE-WEDDING', img: '1520854221256-17451cc331bf' }
            ].map((work, idx) => (
              <div key={idx} className="work-card">
                <img src={`https://images.unsplash.com/photo-${work.img}?w=800`} loading="lazy" alt={work.title} />
                <h3>{work.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BEFORE / AFTER SLIDER */}
      <section className="ba-container reveal">
        <div className="section-header">
          <span>THE PROCESS</span>
          <h2>The Art of the Edit</h2>
        </div>
        <div 
          className="ba-slider" 
          ref={baSliderRef}
          onMouseMove={(e) => handleSliderMove(e.clientX)}
          onTouchMove={(e) => handleSliderMove(e.touches[0].clientX)}
        >
          <div className="ba-img" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=1200&sat=-100&auto=format&fit=crop')" }}></div>
          <div className="ba-img ba-after" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=1200&auto=format&fit=crop')", width: `${sliderPos}%` }}></div>
          <div className="ba-handle magnetic" style={{ left: `${sliderPos}%` }}></div>
        </div>
      </section>
      <PricingSection></PricingSection>
      <Testimonials></Testimonials>
      <StyleMatcher></StyleMatcher>
      {/* FAQ ACCORDION */}
      <section className="faq-section reveal">
        <div className="section-header" style={{ marginBottom: '40px' }}>
          <span>CLARITY</span>
          <h2>Guided Experience</h2>
        </div>
        
        {[
          { q: "Do you travel for destination weddings?", a: "Yes. While we are based locally, our passports are always ready." },
          { q: "How does the client dashboard work?", a: "Once your gallery is ready, you will receive a secure access code." },
          { q: "What is your turnaround time?", a: "A curated preview gallery of 50 images is delivered within 48 hours." }
        ].map((faq, idx) => (
          <div key={idx} className={`faq-item ${activeFaq === idx ? 'active' : ''}`}>
            <button className="faq-question magnetic" onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}>
              {faq.q} <span className="faq-icon">+</span>
            </button>
            <div className="faq-answer">{faq.a}</div>
          </div>
        ))}
      </section>
      <ContactSection></ContactSection>


      {/* FOOTER */}
      <footer className="massive-footer reveal">
        <h1 className="massive-cta">LET'S CREATE<br/>SOMETHING<br/>TIMELESS.</h1>
        <div className="footer-bottom"><span>&copy; 2026 Aarambha Moments.</span><span>All Rights Reserved.</span></div>
      </footer>
    </div>
  );
};

export default Home;