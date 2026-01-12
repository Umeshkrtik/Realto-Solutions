import React from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";

/* Layout */
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";

/* Pages */
import Hero from "./Pages/Hero";
import About from "./Pages/About";
import WhyChoose from "./Pages/WhyChoose";
import StoryNumbers from "./Pages/StoryNumbers";
import Slider from "./Pages/Slider";
import Impact from "./Pages/Impact";
import Cards from "./Pages/Cards";
import Services from "./Pages/Services";
import OurServices from "./Pages/OurServices";
import Contact from "./Pages/Contact";
import Career from "./Pages/Career";
import Blogs from "./Pages/Blogs";
import FQA from "./Pages/FQA";

/* Company Services */
import CompanyServices from "./Services/CompanyServices";
/* About Section */ 
import AboutSection from "./About/AboutSection";
import Opportunity from "./About/Opportunity";
import Clients from "./Pages/FQA";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* HOME PAGE – ONLY Pages folder */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Services />
              <OurServices />
              <About />
              <WhyChoose />
              <StoryNumbers />
              <Slider />
              <Impact />
              <Cards />
            </>
          }
        />

        {/* SERVICES PAGE – ONLY CompanyServices */}
        <Route
          path="/services"
          element={
          <CompanyServices />

          }
        />
        <Route
  path="/about"
  element={
    <>
      <AboutSection />
      <Opportunity />
    </>
  }
/>
       <Route
  path="/contact"
  element={
    <>
      <Contact />
    </>
  }
/>
  <Route
  path="/contact"
  element={
    <>
      <Contact />
    </>
  }
/>
  <Route
  path="/career"
  element={
    <>
      <Career />
    </>
  }
/>
  <Route
  path="/blog"
  element={
    <>
      <Blogs />
    </>
  }
/>
  <Route
  path="/faq"
  element={
    <>
      <FQA />
    </>
  }
/>
      </Routes>

      <Footer />
    </>
  );
}

export default App;
