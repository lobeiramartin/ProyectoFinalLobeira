import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { cart, removeFromCart, clearCart } = useContext(CartContext);

  const total = cart.reduce((acc, prod) => acc + prod.price * prod.quantity, 0);

  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h2>Carrito de compras</h2>

      {cart.length === 0 ? (
        <p>Tu carrito está vacío.</p>
      ) : (
        <>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {cart.map((prod) => (
              <li key={prod.id} style={{ borderBottom: "1px solid #ccc", padding: "1rem 0" }}>
                <h3>{prod.name}</h3>
                <p>Cantidad: {prod.quantity}</p>
                <p>Precio unitario: ${prod.price}</p>
                <p>Subtotal: ${prod.price * prod.quantity}</p>
                <button onClick={() => removeFromCart(prod.id)} style={{ marginTop: "0.5rem" }}>
                  Eliminar
                </button>
              </li>
            ))}
          </ul>

          <h3>Total: ${total}</h3>
          <button onClick={clearCart} style={{ marginTop: "1rem" }}>
            Vaciar carrito
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;
