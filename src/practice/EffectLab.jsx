
import { useState, useEffect } from "react";

function EffectLab() {

  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  // Effect A: Runs after every render
  useEffect(() => {
    console.log("A: after every draw");
  });

  // Effect B: Runs only after the first render
  useEffect(() => {
    console.log("B: once");
  }, []);

  // Effect C: Runs when count changes
  useEffect(() => {
    console.log("C: count is " + count);
  }, [count]);

  return (
    <div>
      <h2>Effect Warm-up</h2>

      <h3>Count: {count}</h3>

      <button onClick={() => setCount(count + 1)}>
        +1
      </button>

      <br /><br />

      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
      />

      <p>Name: {name}</p>
    </div>
  );
}

export default EffectLab;
