import React from "react";
import useCounter from "./useCounter";

const TotalMobils = () => {
  const [count, increment, decrement] = useCounter();

  return (
    <div>
      <h3>I have {count} Mobiles</h3>

      <button onClick={increment}>++</button>

      <button onClick={decrement}>--</button>
    </div>
  );
};

export default TotalMobils;
