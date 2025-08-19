import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBox,faPlus } from '@fortawesome/free-solid-svg-icons'; 

function Bouton({click}){
    return(
        <button
          type="button"
          className="btn mx-3 btn-primary"
          data-bs-toggle="modal"
          onClick={click}
        >
          <FontAwesomeIcon icon={faPlus} className="me-1" />
        </button>
    )
}

export default Bouton