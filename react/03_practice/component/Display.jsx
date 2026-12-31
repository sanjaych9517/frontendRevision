import { useState } from "react";

const Display = () => {
  const [text, setText] = useState("Hellow");

  const textChange = () => {
    setText("welcome to react js");
  };

  return (
    <div style={{ backgroundColor: "lightGreen" }}>
      <h1 style={{ marginTop: "10px" }}>{text}</h1>
      <button onClick={textChange}>click</button>
    </div>
  );
};

export default Display;
