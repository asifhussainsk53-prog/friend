import React, { useState } from 'react';
import { Flame, Trophy, Utensils, Heart, Sparkles, Smile, Star } from 'lucide-react';
import confetti from 'canvas-confetti';
import SmartImage from './SmartImage';

export default function Favorites({ data }) {
  const [rcbCheerCount, setRcbCheerCount] = useState(0);
  const [biryaniCount, setBiryaniCount] = useState(0);
  const [biryaniMessage, setBiryaniMessage] = useState(false);

  // Trigger Red & Gold confetti for RCB
  const handleRcbClick = (e) => {
    setRcbCheerCount((prev) => prev + 1);
    
    // Shoot celebratory red and gold confetti
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#DC2626', '#EAB308', '#000000', '#FFFFFF']
    });
  };

  // Trigger Biryani Love burst
  const handleBiryaniClick = () => {
    setBiryaniCount((prev) => prev + 1);
    setBiryaniMessage(true);

    confetti({
      particleCount: 40,
      spread: 70,
      origin: { y: 0.8 },
      colors: ['#F97316', '#FBBF24', '#EF4444', '#FFB6C1']
    });

    setTimeout(() => {
      setBiryaniMessage(false);
    }, 4000);
  };

  return (
    <section id="favorites" className="section" style={{ background: 'rgba(255, 255, 255, 0.6)' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag" style={{ background: 'rgba(254, 215, 170, 0.6)', color: '#C2410C' }}>
            <Sparkles className="w-4 h-4 text-orange-500" />
            <span>Her Ultimate Favourites</span>
          </div>
          <h2 className="section-title">
            {data.sectionTitle}
          </h2>
          <p className="section-subtitle">
            {data.subtitle}
          </p>
        </div>

        {/* 3 Distinct Areas Layout */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2.5rem',
            alignItems: 'stretch'
          }}
        >
          {/* AREA 1: RCB FAN ZONE */}
          <div
            className="glass-card"
            style={{
              background: 'linear-gradient(145deg, #1A0B10 0%, #2A0815 60%, #150007 100%)',
              color: '#FFFFFF',
              borderRadius: '28px',
              padding: '2rem',
              border: '2px solid rgba(239, 68, 68, 0.4)',
              boxShadow: '0 16px 40px rgba(220, 38, 38, 0.2)',
              display: 'flex',
              flexDirection: 'column',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            {/* Red & Gold ambient glow in corner */}
            <div
              style={{
                position: 'absolute',
                top: '-20%',
                right: '-20%',
                width: '180px',
                height: '180px',
                background: 'radial-gradient(circle, rgba(220, 38, 38, 0.5) 0%, transparent 70%)',
                filter: 'blur(30px)',
                pointerEvents: 'none'
              }}
            />

            {/* Badge */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.35rem 0.85rem',
                borderRadius: '999px',
                background: 'rgba(220, 38, 38, 0.3)',
                border: '1px solid #DC2626',
                color: '#FEF08A',
                fontSize: '0.78rem',
                fontWeight: 700,
                letterSpacing: '0.05em',
                marginBottom: '1.25rem',
                width: 'fit-content'
              }}
            >
              <Trophy className="w-3.5 h-3.5 text-yellow-400" />
              <span>{data.rcb.badge}</span>
            </div>

            {/* Title & Tagline */}
            <h3
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.75rem',
                color: '#FFFFFF',
                marginBottom: '0.35rem'
              }}
            >
              {data.rcb.title}
            </h3>
            <span
              style={{
                color: '#FBBF24',
                fontSize: '0.9rem',
                fontWeight: 700,
                display: 'block',
                marginBottom: '1rem',
                letterSpacing: '0.05em'
              }}
            >
              {data.rcb.tagline}
            </span>

            {/* Photo Space */}
            <div
              style={{
                borderRadius: '16px',
                overflow: 'hidden',
                border: '2px solid rgba(234, 179, 8, 0.4)',
                marginBottom: '1rem',
                position: 'relative'
              }}
            >
              <SmartImage
                src={data.rcb.image}
                alt="A True RCB Girl - Jeshwanthi cheering for RCB"
                title="A True RCB Girl ❤️🏏"
                placeholderHint={`public${data.rcb.image}`}
                aspectRatio="4/5"
                objectPosition="center 15%"
                icon="crown"
                rounded="14px"
              />
            </div>

            {/* Caption */}
            {data.rcb.caption && (
              <div
                style={{
                  background: 'rgba(220, 38, 38, 0.25)',
                  border: '1px solid rgba(245, 158, 11, 0.4)',
                  borderRadius: '12px',
                  padding: '0.65rem 1rem',
                  color: '#FEF08A',
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  textAlign: 'center',
                  marginBottom: '1.25rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.4rem'
                }}
              >
                <span>{data.rcb.caption}</span>
              </div>
            )}

            {/* Description */}
            <p
              style={{
                fontSize: '0.92rem',
                color: '#E2E8F0',
                lineHeight: 1.6,
                marginBottom: '1.5rem',
                flexGrow: 1
              }}
            >
              {data.rcb.description}
            </p>

            {/* Interactive Button */}
            <button
              onClick={handleRcbClick}
              style={{
                padding: '0.85rem 1.5rem',
                borderRadius: '999px',
                background: 'linear-gradient(135deg, #DC2626, #991B1B)',
                color: '#FFF',
                border: '1.5px solid #F59E0B',
                fontWeight: 700,
                fontSize: '0.95rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                boxShadow: '0 6px 20px rgba(220, 38, 38, 0.4)',
                transition: 'all var(--transition-fast)'
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.03)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
            >
              <Heart className="w-4 h-4 text-yellow-300 fill-yellow-300" />
              <span>{data.rcb.buttonText}</span>
              {rcbCheerCount > 0 && (
                <span
                  style={{
                    background: '#F59E0B',
                    color: '#000',
                    padding: '2px 8px',
                    borderRadius: '999px',
                    fontSize: '0.75rem',
                    fontWeight: 800
                  }}
                >
                  +{rcbCheerCount}
                </span>
              )}
            </button>
          </div>

          {/* AREA 2: VIRAT KOHLI FAN CORNER */}
          <div
            className="glass-card"
            style={{
              background: 'linear-gradient(145deg, #0F172A 0%, #1E1B4B 60%, #09090B 100%)',
              color: '#FFFFFF',
              borderRadius: '28px',
              padding: '2rem',
              border: '2px solid rgba(168, 85, 247, 0.4)',
              boxShadow: '0 16px 40px rgba(147, 51, 234, 0.2)',
              display: 'flex',
              flexDirection: 'column',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            {/* Purple ambient glow */}
            <div
              style={{
                position: 'absolute',
                top: '-20%',
                right: '-20%',
                width: '180px',
                height: '180px',
                background: 'radial-gradient(circle, rgba(168, 85, 247, 0.45) 0%, transparent 70%)',
                filter: 'blur(30px)',
                pointerEvents: 'none'
              }}
            />

            {/* Badge */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.35rem 0.85rem',
                borderRadius: '999px',
                background: 'rgba(168, 85, 247, 0.3)',
                border: '1px solid #A855F7',
                color: '#E9D5FF',
                fontSize: '0.78rem',
                fontWeight: 700,
                letterSpacing: '0.05em',
                marginBottom: '1.25rem',
                width: 'fit-content'
              }}
            >
              <Star className="w-3.5 h-3.5 text-purple-300" />
              <span>{data.virat.badge}</span>
            </div>

            {/* Title & Tagline */}
            <h3
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.75rem',
                color: '#FFFFFF',
                marginBottom: '0.35rem'
              }}
            >
              {data.virat.title}
            </h3>
            <span
              style={{
                color: '#C084FC',
                fontSize: '0.9rem',
                fontWeight: 700,
                display: 'block',
                marginBottom: '1rem',
                letterSpacing: '0.05em'
              }}
            >
              {data.virat.tagline}
            </span>

            {/* Photo Space */}
            <div
              style={{
                borderRadius: '16px',
                overflow: 'hidden',
                border: '2px solid rgba(192, 132, 252, 0.4)',
                marginBottom: '1rem',
                position: 'relative'
              }}
            >
              <SmartImage
                src={data.virat.image}
                alt="Virat Kohli Fan Corner - King Kohli and Jeshwanthi"
                title="Virat Kohli Fan Corner 👑🏏"
                placeholderHint={`public${data.virat.image}`}
                aspectRatio="4/5"
                objectPosition="center 15%"
                icon="crown"
                rounded="14px"
              />
            </div>

            {/* Caption */}
            {data.virat.caption && (
              <div
                style={{
                  background: 'rgba(168, 85, 247, 0.22)',
                  border: '1px solid rgba(192, 132, 252, 0.4)',
                  borderRadius: '12px',
                  padding: '0.65rem 1rem',
                  color: '#F3E8FF',
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  textAlign: 'center',
                  marginBottom: '1.25rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.4rem'
                }}
              >
                <span>{data.virat.caption}</span>
              </div>
            )}

            {/* Description */}
            <p
              style={{
                fontSize: '0.92rem',
                color: '#E2E8F0',
                lineHeight: 1.6,
                marginBottom: '1.5rem',
                flexGrow: 1
              }}
            >
              "{data.virat.description}"
            </p>

            {/* Interactive Button */}
            <div
              style={{
                padding: '0.85rem 1.5rem',
                borderRadius: '999px',
                background: 'linear-gradient(135deg, #7E22CE, #581C87)',
                color: '#FFF',
                border: '1.5px solid #C084FC',
                fontWeight: 700,
                fontSize: '0.95rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                boxShadow: '0 6px 20px rgba(126, 34, 206, 0.35)'
              }}
            >
              <Trophy className="w-4 h-4 text-yellow-300" />
              <span>{data.virat.buttonText}</span>
            </div>
          </div>

          {/* AREA 3: BIRYANI LOVE 🍗 */}
          <div
            className="glass-card"
            style={{
              background: 'linear-gradient(145deg, #FFF7ED 0%, #FFEDD5 50%, #FEF3C7 100%)',
              color: 'var(--text-plum-deep)',
              borderRadius: '28px',
              padding: '2rem',
              border: '2px solid rgba(249, 115, 22, 0.35)',
              boxShadow: '0 16px 40px rgba(249, 115, 22, 0.15)',
              display: 'flex',
              flexDirection: 'column',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            {/* Badge */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.35rem 0.85rem',
                borderRadius: '999px',
                background: 'rgba(249, 115, 22, 0.2)',
                border: '1px solid #F97316',
                color: '#C2410C',
                fontSize: '0.78rem',
                fontWeight: 700,
                letterSpacing: '0.05em',
                marginBottom: '1.25rem',
                width: 'fit-content'
              }}
            >
              <Utensils className="w-3.5 h-3.5 text-orange-600" />
              <span>{data.biryani.badge}</span>
            </div>

            {/* Title & Tagline */}
            <h3
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.75rem',
                color: '#7C2D12',
                marginBottom: '0.35rem'
              }}
            >
              {data.biryani.title}
            </h3>
            <span
              style={{
                color: '#EA580C',
                fontSize: '0.9rem',
                fontWeight: 700,
                display: 'block',
                marginBottom: '1rem',
                letterSpacing: '0.05em'
              }}
            >
              {data.biryani.tagline}
            </span>

            {/* Photo Space */}
            <div
              style={{
                borderRadius: '16px',
                overflow: 'hidden',
                border: '2px solid rgba(249, 115, 22, 0.3)',
                marginBottom: '1rem',
                position: 'relative'
              }}
            >
              <SmartImage
                src={data.biryani.image}
                alt="Biryani First - Jeshwanthi Enjoying Chicken Biryani"
                title="Biryani First 🍗🍚"
                placeholderHint={`public${data.biryani.image}`}
                aspectRatio="4/5"
                objectPosition="center 20%"
                icon="camera"
                rounded="14px"
              />
            </div>

            {/* Caption */}
            {data.biryani.caption && (
              <div
                style={{
                  background: 'rgba(254, 215, 170, 0.55)',
                  border: '1px solid rgba(249, 115, 22, 0.4)',
                  borderRadius: '12px',
                  padding: '0.65rem 1rem',
                  color: '#9A3412',
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  textAlign: 'center',
                  marginBottom: '1.25rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.4rem'
                }}
              >
                <span>{data.biryani.caption}</span>
              </div>
            )}

            {/* Description */}
            <p
              style={{
                fontSize: '0.92rem',
                color: '#431407',
                lineHeight: 1.6,
                marginBottom: '1.5rem',
                flexGrow: 1
              }}
            >
              {data.biryani.description}
            </p>

            {/* Interactive Button */}
            <button
              onClick={handleBiryaniClick}
              style={{
                padding: '0.85rem 1.5rem',
                borderRadius: '999px',
                background: 'linear-gradient(135deg, #EA580C, #C2410C)',
                color: '#FFF',
                border: '1.5px solid #FDBA74',
                fontWeight: 700,
                fontSize: '0.95rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                boxShadow: '0 6px 20px rgba(234, 88, 12, 0.35)',
                transition: 'all var(--transition-fast)'
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.03)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
            >
              <span>🍚</span>
              <span>{data.biryani.buttonText}</span>
              {biryaniCount > 0 && (
                <span
                  style={{
                    background: '#FEF08A',
                    color: '#7C2D12',
                    padding: '2px 8px',
                    borderRadius: '999px',
                    fontSize: '0.75rem',
                    fontWeight: 800
                  }}
                >
                  {biryaniCount} Served!
                </span>
              )}
            </button>

            {/* Fun pop-up toast */}
            {biryaniMessage && (
              <div
                style={{
                  position: 'absolute',
                  bottom: '80px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: 'rgba(124, 45, 18, 0.95)',
                  color: '#FFFFFF',
                  padding: '0.6rem 1.25rem',
                  borderRadius: '999px',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  whiteSpace: 'nowrap',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
                  animation: 'fadeInUp 0.3s ease',
                  zIndex: 10
                }}
              >
                🍗 A hot plate of biryani love sent straight to Jeshwanthi! ✨
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
