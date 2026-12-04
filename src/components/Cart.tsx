
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { products } from '../data/products';

export interface CartItem {
  productId: number;
  quantity: number;
}

interface CartProps {
  items: CartItem[];
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
  onContinueShopping: () => void;
}

function Cart({
  items,
  onUpdateQuantity,
  onRemove,
  onContinueShopping,
}: CartProps) {
  const cartProducts = items.map((item) => {
    const product = products.find((p) => p.id === item.productId);
    return product ? { ...product, quantity: item.quantity } : null;
  }).filter((item) => item !== null);

  const total = cartProducts.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cartProducts.length === 0) {
    return (
      <section className="cart-section">
        <button className="back-button" onClick={onContinueShopping}>
          <ArrowLeft size={17} />
          Continuer mes achats
        </button>

        <div className="cart-empty">
          <ShoppingBag size={55} />
          <h2>Votre panier est vide</h2>
          <p>Découvrez notre catalogue et trouvez les produits qui vous correspondent.</p>
          <button className="primary-button" onClick={onContinueShopping}>
            Découvrir nos produits
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="cart-section">
      <button className="back-button" onClick={onContinueShopping}>
        <ArrowLeft size={17} />
        Continuer mes achats
      </button>

      <div className="cart-heading">
        <span className="section-tag">VOTRE SÉLECTION</span>
        <h1>Mon panier</h1>
        <p>{cartProducts.length} article(s) dans votre panier</p>
      </div>

      <div className="cart-layout">
        <div className="cart-items">
          {cartProducts.map((item) => (
            <article className="cart-item" key={item.id}>
              <div className="cart-item-icon">
                <ShoppingBag size={32} />
              </div>

              <div className="cart-item-info">
                <h3>{item.name}</h3>
                <p>{item.category}</p>
                <strong>{item.price} €</strong>

                <div className="quantity-controls">
                  <button
                    aria-label="Diminuer la quantité"
                    onClick={() =>
                      onUpdateQuantity(item.id, item.quantity - 1)
                    }
                    disabled={item.quantity <= 1}
                  >
                    <Minus size={14} />
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    aria-label="Augmenter la quantité"
                    onClick={() =>
                      onUpdateQuantity(item.id, item.quantity + 1)
                    }
                    disabled={item.quantity >= item.stock}
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              <div className="cart-item-actions">
                <strong>{item.price * item.quantity} €</strong>
                <button
                  className="remove-button"
                  aria-label={`Supprimer ${item.name} du panier`}
                  onClick={() => onRemove(item.id)}
                >
                  <Trash2 size={17} />
                  Supprimer
                </button>
              </div>
            </article>
          ))}
        </div>

        <aside className="cart-summary">
          <h2>Récapitulatif</h2>
          <div>
            <span>Sous-total</span>
            <strong>{total} €</strong>
          </div>
          <div>
            <span>Livraison</span>
            <strong>Calculée à l'étape suivante</strong>
          </div>
          <div className="cart-total">
            <span>Total</span>
            <strong>{total} €</strong>
          </div>
          <button className="primary-button" disabled>
            Passer la commande
          </button>
          <p>La commande sera bientôt disponible.</p>
        </aside>
      </div>
    </section>
  );
}

export default Cart;
