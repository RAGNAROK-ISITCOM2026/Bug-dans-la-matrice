
import { useState } from 'react';

import {
  ArrowLeft,
  ShoppingCart,
  AlertCircle,
} from 'lucide-react';

import { products } from '../data/products';

interface ProductDetailsProps {
  productId: number;
  onAddToCart: (productId: number) => void;
  onDiscoverAvailabilityClue: () => void;
}


function ProductDetails({
  productId,
  onAddToCart,
  onDiscoverAvailabilityClue,
}: ProductDetailsProps) {
  const [showAvailabilityError, setShowAvailabilityError] = useState(false);

  const product = products.find(
    (item) => item.id === productId
  );

  if (!product) {
    return (
      <section className="product-details">
        <h2>Produit introuvable</h2>
        <p>Ce produit n'existe pas dans notre catalogue.</p>
        <button
          className="back-button"
          onClick={() => {
            window.location.hash = 'products';
          }}
        >
          <ArrowLeft size={17} />
          Retour au catalogue
        </button>
      </section>
    );
  }


  function handleAddToCart() {
  if (!product) return;

  if (product.id === 1) {
    setShowAvailabilityError(true);
    onDiscoverAvailabilityClue();
    return;
  }

  onAddToCart(product.id);
}
  return (
    <section className="product-details">
      <button
        className="back-button"
        onClick={() => {
          window.location.hash = 'products';
        }}
      >
        <ArrowLeft size={17} />
        Retour au catalogue
      </button>

      <div className="details-layout">
        <div className="details-image">
          <img
            src={product.image}
            alt={product.name}
            className="product-details-image"
          />
        </div>

        <div className="details-info">
          <span className="catalog-category">
            {product.category.toUpperCase()}
          </span>

          <h1>{product.name}</h1>

          <p className="details-description">
            {product.description}
          </p>

          <h2>{product.price} €</h2>

          <p className="details-stock">
            {product.stock > 0
              ? `En stock — ${product.stock} exemplaires disponibles`
              : 'Actuellement indisponible'}
          </p>

          <h3>Caractéristiques du produit</h3>

          <ul>
            {product.features.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>

          <button
            className="primary-button"
            onClick={handleAddToCart}
          >
            <ShoppingCart size={17} />
            Ajouter au panier
          </button>

          {showAvailabilityError && (
            <div className="product-availability-error" role="alert">
              <AlertCircle size={20} />

              <div>
                <strong>Produit indisponible</strong>
                <p>
                  Ce produit n'est actuellement plus disponible
                  dans votre secteur.
                </p>
                <p>
                  Veuillez contacter notre service client
                  pour plus d'informations.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;
