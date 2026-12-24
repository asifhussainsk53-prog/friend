import React from 'react';
import { Crown, Heart, Sparkles } from 'lucide-react';
import SmartImage from './SmartImage';

export default function SpecialPerson({ data }) {
  return (
    <section
      id="special-person"
      className="section"
      style={{ background: 'linear-gradient(180deg, rgba(255, 248, 240, 0.72), rgba(250, 245, 255, 0.65))' }}
    >
      <div className="container">
        <div className="section-header">
          <div
            className="section-tag"
            style={{ background: 'rgba(254, 249, 195, 0.75)', color: 'var(--color-gold-700)' }}
          >
            <Crown className="w-4 h-4 text-amber-500" />
            <span>A Bond Beyond Compare</span>
          </div>
          <h2 className="section-title">Special Person</h2>
          <p className="section-subtitle">
            A cherished bond that has been part of her story since childhood.
          </p>
        </div>

        <article className="special-person-card">
          <div className="special-person-content">
            <div className="special-person-photo-frame">
              <SmartImage
                src={data.image}
                alt={`Portrait of ${data.name}`}
                title={data.name}
                placeholderHint={`Upload a portrait for ${data.name}`}
                aspectRatio="1/1"
                objectPosition="center center"
                icon="crown"
                rounded="20px"
              />
              <span className="special-person-photo-badge">
                <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-400" />
                A cherished place
              </span>
            </div>

            <div className="special-person-copy">
              <div className="special-person-eyebrow">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>Since childhood</span>
              </div>
              <h3>{data.name}</h3>
              <p>{data.summary}</p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
