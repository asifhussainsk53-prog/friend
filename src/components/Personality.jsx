import React, { useState } from 'react';
import { Sparkles, Crown, Heart, Star, ChevronRight, Check } from 'lucide-react';

export default function Personality({ data }) {
  const [activeTileId, setActiveTileId] = useState(data.traits[0]?.id || null);

  const activeTrait = data.traits.find(t => t.id === activeTileId) || data.traits[0];

  return (
    <section
      id="personality"
      className="section"
      style={{
        background: 'linear-gradient(180deg, rgba(250, 245, 255, 0.6) 0%, rgba(255, 245, 247, 0.7) 100%)',
        position: 'relative'
      }}
    >
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag" style={{ background: 'rgba(233, 213, 255, 0.6)', color: 'var(--color-lavender-700)' }}>
            <Crown className="w-4 h-4 text-purple-600" />
            <span>Constellation of Traits</span>
          </div>
          <h2 className="section-title">
            {data.sectionTitle}
          </h2>
          <p className="section-subtitle">
            {data.subtitle}
          </p>
        </div>

        {/* Constellation Layout: Interactive Grid + Active Spotlight Card */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '3rem',
            alignItems: 'center'
          }}
        >
          {/* Left: 11 Interactive Gemstone Tiles */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.85rem'
            }}
          >
            {data.traits.map((trait) => {
              const isActive = trait.id === activeTileId;
              return (
                <button
                  key={trait.id}
                  onClick={() => setActiveTileId(trait.id)}
                  style={{
                    padding: '0.75rem 1.25rem',
                    borderRadius: 'var(--radius-md)',
                    background: isActive
                      ? 'linear-gradient(135deg, #FF69B4, #9333EA)'
                      : '#FFFFFF',
                    color: isActive ? '#FFFFFF' : 'var(--text-plum-deep)',
                    border: isActive
                      ? '1.5px solid rgba(255, 255, 255, 0.8)'
                      : '1.5px solid rgba(251, 113, 133, 0.25)',
                    boxShadow: isActive
                      ? '0 8px 24px rgba(244, 63, 94, 0.35)'
                      : '0 4px 12px rgba(92, 23, 85, 0.05)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.65rem',
                    cursor: 'pointer',
                    fontSize: '0.92rem',
                    fontWeight: 600,
                    transition: 'all var(--transition-fast)'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) e.currentTarget.style.transform = 'none';
                  }}
                >
                  <span style={{ fontSize: '1.2rem' }}>{trait.emoji}</span>
                  <span>{trait.title}</span>
                  {isActive && <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-spin" style={{ animationDuration: '4s' }} />}
                </button>
              );
            })}
          </div>

          {/* Right: Active Spotlight Card */}
          <div
            className="glass-card royal-frame"
            style={{
              background: '#FFFFFF',
              borderRadius: '28px',
              padding: '2.5rem',
              boxShadow: '0 20px 50px rgba(92, 23, 85, 0.12)',
              border: '2px solid rgba(251, 113, 133, 0.3)',
              position: 'relative'
            }}
          >
            {/* Top Category Tag */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.3rem 0.85rem',
                borderRadius: '999px',
                background: 'var(--color-blush-100)',
                color: 'var(--color-rose-600)',
                fontSize: '0.78rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '1.5rem'
              }}
            >
              <Star className="w-3.5 h-3.5" />
              <span>{activeTrait.category} Dimension</span>
            </div>

            {/* Trait Emoji Icon & Title */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem' }}>
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '20px',
                  background: 'linear-gradient(135deg, #FFF0F5, #F5E8FF)',
                  border: '1.5px solid rgba(251, 113, 133, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2rem',
                  boxShadow: '0 6px 16px rgba(92, 23, 85, 0.08)'
                }}
              >
                {activeTrait.emoji}
              </div>
              <div>
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.85rem',
                    color: 'var(--text-plum-deep)',
                    lineHeight: 1.2
                  }}
                >
                  {activeTrait.title}
                </h3>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-body-light)', fontStyle: 'italic' }}>
                  A rare quality that makes her unforgettable
                </span>
              </div>
            </div>

            {/* Summary Text */}
            <p
              style={{
                fontSize: '1.1rem',
                lineHeight: 1.7,
                color: 'var(--text-body)',
                marginBottom: '2rem'
              }}
            >
              {activeTrait.summary}
            </p>

            {/* Bottom Royal Endorsement */}
            <div
              style={{
                padding: '1rem 1.25rem',
                background: 'linear-gradient(135deg, #FFF5F7, #FAF5FF)',
                borderRadius: '16px',
                border: '1px solid rgba(251, 113, 133, 0.25)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem'
              }}
            >
              <Crown className="w-5 h-5 text-amber-500 flex-shrink-0" />
              <span style={{ fontSize: '0.88rem', color: 'var(--text-plum-muted)', fontWeight: 500 }}>
                "In a world of fleeting moments, Jeshwanthi's genuine character is a lasting treasure."
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
