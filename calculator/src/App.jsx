import { useState } from "react";
import { evaluate } from "mathjs";

function App() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    if (value === "C") return setInput("");
    if (value === "=") {
      try {
        setInput(evaluate(input).toString());
      } catch {
        setInput("Error");
      }
      return;
    }
    setInput(input + value);
  };

  const buttons = [
    ["C", "1", "2"],
    ["+", "3", "4"],
    ["-", "5", "6"],
    ["*", "7", "8"],
    ["/", "0", "9"],
    ["%", ".", "="],
  ];

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card p-3 shadow-lg" style={{ width: "250px" }}>
        <h1
          className="text-center mb-3 fw-bold"
          style={{ letterSpacing: "0.5px" }}
        >
          Calculator
        </h1>

        <input
          type="text"
          className="form-control mb-3 text-end fs-4"
          value={input || "0"}
          readOnly
        />

        {buttons.map((row, i) => (
          <div key={i} className="d-flex justify-content-between mb-2">
            {row.map((btn) => (
              <button
                key={btn}
                className={`btn ${
                  btn === "C"
                    ? "btn-danger"
                    : btn === "="
                    ? "btn-success"
                    : "btn-outline-secondary"
                } flex-fill mx-1`}
                onClick={() => handleClick(btn)}
              >
                {btn}
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
