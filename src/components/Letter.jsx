import React, { useState } from 'react';
import { Mail, Heart, Sparkles, Copy, Check, Feather, Crown } from 'lucide-react';

export default function Letter({ data }) {
  const [copied, setCopied] = useState(false);

  const handleCopyLetter = () => {
    const fullText = `${data.content.join('\n\n')}\n\n${data.closing}\n${data.sender}`;
    navigator.clipboard.writeText(fullText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    });
  };

  return (
    <section id="letter" className="section" style={{ position: 'relative' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag" style={{ background: 'rgba(254, 205, 214, 0.6)' }}>
            <Mail className="w-4 h-4 text-rose-500" />
            <span>Words From The Heart</span>
          </div>
          <h2
            className="section-title"
            style={{ fontFamily: 'var(--font-script)', fontSize: 'clamp(2.5rem, 5vw, 3.8rem)', color: 'var(--color-rose-600)' }}
          >
            {data.heading}
          </h2>
          <p className="section-subtitle">
            {data.subtitle}
          </p>
        </div>

        {/* Paper Parchment Letter Card */}
        <div
          style={{
            maxWidth: '780px',
            margin: '0 auto',
            position: 'relative'
          }}
        >
          {/* Decorative Envelope Back Layer */}
          <div
            style={{
              position: 'absolute',
              inset: '-12px',
              background: 'linear-gradient(135deg, #FFE4E8, #E9D5FF)',
              borderRadius: '32px',
              transform: 'rotate(-1deg)',
              zIndex: 0,
              boxShadow: '0 20px 50px rgba(92, 23, 85, 0.12)'
            }}
          />

          {/* Main Paper Sheet */}
          <div
            style={{
              position: 'relative',
              zIndex: 1,
              background: '#FFFDF9',
              backgroundImage: `
                radial-gradient(#FDE047 0.75px, transparent 0.75px),
                linear-gradient(to bottom, rgba(254, 240, 138, 0.15) 1px, transparent 1px)
              `,
              backgroundSize: '24px 24px, 100% 32px',
              borderRadius: '28px',
              padding: ' clamp(2rem, 5vw, 4rem)',
              border: '1.5px solid rgba(234, 179, 8, 0.3)',
              boxShadow: '0 15px 45px rgba(92, 23, 85, 0.1)'
            }}
          >
            {/* Royal Wax Seal Emblem */}
            <div
              style={{
                position: 'absolute',
                top: '-24px',
                right: '40px',
                width: '56px',
                height: '56px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #BE123C, #881337)',
                border: '2px solid #FEF08A',
                boxShadow: '0 6px 18px rgba(190, 18, 60, 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FEF08A',
                zIndex: 2
              }}
              title="Royal Wax Seal"
            >
              <Crown className="w-6 h-6" />
            </div>

            {/* Letter Content */}
            <div style={{ position: 'relative' }}>
              {/* Salutation */}
              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.65rem',
                  color: 'var(--text-plum-deep)',
                  marginBottom: '1.5rem',
                  fontWeight: 700
                }}
              >
                {data.content[0]}
              </h3>

              {/* Body Paragraphs */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.25rem',
                  fontSize: '1.05rem',
                  lineHeight: 1.8,
                  color: 'var(--text-body)',
                  fontFamily: 'var(--font-sans)'
                }}
              >
                {data.content.slice(1).map((paragraph, index) => (
                  <p key={index}>
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Closing & Sign-off */}
              <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(251, 113, 133, 0.2)' }}>
                <p
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.1rem',
                    fontStyle: 'italic',
                    color: 'var(--text-plum-muted)',
                    marginBottom: '0.4rem'
                  }}
                >
                  {data.closing}
                </p>
                <p
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.35rem',
                    fontWeight: 700,
                    color: 'var(--color-rose-600)'
                  }}
                >
                  {data.sender}
                </p>
              </div>

              {/* Bottom Actions: Copy Letter */}
              <div
                style={{
                  marginTop: '2rem',
                  display: 'flex',
                  justifyContent: 'flex-end'
                }}
              >
                <button
                  onClick={handleCopyLetter}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.5rem 1.15rem',
                    borderRadius: '999px',
                    background: 'rgba(255, 255, 255, 0.9)',
                    border: '1px solid var(--color-blush-200)',
                    color: copied ? 'var(--color-rose-600)' : 'var(--text-body)',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
                  }}
                  aria-label="Copy letter to clipboard"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span>Letter Copied! ❤️</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy Letter Text</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
