import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

const CartWidget = () => {
  const { cart } = useContext(CartContext);
  const totalItems = cart.reduce((acc, prod) => acc + prod.quantity, 0);

  return (
    <Link to="/cart" style={{ textDecoration: "none", color: "inherit" }}>
      <div style={{ position: "relative", display: "inline-block" }}>
        🛒
        {totalItems > 0 && (
          <span style={{
            position: "absolute",
            top: "-8px",
            right: "-8px",
            background: "red",
            color: "white",
            borderRadius: "50%",
            padding: "2px 6px",
            fontSize: "0.8rem"
          }}>
            {totalItems}
          </span>
        )}
      </div>
    </Link>
  );
};

export default CartWidget;
