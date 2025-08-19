import { useEffect, useRef, useState } from "react";
import axios from "axios";

export function useClientFunctions() {
    const modalref = useRef(null);
    const [clients, setClients] = useState([]);
    const [totalClients, setTotalClients] = useState(0); // si tu veux gérer le total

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

    // 🔁 Récupérer tous les clients
    const affiche = async () => {
        try {
            const res = await api.get("/api/client");
            setClients(res.data);
        } catch (e) {
            console.error("Erreur lors du chargement des clients:", e);
        }
    };

    // 🗑️ Supprimer un client
    const afficheSup = async (id) => {
        try {
            await api.delete(`/api/client/${id}`);
            await affiche(); // rafraîchir la liste après suppression
        } catch (e) {
            console.error("Erreur lors de la suppression du client:", e);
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
        data: clients,
        // totalClients,
    };
}
