
import { useState } from 'react';
import { Activity, AlertTriangle } from 'lucide-react';

interface DistributionStatusProps {
  onDiscoverClue: () => void;
}

const districts = [
  { id: 'D01', name: 'Paris Centre', allocation: '98%', status: 'Opérationnel' },
  { id: 'D02', name: 'Lyon Métropole', allocation: '96%', status: 'Opérationnel' },
  { id: 'D03', name: 'Bordeaux Atlantique', allocation: '94%', status: 'Opérationnel' },
  { id: 'D04', name: 'Secteur 04', allocation: '—', status: 'Données indisponibles' },
  { id: 'D05', name: 'Marseille Sud', allocation: '97%', status: 'Opérationnel' },
];

function DistributionStatus({ onDiscoverClue }: DistributionStatusProps) {
  const [revealed, setRevealed] = useState(false);

  function revealDistrict() {
    if (!revealed) {
      setRevealed(true);
      onDiscoverClue();
    }
  }

  return (
    <section className="distribution-section">
      <div className="distribution-heading">
        <div>
          <span className="section-tag">RÉSEAU NATIONAL / 2046</span>
          <h2>État de la distribution énergétique</h2>
          <p>Suivi des allocations énergétiques par secteur.</p>
        </div>
        <Activity size={25} />
      </div>

      <div className="distribution-table">
        <div className="distribution-row distribution-table-header">
          <span>Secteur</span>
          <span>Allocation</span>
          <span>État du réseau</span>
        </div>

        {districts.map((district) => (
          <div
            className={`distribution-row ${
              district.id === 'D04' ? 'distribution-row-anomaly' : ''
            }`}
            key={district.id}
          >
            <span>
              <strong>{district.id}</strong>
              <small>{district.name}</small>
            </span>

            <span>{district.allocation}</span>

            <span>
              {district.id === 'D04' ? (
                <button
                  type="button"
                  className="distribution-warning"
                  onClick={revealDistrict}
                >
                  <AlertTriangle size={15} />
                  {district.status}
                </button>
              ) : (
                <span className="distribution-operational">
                  {district.status}
                </span>
              )}
            </span>
          </div>
        ))}
      </div>

      {revealed && (
        <div className="distribution-reveal">
          <strong>ANOMALIE IDENTIFIÉE — EQ-0409-D04</strong>
          <p>
            Aucune allocation énergétique n'est actuellement attribuée
            au secteur D04.
          </p>
          <p>Statut administratif : exclusion maintenue.</p>
        </div>
      )}
    </section>
  );
}

export default DistributionStatus;
