import { useState } from "react";
export default function Incrementdecrement() {
  const [increment, setIncreamnet] = useState(0);
  const countIncrement = () => {
    const intc = increment + 1;
    setIncreamnet(intc);
  };

  const countDecrement = () => {
    const decre = increment - 1;
    if (decre >= 0) {
      setIncreamnet(decre);
    }
  };

  return (
    <div>
      <h1>
        {increment > 0 ? `Your count is ${increment}` : "Your count is 0"}
      </h1>
      <p id="decrement"></p>
      <button onClick={countIncrement}>Increment </button>
      <button onClick={countDecrement}>Decrement </button>
    </div>
  );
}
