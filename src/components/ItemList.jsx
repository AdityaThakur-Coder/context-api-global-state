import { useGlobalContext } from "../context/GlobalContext";

export default function ItemList() {
  const { items, removeItem } = useGlobalContext();

  if (items.length === 0) return <p>No items yet.</p>;

  return (
    <ul>
      {items.map((item, index) => (
        <li key={index} style={{ marginBottom: "8px" }}>
          {item}
          <button
            onClick={() => removeItem(index)}
            style={{
              marginLeft: "10px",
              padding: "4px 8px",
              background: "red",
              color: "white",
              border: "none",
              cursor: "pointer"
            }}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}
