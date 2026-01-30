import { useState, useEffect } from "react";
import "../styles/ShoppingList.css";

function ShoppingList() {
  const [item, setItem] = useState("");
  const [list, setList] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem("shoppingList");
    if (stored) {
      setList(JSON.parse(stored));
    }
  }, []);

  const addItem = () => {
    if (item.trim() === "") return;

    const updated = [...list, item];
    setList(updated);
    localStorage.setItem("shoppingList", JSON.stringify(updated));
    setItem("");
  };

  return (
    <div className="list-container">
      <h2>Shopping List</h2>

      <input
        value={item}
        onChange={(e) => setItem(e.target.value)}
        placeholder="Add item"
      />
      <button onClick={addItem}>Add</button>

      <ul>
        {list.map((i, index) => (
          <li key={index}>{i}</li>
        ))}
      </ul>
    </div>
  );
}

export default ShoppingList;
