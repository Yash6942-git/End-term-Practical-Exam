import { useState } from "react";
import "./App.css";

function App() {
  const [m1, setM1] = useState("");
  const [m2, setM2] = useState("");
  const [m3, setM3] = useState("");

  const [total, setTotal] = useState(0);
  const [average, setAverage] = useState(0);
  const [grade, setGrade] = useState("");

  const calculate = () => {
    const t = Number(m1) + Number(m2) + Number(m3);
    const avg = t / 3;

    setTotal(t);
    setAverage(avg.toFixed(2));

    let g = "";

    if (avg >= 90) {
      g = "A+";
    } else if (avg >= 80) {
      g = "A";
    } else if (avg >= 70) {
      g = "B";
    } else if (avg >= 60) {
      g = "C";
    } else if (avg >= 50) {
      g = "D";
    } else {
      g = "F";
    }

    setGrade(g);
  };

  return (
    <div className="container">
      <div className="box">
        <h1>Student Marks Calculator</h1>

        <input
          type="number"
          placeholder="Enter Subject 1 Marks"
          value={m1}
          onChange={(e) => setM1(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter Subject 2 Marks"
          value={m2}
          onChange={(e) => setM2(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter Subject 3 Marks"
          value={m3}
          onChange={(e) => setM3(e.target.value)}
        />

        <button onClick={calculate}>Calculate</button>

        <div className="result">
          <h3>Total Marks : {total}</h3>
          <h3>Average Marks : {average}</h3>
          <h3>Grade : {grade}</h3>
        </div>
      </div>
    </div>
  );
}

export default App;