import React, { useState } from "react";
import { Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

function Menu() {
  // Créer un état pour suivre l'élément actif
  const [activeItem, setActiveItem] = useState("Dashboard");

  // Fonction pour gérer le clic et mettre à jour l'élément actif
  const handleClick = (item) => {
    setActiveItem(item);
  };

  return (
    <div className="list-group" id="list-tab" role="tablist">
      <Link
        to="dashboard"
        className={`list-group-item list-group-item-action ${activeItem === "Dashboard" ? "active" : ""}`}
        onClick={() => handleClick("Dashboard")}
      >
        Dashboard
      </Link>
      <Link
        to="/home/produit"
        className={`list-group-item list-group-item-action ${activeItem === "Produit" ? "active" : ""}`}
        onClick={() => handleClick("Produit")}
      >
        Produit
      </Link>
      <Link
        to="/home/animal"
        className={`list-group-item list-group-item-action ${activeItem === "Animal" ? "active" : ""}`}
        onClick={() => handleClick("Animal")}
      >
        Animal
      </Link>
      <Link
        to="/home/stock"
        className={`list-group-item list-group-item-action ${activeItem === "Stock" ? "active" : ""}`}
        onClick={() => handleClick("Stock")}
      >
        Stock
      </Link>
      <Link
        to="/home/client"
        className={`list-group-item list-group-item-action ${activeItem === "Client" ? "active" : ""}`}
        onClick={() => handleClick("Client")}
      >
        Client
      </Link>
      <Link
        to="/home/vente"
        className={`list-group-item list-group-item-action ${activeItem === "Vente" ? "active" : ""}`}
        onClick={() => handleClick("Vente")}
      >
        Vente
      </Link>
    </div>
  );
}

export default Menu;
