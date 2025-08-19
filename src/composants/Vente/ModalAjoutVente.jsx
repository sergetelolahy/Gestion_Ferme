import React, { useRef, useEffect, useState } from "react";
import axios from "axios";
import "../../ajout.modul.css";

function ModalAjoutVente({ isref, onclose, data, affiche, total }) {
  const client_id = useRef(null);
  const stock_id = useRef(null);
  const quantite = useRef(null);
  const prix_unitaire = useRef(null);
  const date_vente = useRef(null);

  const [clients, setClients] = useState([]);
  const [stocks, setStocks] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const api = axios.create({ baseURL: 'http://localhost:8000', withCredentials: true });

        const [clientRes, stockRes] = await Promise.all([
          api.get("/api/client"),
          api.get("/api/stock"),
        ]);

        setClients(clientRes.data);
        setStocks(stockRes.data);
      } catch (err) {
        console.error("Erreur lors du chargement des données :", err);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (data && clients.length > 0 && stocks.length > 0) {
      client_id.current.value = data.client.id;
      stock_id.current.value = data.stock.id;
      quantite.current.value = data.quantite;
      prix_unitaire.current.value = data.prix_unitaire;
      date_vente.current.value = data.date_vente;
    }
  }, [data, clients, stocks]); // Ajoute clients et stocks dans les dépendances
  

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = {
      client_id: client_id.current.value,
      stock_id: stock_id.current.value,
      quantite: quantite.current.value,
      prix_unitaire: prix_unitaire.current.value,
      date_vente: date_vente.current.value,
    };

    const api = axios.create({
      baseURL: 'http://localhost:8000',
      withCredentials: true,
      withXSRFToken: true,
      headers: {
        Accept: 'application/json',
        "Content-Type": 'application/json',
      },
    });

    try {
      await api.get("/sanctum/csrf-cookie");

      if (data) {
        await api.put(`/api/vente/update/${data.id}`, formData);
        console.log("Vente modifiée !");
      } else {
        await api.post("/api/vente/create", formData);
        console.log("Vente ajoutée !");
      }

      affiche && affiche();
      total && total();
      onclose();

    } catch (error) {
      console.error("Erreur lors de l'envoi :", error.response?.data || error.message);
    }
  };

  const handleOutsideClick = (e) => {
    if (!e.target.closest(".modal2")) {
      onclose();
    }
  };

  return (
    <div className="display" ref={isref}>
      <div className="modal1" onClick={handleOutsideClick}>
        <div className="modal2">
          <h2 className="modal-title">{data ? "Modifier une Vente" : "Ajouter une Vente"}</h2>
          <form className="modal-form" onSubmit={handleSubmit}>
            
            <label className="form-label" htmlFor="client_id">Client</label>
            <select ref={client_id} id="client_id" className="form-input mb-2" required>
              <option value="">-- Sélectionner un client --</option>
              {clients.map(client => (
                <option key={client.id} value={client.id}>{client.nom}</option>
              ))}
            </select>

            <label className="form-label" htmlFor="stock_id">Stock</label>
            <select ref={stock_id} id="stock_id" className="form-input mb-2" required>
              <option value="">-- Sélectionner un produit --</option>
              {stocks.map(stock => (
                <option key={stock.id} value={stock.id}>{stock.type_produit}</option>
              ))}
            </select>

            <label className="form-label" htmlFor="quantite">Quantité</label>
            <input ref={quantite} type="number" id="quantite" className="form-input mb-2" required />

            <label className="form-label" htmlFor="prix_unitaire">Prix Unitaire (Ar)</label>
            <input ref={prix_unitaire} type="number" id="prix_unitaire" className="form-input mb-2" required />

            <label className="form-label" htmlFor="date_vente">Date de Vente</label>
            <input ref={date_vente} type="date" id="date_vente" className="form-input mb-2" required />

            <div className="modal-actions">
              <button type="submit" className="btn-submit">{data ? "Modifier" : "Ajouter"}</button>
              <button type="button" onClick={onclose}>Fermer</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ModalAjoutVente;
