import React, { useState } from "react";

function App() {

  // React state for React DOM part
  const [reactColor, setReactColor] = useState("lightblue");

  // ===== HTML DOM FUNCTION =====
  const changeColorHTML = () => {
    const input = document.getElementById("htmlInput");
    const box = document.getElementById("htmlColorBox");

    const color = input.value;

    box.style.backgroundColor = color;

    input.value = "";
  };

  // ===== REACT DOM FUNCTION =====
  const changeColorReact = () => {
    const input = document.getElementById("reactInput");
    const color = input.value;

    setReactColor(color); // triggers re-render

    input.value = "";
  };

  return (
    <div style={{ padding: "20px" }}>

      <h1>Color Changer</h1>

      {/* ================= HTML DOM ================= */}
      <h2>HTML DOM Manipulation</h2>

      <div
        id="htmlColorBox"
        style={{
          width: "150px",
          height: "150px",
          backgroundColor: "lightgray",
          marginBottom: "10px"
        }}
      ></div>

      <input
        id="htmlInput"
        type="text"
        placeholder="Enter color (e.g., red, #ff0000)"
      />

      <button onClick={changeColorHTML}>
        Change Color (HTML DOM)
      </button>


      {/* ================= REACT DOM ================= */}
      <h2 style={{ marginTop: "30px" }}>React DOM Manipulation</h2>

      <div
        style={{
          width: "150px",
          height: "150px",
          backgroundColor: reactColor,
          marginBottom: "10px"
        }}
      ></div>

      <input
        id="reactInput"
        type="text"
        placeholder="Enter color (e.g., blue, #00ff00)"
      />

      <button onClick={changeColorReact}>
        Change Color (React DOM)
      </button>


      {/* ================= COMPARISON ================= */}
      <h2 style={{ marginTop: "30px" }}>Comparison</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Aspect</th>
            <th>HTML DOM Approach</th>
            <th>React DOM Approach</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>How does it update the UI?</td>
            <td>Directly changes element style using JS</td>
            <td>Updates state and re-renders JSX</td>
          </tr>
          <tr>
            <td>Does it touch the DOM directly?</td>
            <td>Yes</td>
            <td>No (React handles it)</td>
          </tr>
          <tr>
            <td>What happens on re-render?</td>
            <td>No automatic handling</td>
            <td>UI updates automatically based on state</td>
          </tr>
        </tbody>
      </table>

    </div>
  );
}

export default App;