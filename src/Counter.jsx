import { useState } from "react";
export default function Counter() {
  const [count, setCount] = useState(0);

  function handleButton() {
    const netCount = count + 1;
    setCount(netCount);
  }

  const counterStyle = {
    border: "2px solid yellow",
  };
  return (
    <>
      <div style={counterStyle}>
        <h3>Count:{count} </h3>
        <button onClick={handleButton}>Add Button</button>
      </div>
    </>
  );
}
