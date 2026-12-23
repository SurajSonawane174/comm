import React from "react";
import img1 from "../assets/img1.webp"; // adjust path as needed
import "../styles/About.css"; // your CSS file
import "../styles/bottom.css"

const AboutGallery = () => {
    return (
        <>
            {/* About Section */}
            <div className="about">
                <div className="about-container">
                    <div className="text-container">
                        <div className="heading scroll-type1">
                            <span className="big-letter">A</span>
                            <span className="simple">bout</span>
                            <span className="gradient">Us</span>
                        </div>
                        <div className="info">
                            Team AARAMBH helps you make the most memorable events of your life
                            indelible in your mind as well as on paper. We specialize in Candid
                            Photography and Cinematography. We at AARAMBH STUDIO know how unique
                            and distinctive every couple is, and our efforts are directed in
                            portraying exactly that to the world.
                        </div>
                        <span className="bottom-text-line">
                            <span className="bottom-text">
                                <ul>
                                    <li>
                                        <a className="animated-arrow" href="https://google.com">
                                            <span className="the-arrow -left">
                                                <span className="shaft"></span>
                                            </span>
                                            <span className="main">
                                                <span className="text">Check Now</span>
                                                <span className="the-arrow -right">
                                                    <span className="shaft"></span>
                                                </span>
                                            </span>
                                        </a>
                                    </li>
                                </ul>
                            </span>
                            <span className="horizantal-line"></span>
                        </span>
                    </div>

                    <div className="sl1 image-container">
                        <img src={img1} alt="about-us" />
                        <div className="shadow-container"></div>
                    </div>
                </div>

                {/* Gallery Section */}
                <div className="gallary-container">
                    <div className="text-container">
                        <div className="heading">
                            <span className="big-letter">G</span>
                            <span className="simple">allery</span>
                        </div>
                        <div className="info">
                            I'm a paragraph. Click here to add your own text and edit me. It’s
                            easy. Just click “Edit Text” or double click me to add your own
                            content and make changes to the font.
                        </div>
                        <span className="bottom-text-line">
                            <span className="bottom-text">
                                <ul>
                                    <li>
                                        <a className="animated-arrow" href="wedding.html">
                                            <span className="the-arrow -left">
                                                <span className="shaft"></span>
                                            </span>
                                            <span className="main">
                                                <span className="text">View Photos</span>
                                                <span className="the-arrow -right">
                                                    <span className="shaft"></span>
                                                </span>
                                            </span>
                                        </a>
                                    </li>
                                </ul>
                            </span>
                            <span className="horizantal-line"></span>
                        </span>
                    </div>

                    <div className="sl2 image-container">
                        <img src={img1} alt="gallery" />
                        <div className="shadow-container2"></div>
                    </div>
                </div>
                <div className="testimonial-container">
      <div className="text-container">
        <div className="heading">
          <span className="big-letter">T</span>
          <span className="simple">estimonials</span>
        </div>

        <div className="type info">
          The AARAMBH Photography team was very professional and we’re glad we hired them for our special day. Right from the start, they made sure they knew the theme, decor and outfits for the events and even gave us ideas! They were on time for all the events and made sure they helped us with poses for pictures. The pictures came out beautifully and they also delivered the raw pictures within a week of the event. The video moments were also captured so well and I couldn’t stop watching our videos. Would highly recommend Aarambh Photography!😍
        </div>

        <span className="bottom-text-line">
          <ul>
            <li>
              <a className="animated-arrow" href="testimonials.html">
                <span className="the-arrow -left">
                  <span className="shaft"></span>
                </span>
                <span className="main">
                  <span className="text">More Testimonials</span>
                  <span className="the-arrow -right">
                    <span className="shaft"></span>
                  </span>
                </span>
              </a>
            </li>
          </ul>
        </span>
        <span className="horizantal-line"></span>
      </div>

      <div className="sl1 image-container">
        <img src={img1} alt="testimonial" />
        <div className="shadow-container"></div>
      </div>
    </div>
            </div>
        </>
    );
};

export default AboutGallery;
