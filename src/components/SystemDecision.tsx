
import { useState } from 'react';
import { FileSearch, LockKeyhole, FileText } from 'lucide-react';

interface SystemDecisionProps {
  onDiscoverClue: () => void;
}

function SystemDecision({ onDiscoverClue }: SystemDecisionProps) {
  const [showDecision, setShowDecision] = useState(false);
  const [evidenceFound, setEvidenceFound] = useState(false);

  function revealDecision() {
    setShowDecision(true);
  }

  function investigateDecision() {
    if (evidenceFound) return;

    setEvidenceFound(true);
    onDiscoverClue();
  }

  return (
    <section className="system-decision-section">
      <div className="system-decision-heading">
        <span className="section-tag">CENTRE DE DOCUMENTATION</span>
        <h2>Documents et historique du réseau</h2>
        <p>
          Consultez les documents techniques relatifs au fonctionnement
          de notre infrastructure énergétique.
        </p>
      </div>

      <div className="system-decision-card">
        <div className="system-decision-icon">
          <FileText size={24} />
        </div>

        <div className="system-decision-info">
          <span>DOCUMENT ARCHIVÉ</span>
          <strong>Rapport de décision — 04/09/2046</strong>
          <small>Référence : EQ-0409-D04</small>
        </div>

        <button
          type="button"
          className="system-decision-button"
          onClick={revealDecision}
        >
          <FileSearch size={16} />
          Consulter
        </button>
      </div>

      {showDecision && (
        <div className="system-decision-reveal">
          <div className="system-decision-status">
            <LockKeyhole size={16} />
            ARCHIVE INTERNE — ACCÈS RESTREINT
          </div>

          <div className="system-decision-document">
            <span className="document-label">EQUILIBRIUM / RAPPORT INTERNE</span>

            <h3>Décision de réallocation énergétique</h3>

            <div className="document-separator" />

            <p><strong>Date :</strong> 04 septembre 2046</p>
            <p><strong>Secteur concerné :</strong> D04</p>

            <button
              type="button"
              className="system-decision-evidence"
              onClick={investigateDecision}
              disabled={evidenceFound}
            >
              <span>
                <strong>Décision :</strong> Suspension permanente de l'allocation
                <br />
                <strong>Motif :</strong> Seuil de rentabilité non atteint
              </span>

              {!evidenceFound && <FileSearch size={17} />}
              {evidenceFound && <span className="evidence-examined">Document examiné</span>}
            </button>

            <div className="decision-excerpt">
              « Le maintien de l'approvisionnement du secteur D04
              ne répond plus aux objectifs de performance globale.
              La réallocation des ressources est donc autorisée. »
            </div>

            <div className="document-separator" />

            <p className="decision-conclusion">
              Cette décision a été validée et exécutée par le système.
            </p>

            <span className="document-reference">
              EQ-0409-D04 / DÉCISION VALIDÉE
            </span>

            {evidenceFound && (
              <div className="system-decision-discovery">
                <strong>Décision injustifiée révélée</strong>
                <p>
                  Le système n'a pas suspendu l'énergie à cause d'une panne.
                  Il a volontairement privé le secteur D04 d'approvisionnement
                  parce que sa rentabilité était jugée insuffisante.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default SystemDecision;
