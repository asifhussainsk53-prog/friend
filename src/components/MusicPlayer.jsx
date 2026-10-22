import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Music, Sparkles } from 'lucide-react';

/**
 * MusicPlayer Component
 * Elegant, non-intrusive audio controller.
 * Strictly adheres to NO-AUTOPLAY policy.
 * Uses Web Audio API synthesizer for a dreamy music-box / kalimba melody
 * so it works reliably in all browsers without missing audio files.
 */
export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const audioCtxRef = useRef(null);
  const isPlayingRef = useRef(false);
  const timerRef = useRef(null);

  // Ethereal music box note frequencies (pentatonic scale for pure harmony)
  // C4, D4, E4, G4, A4, C5, D5, E5, G5
  const melodyNotes = [
    261.63, 329.63, 392.00, 523.25, 440.00, 392.00, 329.63, 261.63,
    293.66, 349.23, 440.00, 587.33, 523.25, 440.00, 349.23, 293.66,
    329.63, 392.00, 493.88, 659.25, 587.33, 493.88, 392.00, 329.63,
    392.00, 523.25, 659.25, 783.99, 659.25, 523.25, 440.00, 392.00
  ];

  let currentStep = 0;

  const playNote = (ctx, freq, time, duration = 1.2) => {
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      // Soft sine + triangle blend
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, time);

      // Delicate music box envelope (fast attack, exponential decay)
      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.exponentialRampToValueAtTime(0.08, time + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(time);
      osc.stop(time + duration);
    } catch {
      // Ignore audio scheduling on unmounted
    }
  };

  const scheduleMelody = () => {
    if (!isPlayingRef.current || !audioCtxRef.current) return;
    const ctx = audioCtxRef.current;
    const now = ctx.currentTime;

    const noteFreq = melodyNotes[currentStep % melodyNotes.length];
    playNote(ctx, noteFreq, now);

    // Harmonizing soft fifth on alternate beats
    if (currentStep % 2 === 0) {
      playNote(ctx, noteFreq * 0.75, now, 1.8);
    }

    currentStep++;
    timerRef.current = setTimeout(scheduleMelody, 420);
  };

  const toggleMusic = () => {
    if (!isPlaying) {
      try {
        const AudioCtxClass = window.AudioContext || window.webkitAudioContext;
        if (!audioCtxRef.current) {
          audioCtxRef.current = new AudioCtxClass();
        }
        if (audioCtxRef.current.state === 'suspended') {
          audioCtxRef.current.resume();
        }
        isPlayingRef.current = true;
        setIsPlaying(true);
        scheduleMelody();
      } catch (err) {
        console.warn("Audio playback not supported:", err);
      }
    } else {
      isPlayingRef.current = false;
      setIsPlaying(false);
      if (timerRef.current) clearTimeout(timerRef.current);
    }
  };

  useEffect(() => {
    return () => {
      isPlayingRef.current = false;
      if (timerRef.current) clearTimeout(timerRef.current);
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '1.75rem',
        right: '1.75rem',
        zIndex: 90,
        display: 'flex',
        alignItems: 'center',
        gap: '0.65rem'
      }}
    >
      {/* Floating Music Button */}
      <button
        onClick={toggleMusic}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        aria-label={isPlaying ? "Mute royal melody" : "Play royal melody"}
        style={{
          width: '50px',
          height: '50px',
          borderRadius: '50%',
          background: isPlaying
            ? 'linear-gradient(135deg, #FF69B4, #9333EA)'
            : 'rgba(255, 255, 255, 0.92)',
          color: isPlaying ? '#FFF' : 'var(--color-rose-600)',
          border: isPlaying ? '2px solid rgba(255, 255, 255, 0.6)' : '1.5px solid var(--color-blush-200)',
          boxShadow: isPlaying
            ? '0 6px 20px rgba(244, 63, 94, 0.45)'
            : '0 4px 14px rgba(92, 23, 85, 0.12)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backdropFilter: 'blur(8px)',
          cursor: 'pointer',
          position: 'relative',
          transition: 'all var(--transition-smooth)'
        }}
      >
        {isPlaying ? (
          <Volume2 className="w-5 h-5 animate-pulse" />
        ) : (
          <VolumeX className="w-5 h-5" />
        )}

        {/* Dancing music note indicator */}
        {isPlaying && (
          <span
            style={{
              position: 'absolute',
              top: '-4px',
              right: '-4px',
              width: '18px',
              height: '18px',
              borderRadius: '50%',
              background: '#FFD700',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '10px',
              color: '#3B0764'
            }}
          >
            ♪
          </span>
        )}
      </button>

      {/* Tooltip */}
      {showTooltip && (
        <div
          style={{
            position: 'absolute',
            right: '60px',
            background: 'rgba(42, 8, 69, 0.92)',
            color: '#FFF',
            padding: '0.4rem 0.8rem',
            borderRadius: '999px',
            fontSize: '0.78rem',
            whiteSpace: 'nowrap',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            pointerEvents: 'none'
          }}
        >
          {isPlaying ? "Music Playing ♪ Tap to mute" : "Tap for soft royal music ♪"}
        </div>
      )}
    </div>
  );
}
