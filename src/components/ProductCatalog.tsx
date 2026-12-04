
import { useState } from 'react';
import {
  ArrowRight,
} from 'lucide-react';

import { products } from '../data/products';



const categories = [
  'Tous les produits',
  'Stockage énergétique',
  'Gestion énergétique',
  'Confort domestique',
  'Alimentation électrique',
];

function ProductCatalog() {
  const [selectedCategory, setSelectedCategory] =
    useState('Tous les produits');

  const filteredProducts =
    selectedCategory === 'Tous les produits'
      ? products
      : products.filter(
          (product) => product.category === selectedCategory
        );

  return (
    <section className="catalog-section" id="products">
      <div className="catalog-heading">
        <span className="section-tag">NOTRE CATALOGUE</span>
        <h2>Tous nos produits</h2>
        <p>
          Explorez notre gamme d'équipements et trouvez
          la solution qui vous correspond.
        </p>
      </div>

      <div className="category-filters">
        {categories.map((category) => (
          <button
            key={category}
            className={
              selectedCategory === category ? 'active' : ''
            }
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="catalog-grid">
        {filteredProducts.map((product) => {

          return (
            <article className="catalog-card" key={product.id}>
              <div className="catalog-image">
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-image"
                />

                <span className="stock-label">
                  {product.stock > 0 ? 'En stock' : 'Indisponible'}
                </span>
              </div>

              <div className="catalog-info">
                <span className="catalog-category">
                  {product.category.toUpperCase()}
                </span>

                <h3>{product.name}</h3>

                <p>{product.description}</p>

                <div className="catalog-bottom">
                  <strong>{product.price} €</strong>

                  <button
                    className="product-view-button"
                    onClick={() => {
                      sessionStorage.setItem(
                        'catalogScrollPosition',
                        String(window.scrollY)
                      );

                      window.location.hash = `product-${product.id}`;
                    }}
                  >
                    Voir le produit <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default ProductCatalog;
