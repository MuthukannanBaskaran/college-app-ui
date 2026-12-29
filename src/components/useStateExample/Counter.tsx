import { useState } from "react";
import "./Counter.css";

export default function Counter() {
  const [count, setCount] = useState<number>(0);

  const handleIncrement = () => {
    setCount((previousState) => previousState + 1);
  };

  const handleDecrement = () => {
    setCount((previousState) => previousState - 1);
  };

  const handleReset = () => {
    setCount(0);
  };

  return (
    <div className="counterContainer">
      <h2 className="counterHeading">Counter Application</h2>

      <div className="counterDisplay">Counter: {count}</div>

      <div className="counterButtons">
        <button className="btnIncrement" onClick={handleIncrement}>
          Increment
        </button>

        <button className="btnDecrement" onClick={handleDecrement}>
          Decrement
        </button>

        <button className="btnReset" onClick={handleReset}>
          Reset
        </button>
      </div>
    </div>
  );
}
