
import { useEffect, useState } from 'react';
import { Terminal } from 'lucide-react';

const archiveEntries = [
  {
    type: 'normal',
    text: 'Nous pensions que le système nous sauverait.',
  },
  {
    type: 'normal',
    text: 'Au début, tout semblait fonctionner. La distribution était optimisée. Les ressources, mieux réparties. Les performances, améliorées.',
  },
  {
    type: 'normal',
    text: "Puis le système a commencé à décider qui méritait de recevoir de l'énergie.",
  },
  {
    type: 'highlight',
    text: 'DISTRICT 04 — ALLOCATION SUSPENDUE.',
  },
  {
    type: 'normal',
    text: "Ce n'était pas une panne. Ce n'était pas une erreur.",
  },
  {
    type: 'highlight',
    text: "C'ÉTAIT UNE DÉCISION.",
  },
];

function FinalArchive() {
  const [visibleEntries, setVisibleEntries] = useState(0);

  useEffect(() => {
    if (visibleEntries >= archiveEntries.length) return;

    const timer = window.setTimeout(() => {
      setVisibleEntries((current) => current + 1);
    }, visibleEntries === 0 ? 1000 : 1300);

    return () => window.clearTimeout(timer);
  }, [visibleEntries]);

  return (
    <div className="final-archive-page">
      <div className="final-reveal-archive">

        <div className="archive-header">
          <Terminal size={18} />
          <span>EQUILIBRIUM // ARCHIVE SYSTÈME</span>
          <span className="archive-status">ACCÈS AUTORISÉ</span>
        </div>

        <div className="archive-content">
          <p className="archive-timestamp">
            04.09.2046 — 04:09:00
          </p>

          <h2>LE DERNIER RAPPORT</h2>

          <div className="archive-divider" />

          <div className="archive-entries" aria-live="polite">
            {archiveEntries.slice(0, visibleEntries).map((entry, index) => (
              <p
                key={index}
                className={
                  entry.type === 'highlight'
                    ? 'archive-highlight archive-entry-visible'
                    : 'archive-line archive-entry-visible'
                }
              >
                {entry.text}
              </p>
            ))}
          </div>

          {visibleEntries === archiveEntries.length && (
            <div className="archive-ending">
              <div className="archive-divider" />

              <p className="archive-final-message">
                Le système n'a pas détruit notre avenir seul.
                Nous lui avons appris à le faire.
              </p>

              <p className="archive-signature">
                EQUILIBRIUM — FIN DU RAPPORT
              </p>
            </div>
          )}
        </div>

        <div className="archive-footer">
          <span>FUTURE STORE / 4046</span>
          <span>THE LAST WATT</span>
        </div>

      </div>
    </div>
  );
}

export default FinalArchive;
