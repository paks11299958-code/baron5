
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Strengths from './components/Strengths';
import CEOMessage from './components/CEOMessage';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.reveal-on-scroll').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header isScrolled={isScrolled} />
      <main className="flex-grow">
        <Hero />
        <section id="services" className="scroll-mt reveal-on-scroll opacity-0">
          <Services />
        </section>
        <section id="strengths" className="scroll-mt reveal-on-scroll opacity-0">
          <Strengths />
        </section>
        <section id="about" className="scroll-mt reveal-on-scroll opacity-0">
          <CEOMessage />
        </section>
        <section id="contact" className="scroll-mt reveal-on-scroll opacity-0">
          <Contact />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
