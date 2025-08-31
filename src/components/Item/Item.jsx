import { Link } from "react-router-dom";

const Item = ({ product }) => {
  return (
    <div style={{
      border: "1px solid #ccc",
      borderRadius: "8px",
      padding: "1rem",
      textAlign: "center",
      width: "250px"
    }}>
      <img
        src={product.image}
        alt={product.name}
        style={{ width: "100%", height: "150px", objectFit: "contain", borderRadius: "4px" }}
      />
      <h3>{product.name}</h3>
      <p>Precio: ${product.price}</p>
      <Link to={`/item/${product.id}`}>
        <button style={{ marginTop: "0.5rem" }}>Ver detalle</button>
      </Link>
    </div>
  );
};

export default Item;
