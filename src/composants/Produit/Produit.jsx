import Headers from "../Outlets/Headers";
import React from "react";
import { faBox } from "@fortawesome/free-solid-svg-icons";
import ModalAjout from "./ModalAjoutProduit.jsx";
import { useProduitFunctions } from "../../API/functionproduit";
import Table from "../Table/Table";
import Recherche from "../Recherche/Recherche";
import 'bootstrap/dist/css/bootstrap.min.css';
import ModalSup from "../ModalSup/ModalSup";
import { useState,useRef } from "react";
import ModalAjoutProduit from "./ModalAjoutProduit.jsx";
import Bouton from "../Outlets/Bouton";




function Produit() {
  const {
    modalref,
    handleCloseModal,
    handleOpenModal,
    affiche,
    total,
    afficheSup,
    data: produits, // ✅ on récupère bien les produits ici
    totalProduit,
  } = useProduitFunctions();

  const [filterdata, setFilterdata] = useState([]);

  const onSearch = (search, type, Recherche) => {
    if (!search) {
      console.log("sear")
      setFilterdata([]);

    } else {
      console.log("kk")
      const resultats = type.filter((a) =>
        a[Recherche].toLowerCase().includes(search.toLowerCase())
      );
      console.log(resultats);
      setFilterdata(resultats);
    }
  };

  // Définir les entêtes de colonnes pour le tableau
  const headers = ["nom", "type", "quantite", "animal", "date", "prix"];


  const [showmodalSup, setshowmodalSup] = useState(false);
  let idsup = useRef(0);

  const affichemodalSup = (id) => {
      console.log("sup");
      idsup.current = id;
      setshowmodalSup(true);
      console.log(idsup);

  };

  const NafficheModalSup = () => {
      console.log("naffiche");
      setshowmodalSup(false);
  };

  return (
    <>
      <Headers
        icon={faBox}
        title="Liste des produits"
        description="Ajouter un nouveau produit"
        // handleOpenModal={handleOpenModal}
        boutton={<Bouton click={handleOpenModal} />}
      />
      <Recherche onSearch={onSearch} type={produits} Recherche={"nom"} placeholder={"Recherche nom produit"} />

      {/* Tableau avec les données récupérées */}
      <Table
        headers={headers}
        data={filterdata.length > 0 ? filterdata : produits} // ✅ correction ici
        affiche={affiche}
        total={total}
        afficheSup={affichemodalSup}
        type={"produit"}
      />

      {/* Modal d'ajout/modification */}
      <ModalAjoutProduit isref={modalref} onclose={handleCloseModal} affiche={affiche}  />
      {showmodalSup && <ModalSup NafficheSup={NafficheModalSup} idSup={idsup.current} affiche={affiche} tablesup={"produit"}/>}
      
    </>
  );
}

export default Produit;
