import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingCart } from "@fortawesome/free-solid-svg-icons";

function CartNav({ product }) {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    if (product) {
      setCart(product);
    }
  }, [product]);

  const total = cart.reduce(
    (sum, item) => sum + (item?.prix || 0) * (item?.quantite || 0),
    0
  );

  return (
    <Link to={"liste"} className="text-decoration-none">
    <div
      className="d-flex align-items-center text-secondary me-5 p-2 rounded"
      style={{
        backgroundColor: "#f8f9fa",   // fond clair
        cursor: "pointer",
        transition: "all 0.2s"
      }}
      onMouseEnter={e => e.currentTarget.style.backgroundColor = "#e2e6ea"}
      onMouseLeave={e => e.currentTarget.style.backgroundColor = "#f8f9fa"}
    >
      <FontAwesomeIcon icon={faShoppingCart} size="lg" />
      <span className="ms-2 fw-bold">{total.toFixed(2)} Ar</span>
    </div>
  </Link>
  
  );
}

export default CartNav;
