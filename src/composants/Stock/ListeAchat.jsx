import React, { useState, useRef,useEffect } from 'react';
import { useOutletContext } from "react-router-dom";
import "../../ajout.modul.css";
import axios from "axios";
import { Success } from '../GestionErrer/Erreur';
import { Erreur } from '../GestionErrer/Erreur';

function ListeAchat() {
  const {
    headers,
    data,
    affiche,
    panier,
    setPanier,
    afficheSup,
  } = useOutletContext();

  const [showModal, setShowModal] = useState(false);
  const modalref = useRef(null);

  const total = panier.reduce(
    (acc, p) => acc + p.prix * p.quantite,
    0
  );

  const handleOpenModal = () => {
    console.log("click")
    if (modalref.current) modalref.current.style.display = "block";
 };

 const handleCloseModal = () => {
    if (modalref.current) modalref.current.style.display = "none";
};

  const handleAnnuler = () => {
    setPanier([]);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Liste des achats</h2>
      {panier.length === 0 ? (
        <p>Votre panier est vide.</p>
      ) : (
        <>
          {panier.map((paniers) => (
            <div
              key={paniers.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: '#f5f6f8',
                padding: '15px',
                marginBottom: '15px',
                borderRadius: '5px',
              }}
            >
              <div>
                <strong>{paniers.type_produit}</strong>
                <div style={{ fontSize: '14px', color: 'gray' }}>
                  {paniers.prix} Ar uniter
                </div>
                <div style={{ fontSize: '14px', color: 'gray' }}>
                  Quantité : {paniers.quantite}
                </div>
              </div>
              <div style={{ fontWeight: 'bold', fontSize: '16px' }}>
                {(paniers.total).toFixed(2)} Ar
              </div>
            </div>
          ))}

          <div style={{ textAlign: 'right', marginTop: '20px' }}>
            <h3>Total : {total.toFixed(2)} Ar</h3>
            <button
              onClick={handleOpenModal}
              style={{ padding: '10px 15px', marginRight: '10px', background: 'rgb(0,85,187)', color: 'white', border: 'none', borderRadius: '5px' }}
            >
              Confirmer tous les achats
            </button>

            <button
              onClick={handleAnnuler}
              style={{
                padding: '10px 15px',
                backgroundColor: '#ccc',
                color: '#000',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer'
              }}
            >
              Annuler tout
            </button>
          </div>
        </>
      )}

        
        <ModalAjoutVente
            isref={modalref}
            onclose={handleCloseModal}
            paniers={panier}
        />
       

    </div>
  );
}

export default ListeAchat;

function ModalAjoutVente({ isref, onclose, paniers }) {
  const id_client = useRef(null);
  const date_achat = useRef(null);

  const [clients, setClients] = useState([]);
  const [succes, setSucces] = useState('');
  const [erreur, setErreur] = useState('');

  const api = axios.create({
    baseURL: 'http://localhost:8000',
    withCredentials: true,
    withXSRFToken: true,
    headers: {
      Accept: 'application/json',
      "Content-Type": 'application/json',
    },
  });

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const response = await axios.get("http://localhost:8000/api/client");
        setClients(response.data);
      } catch (error) {
        console.error("Erreur lors du chargement des animaux :", error);
      }
    };
    fetchClients();
  }, []);

  

  const handleSubmit = async (e) => {
    e.preventDefault();

    const idclient = id_client.current.value;
    const date = date_achat.current.value;
    console.log(id_client);

    for (const p of paniers) {
        const data = {
          client_id: idclient,
          date_vente: date,
          stock_id:p.id,
          // produit: p.type_produit,
          prix_unitaire: p.prix,
          quantite: p.quantite,
          // total: p.total
        };
     await api.get('/sanctum/csrf-cookie');
     try {
      await api.post("/api/vente/create", data);
      console.log("Vente ajoutée !");
      setSucces("enregistrer");
     } catch (error) {
      console.log(error);
      setErreur("Erreur lors de l'envoi !");
     }
    }

    onclose();
    
  };

  const handleOutsideClick = (e) => {
    if (!e.target.closest(".modal2")) {
      onclose();
    }
  };

  return (
    <>
    <div className="display" ref={isref}>
      <div className="modal1" onClick={handleOutsideClick}>
        <div className="modal2">
          <h2 className="modal-title">Confirmer la vente</h2>
          <form className="modal-form" onSubmit={handleSubmit}>
          <label className="form-label" htmlFor="animal_id">Client</label>
              <select ref={id_client} name="client_id" id="client_id" className="form-input mb-2" required>
                <option value="">-- Choisir un client --</option>
                {clients.map((clients) =>
                  <option key={clients.id} value={clients.id}>
                    {clients.nom} 
                  </option>
                )}
              </select>

            <label className="form-label" htmlFor="date_achat">Date d'achat</label>
            <input
              ref={date_achat}
              type="date"
              id="date_achat"
              className="form-input mb-2"
              required
            />

            <div className="modal-actions">
              <button type="submit" className="btn-submit">
                Confirmer
              </button>
              <button type="button" onClick={onclose} style={{
                padding: '10px 15px',
                backgroundColor: '#ccc',
                color: '#000',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer'
              }}>
                Annuler
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
    
    {succes && <Success message={succes} />}
    {erreur && <Erreur message={erreur} />}
    </>
  );
}
