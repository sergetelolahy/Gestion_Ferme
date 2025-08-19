import style from "./ModalSup.module.css"
import axios from "axios";

function ModalSup({NafficheSup, idSup,affiche , tablesup}) {

    const api = axios.create({
        baseURL: 'http://localhost:8000',
        withCredentials: true,
        withXSRFToken: true,
        headers: {
          Accept: 'application/json',
          "Content-Type": 'application/json',
        },
      });

    const Supprimer = async (id) => {
        await api.get("/sanctum/csrf-cookie");
        await api.delete(`/api/${tablesup}/delete/${idSup}`);
        console.log("Produit ajouté !");
         await affiche();
         NafficheSup();

        };

        const handleOutsideClick = (e) => {
            if (!e.target.closest(`.${style.contenerSup}`)) {
              NafficheSup();
            }
          };  

    return(
        <>
        <div className="modal1" onClick={handleOutsideClick}>
         <div className={style.contenerSup}>
            <p>Vouler vous supprimer</p>
            <div className={style.btnsup}>
                <button onClick={NafficheSup}>Annuler</button>
                <button onClick={()=>Supprimer(idSup)}>supprimer</button>
            </div>
         </div>
         </div>
        </>
    )
}

export default ModalSup