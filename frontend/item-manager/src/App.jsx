import { useState, useEffect } from "react";

function App() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [discount,setDiscount] = useState("");

  const fetchItems = async () => {
    const res = await fetch("http://localhost:5000/api/items");
    const data = await res.json();
    setItems(data);
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const addItem = async () => {
    await fetch("http://localhost:5000/api/items", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, price: parseFloat(price), discount:parseFloat(discount) || 0 })
    });
     setName("");
     setPrice("");
     setDiscount("");

      fetchItems();
  };

  return (
    <div>
      <h1>Add Item</h1>

      <input placeholder="Name" value={name}  onChange={(e) => setName(e.target.value)} />
      <br />

      <input placeholder="Price" onChange={(e) => setPrice(e.target.value)} />
      <br />

      <input placeholder="Discount (%)" onChange={(e) => setDiscount(e.target.value)} />
      <br />


      

      <button onClick={addItem}>Add</button>

      <h2>Items</h2>

      {items.map((item) => (
        <div key={item._id}>
          <p>{item.name}</p>
          <p>{item.price}</p>
          <p>{item.discount}</p>
        </div>
      ))}
    </div>
  );
}

export default App;