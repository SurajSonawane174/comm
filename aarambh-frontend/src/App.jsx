import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Vid from './components/Vid';
import AboutGallery from './components/AboutGallery';
import BookingForm from './components/BookingForm';
import Gallery from './components/gallery';
import Wedding from './components/Wedding';
import Home from './pages/Home';
import GalleryImage from './components/GalleryImage';

function App() {
  const location = useLocation();

  // Hide navbar on these routes
  const hideNavbarRoutes = ['/gallery-image', '/gallery'];
  const shouldShowNavbar = !hideNavbarRoutes.includes(location.pathname);

  return (
    <div className="w-full min-h-screen">
      {shouldShowNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-gallery" element={<AboutGallery />} />
        <Route path="/booking" element={<BookingForm />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/wedding" element={<Wedding />} />
        <Route path="/gallery-image" element={<GalleryImage />} />
      </Routes>
    </div>
  );
}

export default App;
