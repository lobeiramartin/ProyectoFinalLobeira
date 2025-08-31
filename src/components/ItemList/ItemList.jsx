import Item from "../Item/Item";

const ItemList = ({ products }) => {
  return (
    <div style={{
      display: "flex",
      flexWrap: "wrap",
      gap: "2rem",
      justifyContent: "center",
      padding: "2rem"
    }}>
      {products.map((prod) => (
        <Item key={prod.id} product={prod} />
      ))}
    </div>
  );
};

export default ItemList;
