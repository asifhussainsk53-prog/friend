import React, { useState } from 'react';
import { 
  Sparkles, Heart, Crown, Flower2, ShieldCheck, Flame, 
  Compass, Gem, Star, Info, CheckCircle2, X 
} from 'lucide-react';
import SmartImage from './SmartImage';

export default function About({ data }) {
  const [selectedHighlight, setSelectedHighlight] = useState(null);

  const getHighlightIcon = (iconName) => {
    switch (iconName) {
      case 'Sparkles': return <Sparkles className="w-6 h-6" />;
      case 'Heart': return <Heart className="w-6 h-6" />;
      case 'Crown': return <Crown className="w-6 h-6" />;
      case 'Flower2': return <Flower2 className="w-6 h-6" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6" />;
      case 'Flame': return <Flame className="w-6 h-6" />;
      case 'Compass': return <Compass className="w-6 h-6" />;
      case 'Gem': return <Gem className="w-6 h-6" />;
      default: return <Star className="w-6 h-6" />;
    }
  };

  // Card color accents
  const cardThemes = [
    { bg: 'linear-gradient(145deg, #FFF0F5, #FFF9FA)', iconColor: '#E11D48', border: 'rgba(251, 113, 133, 0.35)' },
    { bg: 'linear-gradient(145deg, #F5E8FF, #FCF8FF)', iconColor: '#9333EA', border: 'rgba(192, 132, 252, 0.35)' },
    { bg: 'linear-gradient(145deg, #FEF9C3, #FFFDF0)', iconColor: '#D97706', border: 'rgba(253, 224, 71, 0.45)' },
    { bg: 'linear-gradient(145deg, #E0F2FE, #F0F9FF)', iconColor: '#0284C7', border: 'rgba(56, 189, 248, 0.35)' },
    { bg: 'linear-gradient(145deg, #FFE4E8, #FFF5F7)', iconColor: '#F43F5E', border: 'rgba(251, 113, 133, 0.35)' },
    { bg: 'linear-gradient(145deg, #FFEDD5, #FFF7ED)', iconColor: '#EA580C', border: 'rgba(251, 146, 60, 0.35)' },
    { bg: 'linear-gradient(145deg, #EDE9FE, #FAF5FF)', iconColor: '#7C3AED', border: 'rgba(167, 139, 250, 0.35)' },
    { bg: 'linear-gradient(145deg, #FEF3C7, #FFFBEB)', iconColor: '#B45309', border: 'rgba(251, 191, 36, 0.45)' }
  ];

  return (
    <section id="about" className="section" style={{ background: 'rgba(255, 255, 255, 0.45)' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <Crown className="w-4 h-4 text-amber-500" />
            <span>Her Story & Soul</span>
          </div>
          <h2 className="section-title">
            Meet Jeshwanthi — <br />
            <span style={{ color: 'var(--color-rose-600)', fontFamily: 'var(--font-script)', fontSize: '1.25em' }}>
              A Princess With a Beautiful Heart 👑
            </span>
          </h2>
          <p className="section-subtitle">
            {data.introSummary}
          </p>
        </div>

        {/* Featured Real Portrait Spotlight Card */}
        {data.featuredPortrait && (
          <div
            className="glass-card"
            style={{
              marginBottom: '3.5rem',
              padding: '2rem',
              borderRadius: '28px',
              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(255, 240, 245, 0.9))',
              border: '2px solid rgba(254, 205, 214, 0.7)',
              boxShadow: '0 16px 40px rgba(92, 23, 85, 0.08)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '2.5rem',
              alignItems: 'center'
            }}
          >
            {/* Elegant Portrait Frame with subtle shadow and border */}
            <div style={{ maxWidth: '320px', margin: '0 auto', width: '100%' }}>
              <div
                style={{
                  borderRadius: '22px',
                  overflow: 'hidden',
                  border: '3px solid #FFF',
                  boxShadow: '0 12px 30px rgba(225, 29, 72, 0.16)',
                  position: 'relative',
                  transition: 'transform 0.4s ease'
                }}
              >
                <SmartImage
                  src={data.featuredPortrait.image}
                  alt={data.featuredPortrait.title}
                  title="Jeshwanthi"
                  aspectRatio="4/5"
                  icon="crown"
                  rounded="20px"
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: '12px',
                    left: '12px',
                    right: '12px',
                    background: 'rgba(255, 255, 255, 0.94)',
                    backdropFilter: 'blur(8px)',
                    padding: '0.4rem 0.75rem',
                    borderRadius: '999px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    color: 'var(--color-rose-600)',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                  }}
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  <span>The Soul Behind The Smile</span>
                </div>
              </div>
            </div>

            {/* Reflection & Attributes */}
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: 'rgba(254, 205, 214, 0.55)',
                  color: 'var(--color-rose-600)',
                  padding: '0.3rem 0.85rem',
                  borderRadius: '999px',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  marginBottom: '0.85rem'
                }}
              >
                <Heart className="w-3.5 h-3.5 fill-rose-500" />
                <span>Her Royal Essence</span>
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.75rem',
                  color: 'var(--text-plum-deep)',
                  marginBottom: '0.5rem',
                  lineHeight: 1.25
                }}
              >
                {data.featuredPortrait.title}
              </h3>
              <p
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  fontSize: '1.05rem',
                  color: 'var(--color-rose-deep)',
                  marginBottom: '1rem',
                  lineHeight: 1.5
                }}
              >
                "{data.featuredPortrait.caption}"
              </p>
              <p
                style={{
                  fontSize: '0.94rem',
                  color: 'var(--text-body)',
                  lineHeight: 1.65,
                  marginBottom: '1.25rem'
                }}
              >
                Whether dressed in the grandeur of traditional silk or sharing an effortless laugh, Jeshwanthi brings an unmistakable warmth to everyone around her. Below are the special shades that make her truly one of a kind.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
                {['Pure Soul ✨', 'Radiant Smile 🌸', 'Daddy\'s Pride 👑', 'Traditional Grace 🌷', 'Cute But Strong 💪'].map((badge) => (
                  <span
                    key={badge}
                    style={{
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      background: 'rgba(255, 255, 255, 0.9)',
                      color: 'var(--text-plum-deep)',
                      border: '1px solid rgba(251, 113, 133, 0.3)',
                      padding: '0.3rem 0.75rem',
                      borderRadius: '999px',
                      boxShadow: '0 2px 6px rgba(0,0,0,0.03)'
                    }}
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 8 Distinct Interactive Highlight Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
            gap: '1.75rem',
            position: 'relative',
            zIndex: 2
          }}
        >
          {data.highlights.map((item, index) => {
            const theme = cardThemes[index % cardThemes.length];
            return (
              <div
                key={item.id}
                onClick={() => setSelectedHighlight(item)}
                className="glass-card"
                style={{
                  background: theme.bg,
                  border: `1.5px solid ${theme.border}`,
                  padding: '1.85rem',
                  borderRadius: 'var(--radius-lg)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                tabIndex={0}
                role="button"
                aria-label={`Read more about ${item.title}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    setSelectedHighlight(item);
                  }
                }}
              >
                {/* Decorative background watermark */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: '-12px',
                    right: '-10px',
                    opacity: 0.08,
                    color: theme.iconColor,
                    pointerEvents: 'none',
                    transform: 'scale(2.5)'
                  }}
                >
                  {getHighlightIcon(item.icon)}
                </div>

                <div>
                  {/* Top Row: Icon & Tag */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '1.25rem'
                    }}
                  >
                    <div
                      style={{
                        width: '50px',
                        height: '50px',
                        borderRadius: '16px',
                        background: '#FFFFFF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: theme.iconColor,
                        boxShadow: `0 8px 18px rgba(0,0,0,0.06)`
                      }}
                    >
                      {getHighlightIcon(item.icon)}
                    </div>

                    <span
                      style={{
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                        color: theme.iconColor,
                        background: 'rgba(255, 255, 255, 0.8)',
                        padding: '0.25rem 0.65rem',
                        borderRadius: '999px',
                        border: `1px solid ${theme.border}`
                      }}
                    >
                      {item.tag}
                    </span>
                  </div>

                  {/* Title */}
                  <h3
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.28rem',
                      fontWeight: 700,
                      color: 'var(--text-plum-deep)',
                      marginBottom: '0.65rem',
                      lineHeight: 1.3
                    }}
                  >
                    {item.title}
                  </h3>

                  {/* Short Description */}
                  <p
                    style={{
                      fontSize: '0.94rem',
                      color: 'var(--text-body)',
                      lineHeight: 1.6
                    }}
                  >
                    {item.description}
                  </p>
                </div>

                {/* Bottom hint */}
                <div
                  style={{
                    marginTop: '1.25rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    color: theme.iconColor
                  }}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Click to reflect ✨</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal for detailed reflection */}
        {selectedHighlight && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 2000,
              background: 'rgba(42, 8, 69, 0.55)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.5rem'
            }}
            onClick={() => setSelectedHighlight(null)}
          >
            <div
              className="glass-card"
              style={{
                maxWidth: '520px',
                width: '100%',
                background: '#FFFFFF',
                borderRadius: 'var(--radius-xl)',
                padding: '2.5rem',
                position: 'relative',
                boxShadow: '0 25px 60px rgba(92, 23, 85, 0.25)',
                border: '2px solid rgba(251, 113, 133, 0.3)'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedHighlight(null)}
                aria-label="Close modal"
                style={{
                  position: 'absolute',
                  top: '1.25rem',
                  right: '1.25rem',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: 'var(--color-blush-50)',
                  border: '1px solid var(--color-blush-200)',
                  color: 'var(--text-plum-deep)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <X className="w-5 h-5" />
              </button>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                <span
                  style={{
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    color: 'var(--color-rose-600)',
                    background: 'var(--color-blush-100)',
                    padding: '0.3rem 0.75rem',
                    borderRadius: '999px'
                  }}
                >
                  {selectedHighlight.tag}
                </span>
              </div>

              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.75rem',
                  color: 'var(--text-plum-deep)',
                  marginBottom: '1rem'
                }}
              >
                {selectedHighlight.title}
              </h3>

              <p
                style={{
                  fontSize: '1.05rem',
                  lineHeight: 1.7,
                  color: 'var(--text-body)',
                  marginBottom: '1.5rem'
                }}
              >
                {selectedHighlight.description}
              </p>

              <div
                style={{
                  padding: '1rem',
                  background: 'linear-gradient(135deg, #FFF0F5, #F5E8FF)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid rgba(244, 63, 94, 0.2)',
                  fontSize: '0.9rem',
                  color: 'var(--text-plum-muted)',
                  fontStyle: 'italic',
                  display: 'flex',
                  gap: '0.5rem',
                  alignItems: 'flex-start'
                }}
              >
                <Heart className="w-4 h-4 text-rose-500 fill-rose-300 flex-shrink-0" style={{ marginTop: '2px' }} />
                <span>"A reminder of the rare, wonderful grace that Jeshwanthi brings into our lives every single day."</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
