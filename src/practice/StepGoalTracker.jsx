
import { useState } from "react";
import "./StepGoalTracker.css";

function StepGoalTracker() {
  const [steps, setSteps] = useState(0);
  const [goal, setGoal] = useState(5000);

  const progress = Math.min(
    Math.round((steps / goal) * 100),
    100
  );

  function reset() {
    setSteps(0);
  }

  return (
    <div className="step-tracker">
      <h2>My Step Goal Tracker</h2>

      <p>Steps: {steps}</p>
      <p>Daily Goal: {goal}</p>
      <p>Progress: {progress}%</p>

      <button onClick={() => setSteps(steps + 500)}>
        +500 Steps
      </button>

      <button onClick={() => setGoal(5000)}>
        Goal: 5000
      </button>

      <button onClick={() => setGoal(10000)}>
        Goal: 10000
      </button>

      {steps === 0 ? (
        <p>Start walking to track your steps!</p>
      ) : (
        <p>Keep going! You are making progress.</p>
      )}

      {steps >= goal && <p>Goal reached!</p>}

      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default StepGoalTracker;
