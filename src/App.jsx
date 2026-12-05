import { useEffect, useState } from "react";
import About from "./components/About";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Toolkit from "./components/Toolkit";
import { navigation } from "./data/portfolioData";
import { LanguageProvider } from "./context/LanguageContext";

function App() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const sections = navigation
      .map((item) => document.querySelector(item.href))
      .filter(Boolean);

    const updateActiveSection = () => {
      const marker = window.innerHeight * 0.32;
      const currentSection = sections.reduce((activeId, section) => {
        return section.getBoundingClientRect().top <= marker
          ? section.id
          : activeId;
      }, "");

      setActiveSection((previousSection) =>
        previousSection === currentSection ? previousSection : currentSection,
      );
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <LanguageProvider>
      <div className="overflow-x-clip">
        <Navbar activeSection={activeSection} />
        <main>
          <Hero />
          <About />
          <Projects />
          <Certificates />
          <Toolkit />
          <Contact />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;
