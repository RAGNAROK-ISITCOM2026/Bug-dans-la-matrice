
import { BatteryCharging, Zap, House, ArrowRight } from 'lucide-react';

function ProductPreview() {
  return (
    <section className="products-section" id="featured">
      <div className="section-heading">
        <span className="section-tag">NOTRE SÉLECTION</span>

        <h2>Des solutions pensées pour vous.</h2>

        <p>
          Découvrez quelques-unes de nos solutions énergétiques
          les plus appréciées.
        </p>
      </div>

      <div className="products-grid">

        {/* EVERCHARGE */}
        <article className="product-card">
          <div className="product-image">
            <BatteryCharging size={42} className="product-icon" />
            <span className="product-category">
              STOCKAGE ÉNERGÉTIQUE
            </span>
          </div>

          <div className="product-info">
            <h3>EVERCHARGE</h3>

            <p>
              Une solution intelligente pour stocker et gérer
              votre énergie au quotidien.
            </p>

            <div className="product-bottom">
              <a href="#product-1">
                Voir le produit <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </article>

        {/* TIMEWATT */}
        <article className="product-card">
          <div className="product-image">
            <Zap size={42} className="product-icon" />
            <span className="product-category">
              GESTION ÉNERGÉTIQUE
            </span>
          </div>

          <div className="product-info">
            <h3>TIMEWATT</h3>

            <p>
              Organisez vos périodes de consommation grâce
              à une gestion intelligente.
            </p>

            <div className="product-bottom">
              <a href="#product-2">
                Voir le produit <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </article>

        {/* WARMHOME */}
        <article className="product-card">
          <div className="product-image">
            <House size={42} className="product-icon" />
            <span className="product-category">
              CONFORT DOMESTIQUE
            </span>
          </div>

          <div className="product-info">
            <h3>WARMHOME</h3>

            <p>
              Améliorez le confort thermique de votre habitation
              grâce à une solution connectée.
            </p>

            <div className="product-bottom">
              <a href="#product-3">
                Voir le produit <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </article>

      </div>
    </section>
  );
}

export default ProductPreview;
