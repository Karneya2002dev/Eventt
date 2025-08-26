import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";

// Home page sections
import Hero from "./Components/Hero";
import AboutUs from "./Components/HomeCom/AboutUs";
import SocialMediaReveal from "./Components/SocialMedia";
import OurServices from "./Components/HomeCom/OurServices";
import Testimonials from "./Components/HomeCom/Testimonal";
import Contact from "./Components/HomeCom/Contact";

// Other pages
import Services from "./Components/Services";
import Gallery from "./Components/Gallery";
import SocialMediaVideos from "./Components/SocialMediaVideos";

const Home = () => {
  return (
    <>
      <Hero />
      <OurServices />

      <AboutUs />
      <SocialMediaVideos />
      <Testimonials />
      <Contact />
    </>
  );
};

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        {/* Home Page */}
        <Route path="/" element={<Home />} />

        {/* Separate Pages */}
        <Route path="/wedding-services" element={<Services />} />
        <Route path="/gallery" element={<Gallery />} />

        {/* You can add more like About, Wedding Services, etc. */}
      </Routes>
      <Footer />
 </>
  );
};

export default App;
