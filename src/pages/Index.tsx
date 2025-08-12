import React from 'react';
import { ThemeProvider } from '../components/ThemeProvider';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import ModernSkills from '../components/ModernSkills';
import Projects from '../components/Projects';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const Index = () => {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background relative">
        {/* Animated Background */}
        <div className="animated-bg" />
        
        <Navbar />
        <main>
          <Hero />
          <About />
          <ModernSkills />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
};

export default Index;
