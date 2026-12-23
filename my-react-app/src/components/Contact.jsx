import React from 'react';

const Contact = () => {
  // Abstracting the .neon-input CSS into a reusable Tailwind string
  const inputStyles = "bg-transparent border-b-2 border-white/10 text-white font-['Syncopate'] w-full outline-none transition-colors duration-500 py-[15px] text-[1rem] focus:border-[#d4af37] placeholder:text-[#888888]";

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Inquiry Sent.');
    // You can hook this up to an API or email service later
  };

  return (
    <section id="contact" className="py-[120px] px-[5%] bg-[#0a0a0a] reveal">
      
      {/* Grid Layout replacing .portal-grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start max-w-[1400px] mx-auto p-0">
        
        {/* Left Column: Copy */}
        <div className="reveal">
          <h2 className="font-['Syncopate'] text-[clamp(2rem,5vw,3rem)] mb-5 leading-tight">
            SECURE YOUR<br />
            <span className="text-[#d4af37]">DATE.</span>
          </h2>
          <p className="text-[#888888] max-w-[400px] leading-[1.8]">
            We only accept 15 commissions per year to ensure absolute dedication to every frame. Reach out to check availability for 2026/2027.
          </p>
        </div>

        {/* Right Column: Form */}
        <form 
          onSubmit={handleSubmit} 
          className="flex flex-col gap-[30px] reveal"
        >
          <input 
            type="text" 
            placeholder="FULL NAME" 
            required
            className={inputStyles} 
          />
          
          <input 
            type="email" 
            placeholder="EMAIL ADDRESS" 
            required
            className={inputStyles} 
          />
          
          <div className="flex flex-wrap gap-5">
            <input 
              type="text" 
              placeholder="EVENT DATE" 
              className={`${inputStyles} flex-1 min-w-[150px]`} 
            />
            <input 
              type="text" 
              placeholder="LOCATION" 
              className={`${inputStyles} flex-1 min-w-[150px]`} 
            />
          </div>
          
          <textarea 
            placeholder="TELL US YOUR STORY" 
            className={`${inputStyles} h-[100px] resize-none`}
          ></textarea>
          
          <button 
            type="submit"
            // Replicating the .btn-accent style
            className="magnetic mt-5 px-10 py-[15px] font-['Syncopate'] text-[0.8rem] uppercase tracking-[2px] transition-colors duration-300 bg-[#d4af37] text-black hover:bg-white w-full border-none cursor-pointer"
          >
            Transmit Inquiry
          </button>
        </form>

      </div>
    </section>
  );
};

export default Contact;