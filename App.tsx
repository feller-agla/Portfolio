import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import MatrixBackground from './components/MatrixBackground';
import AIChat from './components/AIChat';
import { LanguageProvider } from './context/LanguageContext';

function App() {
  return (
    <LanguageProvider>
      <div className="bg-slate-950 min-h-screen text-slate-200 selection:bg-cyber-secondary selection:text-slate-900 font-sans">
        <MatrixBackground />
        <Navbar />
        <main>
          <Hero />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </main>
        <AIChat />
      </div>
    </LanguageProvider>
  );
}

export default App;