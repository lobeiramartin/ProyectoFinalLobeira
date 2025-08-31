import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/config";
import { Link } from "react-router-dom";

const ItemListContainer = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const productsRef = collection(db, "products");
    getDocs(productsRef).then((snapshot) => {
      const items = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }));
      setProducts(items);
    });
  }, []);

  const machines = products.filter((p) => p.category === "maquinas");
  const inks = products.filter((p) => p.category === "tintas");

  const renderSection = (items, title) => (
    <section style={{ marginBottom: "3rem" }}>
      <h2 style={{ marginBottom: "1rem", textAlign: "center" }}>{title}</h2>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
        gap: "1rem",
        padding: "0 2rem",
        width: "100%",
        boxSizing: "border-box"
      }}>
        {items.map((prod) => {
          const isInk = prod.category === "tintas";

          return (
            <Link to={`/item/${prod.id}`} key={prod.id} style={{ textDecoration: "none", color: "inherit" }}>
              <div style={{
                border: "1px solid #ccc",
                padding: "1rem",
                borderRadius: "8px",
                textAlign: "center",
                height: isInk ? "300px" : "auto"
              }}>
                <img
                  src={prod.image}
                  alt={prod.name}
                  style={{
                    width: isInk ? "80%" : "100%",
                    maxHeight: isInk ? "150px" : "200px",
                    objectFit: "contain"
                  }}
                />
                <h3>{prod.name}</h3>
                <p>${prod.price}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );

  return (
    <div>
      {renderSection(machines, "Máquinas para tatuar")}
      {renderSection(inks, "Tintas profesionales")}
    </div>
  );
};

export default ItemListContainer;
