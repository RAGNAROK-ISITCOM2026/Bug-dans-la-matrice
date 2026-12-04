
import { ArrowRight, ArrowUpRight, ShieldCheck, Zap } from 'lucide-react';

interface HeroProps {
  onDiscoverClue: () => void;
}

function Hero({ onDiscoverClue }: HeroProps) {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-tag">
          <span className="status-dot"></span>
          <span>FUTURE STORE / ENERGY DIVISION</span>
          <span className="hero-tag-year">2046</span>
        </div>

        <h1>
          L'énergie
          <br />
          <span>change.</span>
          <br />
          Le monde aussi.
        </h1>

        <p className="hero-description">
          Des solutions énergétiques intelligentes, pensées pour
          simplifier votre quotidien. Stockez, maîtrisez et optimisez
          votre consommation avec une nouvelle génération
          d'équipements.
        </p>

        <div className="hero-buttons">
          <a href="#products" className="primary-button">
            Explorer nos solutions
            <ArrowRight size={18} />
          </a>

          <a href="#about" className="secondary-button">
            Notre approche
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="hero-trust">
          <div>
            <ShieldCheck size={17} />
            <span>Fiabilité certifiée</span>
          </div>

          <div>
            <Zap size={17} />
            <span>Gestion intelligente</span>
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-visual-top">
          <span>01 — ENERGY MANAGEMENT</span>
          <span>FS / 2046</span>
        </div>

        <div className="energy-graphic">
          <div className="energy-ring energy-ring-one"></div>
          <div className="energy-ring energy-ring-two"></div>
          <div className="energy-ring energy-ring-three"></div>

          <div className="energy-core">
            <Zap size={48} strokeWidth={1.3} />
          </div>

          <span className="energy-coordinate coordinate-one">
            36°48' N
          </span>
          <span className="energy-coordinate coordinate-two">
            10°10' E
          </span>
          <span className="energy-coordinate coordinate-three">
            POWER / 100
          </span>
        </div>

        <div className="hero-visual-bottom">
          <div className="performance-info">
            <span className="visual-label">SYSTEM STATUS</span>
            <span className="performance-value">
              <span className="status-dot"></span>
              OPERATIONAL
            </span>
          </div>

          <div className="system-time">
            <span>LAST SYSTEM SYNCHRONIZATION</span>
            <button
              type="button"
              onClick={onDiscoverClue}
              title="Consulter l'horodatage système"
            >
              04/09/2046 — 04:09
            </button>
          </div>
        </div>

        <div className="hero-side-note">
          INTELLIGENCE / ENERGY / CONTROL
        </div>
      </div>
    </section>
  );
}

export default Hero;
