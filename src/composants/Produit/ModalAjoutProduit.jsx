import React, { useRef, useEffect, useState } from "react";
import axios from "axios";
import "../../ajout.modul.css";
import { Erreur, Success } from "../GestionErrer/Erreur";

function ModalAjoutProduit({ isref, onclose, data, affiche, total }) {
  const nom = useRef(null);
  const type = useRef(null);
  const quantite = useRef(null);
  const animal_id = useRef(null);
  const date = useRef(null);
  const prix = useRef(null); // 👈 Ajout du champ prix

  const [animaux, setAnimaux] = useState([]);
  const [succes, setSucces] = useState('');
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    const fetchAnimaux = async () => {
      try {
        const response = await axios.get("http://localhost:8000/api/animal");
        setAnimaux(response.data);
      } catch (error) {
        console.error("Erreur lors du chargement des animaux :", error);
      }
    };
    fetchAnimaux();
  }, []);

  useEffect(() => {
    if (data) {
      nom.current.value = data.nom;
      type.current.value = data.type;
      quantite.current.value = data.quantite;
      animal_id.current.value = data.animal_id;
      date.current.value = data.date;
      prix.current.value = data.prix; // 👈 Remplissage en cas de modification
    }
  }, [data]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = {
      nom: nom.current.value,
      type: type.current.value,
      quantite: quantite.current.value,
      animal_id: animal_id.current.value,
      date: date.current.value,
      prix: prix.current.value, // 👈 Ajout dans le formData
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
        await api.put(`/api/produit/update/${data.id}`, formData);
        setSucces("Produit modifié !");
      } else {
        await api.post("/api/produit/create", formData);
        setSucces("Produit ajouté !");
      }

      affiche && affiche();
      total && total();
      onclose();
    } catch (error) {
      console.error("Erreur lors de l'envoi :", error.response?.data || error.message);
      setErreur("Erreur lors de l'envoi !");
    }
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
            <h2 className="modal-title">{data ? "Modifier un Produit" : "Ajouter un Produit"}</h2>
            <form className="modal-form" onSubmit={handleSubmit}>
              <label className="form-label" htmlFor="nom">Nom</label>
              <input ref={nom} type="text" name="nom" id="nom" className="form-input mb-2" required />

              <label className="form-label" htmlFor="type">Type</label>
              <input ref={type} type="text" name="type" id="type" className="form-input mb-2" required />

              <label className="form-label" htmlFor="quantite">Quantité</label>
              <input ref={quantite} type="number" name="quantite" id="quantite" className="form-input mb-2" required />

              <label className="form-label" htmlFor="prix">Prix (Ar)</label>
              <input ref={prix} type="number" step="0.01" name="prix" id="prix" className="form-input mb-2" required /> {/* 👈 Ajout du champ */}

              <label className="form-label" htmlFor="animal_id">Animal</label>
              <select ref={animal_id} name="animal_id" id="animal_id" className="form-input mb-2" required>
                <option value="">-- Choisir un animal --</option>
                {animaux.map((animal) => (
                  <option key={animal.id} value={animal.id}>
                    {animal.nom} ({animal.espece})
                  </option>
                ))}
              </select>

              <label className="form-label" htmlFor="date">Date</label>
              <input ref={date} type="date" name="date" id="date" className="form-input mb-2" required />

              <div className="modal-actions">
                <button type="submit" className="btn-submit">
                  {data ? "Modifier" : "Ajouter"}
                </button>
                <button type="button" onClick={onclose} style={{
                padding: '10px 15px',
                backgroundColor: '#ccc',
                color: '#000',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer'
              }}>Fermer</button>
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

export default ModalAjoutProduit;
