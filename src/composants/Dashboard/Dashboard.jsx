import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";
import axios from "axios";

// Création de l'instance axios
const api = axios.create({
  baseURL: 'http://localhost:8000',
  withCredentials: true,
  withXSRFToken: true,
  headers: {
    Accept: 'application/json',
    "Content-Type": 'application/json'
  }
});

function Dashboard() {
  const [stocks, setStocks] = useState([]);
  const [ventes, setVentes] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Récupération du cookie CSRF
        await api.get("/sanctum/csrf-cookie");

        // Récupérer les stocks
        const resStocks = await api.get("/api/stock");
        setStocks(resStocks.data);

        // Récupérer les ventes
        const resVentes = await api.get("/api/vente/histo");
        setVentes(resVentes.data);
      } catch (err) {
        console.error("Erreur lors du chargement des données :", err);
      }
    };

    fetchData();
  }, []);

  // Formater les valeurs en Ariary
  const formatAr = (value) => `${value} Ar`;

  // Fonction pour afficher la quantité selon le type de produit
  const formatQuantity = (item) => {
    if (item.type_produit.toLowerCase() === "oeuf") {
      return `${item.quantite_stock} unités`; // Seulement la quantité pour les œufs
    } else if (item.type_produit.includes("viande")) {
      return `${item.quantite_stock} kg`; // Quantité et kg pour la viande
    } else if (item.type_produit.toLowerCase() === "lait") {
      return `${item.quantite_stock} L`; // Quantité et litres pour le lait
    } else {
      return `${item.quantite_stock}`; // Par défaut, juste la quantité
    }
  };

  return (
    <div class="p-5 bg-light min-vh-100">
    <div class="container-fluid mb-5">
      <h1 class="text-center fw-bold text-dark">Liste des stocks</h1>
    </div>
  
    <div class="container">
      <div class="row g-4 justify-content-center">
        {stocks.map((item, index) => (
          <div class="col-12 col-md-6 col-lg-4" key={index}>
            <div class="card shadow-sm border-0 rounded-4 p-3 h-100 transition-all">
              <div class="card-body">
                <h2 class="card-title h5 fw-bold text-dark">{item.type_produit}</h2>
                <p class="card-text fs-6 text-primary fw-semibold mb-1">
                  Quantité: {formatQuantity(item)}
                </p>
                <p class="text-muted small mt-2">Catégorie: {item.type_produit}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  
    <div class="container mt-5">
      <div class="card shadow-sm border-0 rounded-4 p-4">
        <h1 class="h3 text-center fw-bold text-dark mb-4">Historique des ventes</h1>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={ventes}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e9ecef" />
            <XAxis dataKey="mois" stroke="#6c757d" />
            <YAxis tickFormatter={formatAr} stroke="#6c757d" />
            <Tooltip formatter={(value) => formatAr(value)} />
            <Bar dataKey="total" fill="#0d6efd" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  </div>
  );
}

export default Dashboard;
