import { useState } from "react";

function BuggyCounter() {
  const [count, setCount] = useState(0);

  if (count === 5) {
    throw new Error("Count reached 5. This is an intentional error!");
  }

  return (
    <div className="card">
      <h2>Mini Project 1: Counter Error Boundary</h2>
      <p className="description">
        Click the button to increase the counter. When it reaches 5, an error
        is thrown and the error boundary shows a fallback UI.
      </p>
      <div className="counter-display">{count}</div>
      <button className="btn" onClick={() => setCount((c) => c + 1)}>
        Increment
      </button>
      <button className="btn btn-secondary" onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  );
}

export default BuggyCounter;
