import Headers from "../Outlets/Headers";
import React, { useState, useRef } from "react";
import { faPaw } from "@fortawesome/free-solid-svg-icons";
import { useAnimalFunctions } from "../../API/functionanimal";
import Table from "../Table/Table";
import Recherche from "../Recherche/Recherche";
import 'bootstrap/dist/css/bootstrap.min.css';
import ModalSup from "../ModalSup/ModalSup";
import ModalAjoutAnimal from "./ModalAjoutAnimal";
import Bouton from "../Outlets/Bouton";
import { Erreur, Success } from "../GestionErrer/Erreur";

function Animal() {
  const {
    modalref,
    handleCloseModal,
    handleOpenModal,
    affiche,
    total,
    afficheSup,
    data: animal, // données originales
    totalProduit,
  } = useAnimalFunctions();

  // ✅ État pour stocker les résultats filtrés
  const [filterdata, setFilterdata] = useState([]);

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

  const headers = ["nom", "espece", "race", "date_arrivee", "quantite"];
  const [showmodalSup, setshowmodalSup] = useState(false);
  let idsup = useRef(0);

  const affichemodalSup = (id) => {
    idsup.current = id;
    setshowmodalSup(true);
  };

  const NafficheModalSup = () => {
    setshowmodalSup(false);
  };

  return (
    <>
      <Headers
        icon={faPaw}
        title="Liste des animals"
        description="Ajouter un nouveau animal"
        boutton={<Bouton click={handleOpenModal} />}
      />
      <Recherche onSearch={onSearch} type={animal} Recherche={"nom"} placeholder="Recherche nom animal" />
      <Table
        headers={headers}
        data={filterdata.length > 0 ? filterdata : animal} // ✅ affichage conditionnel
        affiche={affiche}
        total={total}
        afficheSup={affichemodalSup}
        type={"animal"}
      />
      <ModalAjoutAnimal isref={modalref} onclose={handleCloseModal} affiche={affiche} />
      {showmodalSup && (
        <ModalSup
          NafficheSup={NafficheModalSup}
          idSup={idsup.current}
          affiche={affiche}
          tablesup={"animal"}
        />
      )}
    </>
  );
}

export default Animal;
