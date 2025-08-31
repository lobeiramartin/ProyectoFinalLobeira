import { useState } from "react";

const ItemCount = ({ stock, onAdd }) => {
  const [count, setCount] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAdd(count);
    setAdded(true);
  };

  if (added) return <p>Producto agregado al carrito.</p>;

  return (
    <div style={{ marginTop: "1rem" }}>
      <div style={{ display: "flex", justifyContent: "center", gap: "1rem", alignItems: "center" }}>
        <button onClick={() => setCount(count > 1 ? count - 1 : 1)}>-</button>
        <span>{count}</span>
        <button onClick={() => setCount(count < stock ? count + 1 : count)}>+</button>
      </div>
      <button onClick={handleAdd} style={{ marginTop: "1rem" }}>
        Agregar {count} al carrito
      </button>
    </div>
  );
};

export default ItemCount;
