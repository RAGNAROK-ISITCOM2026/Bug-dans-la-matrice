
import { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';

interface WattsonChatProps {
  onDiscoverClue: () => void;
}

function WattsonChat({ onDiscoverClue }: WattsonChatProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [showClueLink, setShowClueLink] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const message = question.trim().toLowerCase();
    if (!message) return;

    if (
      message.includes('district 04') ||
      message.includes('district 4') ||
      message.includes('secteur 04') ||
      message.includes('secteur 4') ||
      message.includes('distribution')
    ) {
      setAnswer(
        'La distribution énergétique est équilibrée sur l’ensemble du territoire. Certains secteurs peuvent toutefois être temporairement exclus afin de préserver la performance globale.'
      );
      setShowClueLink(true);
    } else if (
      message.includes('livraison') ||
      message.includes('commande')
    ) {
      setAnswer(
        'Les commandes sont traitées selon les disponibilités du réseau. La livraison est garantie dans les secteurs éligibles.'
      );
      setShowClueLink(false);
    } else if (
      message.includes('produit') ||
      message.includes('produits')
    ) {
      setAnswer(
        'Notre catalogue propose des solutions de stockage, de gestion énergétique et de confort domestique.'
      );
      setShowClueLink(false);
    } else {
      setAnswer(
        'Je peux vous renseigner sur nos produits, les commandes et la distribution énergétique. Que souhaitez-vous savoir ?'
      );
      setShowClueLink(false);
    }

    setQuestion('');
  }

  return (
    <div className="wattson-widget">
      {isOpen && (
        <section className="wattson-panel" aria-label="Assistance WATTSON">
          <header className="wattson-header">
            <div>
              <strong>WATTSON</strong>
              <span>ASSISTANCE CLIENT</span>
            </div>
            <button
              type="button"
              className="wattson-close"
              aria-label="Fermer WATTSON"
              onClick={() => setIsOpen(false)}
            >
              <X size={18} />
            </button>
          </header>

          <div className="wattson-messages" aria-live="polite">
            <p className="wattson-message">
              Bonjour. Je suis WATTSON, votre assistant énergétique.
              Comment puis-je vous aider ?
            </p>

            {answer && (
              <div>
                <p className="wattson-message">{answer}</p>
                {showClueLink && (
                  <button
                    type="button"
                    className="wattson-clue-link"
                    onClick={onDiscoverClue}
                  >
                    Signaler une incohérence
                  </button>
                )}
              </div>
            )}
          </div>

          <form className="wattson-form" onSubmit={handleSubmit}>
            <input
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Écrire un message..."
              aria-label="Votre message"
            />
            <button type="submit" aria-label="Envoyer le message">
              <Send size={17} />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        className="wattson-launcher"
        aria-label={isOpen ? 'Fermer WATTSON' : 'Ouvrir WATTSON'}
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? <X size={22} /> : <MessageCircle size={22} />}
        <span>WATTSON</span>
      </button>
    </div>
  );
}

export default WattsonChat;
