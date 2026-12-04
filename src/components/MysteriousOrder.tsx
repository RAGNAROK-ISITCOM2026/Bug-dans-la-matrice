
import { useState } from 'react';
import { Package, Search, LockKeyhole, FileSearch } from 'lucide-react';

interface MysteriousOrderProps {
  onDiscoverClue: () => void;
}

function MysteriousOrder({ onDiscoverClue }: MysteriousOrderProps) {
  const [showDetails, setShowDetails] = useState(false);
  const [evidenceFound, setEvidenceFound] = useState(false);

  function revealOrder() {
    setShowDetails(true);
  }

  function investigateDestination() {
    if (evidenceFound) return;

    setEvidenceFound(true);
    onDiscoverClue();
  }
  

  return (
    <section className="mysterious-order-section">
      <div className="mysterious-order-heading">
        <span className="section-tag">SERVICE CLIENT / ARCHIVES</span>
        <h2>Suivi des commandes</h2>
        <p>Consultez les informations relatives à une commande enregistrée.</p>
      </div>

      <div className="mysterious-order-card">
        <div className="mysterious-order-icon">
          <Package size={25} />
        </div>

        <div className="mysterious-order-info">
          <span>COMMANDE N°</span>
          <strong>FS-0409-0001</strong>
          <small>Enregistrée le 04/09/2046</small>
        </div>

        <button
          type="button"
          className="mysterious-order-button"
          onClick={revealOrder}
        >
          <Search size={16} />
          Consulter
        </button>
      </div>

      {showDetails && (
        <div className="mysterious-order-details">
          <div className="mysterious-order-status">
            <LockKeyhole size={17} />
            ARCHIVE RESTREINTE
          </div>

          <h3>Détails de la commande</h3>

          <p><strong>Client :</strong> Identité masquée</p>

          <button
            type="button"
            className="mysterious-order-evidence"
            onClick={investigateDestination}
            disabled={evidenceFound}
          >
            <strong>Destination :</strong> Secteur D04
            {!evidenceFound && <FileSearch size={15} />}
            {evidenceFound && <span>Information examinée</span>}
          </button>

          <p><strong>Produit :</strong> EVERCHARGE</p>
          <p><strong>Statut :</strong> Livraison impossible</p>

          <div className="mysterious-order-message">
            « Nous ne demandons pas un traitement spécial.
            Nous demandons simplement de retrouver l'accès
            à l'énergie. »
          </div>

          <span className="mysterious-order-reference">
            RÉFÉRENCE : EQ-0409-D04
          </span>

          {evidenceFound && (
            <div className="mysterious-order-discovery">
              <strong>Incohérence détectée</strong>
              <p>
                Le secteur D04 figure comme destination d'une commande,
                alors que les données de distribution indiquent qu'il
                ne reçoit plus d'énergie.
              </p>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

export default MysteriousOrder;
