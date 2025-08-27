import React, { useState, useRef, useEffect } from "react";
import ModalAjoutProduit from "../Produit/ModalAjoutProduit";
import ModalAjoutAnimal from "../Animal/ModalAjoutAnimal";
import ModalAjoutClient from "../Client/ModalAjoutClient";
import ModalAjoutVente from "../Vente/ModalAjoutVente";
import ModalAchat from "../Stock/ModalAchat"; // Importation de la modal d'achat
import 'bootstrap-icons/font/bootstrap-icons.css';


function Table({ headers, data, affiche, total, afficheSup, type, panier, setPanier }) { // ✅ on reçoit panier + setPanier
  const [materielToEdit, setMaterielToEdit] = useState(null);
  const [forceOpen, setForceOpen] = useState(false);
  const [showAchatModal, setShowAchatModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const modalref = useRef(null);

  const handleCloseModal = () => {
    if (modalref.current) {
      modalref.current.style.display = "none";
    }
    setForceOpen(false);
  };

  const handleOpenModal = () => {
    if (modalref.current) {
      modalref.current.style.display = "block";
    }
  };

  const upd = (id) => {
    const materiel = data.find((item) => item.id === id);
    setMaterielToEdit(materiel);
    setForceOpen(true);
  };

  const faireAchat = (id) => {
    const item = data.find((i) => i.id === id);
    setSelectedProduct(item);
    setShowAchatModal(true);
    console.log(item);
  };

  const handleConfirmAchat = (produitAchat) => {
    setPanier((prevPanier) => {
      const existingIndex = prevPanier.findIndex(item => item.id === produitAchat.id);
      
      if (existingIndex !== -1) {
        const updatedPanier = [...prevPanier];
        updatedPanier[existingIndex] = {
          ...updatedPanier[existingIndex],
          quantite: produitAchat.quantite,
          total: produitAchat.total
        };
        return updatedPanier;
      } else {
        return [...prevPanier, produitAchat];
      }
    });
    setShowAchatModal(false);
  };

  useEffect(() => {
    console.log(panier); // ✅ Affiche le panier à chaque mise à jour
  }, [panier]);

  useEffect(() => {
    if (materielToEdit !== null && forceOpen) {
      handleOpenModal();
    }
  }, [materielToEdit, forceOpen]);

  return (
    <>
      
      <div class="table-responsive">
  <table class="table table-hover">
    <thead class="bg-light">
      <tr>
        {headers.map((header, index) => (
          <th scope="col" key={index}>{header}</th>
        ))}
        {(type === "produit" || type === "animal" || type === "client" || type === "vente" || type === "stock") && (
          <th scope="col" class="text-center">Actions</th>
        )}
      </tr>
    </thead>
    <tbody>
      {data.map((item, index) => (
        <tr key={index}>
          {headers.map((header, idx) => (
            <td key={idx}>
              {header === "animal"      
                ? item.animal?.nom || "—"
                : header === "client"      
                ? item.client?.nom || "—"
                : header === "stock"    
                ? item.stock?.type_produit || "—"
                : item[header]
              }
            </td>
          ))}
          {type === "stock" ? (
          <td className="text-center">
            <button
              className="btn btn-success btn-sm"
              onClick={() => faireAchat(item.id)}
            >
              <i className="bi bi-cart"></i> Achat
            </button>
          </td>
          ) : type === "vente" ? (
          <td className="text-center">
           <button
              className="btn btn-secondary btn-sm"
              onClick={() => afficheSup(item.id)} // Tu peux renommer la fonction en handleAnnuler si tu veux
            >
              <i className="bi bi-x-circle"></i> Annuler
            </button>
          </td> 
          ) : (
            <td class="text-center">
              <div class="d-inline-flex gap-2">
                <button
                  class="btn btn-warning btn-sm"
                  onClick={() => upd(item.id)}
                >
                  <i class="bi bi-pencil"></i> Modifier
                </button>
                <button
                  class="btn btn-danger btn-sm"
                  onClick={() => afficheSup(item.id)}
                >
                  <i class="fa fa-times-circle"></i> Supprimer
                </button>
              </div>
            </td>
          )}
        </tr>
      ))}
    </tbody>
  </table>

      </div>

      {/* Modal d'achat */}
      {showAchatModal && selectedProduct && (
        <ModalAchat
          product={selectedProduct}
          onClose={() => setShowAchatModal(false)}
          onConfirm={handleConfirmAchat}
        />
      )}

      {materielToEdit !== null && type === "produit" && (
        <ModalAjoutProduit
          isref={modalref}
          onclose={handleCloseModal}
          data={materielToEdit}
          affiche={affiche}
          total={total}
        />
      )}

      {materielToEdit !== null && type === "animal" && (
        <ModalAjoutAnimal
          isref={modalref}
          onclose={handleCloseModal}
          data={materielToEdit}
          affiche={affiche}
          total={total}
        />
      )}

      {materielToEdit !== null && type === "client" && (
        <ModalAjoutClient
          isref={modalref}
          onclose={handleCloseModal}
          data={materielToEdit}
          affiche={affiche}
          total={total}
        />
      )}

      {materielToEdit !== null && type === "vente" && (
        <ModalAjoutVente
          isref={modalref}
          onclose={handleCloseModal}
          data={materielToEdit}
          affiche={affiche}
          total={total}
        />
      )}
    </>
  );
}

export default Table;
