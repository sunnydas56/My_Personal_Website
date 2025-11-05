import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FadeInSection from './components/FadeInSection';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <FadeInSection>
          <Hero />
        </FadeInSection>
        <FadeInSection delay={150}>
          <About />
        </FadeInSection>
        <FadeInSection delay={150}>
          <Skills />
        </FadeInSection>
        <FadeInSection delay={150}>
          <Projects />
        </FadeInSection>
        <FadeInSection delay={150}>
          <Experience />
        </FadeInSection>
        <FadeInSection delay={150}>
          <Contact />
        </FadeInSection>
      </main>
      <Footer />
    </div>
  );
}

export default App;
