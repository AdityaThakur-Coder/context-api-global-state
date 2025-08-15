import { useState } from "react";
import { useGlobalContext } from "../context/GlobalContext";

export default function AddItemForm() {
  const [input, setInput] = useState("");
  const { addItem } = useGlobalContext();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    addItem(input);
    setInput("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Enter item..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{ padding: "8px" }}
      />
      <button type="submit" style={{ padding: "8px 12px", marginLeft: "10px" }}>
        Add
      </button>
    </form>
  );
}
