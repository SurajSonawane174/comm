import React from "react";
import "../styles/Form.css";
import logo from "../assets/logo.png"; // adjust path as needed

const BookingForm = () => {
  return (
    <div className="booking">
      <div className="booking-container">
        {/* Left Text + Image */}
        <div className="text-img">
          <div className="text">
            <div className="que"></div>
            <div className="thanks">
              Thank you for gracing us with your presence! Let’s embark on this journey
              together to capture your perfect moments.
            </div>
            <div className="sugg-msg">
              <span>Use this form to ask me any questions or to inquire about booking a session.</span>
              <span>I can’t wait to hear from you!</span>
            </div>
            <div className="img">
              <img src={logo} alt="Aarambh Logo" />
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="form">
          <div className="form-container">
            <form>
              <div className="form-group">
                <input type="text" id="first-name" name="first-name" className="input" required />
                <label className="label" htmlFor="first-name">First Name</label>
              </div>

              <div className="form-group">
                <input type="text" id="last-name" name="last-name" className="input" required />
                <label className="label" htmlFor="last-name">Last Name</label>
              </div>

              <div className="form-group">
                <input type="email" id="email" name="email" className="input" required />
                <label className="label" htmlFor="email">Email</label>
              </div>

              <div className="form-group">
                <textarea id="message" name="message" className="textarea" rows="4" required></textarea>
                <label className="label" htmlFor="message">Anything Else I Should Know?</label>
              </div>

              <div className="form-group">
                <select id="options" name="options" className="select" required defaultValue="">
                  <option value="" disabled></option>
                  <option value="wedding">Wedding</option>
                  <option value="pre-wedding">Pre-wedding</option>
                  <option value="engagement">Engagement</option>
                  <option value="post-wedding">Post-Wedding</option>
                  <option value="outdoor-photoshoot">Outdoor Photoshoot</option>
                  <option value="event">Event</option>
                  <option value="maternity">Maternity Session</option>
                  <option value="cake-smash">Cake Smash Session</option>
                </select>
                <label className="label" htmlFor="options">
                  Let Me Know Which Service You Are Interested In!
                </label>
              </div>

              <button type="submit" className="submit-button">Submit</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingForm;
