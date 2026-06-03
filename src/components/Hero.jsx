import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-background">
        <svg className="hero-pattern" viewBox="0 0 1000 400" preserveAspectRatio="none">
          <defs>
            <pattern id="diagonals" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="100" y2="100" stroke="rgba(212,175,55,0.05)" strokeWidth="2"/>
              <line x1="100" y1="0" x2="0" y2="100" stroke="rgba(212,175,55,0.05)" strokeWidth="2"/>
            </pattern>
          </defs>
          <rect width="1000" height="400" fill="url(#diagonals)"/>
        </svg>
      </div>

      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              <span className="highlight">PRABHAT ENGLISH</span>
              <span className="highlight">SECONDARY SCHOOL</span>
              <span className="highlight-accent">FUTSAL TOURNAMENT</span>
            </h1>
            
            <p className="hero-subtitle">
              Organized by PESA (Prabhat Ex-Students Association)
            </p>
            
            <p className="hero-description">
              Welcome to Prabhat English Secondary School Futsal Tournament. 
              Catch live scores and tournament updates!
            </p>

            <div className="hero-buttons">
              <button className="btn btn-primary">VIEW FIXTURES</button>
              <Link to="/standings" className="btn btn-secondary">VIEW STANDINGS</Link>
            </div>
          </div>

          <div className="hero-illustration">
            <svg viewBox="0 0 400 300" className="players-svg">
              {/* Soccer/Futsal Ball */}
              <circle cx="200" cy="100" r="25" fill="#d4af37" opacity="0.3"/>
              <circle cx="200" cy="100" r="23" fill="none" stroke="#d4af37" strokeWidth="2"/>
              
              {/* Player 1 - Left side */}
              <circle cx="100" cy="150" r="20" fill="#003d7a"/>
              <rect x="80" y="170" width="40" height="50" fill="#003d7a"/>
              <rect x="90" y="180" width="12" height="40" fill="#1a1a1a"/>
              <rect x="98" y="180" width="12" height="40" fill="#1a1a1a"/>
              <rect x="75" y="220" width="15" height="40" fill="#ffffff"/>
              <rect x="110" y="220" width="15" height="40" fill="#ffffff"/>
              {/* Ball interaction */}
              <circle cx="130" cy="160" r="22" fill="none" stroke="#d4af37" strokeWidth="2" strokeDasharray="5,5"/>
              <path d="M 110 150 Q 150 120 180 100" stroke="#d4af37" strokeWidth="2" fill="none" opacity="0.5"/>
              
              {/* Player 2 - Right side (different color) */}
              <circle cx="280" cy="140" r="20" fill="#f0ad00"/>
              <rect x="260" y="160" width="40" height="50" fill="#f0ad00"/>
              <rect x="270" y="170" width="12" height="40" fill="#1a1a1a"/>
              <rect x="278" y="170" width="12" height="40" fill="#1a1a1a"/>
              <rect x="255" cy="210" width="15" height="40" fill="#ffffff"/>
              <rect x="290" y="210" width="15" height="40" fill="#ffffff"/>
              
              {/* Field lines */}
              <line x1="50" y1="240" x2="350" y2="240" stroke="rgba(212,175,55,0.2)" strokeWidth="3"/>
              <line x1="200" y1="240" x2="200" y2="280" stroke="rgba(212,175,55,0.2)" strokeWidth="2"/>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
