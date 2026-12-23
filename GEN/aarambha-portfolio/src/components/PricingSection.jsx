import React from 'react';

const pricingData = [
  {
    id: 1,
    title: 'The Boutique',
    price: '$2,500',
    description: 'Perfect for intimate gatherings and elopements.',
    buttonText: 'Enquire',
    isFeatured: false,
  },
  {
    id: 2,
    title: 'The Signature',
    price: '$4,800',
    description: 'Comprehensive coverage for the modern wedding.',
    buttonText: 'Most Popular',
    isFeatured: true,
  },
  {
    id: 3,
    title: 'The Editorial',
    price: '$7,000',
    description: 'Multi-day coverage styled like a fashion magazine.',
    buttonText: 'Enquire',
    isFeatured: false,
  }
];

const PricingSection = () => {
  return (
    <section id="pricing" className="reveal">
      <div className="section-header">
        <span>INVESTMENT</span>
        <h2>Experience Packages</h2>
      </div>
      
      <div className="pricing-grid">
        {pricingData.map((pkg) => (
          <div 
            key={pkg.id} 
            className={`price-card reveal ${pkg.isFeatured ? 'featured' : ''}`}
          >
            <h3>{pkg.title}</h3>
            <p style={{ 
              fontSize: '2rem', 
              margin: '20px 0', 
              fontFamily: 'Syncopate',
              color: pkg.isFeatured ? 'var(--gold)' : 'inherit' 
            }}>
              {pkg.price}
            </p>
            <p style={{ color: 'var(--text-dim)', marginBottom: '30px', fontSize: '0.9rem' }}>
              {pkg.description}
            </p>
            <button className={`btn magnetic ${pkg.isFeatured ? 'btn-accent' : 'btn-outline'}`}>
              {pkg.buttonText}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PricingSection;