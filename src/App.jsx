import AddItemForm from "./components/AddItemForm";
import ItemList from "./components/ItemList";
import "./App.css"; 

export default function App() {
  return (
    <div style={{ fontFamily: "sans-serif", padding: "20px" }}>
      <h1>Global State Example (Context API)</h1>
      <AddItemForm />
      <ItemList />
    </div>
  );
}
