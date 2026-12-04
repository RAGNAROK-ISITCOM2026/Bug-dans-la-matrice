
import { useState } from 'react';
import {
  Activity,
  ShoppingCart,
  Menu,
  X,
  ArrowUpRight,
} from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
}

function Navbar({ cartCount, onCartClick }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="navbar">
      <a href="#" className="logo" onClick={closeMenu}>
        <span className="logo-mark">
          <Activity size={21} />
        </span>

        <span className="logo-text">
          FUTURE STORE
          <small>2046 / ENERGY SYSTEMS</small>
        </span>
      </a>

      <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
        <a href="#" onClick={closeMenu}>Accueil</a>
        <a href="#products" onClick={closeMenu}>Produits</a>
        <a href="#about" onClick={closeMenu}>
          Notre entreprise
        </a>
        <a href="#journal" onClick={closeMenu}>
          Carnet d'enquête
          <ArrowUpRight size={13} />
        </a>
      </nav>

      <div className="nav-actions">
        <button className="cart-button" onClick={onCartClick}>
          <ShoppingCart size={17} />
          <span>Panier</span>

          {cartCount > 0 && (
            <span className="cart-count">{cartCount}</span>
          )}
        </button>

        <button
          className="menu-button"
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
