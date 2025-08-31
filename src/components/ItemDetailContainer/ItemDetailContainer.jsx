import { useEffect, useState, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../firebase/config";
import { CartContext } from "../context/CartContext";
import ItemCount from "../ItemCount/ItemCount";

const ItemDetailContainer = () => {
  const [product, setProduct] = useState(null);
  const [added, setAdded] = useState(false);
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);

    useEffect(() => {
    console.log("ID recibido:", id);
    const docRef = doc(db, "products", id);
    getDoc(docRef).then((docSnap) => {
      if (docSnap.exists()) {
        console.log("Producto encontrado:", docSnap.data());
        setProduct({ id: docSnap.id, ...docSnap.data() });
      } else {
        console.warn("No se encontró el producto con ID:", id);
        setProduct({ notFound: true });
      }
    });
  }, [id]);

  const handleAdd = (quantity) => {
    addToCart({ id, ...product, quantity });
    setAdded(true);
  };

    return (
    <div style={{ padding: "2rem", maxWidth: "600px", margin: "0 auto", textAlign: "center" }}>
        {product?.notFound ? (
        <p>Producto no encontrado.</p>
        ) : product ? (
        <>
            <img
            src={product.image}
            alt={product.name}
            style={{
                width: product.category === "tintas" ? "60%" : "100%",
                maxHeight: product.category === "tintas" ? "200px" : "auto",
                objectFit: "contain",
                borderRadius: "8px"
            }}
            />
            <h2>{product.name}</h2>
            <p>{product.description}</p>
            <p>Precio: ${product.price}</p>
            <p>Stock disponible: {product.stock}</p>

            {!added ? (
            <ItemCount stock={product.stock} onAdd={handleAdd} />
            ) : (
            <>
                <p style={{ marginTop: "1rem" }}>Producto agregado al carrito.</p>
                <Link to="/cart">
                <button style={{ padding: "0.5rem 1rem", marginTop: "1rem" }}>
                    Ir al carrito
                </button>
                </Link>
            </>
            )}
        </>
        ) : (
        <p>Cargando producto...</p>
        )}
    </div>
  );
};

export default ItemDetailContainer;
