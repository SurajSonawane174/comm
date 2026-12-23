import React, { useState } from 'react';

const FAQ = () => {
  // State to track which FAQ item is currently open
  const [openIndex, setOpenIndex] = useState(null);

  const faqData = [
    {
      question: "Do you travel for destination weddings?",
      answer: "Yes. While we are based locally, our passports are always ready. We limit destination commissions to 5 per year to ensure the highest quality of service. Travel and accommodation fees are calculated securely based on your chosen location."
    },
    {
      question: "How does the client dashboard work?",
      answer: "Once your gallery is ready, you will receive a secure access code. The portal allows you to filter images by event or person, select your favorites for the physical album, and leave direct retouching notes on individual photographs."
    },
    {
      question: "What is your turnaround time?",
      answer: "A curated \"preview gallery\" of 50 images is delivered within 48 hours. The complete digital archive and cinematic film are delivered 6 to 8 weeks following your event."
    }
  ];

  const handleToggle = (index) => {
    // If the clicked item is already open, close it (set to null). Otherwise, open it.
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="max-w-[800px] mx-auto py-[100px] px-[5%] border-t border-white/10 reveal">
      
      {/* Section Header */}
      <div className="text-center mb-10">
        <span className="text-[#d4af37] tracking-[5px] text-[0.8rem] font-['Syncopate'] uppercase">
          CLARITY
        </span>
        <h2 className="font-['Syncopate'] text-[clamp(1.8rem,5vw,3rem)] mt-2.5">
          Guided Experience
        </h2>
      </div>
      
      {/* FAQ Accordion List */}
      <div>
        {faqData.map((faq, index) => {
          const isOpen = openIndex === index;

          return (
            <div 
              key={index} 
              className="border-b border-white/10 overflow-hidden"
            >
              <button 
                onClick={() => handleToggle(index)}
                className="magnetic w-full text-left bg-transparent border-none text-white font-['Syncopate'] text-[clamp(0.7rem,2vw,0.9rem)] py-[30px] flex justify-between items-center cursor-pointer transition-colors duration-300 leading-[1.4] hover:text-[#d4af37]"
              >
                {faq.question}
                <span 
                  // Tailwind handles the 45-degree rotation for the "+" icon to turn it into an "x"
                  className={`text-[1.5rem] font-light text-[#d4af37] ml-[15px] transition-transform duration-300 ${
                    isOpen ? 'rotate-45' : 'rotate-0'
                  }`}
                >
                  +
                </span>
              </button>
              
              <div 
                // Tailwind handles the smooth expand/collapse transition
                className={`text-[#888888] text-[clamp(0.8rem,2vw,1rem)] leading-[1.8] transition-all duration-400 ease-in-out ${
                  isOpen ? 'max-h-[300px] opacity-100 pb-[30px]' : 'max-h-0 opacity-0 pb-0'
                }`}
              >
                {faq.answer}
              </div>
            </div>
          );
        })}
      </div>

    </section>
  );
};

export default FAQ;