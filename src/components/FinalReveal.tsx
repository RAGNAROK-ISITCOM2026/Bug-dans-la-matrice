
import { useState } from 'react';
import { LockKeyhole, ArrowRight } from 'lucide-react';

interface FinalRevealProps {
  onDiscoverClue: () => void;
}

function FinalReveal({ onDiscoverClue }: FinalRevealProps) {
  const [isOpening, setIsOpening] = useState(false);

  function openArchive() {
    if (isOpening) return;

    setIsOpening(true);
    onDiscoverClue();

    window.setTimeout(() => {
      window.location.hash = 'archive';
    }, 900);
  }

  return (
    <>
      <section className="final-reveal-section">
        <div className="final-reveal-heading">
          <span className="section-tag">ARCHIVES DU SYSTÈME</span>
          <h2>Centre de transparence</h2>
          <p>
            Consultez les informations relatives à la gouvernance
            de notre infrastructure énergétique.
          </p>
        </div>

        <div className="final-reveal-card">
          <div className="final-reveal-icon">
            <LockKeyhole size={24} />
          </div>

          <div className="final-reveal-info">
            <span>ARCHIVE CONFIDENTIELLE</span>
            <strong>Dossier de gouvernance — 2046</strong>
            <small>Référence : EQ-0409-D04</small>
          </div>

          <button
            type="button"
            className="final-reveal-button"
            onClick={openArchive}
            disabled={isOpening}
          >
            {isOpening ? 'Connexion au système...' : 'Accéder aux archives'}
            <ArrowRight size={16} />
          </button>
        </div>
      </section>

      {isOpening && (
        <div className="archive-transition-overlay">
          <p>CONNEXION À L'ARCHIVE...</p>
          <span>EQ-0409-D04</span>
        </div>
      )}
    </>
  );
}

export default FinalReveal;
