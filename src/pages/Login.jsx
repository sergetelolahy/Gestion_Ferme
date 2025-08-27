import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

function Login() {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

 
  const getCsrfCookie = async () => {
    try {
      await axios.get('http://localhost:8000/sanctum/csrf-cookie', {
        withCredentials: true, // Assurer que les cookies sont envoyés avec la requête
      });
    } catch (error) {
      console.error('Erreur lors de la récupération du cookie CSRF', error);
    }
  };

  const checkAuth = async()=> {
     await axios.get('http://localhost:8000/api/user',{   
            withCredentials: true,
            withXSRFToken:true // Assurez-vous que les cookies sont envoyés
     })
     .then((response)=>{
        console.log(response)
        if(response.status == 200)
        {
           navigate('/home');
        }
     })
     .catch((e)=>{
        console.log(e);
     })
     
     
     
       //navigate('/home');
    

    
  }

  useEffect(()=>{
    checkAuth();
  },[])
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    await getCsrfCookie(); 
    console.log(name,password);

    try {
      const response = await axios.post('http://localhost:8000/api/auth/login', 
        {
          name,
          password
        },
        { 
            headers: {
                'Content-Type': 'application/json',
            },
            withCredentials: true,
            withXSRFToken: true
        } // Assure que les cookies sont envoyés avec la requête
      );

       checkAuth();

    } catch (e) {
      setErrorMessage('Erreur de connexion. Veuillez vérifier vos identifiants.');
      console.error(e);
    }
  };

  return (
    <>
      <nav className="navbar navbar-light bg-dark mb-5">
        <div className="container-fluid">
          <a className="navbar-brand text-white">GESTION DE FERME</a>
        </div>
      </nav>
      <div className="container">
        <div className="row">
          <div className="col-sm-12 align-items my-5 d-flex justify-content-center">
            <form className="w-50" id="loginform" onSubmit={handleSubmit}>
              {errorMessage && (
                <div className="alert alert-danger mt-3" role="alert">
                  {errorMessage}
                </div>
              )}
              <h2 className="text-center mb-4">
                <strong>
                  <i className="fa fa-user" aria-hidden="true"></i> Login
                </strong>
              </h2>
              <div className="form-group">
                <label className="text-secondary">
                  <strong>Username :</strong>
                </label>
                <input
                  type="text"
                  className="form-control"
                  required
                  name="username"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="text-secondary">
                  <strong>Password :</strong>
                </label>
                <input
                  type="password"
                  className="form-control"
                  required
                  name="password" // Modifié ici pour être plus conventionnel
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <button type="submit" className="btn btn-primary w-100 mb-3">
                <i className="fa fa-sign-in" aria-hidden="true"></i> Connexion
              </button>
              <a 
                href="#" 
                className="d-block text-center text-decoration-none text-primary fw-bold"
              >
                New? Register Here
              </a>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
