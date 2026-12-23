import React from 'react';

const Testimonials = () => {
  const testimonialsData = [
    {
      id: 1,
      quote: "Aarambha didn't just take photos; they captured the invisible tension and joy of our day. It felt like being in a movie.",
      author: "ANANYA & ROHAN"
    },
    {
      id: 2,
      quote: "The client portal made selection so easy. The editorial style is unlike anything else in the industry.",
      author: "MARCUS V."
    },
    // You can easily add more testimonials here
  ];

  return (
    <section className="py-[120px] px-[5%] border-t border-white/10 bg-black reveal">
      
      {/* Section Header */}
      <div className="text-center mb-[60px]">
        <span className="text-[#d4af37] tracking-[5px] text-[0.8rem] font-['Syncopate'] uppercase">
          VOICES
        </span>
        <h2 className="font-['Syncopate'] text-[clamp(1.8rem,5vw,3rem)] mt-2.5">
          Client Reflections
        </h2>
      </div>

      {/* Horizontal Scrollable Container */}
      <div className="flex gap-10 overflow-x-auto py-5 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        
        {testimonialsData.map((testimonial) => (
          <div 
            key={testimonial.id} 
            // We reuse the styling logic from your .price-card CSS here
            className="min-w-[300px] max-w-[450px] shrink-0 text-left bg-[#0a0a0a] p-[60px_40px] border border-white/10 transition-all duration-500 hover:border-white/30 hover:-translate-y-2.5 reveal"
          >
            <p className="italic text-white mb-5 text-[1.1rem] font-light leading-[1.8]">
              "{testimonial.quote}"
            </p>
            <span className="text-[#d4af37] font-['Syncopate'] text-[0.7rem] tracking-[1px]">
              — {testimonial.author}
            </span>
          </div>
        ))}

      </div>
      
    </section>
  );
};

export default Testimonials;