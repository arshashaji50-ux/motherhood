import React from "react";
import "./index.css";

import Navbar from "./Navbar";
import Hero from "./Hero";
import Stats from "./Stats";
import ImageSection from "./ImageSection";
import VisualChallenges from "./VisualChallenges";
import Footer from "./Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <ImageSection />
        <VisualChallenges />
      </main>
      <Footer />
    </>
  );
}