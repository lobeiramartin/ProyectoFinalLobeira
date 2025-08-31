import { collection, setDoc, doc } from "firebase/firestore";
import { db } from "./config";

const products = [
  {
    "id": "m1",
    "name": "The Blackie",
    "description": "Máquina robusta y precisa para líneas definidas.",
    "price": 120000,
    "stock": 5,
    "category": "maquinas",
    "image": "/the-blackie.png"
  },
  {
    "id": "m2",
    "name": "Woodie Allen",
    "description": "Diseño clásico en madera, ideal para trazos suaves.",
    "price": 135000,
    "stock": 4,
    "category": "maquinas",
    "image": "/woodie-allen.png"
  },
  {
    "id": "m3",
    "name": "Super Scope",
    "description": "Alta potencia para trabajos de gran escala.",
    "price": 150000,
    "stock": 3,
    "category": "maquinas",
    "image": "/super-scope.png"
  },
  {
    "id": "m4",
    "name": "Crazy Taxi",
    "description": "Compacta y veloz, perfecta para sesiones rápidas.",
    "price": 110000,
    "stock": 6,
    "category": "maquinas",
    "image": "/crazy-taxi.png"
  },
  {
    "id": "m5",
    "name": "Midnight Shift",
    "description": "Ideal para trabajos nocturnos y detallados.",
    "price": 125000,
    "stock": 5,
    "category": "maquinas",
    "image": "/midnight-shift.png"
  },
  {
    "id": "m6",
    "name": "The Swanson",
    "description": "Máquina versátil con excelente ergonomía.",
    "price": 140000,
    "stock": 4,
    "category": "maquinas",
    "image": "/the-swanson.png"
  },
  {
    "id": "m7",
    "name": "Samus Aran",
    "description": "Tecnología avanzada para trazos de precisión.",
    "price": 145000,
    "stock": 3,
    "category": "maquinas",
    "image": "/samus-aran.png"
  },
  {
    "id": "m8",
    "name": "The Ripper",
    "description": "Potente y agresiva, para estilos audaces.",
    "price": 130000,
    "stock": 5,
    "category": "maquinas",
    "image": "/the-ripper.png"
  },
  {
    "id": "t1",
    "name": "Tinta Negra",
    "description": "Pigmento intenso y duradero para líneas y rellenos.",
    "price": 15000,
    "stock": 10,
    "category": "tintas",
    "image": "/tinta-negra.png"
  },
  {
    "id": "t2",
    "name": "Tinta Blanca",
    "description": "Ideal para detalles y efectos de luz.",
    "price": 13000,
    "stock": 8,
    "category": "tintas",
    "image": "/tinta-blanca.png"
  },
  {
    "id": "t3",
    "name": "Tinta Roja",
    "description": "Color vibrante para diseños llamativos.",
    "price": 14000,
    "stock": 9,
    "category": "tintas",
    "image": "/tinta-roja.png"
  },
  {
    "id": "t4",
    "name": "Tinta Verde",
    "description": "Perfecta para motivos naturales y orgánicos.",
    "price": 12000,
    "stock": 7,
    "category": "tintas",
    "image": "/tinta-verde.png"
  },
  {
    "id": "t5",
    "name": "Tinta Lila",
    "description": "Tono suave para sombras y transiciones.",
    "price": 11000,
    "stock": 6,
    "category": "tintas",
    "image": "tinta-lila.png"
  },
  {
    "id": "t6",
    "name": "Tinta Púrpura",
    "description": "Color profundo para estilos góticos y místicos.",
    "price": 14500,
    "stock": 5,
    "category": "tintas",
    "image": "/tinta-purpura.png"
  },
  {
    "id": "t7",
    "name": "Tinta Amarilla",
    "description": "Brillante y alegre, ideal para contrastes.",
    "price": 12500,
    "stock": 8,
    "category": "tintas",
    "image": "/tinta-amarilla.png"
  },
  {
    "id": "t8",
    "name": "Tinta Azul",
    "description": "Versátil para estilos clásicos y modernos.",
    "price": 13500,
    "stock": 9,
    "category": "tintas",
    "image": "/tinta-azul.png"
  }
];

export const uploadProducts = async () => {
  const productsRef = collection(db, "products");

  for (const product of products) {
    const docRef = doc(productsRef, product.id); // usa el campo "id" como ID del documento
    await setDoc(docRef, product);
    console.log(`Producto subido con ID: ${product.id}`);
  }
};
