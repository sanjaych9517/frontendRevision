import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  const incrementCounter = () => {
    setCount((prev)=>prev+5);
  };

  const decrementCounter = () => {
    setCount((prev) => prev - 5);
  };

  const Rest = () => {
    setCount(0);
  };
  return (
    <div style={{ backgroundColor: "lightBlue" }}>
      <h1 style={{ color: "red" }}>{count}</h1>
      <button style={{ color: "red" }} onClick={incrementCounter}>
        Increment
      </button>
      &nbsp; &nbsp; &nbsp;
      <button style={{ color: "red" }} onClick={decrementCounter}>
        Decrement
      </button>
      &nbsp; &nbsp; &nbsp;
      <button style={{ color: "red" }} onClick={Rest}>
        Reset
      </button>
    </div>
  );
};

export default Counter;
