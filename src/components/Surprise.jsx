import React, { useState } from 'react';
import { Gift, Heart, Sparkles, Crown, MailOpen, PartyPopper } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Surprise({ data }) {
  const [isOpen, setIsOpen] = useState(false);

  const triggerHeartsConfetti = () => {
    // Elegant pink, gold, and rose heart confetti shower
    const count = 200;
    const defaults = {
      origin: { y: 0.7 }
    };

    function fire(particleRatio, opts) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio)
      });
    }

    fire(0.25, {
      spread: 26,
      startVelocity: 55,
      colors: ['#FF69B4', '#FF1493', '#FFD700']
    });
    fire(0.2, {
      spread: 60,
      colors: ['#C084FC', '#F43F5E', '#FED7AA']
    });
    fire(0.35, {
      spread: 100,
      decay: 0.91,
      scalar: 0.8,
      colors: ['#FDA4AF', '#FDE047', '#38BDF8']
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 25,
      decay: 0.92,
      scalar: 1.2,
      colors: ['#FF69B4', '#E11D48']
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 45,
      colors: ['#FACC15', '#9333EA']
    });
  };

  const handleOpenSurprise = () => {
    setIsOpen(true);
    triggerHeartsConfetti();
  };

  return (
    <section
      id="surprise"
      className="section"
      style={{
        background: 'linear-gradient(180deg, rgba(255, 240, 245, 0.7) 0%, rgba(243, 232, 255, 0.8) 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag" style={{ background: 'rgba(254, 205, 214, 0.7)' }}>
            <Gift className="w-4 h-4 text-rose-500 animate-bounce" />
            <span>The Grand Finale</span>
          </div>
          <h2 className="section-title">
            {data.heading}
          </h2>
          <p className="section-subtitle">
            {data.subtitle}
          </p>
        </div>

        {/* Interactive Envelope / Surprise Box */}
        <div style={{ maxWidth: '680px', margin: '0 auto', textAlign: 'center' }}>
          {!isOpen ? (
            /* CLOSED ENVELOPE STATE */
            <div
              className="glass-card royal-frame"
              style={{
                background: 'linear-gradient(135deg, #FFFFFF, #FFF5F7)',
                borderRadius: '32px',
                padding: 'clamp(2.5rem, 6vw, 4.5rem) 2rem',
                border: '2px dashed rgba(244, 63, 94, 0.4)',
                boxShadow: '0 20px 50px rgba(92, 23, 85, 0.15)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                position: 'relative'
              }}
            >
              {/* Glowing Heart Icon */}
              <div
                className="animate-float"
                style={{
                  width: '90px',
                  height: '90px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #FF69B4, #F43F5E)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 10px 30px rgba(244, 63, 94, 0.4)',
                  color: '#FFFFFF',
                  marginBottom: '1.75rem'
                }}
              >
                <Gift className="w-10 h-10" />
              </div>

              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.75rem',
                  color: 'var(--text-plum-deep)',
                  marginBottom: '0.75rem'
                }}
              >
                A Sealed Gift Waiting For Jeshwanthi
              </h3>
              <p
                style={{
                  fontSize: '1.05rem',
                  color: 'var(--text-body)',
                  maxWidth: '460px',
                  lineHeight: 1.6,
                  marginBottom: '2rem'
                }}
              >
                Tap the button below to unlock the special message curated to bring a smile to your face.
              </p>

              <button
                onClick={handleOpenSurprise}
                className="btn-primary"
                style={{
                  fontSize: '1.15rem',
                  padding: '1.1rem 2.8rem'
                }}
                aria-label="Open your little surprise"
              >
                <Sparkles className="w-5 h-5 text-yellow-300" />
                <span>{data.envelopeButton}</span>
              </button>
            </div>
          ) : (
            /* REVEALED MESSAGE STATE */
            <div
              className="glass-card"
              style={{
                background: '#FFFFFF',
                borderRadius: '32px',
                padding: 'clamp(2.5rem, 6vw, 4rem) clamp(1.5rem, 4vw, 3rem)',
                border: '2px solid rgba(251, 113, 133, 0.4)',
                boxShadow: '0 25px 60px rgba(92, 23, 85, 0.18)',
                animation: 'surpriseReveal 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                position: 'relative'
              }}
            >
              {/* Crown Emblem Header */}
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.4rem 1.15rem',
                  borderRadius: '999px',
                  background: 'linear-gradient(135deg, #FEF08A, #F59E0B)',
                  color: '#78350F',
                  fontWeight: 800,
                  fontSize: '0.85rem',
                  letterSpacing: '0.05em',
                  marginBottom: '1.5rem',
                  boxShadow: '0 4px 12px rgba(245, 158, 11, 0.25)'
                }}
              >
                <Crown className="w-4 h-4" />
                <span>SURPRISE UNLOCKED ✨</span>
              </div>

              {/* Greeting */}
              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)',
                  color: 'var(--text-plum-deep)',
                  marginBottom: '1.5rem',
                  lineHeight: 1.2
                }}
              >
                {data.messageGreeting}
              </h3>

              {/* Message Paragraphs */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.15rem',
                  fontSize: '1.1rem',
                  lineHeight: 1.8,
                  color: 'var(--text-body)',
                  marginBottom: '2.5rem'
                }}
              >
                {data.messageParagraphs.map((para, i) => (
                  <p key={i}>
                    {para}
                  </p>
                ))}
              </div>

              {/* Action: Make Hearts Fly */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '1rem',
                  justifyContent: 'center',
                  alignItems: 'center'
                }}
              >
                <button
                  onClick={triggerHeartsConfetti}
                  className="btn-primary"
                  aria-label="Make the hearts fly"
                >
                  <Heart className="w-5 h-5 text-yellow-200 fill-rose-300" />
                  <span>{data.buttonMakeHeartsFly}</span>
                </button>

                <a
                  href="#hero"
                  className="btn-secondary"
                >
                  <Crown className="w-4 h-4 text-amber-500" />
                  <span>Return to Top 👑</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes surpriseReveal {
          0% {
            opacity: 0;
            transform: scale(0.9) translateY(20px);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
