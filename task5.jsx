import React from "react";

function App() {

  const addItem = () => {
    const input = document.getElementById("itemInput");
    const list = document.getElementById("itemList");

    const value = input.value;

    if (value === "") return;

    const li = document.createElement("li");
    li.textContent = value;

    // basic styling
    li.style.border = "1px solid black";
    li.style.margin = "5px";
    li.style.padding = "5px";

    list.appendChild(li);

    input.value = "";
  };

  const removeLastItem = () => {
    const list = document.getElementById("itemList");

    if (list.lastChild) {
      list.removeChild(list.lastChild);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>My Favorite Items</h1>

      <input
        id="itemInput"
        type="text"
        placeholder="Enter item"
      />

      <br /><br />

      <button onClick={addItem}>Add Item</button>
      <button onClick={removeLastItem} style={{ marginLeft: "10px" }}>
        Remove Last Item
      </button>

      <ul id="itemList" style={{ marginTop: "20px" }}>
      </ul>
    </div>
  );
}

export default App;