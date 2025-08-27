import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Dashboard from './composants/Dashboard/Dashboard.jsx';
import Produit from './composants/Produit/Produit.jsx';
import Login from './pages/Login.jsx';
import PrivateRoute from './composants/PrivateRoute.jsx'; // Importer PrivateRoute
import Animal from './composants/Animal/Animal.jsx';
import Stock from './composants/Stock/Stock.jsx';
import Client from './composants/Client/Client.jsx';
import Vente from './composants/Vente/Vente.jsx';
import StockTablePage from './composants/Stock/StockTablePage.jsx';
import ListeAchat from './composants/Stock/ListeAchat.jsx';
import Accueil from './pages/Accueil.jsx';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Route publique : Login */}
      <Route path='/' element={<Accueil/>} />
      <Route path='/login' element={<Login />} />

      {/* Route protégée : tout ce qui est sous /home */}
      <Route path="/home" element={<PrivateRoute />}>
        {/* Home est le composant parent, et les sous-routes seront rendues à l'intérieur de Home */}
        <Route path="" element={<Home />}>
        {/* ✅ Route par défaut quand / est accédé */}
        <Route index element={<Dashboard />} />

        {/* Autres routes */}
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="produit" element={<Produit />} />
        <Route path="animal" element={<Animal />} />
        <Route path="stock" element={<Stock />}>
          <Route index element={<StockTablePage />} />
          <Route path="liste" element={<ListeAchat />} />
        </Route>
        <Route path="client" element={<Client />} />
        <Route path="vente" element={<Vente />} />
      </Route>
      </Route>
    </Routes>
  );
};

export default AppRoutes;
