// src/routes/PrivateRoute.jsx
import React, { useEffect, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import axios from "axios";

function PrivateRoute() {
  const [auth, setAuth] = useState(null); // null = en cours de vérification
  const location = useLocation();

  useEffect(() => {
    axios.get("http://localhost:8000/api/user", {
      withCredentials: true,
    })
    .then((response) => {
      if (response.status === 200) {
        setAuth(true); // connecté
      }
    })
    .catch(() => {
      setAuth(false); // non connecté
    });
  }, []);

  if (auth === null) {
    return (
        <div className="d-flex justify-content-center align-items-center vh-100">
        <p className="text-center">Chargement...</p>
        </div>
    )// affiché pendant la vérification
  }

  return auth ? (
    <Outlet /> // route protégée autorisée
  ) : (
    <Navigate to="/" replace state={{ from: location }} /> // redirection vers login
  );
}

export default PrivateRoute;
