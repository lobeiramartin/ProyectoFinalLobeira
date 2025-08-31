import { Link } from "react-router-dom";
import CartWidget from "../CartWidget/CartWidget";

const NavBar = () => {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "1rem 2rem",
      backgroundColor: "#222",
      color: "#fff"
    }}>
      <Link to="/" style={{ textDecoration: "none", color: "#fff", fontSize: "1.5rem" }}>
        InkSumos
      </Link>

      <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
        <Link to="/" style={{ textDecoration: "none", color: "#fff" }}>Catálogo</Link>
        <Link to="/checkout" style={{ textDecoration: "none", color: "#fff" }}>Checkout</Link>
        <CartWidget />
      </div>
    </nav>
  );
};

export default NavBar;

