import { useState, useEffect } from "react";

function BakeTimer() {
  const [secondsLeft, setSecondsLeft] = useState(10);
  const [running, setRunning] = useState(false);

  // Effect 1: Start and stop the timer
  useEffect(() => {
    if (!running) return;

    const id = setInterval(() => {
      setSecondsLeft((s) => s - 1);
    }, 1000);

    return () => clearInterval(id);
  }, [running]);

  // Effect 2: Stop when the timer reaches zero
  useEffect(() => {
    if (secondsLeft === 0) {
      setRunning(false);
    }
  }, [secondsLeft]);

  // Convert seconds into minutes and seconds
  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;

  const time = `${mins}:${secs < 10 ? "0" : ""}${secs}`;

  return (
    <div className="timer-container">
      <h2>Oven Timer</h2>

      <h1>{time}</h1>

      {secondsLeft === 0 && (
        <p>Ding! Your bake is ready.</p>
      )}

      <button
        onClick={() => setRunning(!running)}
        disabled={secondsLeft === 0}
      >
        {running ? "Pause" : "Start"}
      </button>

      <button
        onClick={() => {
          setRunning(false);
          setSecondsLeft(10);
        }}
      >
        Reset
      </button>

      <button
        onClick={() => setSecondsLeft((s) => s + 10)}
      >
        +10 s
      </button>
    </div>
  );
}

export default BakeTimer;
