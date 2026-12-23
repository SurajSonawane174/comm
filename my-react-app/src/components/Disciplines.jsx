import React, { useState } from 'react';

const Disciplines = () => {
  const [activeDisc, setActiveDisc] = useState(1);

  const disciplines = [
    { 
      id: 1, 
      number: '01', 
      title: 'WEDDINGS', 
      bg: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1920' 
    },
    { 
      id: 2, 
      number: '02', 
      title: 'EDITORIAL', 
      bg: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=1920' 
    },
    { 
      id: 3, 
      number: '03', 
      title: 'DESTINATION', 
      bg: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1920' 
    },
  ];

  return (
    <section className="relative px-[5%] h-screen flex flex-col justify-center overflow-hidden bg-black border-y border-white/10 reveal">
      
      {/* Background Images */}
      {disciplines.map((disc) => (
        <div
          key={`bg-${disc.id}`}
          className={`absolute inset-0 bg-cover bg-center pointer-events-none transition-all duration-[1000ms] ease-out brightness-[0.3] ${
            activeDisc === disc.id ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
          }`}
          style={{ backgroundImage: `url('${disc.bg}')` }}
        />
      ))}

      {/* Interactive List */}
      <div className="relative z-10 flex flex-col gap-5">
        {disciplines.map((disc) => {
          const isActive = activeDisc === disc.id;
          
          return (
            <div
              key={`item-${disc.id}`}
              onPointerEnter={() => setActiveDisc(disc.id)}
              className={`
                font-['Syncopate'] text-[clamp(3rem,8vw,7rem)] uppercase leading-[0.9] origin-left cursor-pointer transition-all duration-500 magnetic
                ${isActive
                  ? 'text-white [-webkit-text-stroke:1px_#fff] drop-shadow-[0_0_30px_rgba(255,255,255,0.3)] translate-x-[10px] md:translate-x-[30px]'
                  : 'text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.2)]'
                }
              `}
            >
              <span
                className={`
                  block font-['Outfit'] text-base text-[#d4af37] tracking-[5px] [-webkit-text-stroke:0] mb-2.5 transition-all duration-500
                  ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2.5'}
                `}
              >
                {disc.number}
              </span>
              {disc.title}
            </div>
          );
        })}
      </div>
      
    </section>
  );
};

export default Disciplines;