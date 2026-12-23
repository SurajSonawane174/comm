import React, { useState } from 'react';

const ContactSection = () => {
  // State to manage form inputs
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    location: '',
    story: ''
  });

  // Universal handler for all inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  // Form submission handler
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data to be sent:", formData);
    alert('Inquiry Sent. We will be in touch shortly.');
    
    // Optional: Reset form after submission
    // setFormData({ name: '', email: '', date: '', location: '', story: '' });
  };

  return (
    <section 
      id="contact" 
      className="reveal" 
      style={{ padding: '120px 5%', background: 'var(--surface)' }}
    >
      <div 
        className="portal-grid" 
        style={{ padding: 0, gridTemplateColumns: '1fr 1fr', alignItems: 'start', display: 'grid', gap: '40px' }}
      >
        
        {/* Left Column: Text */}
        <div className="reveal">
          <h2 style={{ fontFamily: 'Syncopate', fontSize: 'clamp(2rem, 5vw, 3rem)', marginBottom: '20px' }}>
            SECURE YOUR<br />
            <span style={{ color: 'var(--gold)' }}>DATE.</span>
          </h2>
          <p style={{ color: 'var(--text-dim)', maxWidth: '400px', lineHeight: 1.8 }}>
            We only accept 15 commissions per year to ensure absolute dedication to every frame. Reach out to check availability for 2026/2027.
          </p>
        </div>

        {/* Right Column: Form */}
        <form 
          className="reveal" 
          style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}
          onSubmit={handleSubmit}
        >
          <input 
            type="text" 
            name="name"
            placeholder="FULL NAME" 
            className="neon-input" 
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input 
            type="email" 
            name="email"
            placeholder="EMAIL ADDRESS" 
            className="neon-input" 
            value={formData.email}
            onChange={handleChange}
            required
          />
          
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            <input 
              type="text" 
              name="date"
              placeholder="EVENT DATE" 
              className="neon-input" 
              style={{ flex: 1, minWidth: '150px' }} 
              value={formData.date}
              onChange={handleChange}
            />
            <input 
              type="text" 
              name="location"
              placeholder="LOCATION" 
              className="neon-input" 
              style={{ flex: 1, minWidth: '150px' }} 
              value={formData.location}
              onChange={handleChange}
            />
          </div>
          
          <textarea 
            name="story"
            placeholder="TELL US YOUR STORY" 
            className="neon-input" 
            style={{ height: '100px', resize: 'vertical' }}
            value={formData.story}
            onChange={handleChange}
            required
          ></textarea>
          
          <button 
            type="submit" 
            className="btn btn-accent magnetic" 
            style={{ marginTop: '20px' }}
          >
            Transmit Inquiry
          </button>
        </form>

      </div>
    </section>
  );
};

export default ContactSection;