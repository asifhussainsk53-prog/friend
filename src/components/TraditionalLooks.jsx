import React from 'react';
import { Flower2, Sparkles, Crown, Heart, Gem } from 'lucide-react';
import SmartImage from './SmartImage';

export default function TraditionalLooks({ data }) {
  return (
    <section
      id="traditional"
      className="section"
      style={{
        background: 'linear-gradient(180deg, rgba(255, 245, 247, 0.7) 0%, rgba(254, 243, 199, 0.4) 100%)',
        position: 'relative'
      }}
    >
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div
            className="section-tag"
            style={{
              background: 'linear-gradient(135deg, rgba(254, 240, 138, 0.7), rgba(254, 215, 170, 0.7))',
              color: '#92400E',
              borderColor: 'rgba(234, 179, 8, 0.4)'
            }}
          >
            <Flower2 className="w-4 h-4 text-amber-600" />
            <span>Timeless Heritage & Grace</span>
          </div>
          <h2 className="section-title">
            {data.sectionTitle}
          </h2>
          <p className="section-subtitle">
            "{data.subtitle}"
          </p>
        </div>

        {/* 4 Traditional Look Categories Showcase */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '2rem',
            marginBottom: '3.5rem'
          }}
        >
          {data.categories.map((item, idx) => (
            <div
              key={item.id}
              className="glass-card"
              style={{
                borderRadius: '24px',
                padding: '1.25rem',
                background: 'linear-gradient(145deg, #FFFFFF, #FFFBF5)',
                border: '2px solid rgba(234, 179, 8, 0.3)',
                boxShadow: '0 12px 30px rgba(180, 83, 9, 0.08)',
                display: 'flex',
                flexDirection: 'column',
                transition: 'all var(--transition-smooth)'
              }}
            >
              {/* Image Frame with Golden Filigree Trim */}
              <div
                style={{
                  position: 'relative',
                  marginBottom: '1rem',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  border: '2px solid #FFF',
                  boxShadow: '0 6px 18px rgba(180, 83, 9, 0.12)'
                }}
              >
                <SmartImage
                  src={item.image}
                  alt={item.title}
                  title={item.title}
                  placeholderHint={`public${item.image}`}
                  aspectRatio="4/5"
                  icon="sparkles"
                  rounded="14px"
                />

                {/* Badge */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: '10px',
                    left: '10px',
                    background: 'linear-gradient(135deg, #FEF08A, #F59E0B)',
                    color: '#78350F',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '999px',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{item.badge}</span>
                </div>
              </div>

              {/* Title & Description */}
              <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.35rem',
                    color: 'var(--text-plum-deep)',
                    marginBottom: '0.4rem',
                    fontWeight: 700
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.9rem',
                    color: 'var(--text-body)',
                    lineHeight: 1.55,
                    marginTop: 'auto'
                  }}
                >
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Traditional Quote Card */}
        <div
          className="glass-card"
          style={{
            maxWidth: '820px',
            margin: '0 auto',
            padding: '2rem 2.5rem',
            textAlign: 'center',
            borderRadius: '24px',
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(254, 249, 195, 0.5))',
            border: '2px solid rgba(234, 179, 8, 0.35)',
            boxShadow: '0 10px 30px rgba(180, 83, 9, 0.08)'
          }}
        >
          <Flower2 className="w-8 h-8 text-amber-500 mx-auto" style={{ margin: '0 auto 0.75rem auto' }} />
          <p
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.25rem',
              fontStyle: 'italic',
              color: 'var(--text-plum-deep)',
              lineHeight: 1.6,
              marginBottom: '0.75rem'
            }}
          >
            "{data.quote}"
          </p>
          <span
            style={{
              fontSize: '0.85rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: 'var(--color-gold-700)'
            }}
          >
            A Celebration of Indian Royalty
          </span>
        </div>
      </div>
    </section>
  );
}
