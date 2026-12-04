
import {
  BookOpen,
  CheckCircle2,
  Lock,
  FileSearch,
} from 'lucide-react';

import {
  clues,
  investigationActs,
  type ActId,
} from '../data/investigation';

import { useState } from 'react';

interface CarnetEnqueteProps {
  totalDiscovered: number;
  totalClues: number;
  isDiscovered: (clueId: string) => boolean;
  getActProgress: (actId: ActId) => {
    discovered: number;
    total: number;
    completed: boolean;
  };
  isActUnlocked: (actId: ActId) => boolean;
  onClose: () => void;
  onDiscoverClue: () => void;
}

function CarnetEnquete({
  totalDiscovered,
  totalClues,
  isDiscovered,
  getActProgress,
  isActUnlocked,
  onClose,
  onDiscoverClue,
}: CarnetEnqueteProps) {
  const percentage = Math.round(
    (totalDiscovered / totalClues) * 100
  );
    const [showReport, setShowReport] = useState(false);
    const [reportEvidenceFound, setReportEvidenceFound] = useState(false);

  return (
    <section className="journal-section">
      <div className="journal-header">
        <button className="back-button" onClick={onClose}>
          ← Retour à la boutique
        </button>

        <div className="journal-title">
          <BookOpen size={32} />
          <div>
            <span className="section-tag">DOCUMENT CONFIDENTIEL</span>
            <h1>Carnet d'enquête</h1>
            <p>Chaque indice vous rapproche de la vérité.</p>
          </div>
        </div>
      </div>

      <div className="journal-progress">
        <div className="journal-progress-info">
          <div>
            <span>Progression de l'enquête</span>
            <strong>{percentage}%</strong>
          </div>

          <p>
            {totalDiscovered} indice(s) découvert(s) sur {totalClues}
          </p>
        </div>

        <div className="journal-progress-track">
          <div
            className="journal-progress-fill"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      <div className="journal-acts">
        {investigationActs.map((act) => {
          const unlocked = isActUnlocked(act.id);
          const progress = getActProgress(act.id);
          const actClues = clues.filter(
            (clue) => clue.actId === act.id
          );

          return (
            <article
              className={`journal-act ${
                unlocked ? '' : 'journal-act-locked'
              }`}
              key={act.id}
            >
              <div className="journal-act-header">
                <div>
                  <span className="journal-act-number">
                    ACTE 0{act.id}
                  </span>
                  <h2>{act.title}</h2>
                  <p>{unlocked ? act.description : 'Acte verrouillé'}</p>
                </div>

                {progress.completed ? (
                  <CheckCircle2 size={25} className="journal-complete" />
                ) : !unlocked ? (
                  <Lock size={23} />
                ) : (
                  <span className="journal-act-count">
                    {progress.discovered}/{progress.total}
                  </span>
                )}
              </div>

              {unlocked && (
                <div className="journal-clues">
                  {actClues.map((clue) => {
                    const found = isDiscovered(clue.id);

                    return (
                      <div
                        className={`journal-clue ${
                          found ? 'journal-clue-found' : ''
                        }`}
                        key={clue.id}
                      >
                        <div className="journal-clue-icon">
                          {found ? (
                            <CheckCircle2 size={19} />
                          ) : (
                            <FileSearch size={19} />
                          )}
                        </div>

                        <div>
                          <span>
                            {found ? 'INDICE DÉCOUVERT' : 'INDICE NON IDENTIFIÉ'}
                          </span>

                          <h3>
                            {found ? clue.title : 'Information inconnue'}
                          </h3>

                          <p>
                            {found
                              ? clue.description
                              : 'Continuez votre exploration pour découvrir cet indice.'}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </article>
          );
        })}
      </div>

      {totalDiscovered === totalClues && (
        <div className="journal-finished">
          <CheckCircle2 size={28} />
          <h2>Enquête terminée</h2>
          <p>Tous les indices ont été découverts. La vérité vous attend.</p>
        </div>
      )}
      {isActUnlocked(2) && (
  <div className="archive-access">
    {!showReport ? (
      <button
  className="archive-button"
  onClick={() => setShowReport(true)}
>
  <FileSearch size={18} />
  Consulter le rapport réseau interne
</button>
    ) : (
      <div className="archive-report">
        <div className="archive-report-header">
          <span>EQUILIBRIUM / ARCHIVE INTERNE</span>
          <span>ACCÈS RESTREINT</span>
        </div>

        <h2>RAPPORT DE DISTRIBUTION — 2046</h2>

        <p>Réseau national : fonctionnement nominal.</p>
        <p>
          Distribution territoriale : conforme aux objectifs
          de performance.
        </p>

        <button
  type="button"
  className="archive-warning"
  disabled={reportEvidenceFound}
  onClick={() => {
    if (reportEvidenceFound) return;

    setReportEvidenceFound(true);

    if (!isDiscovered('clue-05')) {
      onDiscoverClue();
    }
  }}
>
  <span>SECTEUR D04</span>
  <strong>ALLOCATION ÉNERGÉTIQUE SUSPENDUE</strong>
  <p>Motif : rendement inférieur au seuil opérationnel.</p>

</button>

{reportEvidenceFound && (
  <div className="archive-evidence-discovery">
    <strong>Contradiction détectée</strong>
    <p>
      Le rapport affirme que la distribution territoriale est conforme
      aux objectifs, mais confirme simultanément la suspension de
      l'approvisionnement du secteur D04.
    </p>
  </div>
)}

        <div className="archive-report-footer">
          RÉFÉRENCE : EQ-0409-D04
        </div>
      </div>
    )}
  </div>
)}
    </section>
  );
}

export default CarnetEnquete;
