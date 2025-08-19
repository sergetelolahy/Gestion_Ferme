import { useEffect, useRef, useState } from "react";
import axios from "axios";

export function useVenteFunctions() {
    const modalref = useRef(null);
    const [ventes, setVentes] = useState([]);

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

    // 🔁 Récupérer toutes les ventes
    const affiche = async () => {
        try {
            const res = await api.get("/api/vente");  // 🔥 adapte l'endpoint si nécessaire
            setVentes(res.data);
        } catch (e) {
            console.error("Erreur lors du chargement des ventes :", e);
        }
    };

    // 🗑️ Supprimer une vente
    const afficheSup = async (id) => {
        try {
            await api.delete(`/api/vente/${id}`);
            await affiche(); // refresh après suppression
        } catch (e) {
            console.error("Erreur lors de la suppression de la vente :", e);
        }
    };

    useEffect(() => {
        affiche();
    }, []);

    return {
        modalref,
        handleCloseModal,
        handleOpenModal,
        affiche,
        afficheSup,
        data: ventes,
    };
}
