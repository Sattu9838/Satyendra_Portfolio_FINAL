
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <section id="hero">
          <Hero />
        </section>
        <section id="about" className="py-20 bg-white">
          <About />
        </section>
        <section id="projects" className="py-20 bg-gray-50">
          <Projects />
        </section>
        <section id="experience" className="py-20 bg-white">
          <Experience />
        </section>
        <section id="skills" className="py-20 bg-gray-50">
          <Skills />
        </section>
        <section id="contact" className="py-20 bg-white">
          <Contact />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
