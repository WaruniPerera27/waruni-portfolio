import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import Header from "./components/Header";
import Hero from "./components/HeroSection";
import About from "./components/about";
import EducationExperience from "./components/EducationExperience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/footer";

function App() {
  // Initialize AOS scroll animation
  useEffect(() => {
    AOS.init({
      duration: 1000,       // animation duration in ms
      once: true,           // whether animation should happen only once
      easing: "ease-in-out" // smoother animation
    });
  }, []);

  return (
    <>
      <Header />

      <main className="pt-20 bg-gray-950 text-white">
        <section id="hero" data-aos="fade-up">
          <Hero />
        </section>

        <section id="about" data-aos="fade-up">
          <About />
        </section>

        <section id="education" data-aos="fade-up">
          <EducationExperience />
        </section>

        <section id="projects" data-aos="fade-up">
          <Projects />
        </section>

        <section id="contact" data-aos="fade-up">
          <Contact />
        </section>
        {/* Separator line */}
<div className="border-t border-gray-800" />
      </main>

      <Footer />
    </>
  );
}

export default App;
