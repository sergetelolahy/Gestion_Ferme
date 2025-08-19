// src/composants/Stock/Stock.jsx

import Headers from "../Outlets/Headers";
import React, { useState, useRef } from "react";
import { useStockFunctions } from "../../API/functionstock";
import Recherche from "../Recherche/Recherche";
import CartNav from "./CartNav";
import { Outlet } from "react-router-dom";
import { faBox } from "@fortawesome/free-solid-svg-icons";

function Stock() {
  const { affiche, afficheSup, data: stocks, handleCloseModal,
    handleOpenModal, } = useStockFunctions();
  const [panier, setPanier] = useState([]);
  const [filterdata, setFilterdata] = useState([]);
  const [showmodalSup, setshowmodalSup] = useState(false);
  let idsup = useRef(0);

  const onSearch = (search, type, Recherche) => {
    if (!search) {
      setFilterdata([]);
    } else {
      const resultats = type.filter((a) =>
        a[Recherche].toLowerCase().includes(search.toLowerCase())
      );
      setFilterdata(resultats);
    }
  };

  const headers = ["type_produit", "quantite_stock", "prix"];

  const affichemodalSup = (id) => {
    idsup.current = id;
    setshowmodalSup(true);
  };

  return (
    <>
      <Headers icon={faBox} title="Liste des stocks" />

      <Recherche
        onSearch={onSearch}
        type={stocks}
        Recherche="type_produit"
        cartNav={<CartNav product={panier} />}
        placeholder={"Recherche type produit"}
      />

      {/* ✅ Outlet avec contexte partagé */}
      <Outlet
        context={{
          headers,
          data: filterdata.length > 0 ? filterdata : stocks,
          affiche,
          panier,
          setPanier,
          afficheSup: affichemodalSup,
          handleOpenModal
        }}
      />
    </>
  );
}

export default Stock;
