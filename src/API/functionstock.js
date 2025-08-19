// useStockFunctions.js
import { useEffect, useRef, useState } from "react";
import axios from "axios";

export function useStockFunctions() {
    const modalref = useRef(null);
    const [stocks, setStocks] = useState([]);
    const [totalStocks, setTotalStocks] = useState(0);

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

    // 🔁 Récupérer tous les stocks
    const affiche = async () => {
        try {
            const res = await api.get("/api/stock");
            setStocks(res.data);
        } catch (e) {
            console.error("Erreur lors du chargement des stocks :", e);
        }
    };

    // 🗑️ Supprimer un stock
    const afficheSup = async (id) => {
        try {
            await api.delete(`/api/stock/${id}`);
            await affiche(); // refresh
        } catch (e) {
            console.error("Erreur lors de la suppression du stock :", e);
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
        data: stocks,
        totalStocks,
    };
}
