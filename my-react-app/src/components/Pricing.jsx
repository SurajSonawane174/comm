import React from 'react';

const Pricing = () => {
  const pricingData = [
    {
      id: 1,
      title: 'The Boutique',
      price: '$2,500',
      desc: 'Perfect for intimate gatherings and elopements.',
      btnText: 'Enquire',
      isFeatured: false,
    },
    {
      id: 2,
      title: 'The Signature',
      price: '$4,800',
      desc: 'Comprehensive coverage for the modern wedding.',
      btnText: 'Most Popular',
      isFeatured: true,
    },
    {
      id: 3,
      title: 'The Editorial',
      price: '$7,000',
      desc: 'Multi-day coverage styled like a fashion magazine.',
      btnText: 'Enquire',
      isFeatured: false,
    },
  ];

  return (
    <section id="pricing" className="py-[100px] px-[5%] bg-black reveal">
      
      {/* Section Header */}
      <div className="text-center mb-[60px] pt-[50px]">
        <span className="text-[#d4af37] tracking-[5px] text-[0.8rem] font-['Syncopate'] uppercase">
          INVESTMENT
        </span>
        <h2 className="font-['Syncopate'] text-[clamp(1.8rem,5vw,3rem)] mt-2.5">
          Experience Packages
        </h2>
      </div>

      {/* Pricing Grid */}
      <div className="grid grid-cols-1 md:grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-[30px] max-w-[1200px] mx-auto">
        
        {pricingData.map((pkg) => (
          <div 
            key={pkg.id} 
            // Combines standard card styles with featured card styles depending on the `isFeatured` boolean
            className={`
              price-card reveal p-[60px_40px] text-center border transition-all duration-500
              ${pkg.isFeatured 
                ? 'bg-[#050505] border-[#d4af37] md:scale-105 hover:-translate-y-2 md:hover:scale-105' 
                : 'bg-[#0a0a0a] border-white/10 hover:border-white/30 hover:-translate-y-2.5'
              }
            `}
          >
            <h3 className="font-['Syncopate'] text-[1.2rem] mb-2.5">
              {pkg.title}
            </h3>
            
            <p 
              className={`text-[2rem] my-5 font-['Syncopate'] ${pkg.isFeatured ? 'text-[#d4af37]' : 'text-white'}`}
            >
              {pkg.price}
            </p>
            
            <p className="text-[#888888] mb-[30px] text-[0.9rem]">
              {pkg.desc}
            </p>
            
            <button 
              // Switches between the gold accent button and the outline button
              className={`
                magnetic px-10 py-[15px] font-['Syncopate'] text-[0.8rem] uppercase tracking-[2px] transition-colors duration-300
                ${pkg.isFeatured 
                  ? 'bg-[#d4af37] text-black hover:bg-white w-full' 
                  : 'bg-transparent border border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37] hover:text-black'
                }
              `}
            >
              {pkg.btnText}
            </button>
          </div>
        ))}

      </div>
    </section>
  );
};

export default Pricing;