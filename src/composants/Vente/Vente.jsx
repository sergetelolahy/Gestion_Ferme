import { faMoneyBillWave } from "@fortawesome/free-solid-svg-icons";
import Headers from "../Outlets/Headers";
import Bouton from "../Outlets/Bouton";
import { useVenteFunctions } from "../../API/functionvente";
import Recherche from "../Recherche/Recherche";
import Table from "../Table/Table";
import { useState,useRef } from "react";
import ModalAjoutVente from "./ModalAjoutVente";
import ModalSup from "../ModalSup/ModalSup";
import Stock from "../Stock/Stock";
function Vente(){
    const  {
        modalref,
        handleCloseModal,
        handleOpenModal,
        affiche,
        afficheSup,
        data: ventes,
    } = useVenteFunctions();
    const [filterdata, setFilterdata] = useState([]);


    const headers = [ "client", "stock", "quantite", "prix_unitaire", "prix_total", "date_vente"];

    const onSearch = (search, list, key) => {
        if (!search) {
          // pas de recherche -> vide ou full list selon ton besoin
          setFilterdata([]);
          return;
        }
        const term = search.toLowerCase();
        const resultats = list.filter(item =>
          key === "client"
            ? // champ imbriqué
              item.client.nom.toLowerCase().includes(term)
            : // champ simple
              item[key]?.toString().toLowerCase().includes(term)
        );
        console.log(resultats);
        setFilterdata(resultats);
      };
    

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
          icon={faMoneyBillWave}
          title="Liste des ventes"
        />
        <Recherche
        onSearch={onSearch}
        type={ventes}
        Recherche={"client"}
        placeholder={"Recherche nom client"}
      />
        <Table
        headers={headers}
        data={filterdata.length > 0 ? filterdata : ventes} // ✅ correction ici
        affiche={affiche}
        afficheSup={affichemodalSup}
        type={"vente"}
      />
       {/* Modal d'ajout/modification */}
       <ModalAjoutVente isref={modalref} onclose={handleCloseModal} affiche={affiche}  />
      {showmodalSup && <ModalSup NafficheSup={NafficheModalSup} idSup={idsup.current} affiche={affiche} tablesup={"vente"}/>}
        </>
        
    )
}

export default Vente