import React, { useState, useEffect } from 'react';
import { Sparkles, Heart, Crown, Camera, Flower2, Star } from 'lucide-react';

/**
 * Global map for resolving Kommodo sharing URLs to local/direct assets
 */
export const KOMMODO_MAP = {
  'https://kommodo.ai/i/olbwoHtuPT5XspC09V6C': '/images/jeshwanthi/jeshwanthi-1.jpg',
  'https://kommodo.ai/i/TTaCsWmJ2b3omprLMrvE': '/images/jeshwanthi/jeshwanthi-2.jpg',
  'https://kommodo.ai/i/LnMbJZaDouMAEZe0iFJS': '/images/jeshwanthi/jeshwanthi-3.jpg',
  'https://kommodo.ai/i/XsMzKNADvRn3evAyv9zs': '/images/jeshwanthi/jeshwanthi-4.jpg',
  'https://kommodo.ai/i/8zPxioY6ve0qnFaT6aJN': '/images/jeshwanthi/jeshwanthi-5.jpg',
  'https://kommodo.ai/i/WrGjweOPpzxH5fkwPM7C': '/images/jeshwanthi/jeshwanthi-6.jpg',
  'https://kommodo.ai/i/22loTb6zD2iG5LQeCT1g': '/images/family/shanker.jpg',
  'https://kommodo.ai/i/w0OQxP5tuEeB5O451hW6': '/images/family/sridevi.jpg',
  'https://kommodo.ai/i/m38VBAzQsnrMzFxibxdt': '/images/family/deekshitha.jpg',
  'https://kommodo.ai/i/xfdDqugRj6bfgOC5HaED': '/images/family/jeshwanth.jpg',
  'https://kommodo.ai/i/jBiESfcniI2KNlFkzd5p': '/images/friends/arpitha.jpg',
  'https://kommodo.ai/i/abnZIVqVaZRpfyJ6TQgu': '/images/friends/rachana.jpg',
  'https://kommodo.ai/i/REnJHRF1qHkPrDp87OTA': '/images/memories/rcb-girl.jpg',
  'https://kommodo.ai/i/da9enTPflkTe4lnRqmln': '/images/memories/virat-king.jpg',
  'https://kommodo.ai/i/OoDxGtOqB7rrjKqNTraX': '/images/memories/biryani-feast.jpg',
  'https://kommodo.ai/i/ahzY4JogYvMeGyjsc01K': '/images/friends/best-friends-circle.jpg'
};

/**
 * Direct CDN fallback URLs if needed
 */
export const KOMMODO_DIRECT_MAP = {
  'https://kommodo.ai/i/olbwoHtuPT5XspC09V6C': 'https://plain-apac-prod-public.komododecks.com/202610/22/olbwoHtuPT5XspC09V6C/image.jpg',
  'https://kommodo.ai/i/TTaCsWmJ2b3omprLMrvE': 'https://plain-apac-prod-public.komododecks.com/202610/22/TTaCsWmJ2b3omprLMrvE/image.jpg',
  'https://kommodo.ai/i/LnMbJZaDouMAEZe0iFJS': 'https://plain-apac-prod-public.komododecks.com/202610/22/LnMbJZaDouMAEZe0iFJS/image.png',
  'https://kommodo.ai/i/XsMzKNADvRn3evAyv9zs': 'https://plain-apac-prod-public.komododecks.com/202610/22/XsMzKNADvRn3evAyv9zs/image.png',
  'https://kommodo.ai/i/8zPxioY6ve0qnFaT6aJN': 'https://plain-apac-prod-public.komododecks.com/202610/22/8zPxioY6ve0qnFaT6aJN/image.png',
  'https://kommodo.ai/i/WrGjweOPpzxH5fkwPM7C': 'https://plain-apac-prod-public.komododecks.com/202610/22/WrGjweOPpzxH5fkwPM7C/image.jpg',
  'https://kommodo.ai/i/22loTb6zD2iG5LQeCT1g': 'https://plain-apac-prod-public.komododecks.com/202610/22/22loTb6zD2iG5LQeCT1g/image.png',
  'https://kommodo.ai/i/w0OQxP5tuEeB5O451hW6': 'https://plain-apac-prod-public.komododecks.com/202610/22/w0OQxP5tuEeB5O451hW6/image.jpg',
  'https://kommodo.ai/i/m38VBAzQsnrMzFxibxdt': 'https://plain-apac-prod-public.komododecks.com/202610/22/m38VBAzQsnrMzFxibxdt/image.png',
  'https://kommodo.ai/i/xfdDqugRj6bfgOC5HaED': 'https://plain-apac-prod-public.komododecks.com/202610/22/xfdDqugRj6bfgOC5HaED/image.jpg',
  'https://kommodo.ai/i/jBiESfcniI2KNlFkzd5p': 'https://plain-apac-prod-public.komododecks.com/202610/22/jBiESfcniI2KNlFkzd5p/image.png',
  'https://kommodo.ai/i/abnZIVqVaZRpfyJ6TQgu': 'https://plain-apac-prod-public.komododecks.com/202610/22/abnZIVqVaZRpfyJ6TQgu/image.png',
  'https://kommodo.ai/i/REnJHRF1qHkPrDp87OTA': 'https://plain-apac-prod-public.komododecks.com/202610/22/REnJHRF1qHkPrDp87OTA/image.png',
  'https://kommodo.ai/i/da9enTPflkTe4lnRqmln': 'https://plain-apac-prod-public.komododecks.com/202610/22/da9enTPflkTe4lnRqmln/image.jpg',
  'https://kommodo.ai/i/OoDxGtOqB7rrjKqNTraX': 'https://plain-apac-prod-public.komododecks.com/202610/22/OoDxGtOqB7rrjKqNTraX/image.jpg',
  'https://kommodo.ai/i/ahzY4JogYvMeGyjsc01K': 'https://plain-apac-prod-public.komododecks.com/202610/22/ahzY4JogYvMeGyjsc01K/image.jpg',
  // Local paths fallback
  '/images/memories/rcb-girl.jpg': 'https://plain-apac-prod-public.komododecks.com/202610/22/REnJHRF1qHkPrDp87OTA/image.png',
  '/images/memories/virat-king.jpg': 'https://plain-apac-prod-public.komododecks.com/202610/22/da9enTPflkTe4lnRqmln/image.jpg',
  '/images/memories/biryani-feast.jpg': 'https://plain-apac-prod-public.komododecks.com/202610/22/OoDxGtOqB7rrjKqNTraX/image.jpg',
  '/images/friends/best-friends-circle.jpg': 'https://plain-apac-prod-public.komododecks.com/202610/22/ahzY4JogYvMeGyjsc01K/image.jpg'
};

/**
 * Helper to resolve any image URL or path to its most reliable display source
 */
export function resolveImageSource(source) {
  if (!source) return null;
  // If it's a kommodo.ai sharing URL, map to the local file
  if (KOMMODO_MAP[source]) {
    return KOMMODO_MAP[source];
  }
  return source;
}

/**
 * SmartImage Component
 * - Resolves kommodo URLs automatically to high-resolution local copies
 * - Gracefully renders lovely artistic placeholders for friends without photos yet (Sathwika, Ashwitha)
 * - Implements smooth fade-in and hover effects
 * - Avoids broken image icons
 */
export default function SmartImage({
  src,
  alt = "Photograph",
  title = "Photo Placeholder",
  placeholderHint,
  className = "",
  aspectRatio = "4/5",
  objectFit = "cover",
  objectPosition = "center 15%",
  icon = "camera",
  rounded = "var(--radius-lg)"
}) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Auto-resolve kommodo or relative path
  const resolvedSrc = resolveImageSource(src);

  useEffect(() => {
    setHasError(false);
    setIsLoaded(false);
  }, [src, resolvedSrc]);

  const getIcon = () => {
    switch (icon) {
      case 'crown':
        return <Crown className="w-8 h-8 text-amber-500" />;
      case 'heart':
        return <Heart className="w-8 h-8 text-rose-500 fill-rose-100" />;
      case 'flower':
        return <Flower2 className="w-8 h-8 text-pink-500" />;
      case 'sparkles':
        return <Sparkles className="w-8 h-8 text-purple-500" />;
      case 'camera':
      default:
        return <Camera className="w-8 h-8 text-rose-400" />;
    }
  };

  if (hasError || !resolvedSrc) {
    return (
      <div
        className={`smart-placeholder ${className}`}
        style={{
          aspectRatio,
          borderRadius: rounded,
          background: 'linear-gradient(145deg, #FFF0F5 0%, #F5E8FF 50%, #FFF8F0 100%)',
          border: '1.5px dashed rgba(244, 63, 94, 0.35)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.5rem',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: 'inset 0 2px 14px rgba(244, 63, 94, 0.06)',
        }}
        role="img"
        aria-label={`${alt} (Placeholder)`}
      >
        {/* Subtle decorative background circles */}
        <div style={{
          position: 'absolute',
          top: '-15%',
          right: '-15%',
          width: '90px',
          height: '90px',
          borderRadius: '50%',
          background: 'rgba(251, 113, 133, 0.12)',
          pointerEvents: 'none'
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-15%',
          left: '-15%',
          width: '90px',
          height: '90px',
          borderRadius: '50%',
          background: 'rgba(192, 132, 252, 0.14)',
          pointerEvents: 'none'
        }} />

        {/* Icon with glow */}
        <div style={{
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          background: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 6px 16px rgba(244, 63, 94, 0.15)',
          marginBottom: '0.85rem'
        }}>
          {getIcon()}
        </div>

        {/* Title / Person Name */}
        <h4 style={{
          fontFamily: 'var(--font-serif)',
          fontSize: '1.1rem',
          color: 'var(--text-plum-deep)',
          marginBottom: '0.25rem',
          fontWeight: '700'
        }}>
          {title}
        </h4>

        {/* Elegant Status Badge */}
        <span style={{
          fontSize: '0.75rem',
          color: 'var(--color-rose-600)',
          fontWeight: '600',
          background: 'rgba(254, 205, 214, 0.6)',
          padding: '0.25rem 0.75rem',
          borderRadius: '999px',
          marginBottom: '0.5rem',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '4px'
        }}>
          <Sparkles className="w-3 h-3" />
          Photo Coming Soon
        </span>

        <p style={{
          fontSize: '0.78rem',
          color: 'var(--text-body-light)',
          fontStyle: 'italic',
          lineHeight: '1.3',
          maxWidth: '85%'
        }}>
          A waiting frame for sweet memories ✨
        </p>
      </div>
    );
  }

  return (
    <div
      className={`smart-image-wrapper ${className}`}
      style={{
        position: 'relative',
        overflow: 'hidden',
        borderRadius: rounded,
        aspectRatio,
        backgroundColor: '#FFE4E8'
      }}
    >
      <img
        src={resolvedSrc}
        alt={alt}
        loading="lazy"
        onError={(e) => {
          // If local fails, try direct CDN link if available
          if (src && KOMMODO_DIRECT_MAP[src] && resolvedSrc !== KOMMODO_DIRECT_MAP[src]) {
            // Try CDN link once
            const cdnUrl = KOMMODO_DIRECT_MAP[src];
            if (e && e.target) {
              e.target.src = cdnUrl;
            }
          } else {
            setHasError(true);
          }
        }}
        onLoad={() => setIsLoaded(true)}
        style={{
          width: '100%',
          height: '100%',
          objectFit,
          objectPosition,
          display: 'block',
          transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease',
          opacity: isLoaded ? 1 : 0.4,
          transform: isLoaded ? 'none' : 'scale(1.04)'
        }}
      />
    </div>
  );
}
