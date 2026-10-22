import React, { useState } from 'react';
import { Heart, Sparkles, MessageCircleHeart, Users, Smile, Camera } from 'lucide-react';
import SmartImage from './SmartImage';

export default function BestFriends({ data }) {
  const [activeFriendNote, setActiveFriendNote] = useState(null);

  // Washi tape accent colors for digital scrapbook feel
  const washiTapes = [
    'linear-gradient(90deg, #FDE047, #FACC15)',
    'linear-gradient(90deg, #F472B6, #FB7185)',
    'linear-gradient(90deg, #C084FC, #A855F7)',
    'linear-gradient(90deg, #38BDF8, #0284C7)'
  ];

  return (
    <section id="friends" className="section" style={{ background: 'rgba(255, 248, 240, 0.55)' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag" style={{ background: 'rgba(233, 213, 255, 0.6)', color: 'var(--color-lavender-700)' }}>
            <Users className="w-4 h-4 text-purple-600" />
            <span>Forever Companions</span>
          </div>
          <h2 className="section-title">
            {data.sectionTitle}
          </h2>
          <p className="section-subtitle">
            "{data.subtitle}"
          </p>
        </div>

        {/* 4 Friends Profiles — Scrapbook Polaroid Style */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '2.25rem',
            marginBottom: '4rem'
          }}
        >
          {data.friendsList.map((friend, index) => {
            const washi = washiTapes[index % washiTapes.length];
            return (
              <div
                key={friend.id}
                className="glass-card"
                style={{
                  background: '#FFFFFF',
                  borderRadius: '24px',
                  padding: '1.25rem',
                  border: '1.5px solid rgba(251, 113, 133, 0.25)',
                  boxShadow: '0 12px 30px rgba(92, 23, 85, 0.08)',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = index % 2 === 0 ? 'translateY(-6px) rotate(1deg)' : 'translateY(-6px) rotate(-1deg)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'none';
                }}
              >
                {/* Scrapbook Washi Tape Accent at Top */}
                <div
                  style={{
                    position: 'absolute',
                    top: '-10px',
                    left: '50%',
                    transform: 'translateX(-50%) rotate(-1deg)',
                    width: '90px',
                    height: '18px',
                    background: washi,
                    opacity: 0.85,
                    borderRadius: '2px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                    zIndex: 3
                  }}
                />

                {/* Photo Frame */}
                <div
                  style={{
                    position: 'relative',
                    marginBottom: '1rem',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    border: '2px solid rgba(255, 240, 245, 0.8)',
                    boxShadow: 'inset 0 0 10px rgba(0,0,0,0.04)'
                  }}
                >
                  <SmartImage
                    src={friend.image}
                    alt={`${friend.name} - Best Friend`}
                    title={`BFF: ${friend.name}`}
                    placeholderHint={`public${friend.image}`}
                    aspectRatio="1/1"
                    icon="camera"
                    rounded="14px"
                  />

                  {/* Cute Badge */}
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '10px',
                      right: '10px',
                      background: 'rgba(255, 255, 255, 0.95)',
                      backdropFilter: 'blur(6px)',
                      padding: '0.25rem 0.65rem',
                      borderRadius: '999px',
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      color: 'var(--text-plum-deep)',
                      boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
                    }}
                  >
                    {friend.badge}
                  </div>
                </div>

                {/* Friend Information */}
                <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                    <h3
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.45rem',
                        color: 'var(--text-plum-deep)'
                      }}
                    >
                      {friend.name}
                    </h3>
                    <span
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        color: 'var(--color-rose-600)',
                        background: 'var(--color-blush-50)',
                        padding: '0.2rem 0.5rem',
                        borderRadius: '6px'
                      }}
                    >
                      {friend.role}
                    </span>
                  </div>

                  {/* Caption */}
                  <p
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontStyle: 'italic',
                      fontSize: '0.94rem',
                      color: 'var(--color-rose-deep)',
                      marginBottom: '0.85rem',
                      lineHeight: 1.45
                    }}
                  >
                    "{friend.caption}"
                  </p>

                  {/* Dedicated Memory Area */}
                  <div
                    style={{
                      marginTop: 'auto',
                      padding: '0.85rem',
                      background: 'linear-gradient(135deg, #FFF5F7, #FAF5FF)',
                      borderRadius: '12px',
                      border: '1px solid rgba(251, 113, 133, 0.2)',
                      fontSize: '0.84rem',
                      color: 'var(--text-body)'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.35rem', color: 'var(--color-lavender-700)', fontWeight: 700 }}>
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Treasured Memory:</span>
                    </div>
                    <p style={{ lineHeight: 1.45, fontStyle: 'italic' }}>
                      {friend.memoryNote}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Fab Five Best Friends Group Photo Display */}
        {data.groupPhoto && (
          <div
            className="glass-card"
            style={{
              padding: '2.5rem',
              borderRadius: '28px',
              border: '2px solid rgba(192, 132, 252, 0.4)',
              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(243, 232, 255, 0.85))',
              boxShadow: '0 16px 40px rgba(92, 23, 85, 0.08)'
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '2.5rem',
                alignItems: 'center'
              }}
            >
              {/* Emotional Copy Left */}
              <div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    color: 'var(--color-lavender-700)',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    marginBottom: '0.75rem'
                  }}
                >
                  <Heart className="w-4 h-4 text-rose-500 fill-rose-400" />
                  <span>The Golden Circle</span>
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)',
                    color: 'var(--text-plum-deep)',
                    marginBottom: '0.85rem',
                    lineHeight: 1.2
                  }}
                >
                  {data.groupPhoto.title}
                </h3>

                {/* Friendship Caption Highlight */}
                <div
                  style={{
                    background: 'linear-gradient(135deg, rgba(255, 240, 245, 0.95), rgba(250, 232, 255, 0.9))',
                    border: '1.5px solid rgba(244, 114, 182, 0.4)',
                    borderRadius: '14px',
                    padding: '0.75rem 1.15rem',
                    color: 'var(--color-rose-deep)',
                    fontSize: '1rem',
                    fontWeight: 700,
                    marginBottom: '1rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    boxShadow: '0 4px 12px rgba(244, 114, 182, 0.12)'
                  }}
                >
                  <Sparkles className="w-4 h-4 text-pink-500" />
                  <span>{data.groupPhoto.caption}</span>
                </div>

                {data.groupPhoto.description && (
                  <p
                    style={{
                      fontSize: '0.98rem',
                      lineHeight: 1.65,
                      color: 'var(--text-body)',
                      marginBottom: '1.25rem'
                    }}
                  >
                    {data.groupPhoto.description}
                  </p>
                )}

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.5rem'
                  }}
                >
                  {['Jeshwanthi 👑', 'Arpitha 🌸', 'Rachana ☀️', 'Sathwika 💛', 'Ashwitha ✨'].map((name, i) => (
                    <span
                      key={i}
                      style={{
                        padding: '0.45rem 0.9rem',
                        borderRadius: '999px',
                        background: '#FFFFFF',
                        border: '1px solid rgba(192, 132, 252, 0.4)',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                        color: 'var(--text-plum-deep)',
                        boxShadow: '0 2px 6px rgba(0,0,0,0.05)'
                      }}
                    >
                      {name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Group Photo Space */}
              <div
                style={{
                  borderRadius: '20px',
                  overflow: 'hidden',
                  boxShadow: '0 12px 30px rgba(92, 23, 85, 0.12)',
                  border: '3px solid #FFF',
                  position: 'relative'
                }}
              >
                <SmartImage
                  src={data.groupPhoto.image}
                  alt="The Circle of Best Friends - Jeshwanthi, Arpitha, Rachana, Sathwika, and Ashwitha"
                  title="The Circle of Best Friends 👭💖"
                  placeholderHint={`public${data.groupPhoto.image}`}
                  aspectRatio="4/3"
                  objectPosition="center center"
                  icon="sparkles"
                  rounded="18px"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
