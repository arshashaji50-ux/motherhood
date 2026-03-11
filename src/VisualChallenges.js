import React from 'react';
import './VisualChallenges.css';

const BULLETS = [
  'Decentralized donor hubs',
  'Non-standardized verification',
  'Trust deficit in digital care',
  'Complex international ops',
];

export default function VisualChallenges() {
  return (
    <section className="vc">
      <div className="container vc__inner">

        {/* Left column */}
        <div className="vc__left">
          <span className="vc__eyebrow">The Visual Challenge</span>
          <h2 className="vc__heading">
  Fragmen<br />ted Care<br />
  <span className="vc__accent">In A Global</span><br />
  <span className="vc__white">Context.</span>
</h2>
        </div>

        {/* Right column */}
        <div className="vc__right">
          <p className="vc__body">
            "From a local service to a tech-enabled premium powerhouse.
            We built the brand, the tools, and the growth engine."
          </p>
          <ul className="vc__list">
            {BULLETS.map((item) => (
              <li key={item} className="vc__list-item">
                <span className="vc__bullet" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
}