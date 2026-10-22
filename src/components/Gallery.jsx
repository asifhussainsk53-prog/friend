import React, { useState, useEffect, useCallback } from 'react';
import { Camera, ChevronLeft, ChevronRight, X, Sparkles, Filter, Calendar, Tag } from 'lucide-react';
import SmartImage, { resolveImageSource } from './SmartImage';

export default function Gallery({ data }) {
  const [activeCategory, setActiveCategory] = useState("All Photos");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Filter items based on selected category
  const filteredItems = activeCategory === "All Photos"
    ? data.items
    : data.items.filter(item => item.category === activeCategory);

  const openLightbox = (index) => {
    setLightboxIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    document.body.style.overflow = 'auto';
  }, []);

  const showNext = useCallback(() => {
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev + 1) % filteredItems.length);
    }
  }, [lightboxIndex, filteredItems.length]);

  const showPrev = useCallback(() => {
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
    }
  }, [lightboxIndex, filteredItems.length]);

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') showNext();
      if (e.key === 'ArrowLeft') showPrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, closeLightbox, showNext, showPrev]);

  const currentItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section id="gallery" className="section" style={{ position: 'relative' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag" style={{ background: 'rgba(254, 240, 138, 0.45)', color: '#854D0E' }}>
            <Camera className="w-4 h-4 text-amber-600" />
            <span>Digital Scrapbook</span>
          </div>
          <h2 className="section-title">
            {data.sectionTitle}
          </h2>
          <p className="section-subtitle">
            {data.subtitle}
          </p>
        </div>

        {/* Category Filters */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '0.65rem',
            marginBottom: '3rem'
          }}
          role="tablist"
          aria-label="Gallery category filters"
        >
          {data.categories.map((cat) => {
            const isSelected = activeCategory === cat;
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: '0.55rem 1.25rem',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: isSelected
                    ? '1.5px solid var(--color-rose-500)'
                    : '1px solid rgba(251, 113, 133, 0.25)',
                  background: isSelected
                    ? 'linear-gradient(135deg, #FF69B4, #F43F5E)'
                    : 'rgba(255, 255, 255, 0.8)',
                  color: isSelected ? '#FFFFFF' : 'var(--text-body)',
                  boxShadow: isSelected
                    ? '0 6px 18px rgba(244, 63, 94, 0.3)'
                    : '0 2px 6px rgba(0, 0, 0, 0.04)',
                  transition: 'all var(--transition-fast)'
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '2rem'
          }}
        >
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => openLightbox(index)}
              className="glass-card"
              style={{
                borderRadius: '20px',
                padding: '12px 12px 16px 12px',
                background: '#FFFFFF',
                boxShadow: '0 8px 24px rgba(92, 23, 85, 0.08)',
                border: '1.5px solid rgba(251, 113, 133, 0.2)',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s ease'
              }}
              tabIndex={0}
              role="button"
              aria-label={`View photograph: ${item.title}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  openLightbox(index);
                }
              }}
            >
              {/* Image Frame */}
              <div
                style={{
                  borderRadius: '14px',
                  overflow: 'hidden',
                  position: 'relative',
                  marginBottom: '0.85rem'
                }}
              >
                <SmartImage
                  src={item.image}
                  alt={item.title}
                  title={item.title}
                  placeholderHint={`public${item.image}`}
                  aspectRatio="4/5"
                  objectPosition="center 15%"
                  icon="camera"
                  rounded="14px"
                />

                {/* Category Badge overlay */}
                <div
                  style={{
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    background: 'rgba(255, 255, 255, 0.92)',
                    backdropFilter: 'blur(6px)',
                    padding: '0.2rem 0.6rem',
                    borderRadius: '999px',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    color: 'var(--color-rose-600)',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
                  }}
                >
                  {item.category}
                </div>
              </div>

              {/* Caption & Metadata */}
              <div>
                <h4
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.15rem',
                    color: 'var(--text-plum-deep)',
                    marginBottom: '0.35rem',
                    fontWeight: 700
                  }}
                >
                  {item.title}
                </h4>
                <p
                  style={{
                    fontSize: '0.85rem',
                    color: 'var(--text-body)',
                    lineHeight: 1.5,
                    marginBottom: '0.65rem'
                  }}
                >
                  {item.caption}
                </p>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '0.75rem',
                    color: 'var(--text-body-light)',
                    paddingTop: '0.5rem',
                    borderTop: '1px solid var(--color-blush-100)'
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Calendar className="w-3.5 h-3.5 text-rose-400" />
                    {item.date}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--color-lavender-700)', fontWeight: 600 }}>
                    <Tag className="w-3.5 h-3.5" />
                    {item.tag}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {lightboxIndex !== null && currentItem && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 3000,
              background: 'rgba(24, 4, 38, 0.94)',
              backdropFilter: 'blur(12px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.5rem'
            }}
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label="Photo Lightbox"
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              aria-label="Close Lightbox"
              style={{
                position: 'absolute',
                top: '1.5rem',
                right: '1.5rem',
                background: 'rgba(255, 255, 255, 0.2)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                color: '#FFF',
                width: '46px',
                height: '46px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                zIndex: 3010,
                transition: 'background 0.2s ease'
              }}
            >
              <X className="w-6 h-6" />
            </button>

            {/* Counter */}
            <div
              style={{
                position: 'absolute',
                top: '1.5rem',
                left: '1.5rem',
                color: '#FFF',
                background: 'rgba(255, 255, 255, 0.15)',
                padding: '0.4rem 1rem',
                borderRadius: '999px',
                fontSize: '0.85rem',
                fontWeight: 600,
                backdropFilter: 'blur(6px)'
              }}
            >
              Photo {lightboxIndex + 1} of {filteredItems.length}
            </div>

            {/* Prev Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous photo"
              style={{
                position: 'absolute',
                left: '1.5rem',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'rgba(255, 255, 255, 0.2)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                color: '#FFF',
                width: '52px',
                height: '52px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                zIndex: 3010
              }}
            >
              <ChevronLeft className="w-7 h-7" />
            </button>

            {/* Next Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next photo"
              style={{
                position: 'absolute',
                right: '1.5rem',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'rgba(255, 255, 255, 0.2)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                color: '#FFF',
                width: '52px',
                height: '52px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                zIndex: 3010
              }}
            >
              <ChevronRight className="w-7 h-7" />
            </button>

            {/* Lightbox Content Container */}
            <div
              style={{
                maxWidth: '850px',
                width: '100%',
                background: '#FFFFFF',
                borderRadius: '24px',
                overflow: 'hidden',
                boxShadow: '0 25px 60px rgba(0, 0, 0, 0.5)',
                display: 'flex',
                flexDirection: 'column'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                style={{
                  maxHeight: '70vh',
                  minHeight: '380px',
                  background: 'linear-gradient(135deg, #180524 0%, #2A093D 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '1.25rem',
                  overflow: 'hidden'
                }}
              >
                <img
                  src={resolveImageSource(currentItem.image)}
                  alt={currentItem.title}
                  style={{
                    maxHeight: '66vh',
                    maxWidth: '100%',
                    width: 'auto',
                    height: 'auto',
                    objectFit: 'contain',
                    borderRadius: '14px',
                    boxShadow: '0 12px 35px rgba(0, 0, 0, 0.45)',
                    display: 'block'
                  }}
                />
              </div>

              {/* Lightbox Caption & Details */}
              <div style={{ padding: '1.5rem 2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <h3
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.6rem',
                      color: 'var(--text-plum-deep)'
                    }}
                  >
                    {currentItem.title}
                  </h3>
                  <span
                    style={{
                      background: 'var(--color-blush-100)',
                      color: 'var(--color-rose-600)',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      padding: '0.3rem 0.8rem',
                      borderRadius: '999px'
                    }}
                  >
                    {currentItem.category}
                  </span>
                </div>

                <p
                  style={{
                    fontSize: '1rem',
                    color: 'var(--text-body)',
                    lineHeight: 1.6
                  }}
                >
                  {currentItem.caption}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
