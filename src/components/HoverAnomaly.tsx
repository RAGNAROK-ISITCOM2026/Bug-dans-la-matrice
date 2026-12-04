
import { useState } from 'react';

interface HoverAnomalyProps {
  onDiscover: () => void;
}

function HoverAnomaly({ onDiscover }: HoverAnomalyProps) {
  const [revealed, setRevealed] = useState(false);

  function revealAnomaly() {
    if (!revealed) {
      setRevealed(true);
      onDiscover();
    }
  }

  function hideAnomaly() {
    setRevealed(false);
  }

  return (
    <p
      className={`delivery-promise ${revealed ? 'delivery-anomaly' : ''}`}
      onMouseEnter={revealAnomaly}
      onMouseLeave={hideAnomaly}
      onFocus={revealAnomaly}
      onBlur={hideAnomaly}
      tabIndex={0}
    >
      {revealed
        ? 'Livraison non garantie dans tous les secteurs.'
        : 'Livraison garantie dans toute la France.'}
    </p>
  );
}

export default HoverAnomaly;
