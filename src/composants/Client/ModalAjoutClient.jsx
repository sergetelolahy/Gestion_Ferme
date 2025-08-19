import React, { useRef, useEffect, useState } from "react";
import axios from "axios";
import "../../ajout.modul.css";
import { Erreur, Success } from "../GestionErrer/Erreur";

function ModalAjoutClient({ isref, onclose, data, affiche }) {
  const nom = useRef(null);
  const telephone = useRef(null);

  const [succes, setSucces] = useState('');
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    if (data) {
      nom.current.value = data.nom;
      telephone.current.value = data.telephone;
    }
  }, [data]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = {
      nom: nom.current.value,
      telephone: telephone.current.value,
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
        await api.put(`/api/client/update/${data.id}`, formData);
        setSucces("Client modifié !");
      } else {
        await api.post("/api/client/create", formData);
        setSucces("Client ajouté !");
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
            <h2 className="modal-title">{data ? "Modifier un Client" : "Ajouter un Client"}</h2>
            <form className="modal-form" onSubmit={handleSubmit}>
              <label className="form-label" htmlFor="nom">Nom</label>
              <input ref={nom} type="text" id="nom" className="form-input mb-2" required />

              <label className="form-label" htmlFor="telephone">Téléphone</label>
              <input ref={telephone} type="text" id="telephone" className="form-input mb-2" required />

              <div className="modal-actions">
                <button type="submit" className="btn-submit">{data ? "Modifier" : "Ajouter"}</button>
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

export default ModalAjoutClient;
