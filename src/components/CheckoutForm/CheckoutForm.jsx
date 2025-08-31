import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../../firebase/config";

const CheckoutForm = () => {
  const { cart, clearCart } = useContext(CartContext);
  const [orderId, setOrderId] = useState(null);
  const [form, setForm] = useState({ name: "", email: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const order = {
      buyer: form,
      items: cart,
      total: cart.reduce((acc, prod) => acc + prod.price * prod.quantity, 0),
      date: new Date()
    };

    const ordersRef = collection(db, "orders");
    const docRef = await addDoc(ordersRef, order);
    setOrderId(docRef.id);
    clearCart();
  };

  if (orderId) {
    return <h2>Gracias por tu compra. Tu número de orden es: {orderId}</h2>;
  }

  return (
    <form onSubmit={handleSubmit} style={{ padding: "2rem", maxWidth: "600px", margin: "0 auto" }}>
      <h2>Finalizar compra</h2>
      <input
        type="text"
        name="name"
        placeholder="Nombre"
        value={form.name}
        onChange={handleChange}
        required
        style={{ display: "block", marginBottom: "1rem", width: "100%", padding: "0.5rem" }}
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        required
        style={{ display: "block", marginBottom: "1rem", width: "100%", padding: "0.5rem" }}
      />
      <button type="submit" style={{ padding: "0.5rem 1rem" }}>
        Confirmar compra
      </button>
    </form>
  );
};

export default CheckoutForm;
