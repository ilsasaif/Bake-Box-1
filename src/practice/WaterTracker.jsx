
import { useState } from "react";

function WaterTracker() {
  const goal = 8;

  const [glasses, setGlasses] = useState(0);

  function addGlass() {
    setGlasses(glasses + 1);
  }

  function removeGlass() {
    if (glasses > 0) {
      setGlasses(glasses - 1);
    }
  }

  function reset() {
    setGlasses(0);
  }

  const remaining = goal - glasses;
  const progress = Math.min(100, (glasses / goal) * 100);

  return (
    <div>
      <h2>Water Tracker</h2>

      <h3>{glasses} / {goal} Glasses</h3>

      {remaining > 0 ? (
        <p>{remaining} glasses remaining</p>
      ) : (
        <p>Goal Reached! Great job!</p>
      )}

      <div
        style={{
          width: "300px",
          height: "20px",
          backgroundColor: "#ddd",
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            height: "20px",
            backgroundColor: "skyblue",
          }}
        ></div>
      </div>

      <button onClick={addGlass}>Add Glass</button>

      <button onClick={removeGlass}>Remove Glass</button>

      <button onClick={reset}>Reset</button>

      <p>Each glass = 250ml</p>
      <p>Total: {glasses * 250} ml</p>
    </div>
  );
}

export default WaterTracker;
