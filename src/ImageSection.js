import React from 'react';
import './ImageSection.css';
import babyImg from './babyyy.jpg';

export default function ImageSection() {
  return (
    <section className="img-section">
      <div className="container">
        <div className="img-section__frame fade-up">
          <img
            src={babyImg}
            alt="Mother gently holding her newborn baby"
            className="img-section__photo"
          />
          <div className="img-section__overlay" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}