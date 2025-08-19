import Headers from "../Outlets/Headers";
import React from "react";
import { faUsers } from "@fortawesome/free-solid-svg-icons";
 import ModalAjoutClient from "./ModalAjoutClient";


import 'bootstrap/dist/css/bootstrap.min.css';
import { useClientFunctions } from "../../API/functionclient"; 
import Bouton from "../Outlets/Bouton";
import Recherche from "../Recherche/Recherche";
import { useRef,useState } from "react";
import Table from "../Table/Table";
import ModalSup from "../ModalSup/ModalSup";



function Client(){

    const {
        modalref,
        handleCloseModal,
        handleOpenModal,
        affiche,
        total,
        afficheSup,
        data: client, // ✅ on récupère bien les produits ici
        totalProduit,
      } = useClientFunctions();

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

      const headers = ['nom', 'telephone'];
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

    return(
        <>
        <Headers
        icon={faUsers}
        title="Liste des clients"
        description="Ajouter un nouveau clients"
        // handleOpenModal={handleOpenModal}
        boutton={<Bouton click={handleOpenModal} />}
        />
        <Recherche onSearch={onSearch} type={client} Recherche={"nom"} placeholder={"Recherche nom du client"}/>
        <Table
        headers={headers}
        data={filterdata.length > 0 ? filterdata : client} // ✅ correction ici
        affiche={affiche}
        afficheSup={affichemodalSup}
        type={"client"}
        />

      <ModalAjoutClient isref={modalref} onclose={handleCloseModal} affiche={affiche}/>
      {showmodalSup && <ModalSup NafficheSup={NafficheModalSup} idSup={idsup.current} affiche={affiche} tablesup={"client"} />}
        </>
    )
}
export default Client