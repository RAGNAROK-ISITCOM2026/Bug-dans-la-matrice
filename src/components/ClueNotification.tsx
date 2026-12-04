
import { useEffect } from 'react';
import { Lightbulb, X, BookOpen } from 'lucide-react';

interface ClueNotificationProps {
  title: string;
  description: string;
  progress: number;
  onClose: () => void;
}

function ClueNotification({
  title,
  description,
  progress,
  onClose,
}: ClueNotificationProps) {
  useEffect(() => {
    const timer = window.setTimeout(onClose, 4500);

    return () => window.clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="clue-notification" role="status" aria-live="polite">
      <div className="clue-notification-icon">
        <Lightbulb size={23} />
      </div>

      <div className="clue-notification-content">
        <div className="clue-notification-top">
          <strong>Indice découvert !</strong>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la notification"
          >
            <X size={16} />
          </button>
        </div>

        <h4>{title}</h4>

        <p>{description}</p>

        <div className="clue-notification-progress">
          <BookOpen size={13} />
          <span>CARNET D'ENQUÊTE</span>
          <strong>{progress}/9</strong>
        </div>
      </div>
    </div>
  );
}

export default ClueNotification;
