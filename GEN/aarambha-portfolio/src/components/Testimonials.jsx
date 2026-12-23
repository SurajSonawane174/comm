import React from 'react';

// Store your reviews here to easily add more later
const testimonialData = [
  {
    id: 1,
    quote: "Aarambha didn't just take photos; they captured the invisible tension and joy of our day. It felt like being in a movie.",
    author: "ANANYA & ROHAN"
  },
  {
    id: 2,
    quote: "The client portal made selection so easy. The editorial style is unlike anything else in the industry.",
    author: "MARCUS V."
  }
];

const Testimonials = () => {
  return (
    <section 
      className="reveal" 
      style={{ padding: '120px 5%', borderTop: '1px solid var(--border)' }}
    >
      <div className="section-header">
        <span>VOICES</span>
        <h2>Client Reflections</h2>
      </div>
      
      {/* Horizontal scroll container */}
      <div style={{ 
        display: 'flex', 
        gap: '40px', 
        overflowX: 'auto', 
        padding: '20px 0', 
        scrollbarWidth: 'none' // Hides scrollbar in Firefox
        /* Note: For Webkit (Chrome/Safari), you usually need a CSS class like:
           .hide-scrollbar::-webkit-scrollbar { display: none; } */
      }}>
        
        {testimonialData.map((review) => (
          <div 
            key={review.id} 
            className="price-card reveal" 
            style={{ 
              minWidth: '300px', 
              maxWidth: '450px', 
              textAlign: 'left', 
              flexShrink: 0 
            }}
          >
            <p style={{ fontStyle: 'italic', color: '#fff', marginBottom: '20px' }}>
              "{review.quote}"
            </p>
            <span style={{ color: 'var(--gold)', fontFamily: 'Syncopate', fontSize: '0.7rem' }}>
              — {review.author}
            </span>
          </div>
        ))}
        
      </div>
    </section>
  );
};

export default Testimonials;