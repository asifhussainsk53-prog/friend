import React from 'react';
import { Crown, Sparkles, Heart, ChevronDown, ArrowRight, Flower2 } from 'lucide-react';
import SmartImage from './SmartImage';

export default function Hero({ data, onEnter }) {
  const handleScrollDown = () => {
    if (onEnter) {
      onEnter();
    }
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        padding: '7rem 1.5rem 4rem 1.5rem',
        overflow: 'hidden'
      }}
    >
      {/* Dreamy Floral Background Ambient Orbs */}
      <div
        style={{
          position: 'absolute',
          top: '10%',
          left: '5%',
          width: '380px',
          height: '380px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(254, 205, 214, 0.6) 0%, rgba(255, 255, 255, 0) 70%)',
          filter: 'blur(40px)',
          zIndex: 0,
          pointerEvents: 'none'
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '15%',
          right: '5%',
          width: '420px',
          height: '420px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(233, 213, 255, 0.55) 0%, rgba(255, 255, 255, 0) 70%)',
          filter: 'blur(50px)',
          zIndex: 0,
          pointerEvents: 'none'
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '40%',
          right: '25%',
          width: '280px',
          height: '280px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(254, 240, 138, 0.4) 0%, rgba(255, 255, 255, 0) 70%)',
          filter: 'blur(35px)',
          zIndex: 0,
          pointerEvents: 'none'
        }}
      />

      <div
        className="container"
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '3.5rem',
          alignItems: 'center'
        }}
      >
        {/* Left Column: Emotional Introduction */}
        <div style={{ maxWidth: '620px' }}>
          {/* Badge */}
          <div
            className="section-tag"
            style={{
              marginBottom: '1.25rem',
              background: 'linear-gradient(135deg, rgba(255, 240, 245, 0.9), rgba(243, 232, 255, 0.9))',
              border: '1px solid rgba(251, 113, 133, 0.35)'
            }}
          >
            <Sparkles className="w-4 h-4 text-amber-500 animate-spin" style={{ animationDuration: '6s' }} />
            <span>{data.badge}</span>
          </div>

          {/* Main Title */}
          <h1
            style={{
              fontSize: 'clamp(2.75rem, 5.5vw, 4.25rem)',
              fontFamily: 'var(--font-serif)',
              color: 'var(--text-plum-deep)',
              lineHeight: 1.1,
              marginBottom: '1rem',
              letterSpacing: '-0.02em',
              textShadow: '0 2px 20px rgba(244, 63, 94, 0.12)'
            }}
          >
            The World of <br />
            <span
              style={{
                background: 'linear-gradient(135deg, #E11D48 0%, #C084FC 50%, #D97706 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                display: 'inline-block',
                position: 'relative'
              }}
            >
              {data.name || "Jeshwanthi"}
              <Crown
                className="w-8 h-8"
                style={{
                  position: 'absolute',
                  top: '-18px',
                  right: '-32px',
                  color: '#F59E0B',
                  filter: 'drop-shadow(0 2px 6px rgba(245, 158, 11, 0.4))',
                  transform: 'rotate(15deg)'
                }}
              />
            </span>
          </h1>

          {/* Subtitle */}
          <p
            style={{
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontSize: 'clamp(1.2rem, 2vw, 1.45rem)',
              color: 'var(--color-rose-600)',
              marginBottom: '1.25rem',
              lineHeight: 1.4
            }}
          >
            "{data.subtitle}"
          </p>

          {/* Supporting Text */}
          <p
            style={{
              fontSize: '1.05rem',
              color: 'var(--text-body)',
              lineHeight: 1.7,
              marginBottom: '2rem',
              maxWidth: '540px'
            }}
          >
            {data.supportingText}
          </p>

          {/* CTA Buttons */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
            <button
              onClick={handleScrollDown}
              className="btn-primary"
              aria-label="Enter Jeshwanthi's world"
            >
              <span>{data.ctaButton}</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <a
              href="#surprise"
              className="btn-secondary"
            >
              <Heart className="w-4 h-4 text-rose-500 fill-rose-100" />
              <span>A Secret Surprise 🎁</span>
            </a>
          </div>

          {/* Tagline / Attributes */}
          <div
            style={{
              marginTop: '2.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.75rem 1.25rem',
              background: 'rgba(255, 255, 255, 0.65)',
              backdropFilter: 'blur(8px)',
              borderRadius: 'var(--radius-full)',
              border: '1px solid rgba(251, 113, 133, 0.2)',
              width: 'fit-content',
              fontSize: '0.85rem',
              color: 'var(--text-plum-muted)',
              fontWeight: 500
            }}
          >
            <Flower2 className="w-4 h-4 text-rose-400" />
            <span>{data.tagline}</span>
          </div>
        </div>

        {/* Right Column: Premium Royal Frame Portrait */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div
            className="animate-float"
            style={{
              position: 'relative',
              maxWidth: '380px',
              width: '100%'
            }}
          >
            {/* Background Aura Glow */}
            <div
              style={{
                position: 'absolute',
                inset: '-15px',
                borderRadius: '36px',
                background: 'linear-gradient(135deg, rgba(251, 113, 133, 0.4), rgba(192, 132, 252, 0.4), rgba(253, 224, 71, 0.35))',
                filter: 'blur(20px)',
                zIndex: 0
              }}
            />

            {/* Royal Decorative Frame Container */}
            <div
              className="royal-frame"
              style={{
                position: 'relative',
                zIndex: 1,
                background: '#FFFFFF',
                borderRadius: '28px',
                padding: '14px',
                boxShadow: '0 20px 50px rgba(92, 23, 85, 0.16)'
              }}
            >
              {/* Crown Top Crest */}
              <div
                style={{
                  position: 'absolute',
                  top: '-20px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: 'linear-gradient(135deg, #FEF08A, #F59E0B)',
                  borderRadius: '999px',
                  padding: '6px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                  boxShadow: '0 4px 14px rgba(245, 158, 11, 0.3)',
                  zIndex: 2,
                  border: '2px solid #FFF'
                }}
              >
                <Crown className="w-4 h-4 text-amber-900" />
                <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#78350F', letterSpacing: '0.05em' }}>
                  OUR PRINCESS
                </span>
              </div>

              {/* Portrait Image or Smart Placeholder */}
              <SmartImage
                src={data.portraitImage}
                alt={data.portraitAlt}
                title="Jeshwanthi's Portrait"
                placeholderHint="public/images/jeshwanthi/jeshwanthi-portrait.jpg"
                aspectRatio="4/5"
                icon="crown"
                rounded="20px"
              />

              {/* Bottom Ribbon / Caption */}
              <div
                style={{
                  marginTop: '1rem',
                  textAlign: 'center',
                  padding: '0.6rem 0.5rem',
                  background: 'linear-gradient(135deg, #FFF0F5, #F5E8FF)',
                  borderRadius: '16px',
                  border: '1px solid rgba(251, 113, 133, 0.25)'
                }}
              >
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.25rem',
                    color: 'var(--text-plum-deep)',
                    fontWeight: 700
                  }}
                >
                  Jeshwanthi
                </h3>
                <p
                  style={{
                    fontFamily: 'var(--font-script)',
                    fontSize: '1.15rem',
                    color: 'var(--color-rose-600)',
                    lineHeight: 1
                  }}
                >
                  Forever Radiant & Beautiful
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Down Arrow Indicator */}
      <button
        onClick={handleScrollDown}
        aria-label="Scroll to discover her story"
        style={{
          position: 'absolute',
          bottom: '1.5rem',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'rgba(255, 255, 255, 0.75)',
          backdropFilter: 'blur(8px)',
          border: '1px solid var(--color-blush-200)',
          borderRadius: '50%',
          width: '42px',
          height: '42px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--color-rose-500)',
          cursor: 'pointer',
          boxShadow: '0 4px 12px rgba(92, 23, 85, 0.1)',
          zIndex: 2,
          animation: 'bounce 2s infinite'
        }}
      >
        <ChevronDown className="w-5 h-5" />
      </button>

      <style>{`
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translate(-50%, 0); }
          40% { transform: translate(-50%, -8px); }
          60% { transform: translate(-50%, -4px); }
        }
      `}</style>
    </section>
  );
}
