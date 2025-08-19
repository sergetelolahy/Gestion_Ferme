import React, { useRef, useEffect, useState } from "react";
import axios from "axios";
import "../../ajout.modul.css";
import { Erreur, Success } from "../GestionErrer/Erreur";

function ModalAjoutAnimal({ isref, onclose, data, affiche }) {
  const nom = useRef(null);
  const espece = useRef(null);
  const race = useRef(null);
  const date_arrivee = useRef(null);
  const quantite = useRef(null);

  const [succes, setSucces] = useState('');
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    if (data) {
      nom.current.value = data.nom;
      espece.current.value = data.espece;
      race.current.value = data.race;
      date_arrivee.current.value = data.date_arrivee;
      quantite.current.value = data.quantite;
    }
  }, [data]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = {
      nom: nom.current.value,
      espece: espece.current.value,
      race: race.current.value,
      date_arrivee: date_arrivee.current.value,
      quantite: quantite.current.value,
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
        await api.put(`/api/animal/update/${data.id}`, formData);
        setSucces("Animal modifié !");
      } else {
        await api.post("/api/animal/create", formData);
        setSucces("Animal ajouté !");
      }

      affiche && affiche();
      onclose();

    } catch (error) {
      console.error("Erreur lors de l'envoi :", error.response?.data || error.message);
      setErreur('Erreur lors de l\'envoi !');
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
            <h2 className="modal-title">{data ? "Modifier un Animal" : "Ajouter un Animal"}</h2>
            <form className="modal-form" onSubmit={handleSubmit}>
              <label className="form-label" htmlFor="nom">Nom</label>
              <input ref={nom} type="text" id="nom" className="form-input mb-2" required />

              <label className="form-label" htmlFor="espece">Espèce</label>
              <input ref={espece} type="text" id="espece" className="form-input mb-2" required />

              <label className="form-label" htmlFor="race">Race</label>
              <input ref={race} type="text" id="race" className="form-input mb-2" required />

              <label className="form-label" htmlFor="date_arrivee">Date d'arrivée</label>
              <input ref={date_arrivee} type="date" id="date_arrivee" className="form-input mb-2" required />

              <label className="form-label" htmlFor="quantite">Quantité</label>
              <input ref={quantite} type="number" id="quantite" className="form-input mb-2" required min="1" />

              <div className="modal-actions">
                <button type="submit" className="btn-submit">{data ? "Modifier" : "Ajouter"}</button>
                <button type="button" onClick={onclose}style={{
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

export default ModalAjoutAnimal;
