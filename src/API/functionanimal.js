import { useEffect, useRef, useState } from "react";
import axios from "axios";

export function useAnimalFunctions() {
    const modalref = useRef(null);
    const [animaux, setAnimaux] = useState([]);
    const [totalAnimaux, setTotalAnimaux] = useState(0);

    const api = axios.create({
        baseURL: 'http://localhost:8000',
        withCredentials: true,
        withXSRFToken: true,
        headers: {
            Accept: 'application/json',
            "Content-Type": 'application/json'
        }
    });

    const handleCloseModal = () => {
        if (modalref.current) modalref.current.style.display = "none";
    };

    const handleOpenModal = () => {
        if (modalref.current) modalref.current.style.display = "block";
    };

    // 🔁 Récupérer tous les animaux
    const affiche = async () => {
        try {
            const res = await api.get("/api/animal");
            setAnimaux(res.data);
        } catch (e) {
            console.error("Erreur lors du chargement des animaux:", e);
        }
    };

    // 🧮 Récupérer le total
    // const total = async () => {
    //     try {
    //         const res = await api.get("/api/animaux/total"); // adapte selon ton API
    //         setTotalAnimaux(res.data.total);
    //     } catch (e) {
    //         console.error("Erreur lors du chargement du total des animaux:", e);
    //     }
    // };

    // 🗑️ Supprimer un animal
    const afficheSup = async (id) => {
        try {
            await api.delete(`/api/animal/${id}`);
            await affiche(); // refresh
            // await total();   // refresh
        } catch (e) {
            console.error("Erreur lors de la suppression :", e);
        }
    };

    

    useEffect(() => {
        affiche();
        // total();
    }, []);

    return {
        modalref,
        handleCloseModal,
        handleOpenModal,
        affiche,
        afficheSup,
        data: animaux,
        // totalAnimaux,
    };
}
