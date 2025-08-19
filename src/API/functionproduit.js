import { useEffect, useRef, useState } from "react";
import axios from "axios";

export function useProduitFunctions() {
    const modalref = useRef(null);
    const [produits, setProduits] = useState([]);
    const [totalProduit, setTotalProduit] = useState(0);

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

    // 🔁 Récupérer tous les produits
    const affiche = async () => {
        try {
            const res = await api.get("/api/produit");
            console.log(res.data)
            setProduits(res.data);
        } catch (e) {
            console.error("Erreur lors du chargement des produits:", e);
        }
    };

    // 🧮 Récupérer le total
    // const total = async () => {
    //     try {
    //         const res = await api.get("/api/produits/total");
    //         setTotalProduit(res.data.total); // ou adapte selon ton backend
    //     } catch (e) {
    //         console.error("Erreur lors du chargement du total :", e);
    //     }
    // };

    // 🗑️ Supprimer un produit
    const afficheSup = async (id) => {
        try {
            await api.delete(`/api/produits/${id}`);
            await affiche(); // rafraîchit
            await total();   // rafraîchit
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
        data: produits,
        totalProduit,
    };
}
