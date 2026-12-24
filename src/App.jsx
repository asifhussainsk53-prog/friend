import React, { useState, useEffect } from 'react';
import { jeshwanthiData } from './data/jeshwanthi';

// Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Family from './components/Family';
import SpecialPerson from './components/SpecialPerson';
import BestFriends from './components/BestFriends';
import Gallery from './components/Gallery';
import TraditionalLooks from './components/TraditionalLooks';
import Favorites from './components/Favorites';
import Personality from './components/Personality';
import Letter from './components/Letter';
import Surprise from './components/Surprise';
import Footer from './components/Footer';
import MusicPlayer from './components/MusicPlayer';
import HeartParticles from './components/HeartParticles';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');

  // Track active section for navbar highlighting
  useEffect(() => {
    const sectionIds = [
      'hero',
      'about',
      'family',
      'special-person',
      'friends',
      'gallery',
      'traditional',
      'favorites',
      'personality',
      'letter',
      'surprise'
    ];

    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el) {
          const top = el.offsetTop;
          if (scrollPos >= top) {
            setActiveSection(sectionIds[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="world-of-jeshwanthi-app">
      {/* Background Floating Hearts & Sparkles Canvas */}
      <HeartParticles />

      {/* Main Navigation Bar */}
      <Navbar activeSection={activeSection} />

      {/* Main Sections */}
      <main>
        {/* 3. Welcome Experience */}
        <Hero data={jeshwanthiData.hero} />

        {/* 5. About Jeshwanthi — Her Story */}
        <About data={jeshwanthiData.about} />

        {/* 6. Her Family — The People Closest to Her Heart */}
        <Family data={jeshwanthiData.family} />

        {/* 7. A Special Person in Her Life */}
        <SpecialPerson data={jeshwanthiData.specialPerson} />

        {/* 8. Her Four Best Friends */}
        <BestFriends data={jeshwanthiData.friends} />

        {/* 8. Photo Gallery — Her Beautiful Memories */}
        <Gallery data={jeshwanthiData.gallery} />

        {/* 9. Her Traditional Beauty */}
        <TraditionalLooks data={jeshwanthiData.traditional} />

        {/* 10. Her Favourites — RCB, Virat Kohli & Biryani */}
        <Favorites data={jeshwanthiData.favorites} />

        {/* 11. Her Personality & Princess Moments */}
        <Personality data={jeshwanthiData.personality} />

        {/* 12. A Special Letter for Jeshwanthi */}
        <Letter data={jeshwanthiData.letter} />

        {/* 13. Secret Surprise Interaction */}
        <Surprise data={jeshwanthiData.surprise} />
      </main>

      {/* Footer with Dedication & Share */}
      <Footer data={jeshwanthiData.footer} />

      {/* Royal Melody Audio Controller */}
      <MusicPlayer />
    </div>
  );
}
