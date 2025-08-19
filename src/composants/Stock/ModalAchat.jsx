import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
  // Assurez-vous d'importer Bootstrap

function ModalAchat({ product, onClose, onConfirm }) {
  const [quantity, setQuantity] = useState(1); // Initialisation de la quantité à 1

  const handleConfirm = () => {
    onConfirm({
        id: product.id, // ← tu ajoutes l'ID ici
        type_produit: product.type_produit,
        prix: product.prix,
        quantite: quantity,
        total: quantity * product.prix,
      }); // Passe la quantité au parent via la fonction onConfirm
    onClose(); // Ferme la modal après la confirmation
  };

  const handleClose = () => {
    onClose(); // Appel de la fonction de fermeture
  };

  return (
   <div
  className="modal fade show"
  style={{ display: "block", zIndex: 1050, backgroundColor: "rgba(0,0,0,0.5)" }}
  aria-labelledby="modalAchatLabel"
  aria-hidden="true"
  onClick={handleClose}
>
  <div
    className="modal-dialog modal-sm"
    onClick={(e) => e.stopPropagation()} // Empêche la fermeture si on clique à l'intérieur
  >
    <div className="modal-content shadow-lg" style={{ borderRadius: "10px" }}>
      <div className="modal-header" style={{ backgroundColor: "#0D6EFD", color: "white", borderBottom: "none", borderTopLeftRadius: "10px", borderTopRightRadius: "10px" }}>
        <h5 className="modal-title text-center w-100" id="modalAchatLabel" style={{color:"white"}}>
          Confirmer l'achat
        </h5>
      </div>
      <div className="modal-body">
        <div className="mb-3">
          <p><strong>Produit :</strong> {product.type_produit}</p>
          <p><strong>Prix unitaire :</strong> {product.prix} Ar</p>
        </div>
        <div className="mb-3">
          <label htmlFor="quantityInput" className="form-label">
            Quantité
          </label>
          <input
            type="number"
            id="quantityInput"
            className="form-control"
            value={quantity}
            onChange={(e) =>
              setQuantity(
                Math.max(1, Math.min(product.quantite_stock, Number(e.target.value)))
              )
            }
            min="1"
            max={product.quantite_stock}
          />
        </div>
        <p className="text-right fw-bold">
          <strong>Total :</strong> { (product.prix * quantity).toFixed(2) } Ar
        </p>
      </div>
      <div className="modal-footer">
        <button 
          type="button" 
          className="btn btn-outline-secondary" 
          onClick={handleClose}
          style={{ borderRadius: "5px" }}
        >
          Annuler
        </button>
        <button 
          type="button" 
          className="btn" 
          onClick={handleConfirm}
          style={{ 
            backgroundColor: "#0D6EFD", 
            color: "white", 
            borderRadius: "5px",
            transition: "background-color 0.2s"
          }}
          onMouseEnter={e => e.currentTarget.style.backgroundColor = "#0b5ed7"}
          onMouseLeave={e => e.currentTarget.style.backgroundColor = "#0D6EFD"}
        >
          <i className="bi bi-check-circle me-1"></i> Ajouter
        </button>
      </div>
    </div>
  </div>
</div>

  );
}

export default ModalAchat;
