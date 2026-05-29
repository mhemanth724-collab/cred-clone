import { useEffect, useState } from "react";

import ScrollProgress from "./components/ScrollProgress";
import Loader from "./components/Loader";
import CursorGlow from "./components/CursorGlow";
import SmoothScroll from "./components/SmoothScroll";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Trust from "./components/Trust";
import PhoneMockup from "./components/PhoneMockup";
import Stats from "./components/Stats";
import Security from "./components/Security";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

function App() {

  const [loading, setLoading] = useState(() => {

    // already visited ah check pannum

    const alreadyLoaded = sessionStorage.getItem("credLoaded");

    return !alreadyLoaded;
  });

  useEffect(() => {

    if (loading) {

      const timer = setTimeout(() => {

        setLoading(false);

        // once loaded save pannum

        sessionStorage.setItem("credLoaded", "true");

      }, 3000);

      return () => clearTimeout(timer);

    }

  }, [loading]);

  return (

    <div
      data-scroll-container
      className="bg-black text-white overflow-hidden relative"
    >

      {/* Scroll Progress */}

      <ScrollProgress />

      {/* Loader Only Once */}

      {loading && <Loader />}

      {/* Cursor Glow */}

      <CursorGlow />

      {/* Smooth Scroll */}

      <SmoothScroll />

      {/* Navbar */}

      <Navbar />

      {/* Sections */}

      <Hero />

      <Features />

      <Trust />

      <PhoneMockup />

      <Stats />

      <Security />

      <Testimonials />

      <Footer />

    </div>

  );
}

export default App;