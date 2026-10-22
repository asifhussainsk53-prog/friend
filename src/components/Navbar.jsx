import React, { useState, useEffect } from 'react';
import { Crown, Menu, X, Heart, Sparkles } from 'lucide-react';

export default function Navbar({ activeSection = 'home' }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const navLinks = [
    { label: "Home", href: "#hero", id: "hero" },
    { label: "Her Story", href: "#about", id: "about" },
    { label: "Family", href: "#family", id: "family" },
    { label: "Best Friends", href: "#friends", id: "friends" },
    { label: "Gallery", href: "#gallery", id: "gallery" },
    { label: "Traditional Looks", href: "#traditional", id: "traditional" },
    { label: "Her Favourites", href: "#favorites", id: "favorites" },
    { label: "Personality", href: "#personality", id: "personality" },
    { label: "A Letter", href: "#letter", id: "letter" },
    { label: "Surprise", href: "#surprise", id: "surprise" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Background blur on scroll
      setIsScrolled(window.scrollY > 40);

      // Scroll progress
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(Math.min(100, Math.max(0, progress)));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Scroll Progress Bar */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: `${scrollProgress}%`,
          height: '3.5px',
          background: 'linear-gradient(90deg, #FF69B4, #C084FC, #FACC15)',
          zIndex: 1001,
          transition: 'width 0.1s linear'
        }}
        aria-hidden="true"
      />

      {/* Main Navbar */}
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          zIndex: 1000,
          transition: 'all var(--transition-smooth)',
          background: isScrolled
            ? 'rgba(255, 255, 255, 0.88)'
            : 'rgba(255, 255, 255, 0.4)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: isScrolled
            ? '1px solid rgba(251, 113, 133, 0.2)'
            : '1px solid transparent',
          boxShadow: isScrolled
            ? '0 4px 20px rgba(92, 23, 85, 0.08)'
            : 'none',
          padding: isScrolled ? '0.75rem 0' : '1.15rem 0'
        }}
      >
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              textDecoration: 'none'
            }}
          >
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #FF69B4, #F43F5E)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 12px rgba(244, 63, 94, 0.3)',
                color: '#FFF'
              }}
            >
              <Crown className="w-5 h-5 text-amber-200" />
            </div>
            <div>
              <span
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  color: 'var(--text-plum-deep)',
                  letterSpacing: '0.02em',
                  display: 'block',
                  lineHeight: 1.1
                }}
              >
                Jeshwanthi
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-script)',
                  fontSize: '0.95rem',
                  color: 'var(--color-rose-500)',
                  display: 'block',
                  lineHeight: 0.9
                }}
              >
                Her Little World
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem'
            }}
            className="desktop-nav"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  style={{
                    padding: '0.45rem 0.85rem',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                    borderRadius: 'var(--radius-full)',
                    color: isActive ? 'var(--color-rose-600)' : 'var(--text-body)',
                    background: isActive ? 'rgba(254, 205, 214, 0.45)' : 'transparent',
                    border: isActive ? '1px solid var(--glass-border-rose)' : '1px solid transparent',
                    transition: 'all var(--transition-fast)',
                    position: 'relative'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.color = 'var(--color-rose-500)';
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.6)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.color = 'var(--text-body)';
                      e.currentTarget.style.background = 'transparent';
                    }
                  }}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Mobile Menu Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            style={{
              display: 'none',
              width: '42px',
              height: '42px',
              borderRadius: 'var(--radius-sm)',
              background: 'rgba(255, 255, 255, 0.85)',
              border: '1px solid var(--color-blush-200)',
              color: 'var(--text-plum-deep)',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
            className="mobile-toggle"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            style={{
              position: 'fixed',
              top: '100%',
              left: 0,
              width: '100%',
              background: 'rgba(255, 255, 255, 0.98)',
              backdropFilter: 'blur(20px)',
              padding: '1.5rem',
              boxShadow: '0 10px 30px rgba(92, 23, 85, 0.15)',
              borderTop: '1px solid var(--color-blush-100)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.6rem'
            }}
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                style={{
                  padding: '0.75rem 1rem',
                  fontSize: '1rem',
                  fontWeight: 600,
                  borderRadius: 'var(--radius-md)',
                  color: activeSection === link.id ? 'var(--color-rose-600)' : 'var(--text-plum-deep)',
                  background: activeSection === link.id ? 'var(--color-blush-100)' : 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}
              >
                <span>{link.label}</span>
                <Heart className="w-4 h-4 text-rose-300" />
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Media query styling for responsive nav */}
      <style>{`
        @media (max-width: 1024px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-toggle {
            display: flex !important;
          }
        }
      `}</style>
    </>
  );
}
