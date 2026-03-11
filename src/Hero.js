import React from 'react';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__blob hero__blob--1" aria-hidden="true" />
      <div className="hero__blob hero__blob--2" aria-hidden="true" />

      <div className="container hero__inner">

        <div className="hero__label fade-up delay-1">
  ✦ Featured Case Study
</div>

        <h1 className="hero__headline fade-up delay-2">
          Rebranding A <span className="hero__accent">Motherhood</span> Ecosystem
        </h1>

        <p className="hero__desc fade-up delay-3">
          From a local tracking app to a pharma-grade premium powerhouse.
          We architected the brand, the tools, and the trust-engine.
        </p>

        <div className="hero__actions fade-up delay-4">
          <a href="#platform" className="btn btn--primary">
            View Live Platform <span className="btn__arrow">↗</span>
          </a>
          <a href="#process" className="btn btn--ghost">
            Our Process
          </a>
        </div>

      </div>
    </section>
  );
}