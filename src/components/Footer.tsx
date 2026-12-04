
import { Activity } from 'lucide-react';

function Footer() {
  return (
    <footer className="footer" id="about">
      <div className="footer-content">
        <div className="footer-brand">
          <a href="#" className="logo">
            <Activity size={24} />
            <span>
              FUTURE STORE
              <small> / 4046</small>
            </span>
          </a>

          <p>
            Des solutions énergétiques innovantes pour
            accompagner votre quotidien.
          </p>
        </div>

        <div className="footer-links">
          <h4>Notre engagement</h4>
          <p className="company-statement">
            L'énergie est un droit essentiel.
            Notre réseau garantit une distribution
            équitable sur l'ensemble du territoire.
          </p>
        </div>

        <div className="footer-links">
          <h4>Service client</h4>
          <a href="#products">Nos produits</a>
          <a href="#about">Nous contacter</a>
          <a href="#about">Conditions générales</a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2046 FUTURE STORE. Tous droits réservés.</span>
        <span>THE LAST WATT</span>
      </div>
    </footer>
  );
}

export default Footer;
