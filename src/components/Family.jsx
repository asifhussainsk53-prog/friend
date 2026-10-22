import React from 'react';
import { Heart, Users, Home, Sparkles, Shield, Star, Smile } from 'lucide-react';
import SmartImage from './SmartImage';

export default function Family({ data }) {
  return (
    <section id="family" className="section" style={{ position: 'relative' }}>
      {/* Background Decorative Rose Swirls */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          left: '-5%',
          width: '350px',
          height: '350px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(254, 205, 214, 0.4) 0%, transparent 70%)',
          filter: 'blur(40px)',
          pointerEvents: 'none'
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '10%',
          right: '-5%',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(224, 242, 254, 0.45) 0%, transparent 70%)',
          filter: 'blur(50px)',
          pointerEvents: 'none'
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag" style={{ background: 'rgba(254, 205, 214, 0.6)' }}>
            <Home className="w-4 h-4 text-rose-500" />
            <span>The Heart of Everything</span>
          </div>
          <h2 className="section-title">
            {data.sectionTitle}
          </h2>
          <p className="section-subtitle">
            "{data.subtitle}"
          </p>
        </div>

        {/* 4 Family Member Profiles */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '2rem',
            marginBottom: '4rem'
          }}
        >
          {data.members.map((member) => (
            <div
              key={member.id}
              className="glass-card"
              style={{
                borderRadius: '24px',
                padding: '1.25rem',
                border: '1.5px solid rgba(255, 255, 255, 0.85)',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: '0 12px 30px rgba(92, 23, 85, 0.08)',
                transition: 'all var(--transition-smooth)'
              }}
            >
              {/* Photo Frame Container with Ornamental Accent */}
              <div
                style={{
                  position: 'relative',
                  marginBottom: '1.25rem',
                  borderRadius: '18px',
                  overflow: 'hidden',
                  boxShadow: '0 8px 20px rgba(92, 23, 85, 0.1)',
                  border: '2px solid #FFF'
                }}
              >
                <SmartImage
                  src={member.image}
                  alt={`${member.name} - ${member.relation}`}
                  title={`${member.name} (${member.relation})`}
                  placeholderHint={`public${member.image}`}
                  aspectRatio="4/5"
                  icon="heart"
                  rounded="16px"
                />

                {/* Relation Badge */}
                <div
                  style={{
                    position: 'absolute',
                    top: '12px',
                    left: '12px',
                    background: 'rgba(255, 255, 255, 0.92)',
                    backdropFilter: 'blur(8px)',
                    padding: '0.3rem 0.75rem',
                    borderRadius: '999px',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    color: 'var(--text-plum-deep)',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                  <span>{member.relation}</span>
                </div>
              </div>

              {/* Name & Theme Caption */}
              <div style={{ padding: '0.25rem 0.5rem', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.45rem',
                    color: 'var(--text-plum-deep)',
                    marginBottom: '0.25rem'
                  }}
                >
                  {member.name}
                </h3>

                <h4
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontStyle: 'italic',
                    fontSize: '0.98rem',
                    color: 'var(--color-rose-600)',
                    marginBottom: '0.75rem',
                    fontWeight: 600
                  }}
                >
                  "{member.theme}"
                </h4>

                <p
                  style={{
                    fontSize: '0.9rem',
                    color: 'var(--text-body)',
                    lineHeight: 1.6,
                    marginTop: 'auto'
                  }}
                >
                  {member.caption}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Central Family Group Photo Banner */}
        {data.groupPhoto && (
          <div
            className="glass-card"
            style={{
              padding: '2.5rem',
              borderRadius: '28px',
              border: '2px solid rgba(254, 205, 214, 0.6)',
              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.92), rgba(255, 240, 245, 0.9))',
              boxShadow: '0 16px 40px rgba(92, 23, 85, 0.1)'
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
              {/* Photo Area */}
              <div
                style={{
                  borderRadius: '20px',
                  overflow: 'hidden',
                  boxShadow: '0 12px 30px rgba(92, 23, 85, 0.12)',
                  border: '3px solid #FFF'
                }}
              >
                <SmartImage
                  src={data.groupPhoto.image}
                  alt={data.groupPhoto.title}
                  title={data.groupPhoto.title}
                  placeholderHint={`public${data.groupPhoto.image}`}
                  aspectRatio="16/10"
                  icon="sparkles"
                  rounded="18px"
                />
              </div>

              {/* Emotional Copy */}
              <div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    color: 'var(--color-rose-600)',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    marginBottom: '0.75rem'
                  }}
                >
                  <Users className="w-4 h-4" />
                  <span>Together Is A Beautiful Place To Be</span>
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)',
                    color: 'var(--text-plum-deep)',
                    marginBottom: '1rem',
                    lineHeight: 1.2
                  }}
                >
                  {data.groupPhoto.title}
                </h3>

                <p
                  style={{
                    fontSize: '1.05rem',
                    lineHeight: 1.7,
                    color: 'var(--text-body)',
                    marginBottom: '1.5rem'
                  }}
                >
                  {data.groupPhoto.caption}
                </p>

                <div
                  style={{
                    padding: '1rem 1.25rem',
                    background: 'rgba(255, 255, 255, 0.8)',
                    borderRadius: 'var(--radius-md)',
                    borderLeft: '4px solid var(--color-rose-500)',
                    fontFamily: 'var(--font-serif)',
                    fontStyle: 'italic',
                    fontSize: '1rem',
                    color: 'var(--text-plum-muted)'
                  }}
                >
                  "{data.quote}"
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
