import React from "react";
import Headers from "../composants/Header/Headers";


function Accueil() {
  return (
    <div className="homepage-container">
      {/* Navigation */}
      <nav className="bg-gradient-to-r from-indigo-600 to-purple-600 shadow-md py-3">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <a className="text-white text-xl font-bold text-decoration-none">GESTION DE FERME</a>
          <a href="/login" className="bg-white/20 text-white px-4 py-2 rounded-md font-medium hover:bg-white/30 transition-all border border-white/30 flex items-center text-decoration-none">
            <i className="fa fa-sign-in-alt mr-2 " aria-hidden="true"></i> Connexion
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <h1>Gérez votre ferme efficacement</h1>
            <p>Une solution complète pour la gestion des animaux, des cultures et des ressources de votre exploitation agricole.</p>
            <a href="/login" className="btn-primary btn-large">
              Commencer maintenant <i className="fa fa-arrow-right ml-2" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2>Fonctionnalités principales</h2>
          
          <div className="features-grid">
            {/* Feature 1 */}
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fa fa-cow" aria-hidden="true"></i>
              </div>
              <h3>Gestion des animaux</h3>
              <p>Suivez l'état de santé, la reproduction et la production de tous vos animaux en un seul endroit.</p>
            </div>
            
            {/* Feature 2 */}
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fa fa-seedling" aria-hidden="true"></i>
              </div>
              <h3>Suivi des cultures</h3>
              <p>Planifiez, surveillez et analysez le développement de vos cultures pour optimiser les rendements.</p>
            </div>
            
            {/* Feature 3 */}
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fa fa-chart-line" aria-hidden="true"></i>
              </div>
              <h3>Rapports détaillés</h3>
              <p>Générez des rapports complets sur la productivité, les coûts et les revenus de votre exploitation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container text-center">
          <h2>Prêt à optimiser votre exploitation agricole?</h2>
          <p>Rejoignez des centaines d'agriculteurs qui utilisent déjà notre solution de gestion de ferme.</p>
          <a href="#signup" className="btn-secondary">
            <i className="fa fa-user-plus mr-2" aria-hidden="true"></i> Créer un compte
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <h3>GESTION DE FERME</h3>
              <p>Une solution complète pour les agriculteurs modernes.</p>
            </div>
            
            <div>
              <h4>Liens rapides</h4>
              <ul>
                <li><a href="#">Accueil</a></li>
                <li><a href="#">Fonctionnalités</a></li>
                <li><a href="#">Tarifs</a></li>
                <li><a href="#">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4>Légal</h4>
              <ul>
                <li><a href="#">Conditions d'utilisation</a></li>
                <li><a href="#">Politique de confidentialité</a></li>
              </ul>
            </div>
            
            <div>
              <h4>Contact</h4>
              <address>
                <p><i className="fa fa-map-marker-alt mr-2"></i> 123 Rue de l'Agriculture</p>
                <p><i className="fa fa-phone mr-2"></i> +33 1 23 45 67 89</p>
                <p><i className="fa fa-envelope mr-2"></i> contact@ferme.fr</p>
              </address>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; 2023 Gestion de Ferme. Tous droits réservés.</p>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default Accueil