import React from 'react';
import { Link, useNavigate } from "react-router-dom";  // ✅ import React Router
import "../styles/Navbar.css";
import logo from "../assets/logo.png";

const Navbar = () => {
  const navigate = useNavigate(); // ✅ initialize navigate

  return (
    <div className='navbar bottom-box-shadow'>
      {/* Social icons */}
      <div className="social">
        <a className='social-menu-icons yt' target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/@aarambhstudio">
          <span><i className="fa-brands fa-youtube"></i></span>
        </a>
        <a className='social-menu-icons insta' target="_blank" rel="noopener noreferrer" href="https://www.instagram.com/aarambh__studio/">
          <span><i className="fa-brands fa-instagram"></i></span>
        </a>
        <a className='social-menu-icons fb' target="_blank" rel="noopener noreferrer" href="https://www.facebook.com/aarambh__studio/">
          <span><i className="fa-brands fa-facebook"></i></span>
        </a>
      </div>

      {/* Logo */}
      <div className="nav-logo">
        <Link to="/"><img src={logo} alt="logo" /></Link>
      </div>

      {/* Menu */}
      <div className="menubar">
        <Link className='active menulist' to="/">Home</Link>
        <Link className='menulist' to="/wedding">Weddings</Link>
        <Link className='menulist' to="/films">Films</Link>
        <Link className='menulist' to="/testimonials">Testimonials</Link>
        <Link className='menulist' to="/booking">Contact Us</Link>
      </div>

      {/* Login Icon */}
      <div className="login-icon">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            navigate("/gallery"); // ✅ navigate to login page
          }}
        >
          <span><i className="fa-regular lg-icon fa-user"></i></span>
        </a>
      </div>
    </div>
  );
};

export default Navbar;
