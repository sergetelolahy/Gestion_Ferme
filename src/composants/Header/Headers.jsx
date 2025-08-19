import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from "axios";
import { useNavigate } from "react-router-dom";


function Headers(){
    const navigate = useNavigate();

    // const api = axios.create({
    //     baseURL: 'http://localhost:8000',
    //     withCredentials: true,
    //     withXSRFToken: true,
    //     headers: {
    //         Accept: 'application/json',
    //         "Content-Type": 'application/json'
    //     }
    // });

    // const deconnection = async () => {
    //     await api.get('/sanctum/csrf-cookie');
    //     await api.post('/api/auth/logout');
    // }

    const deconnection = async ()=>{
        await axios.get('http://localhost:8000/sanctum/csrf-cookie', null, {
            withCredentials: true,
            withXSRFToken:true,
            headers: {
                Accept: 'application/json',
                "Content-Type": 'application/json'
            }
        });
          
        await axios.post('http://localhost:8000/api/auth/logout', null,
        {
           
            withCredentials: true,
            withXSRFToken:true,
            headers: {
                Accept: 'application/json',
                "Content-Type": 'application/json'
            }
        })
        .then((response)=>{
            console.log(response);
             // Redirection vers la page de login
             navigate('/');
        })
        .catch((e)=>{
            console.log(e);
        })  
    }
    
    return(
     <>
       <nav class="navbar navbar-light bg-dark mb-5">
            <div class="container-fluid">
                <a class="navbar-brand text-white ">GESTION DE FERME</a>
                <a class="btn btn-primary text-white pull-right " onClick={deconnection} > 
                    <i class="fa fa-sign-out" aria-hidden="true"></i> Deconnexion
                </a>
            </div>
      </nav>
     </>
    )
}

export default Headers 