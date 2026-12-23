import { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  const toggleNav = () => setIsMobileNavOpen(!isMobileNavOpen);

  return (
    <>
      <nav>
        <Link to="/" className="logo magnetic">AARAMBHA</Link>
        
        <div className={`menu-toggle magnetic ${isMobileNavOpen ? 'active' : ''}`} onClick={toggleNav}>
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
        </div>

        <div className={`nav-links ${isMobileNavOpen ? 'active' : ''}`} id="nav-links">
          <Link to="/" className="nav-link magnetic" onClick={toggleNav}>Profile</Link>
          <Link to="/collections" className="nav-link magnetic" onClick={toggleNav}>Collections</Link>
          <Link to="/films" className="nav-link magnetic" onClick={toggleNav}>Films</Link>
          <Link to="/login" className="nav-link magnetic" onClick={toggleNav}>Client Access</Link>
        </div>
      </nav>
      
      <div 
        id="mobile-nav-overlay" 
        className={isMobileNavOpen ? 'active' : ''} 
        onClick={toggleNav}
      ></div>
    </>
  );
};

export default Navbar;