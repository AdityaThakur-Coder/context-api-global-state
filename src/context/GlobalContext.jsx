import { createContext, useContext, useState } from "react";

// Create Context
const GlobalContext = createContext();

// Provider Component
export const GlobalProvider = ({ children }) => {
  const [items, setItems] = useState([]);

  // Add Item
  const addItem = (item) => {
    setItems((prev) => [...prev, item]);
  };

  // Remove Item
  const removeItem = (id) => {
    setItems((prev) => prev.filter((_, index) => index !== id));
  };

  return (
    <GlobalContext.Provider value={{ items, addItem, removeItem }}>
      {children}
    </GlobalContext.Provider>
  );
};

// Custom Hook for easy access
// eslint-disable-next-line react-refresh/only-export-components
export const useGlobalContext = () => useContext(GlobalContext);
