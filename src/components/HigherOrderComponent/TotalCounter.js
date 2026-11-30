import React from "react";
import WithCounter from "./withCounter";

const TotalCounter = ({ count, increment, decrement }) => {
  return (
    <div>
      <h3>I have total {count} cars</h3>

      <button onClick={increment}>Buy</button>

      <button onClick={decrement}>Sell</button>
    </div>
  );
};

export default WithCounter(TotalCounter);
