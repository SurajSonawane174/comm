import React from 'react';
import Vid from '../components/Vid';
import AboutGallery from '../components/AboutGallery';
import BookingForm from '../components/BookingForm';
import Hero from '../components/Hero';
const Home = () => {
  return (
    <div>
      {/* <Vid></Vid> */}
      <Hero />

      <AboutGallery></AboutGallery>
      <BookingForm></BookingForm>
    </div>
  );
};

export default Home;