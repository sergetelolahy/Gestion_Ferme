import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'font-awesome/css/font-awesome.min.css';

function Recherche({ onSearch, type, Recherche, cartNav, placeholder }) {
  const [search, setSearch] = useState("");

  const handleSearch = () => {
    if (onSearch && type && Recherche) {
      onSearch(search, type, Recherche);
    }
  };

  return (
    <div className="d-flex justify-content-between align-items-center mb-4">
      {/* Formulaire de recherche avec marge à droite */}
      <form
        className="d-flex align-items-center me-4"
        onSubmit={(e) => e.preventDefault()}
        style={{ flex: 1, maxWidth: '600px' }}
      >
        <input
          type="text"
          className="form-control rounded-0 me-2"
          placeholder={placeholder}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button
          className="btn btn-primary rounded-0"
          type="button"
          onClick={handleSearch}
        >
          <i className="fa fa-search" aria-hidden="true"></i>
        </button>
      </form>

      {/* CartNav avec espace à gauche automatiquement */}
      <div>
        {cartNav}
      </div>
    </div>
  );
}

export default Recherche;
