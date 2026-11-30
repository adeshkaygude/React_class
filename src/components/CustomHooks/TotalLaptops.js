import React from "react";
import useCounter from "./useCounter";

const TotalLaptops = () => {
  const [count, increment, decrement] = useCounter();

  return (
    <div>
      <h3>I have {count} Laptops</h3>

      <button onClick={increment}>++</button>

      <button onClick={decrement}>--</button>
    </div>
  );
};

export default TotalLaptops;
