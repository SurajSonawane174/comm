import React, { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import CustomCursor from './components/CustomCursor'
import Preloader from './components/Preloader'
import Disciplines from './components/Disciplines'
import HorizontalScroll from './components/HorizontalScroll'
import BeforeAfter from './components/BeforeAfter'
import Pricing from './components/Pricing'
import Testimonials from './components/Testimonials'
import StyleMatcher from './components/StyleMatcher'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Wedding from './components/Wedding'
import GalleryImage from './components/GalleryImage'
import Gallery from './components/Gallery' // Adjusted import path to match local src structure
import PeopleGallery from './components/PeopleGallery';
import PersonDetail from './components/PersonDetail';
import Films from './components/Films'
// import EventLanding from './components/EventLanding'
import FaceScanner from './components/FaceScanner'
import EventBrowseGallery from './components/EventBrowseGallery'
import GuestUpload from './components/GuestUpload'

// --- NEW AUTH IMPORTS ---
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import Register from './pages/Register'
import Profile from './pages/Profile'
import VipGallery from './pages/EventVip.jsx/VipGallery'



// new event mangaemnt components
import EventGallery from './pages/EventPublic/EventGallery'
import EventLanding from './pages/EventPublic/Landing'
import ClientLoginModal from './pages/EventVip.jsx/ClientLoginModal'



function App() {
  const location = useLocation();

  // --- HIDE NAVBAR ON SPECIFIC ROUTES ---
  // Returns true if the current path is either "/gallery-image" or "/gallery"
  // const hideNavbar = location.pathname === '/gallery-image' || location.pathname === '/gallery';
  const hideNavbar = location.pathname === '/gallery-image' || location.pathname.startsWith('/event/') || location.pathname === '/gallery' || location.pathname === '/people' || location.pathname.startsWith('/person/') || location.pathname === '/login' || location.pathname === '/register';

  // --- SCROLL REVEAL ENGINE RESET ON ROUTE CHANGE ---
  useEffect(() => {
    window.scrollTo(0, 0); // Always snap to top on route change

    const reveals = document.querySelectorAll('.reveal, .price-card, .phil-img, .phil-text, .faq-section');
    reveals.forEach(el => { 
      if(!el.classList.contains('reveal')) el.classList.add('reveal'); 
      el.classList.remove('active'); // Reset reveal state
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active'); 
          observer.unobserve(entry.target); 
        }
      });
    }, { 
      threshold: 0.1, 
      rootMargin: "0px 0px -50px 0px" 
    });

    reveals.forEach(reveal => observer.observe(reveal));
    return () => observer.disconnect();
  }, [location.pathname]); // Triggers fresh every time a page changes

  return (
    <AuthProvider>
      <Preloader />
      <CustomCursor />
      
      <div id="scroll-progress-container">
        <div id="scroll-progress-bar"></div>
      </div>

      {/* Navbar only renders if hideNavbar is false */}
      {!hideNavbar && <Navbar />}

      <Routes>
        {/* Explicit Home Route */}
        <Route path="/" element={
          <main>
            <Hero />
            <Disciplines />
            <HorizontalScroll />
            <BeforeAfter />
            <Pricing />
            <section id="testimonials">
      <Testimonials />
    </section>
    
    <StyleMatcher />
    <FAQ />
    
    {/* Added ID here (matches the /#booking path we set in the navbar) */}
    <section id="booking">
      <Contact />
    </section>
            <Footer />
          </main>
        } />

        {/* Wedding Collections Route 
        // old */}
        <Route path="/wedding" element={<Wedding />} />
        <Route path="/films" element={<Films />} />
        {/* <Route path="/event" element={<EventLanding />} />
        <Route path="/event/:eventId/find-me" element={<FaceScanner />} />
        <Route path="/event/:eventId/gallery" element={<EventBrowseGallery />} />
        <Route path="/event/:eventId/upload" element={<GuestUpload />} /> */}

           {/* new event management routes */}

        <Route path="/event/:eventId" element={<EventLanding />} />
        <Route path="/event/:eventId/gallery" element={<EventGallery />} />
        <Route path="/event/:eventId/gallery/vip" element={<VipGallery />} />
        {/* <Route path="/event/:eventId/gallery" element={<EventBrowseGallery />} /> */}
        <Route path="/event/:eventId/find-me" element={<FaceScanner />} />

        <Route path="/event/:eventId/login" element={<ClientLoginModal />} />



        {/* Fullscreen Image Preview Route (No Navbar) */}
        <Route path="/gallery-image" element={<GalleryImage />} />
        
        {/* Selection Gallery Route (No Navbar) */}
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/people" element={<PeopleGallery />} />
        <Route path="/person/:id" element={<PersonDetail />} />

        {/* --- NEW AUTH ROUTES --- */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        } />
      </Routes>
    </AuthProvider>
  )
}

export default App;