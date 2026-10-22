import React, { useState } from 'react';
import { Crown, Heart, ArrowUp, Share2, Check, Sparkles } from 'lucide-react';

export default function Footer({ data }) {
  const [copiedLink, setCopiedLink] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleShareLink = () => {
    const url = window.location.href;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(() => {
        setCopiedLink(true);
        setTimeout(() => setCopiedLink(false), 3000);
      });
    }
  };

  return (
    <footer
      style={{
        background: 'linear-gradient(180deg, rgba(255, 240, 245, 0.9) 0%, #FFFFFF 100%)',
        borderTop: '1.5px solid rgba(251, 113, 133, 0.25)',
        padding: '4rem 1.5rem 2.5rem 1.5rem',
        position: 'relative',
        zIndex: 2
      }}
    >
      <div className="container" style={{ textAlign: 'center' }}>
        {/* Crown Logo Crest */}
        <div
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #FF69B4, #F43F5E)',
            margin: '0 auto 1.25rem auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
            boxShadow: '0 6px 18px rgba(244, 63, 94, 0.3)'
          }}
        >
          <Crown className="w-6 h-6 text-yellow-200" />
        </div>

        {/* Title */}
        <h3
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '1.65rem',
            color: 'var(--text-plum-deep)',
            marginBottom: '0.4rem'
          }}
        >
          The World of Jeshwanthi 👑💖
        </h3>

        <p
          style={{
            fontFamily: 'var(--font-script)',
            fontSize: '1.25rem',
            color: 'var(--color-rose-600)',
            marginBottom: '1.75rem'
          }}
        >
          A Lifetime of Love, Smiles, and Sparkling Dreams
        </p>

        {/* Action Buttons: Share & Back to Top */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '1rem',
            marginBottom: '2.5rem'
          }}
        >
          <button
            onClick={handleShareLink}
            className="btn-secondary"
            style={{ fontSize: '0.88rem', padding: '0.65rem 1.25rem' }}
            aria-label="Share page link"
          >
            {copiedLink ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Link Copied! ✨</span>
              </>
            ) : (
              <>
                <Share2 className="w-4 h-4 text-purple-600" />
                <span>Share Her World</span>
              </>
            )}
          </button>

          <button
            onClick={scrollToTop}
            className="btn-secondary"
            style={{ fontSize: '0.88rem', padding: '0.65rem 1.25rem' }}
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4 text-rose-500" />
            <span>Back to Beginning</span>
          </button>
        </div>

        {/* Dedication Text */}
        <div
          style={{
            paddingTop: '2rem',
            borderTop: '1px solid rgba(251, 113, 133, 0.15)',
            fontSize: '0.88rem',
            color: 'var(--text-body-light)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.35rem',
            alignItems: 'center'
          }}
        >
          <p style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <span>{data.dedication}</span>
          </p>
          <p style={{ fontSize: '0.8rem', opacity: 0.8 }}>
            © {data.copyrightYear} Dedicated to Jeshwanthi • Handcrafted with love
          </p>
        </div>
      </div>
    </footer>
  );
}
