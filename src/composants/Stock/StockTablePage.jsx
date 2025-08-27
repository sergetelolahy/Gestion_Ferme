// src/composants/Stock/StockTablePage.jsx

import React from "react";
import { useOutletContext } from "react-router-dom";
// import Table from "../Table/Table";
import ModalAchat from "./ModalAchat";
import { useState } from "react";

function StockTablePage() {
  const {
    headers,
    data,
    affiche,
    panier,
    setPanier,
    afficheSup,
  } = useOutletContext();

  const [showAchatModal, setShowAchatModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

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
 
  return (
     <>
    <div className="bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Nos produits disponibles</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.map((produit, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <div className={`p-4 ${
                produit.type_produit.includes('oeuf') ? 'bg-yellow-100' : 'bg-red-100'
              }`}>
                <h2 className="text-xl font-semibold capitalize">
                  {produit.type_produit.replace(/_/g, ' ')}
                </h2>
              </div>
              <div className="p-4">
                <p className="text-gray-600 mb-2">
                  En stock: <span className="font-medium">{produit.quantite_stock} unités</span>
                </p>
                <p className="text-2xl font-bold text-gray-800 mb-4">
                  {produit.prix.toLocaleString()} Ariary
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    
                  </div>
                  <button 
                    className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
                    onClick={() => faireAchat(produit.id)}
                  >
                    Ajouter au panier
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>

     {/* Modal d'achat */}
     {showAchatModal && selectedProduct && (
      <ModalAchat
        product={selectedProduct}
        onClose={() => setShowAchatModal(false)}
        onConfirm={handleConfirmAchat}
      />
    )}

</>
    /*<Table
      headers={headers}
      data={data}
      affiche={affiche}
      panier={panier}
      setPanier={setPanier}
      afficheSup={afficheSup}
      type="stock"
    />*/
  );
}

export default StockTablePage;
