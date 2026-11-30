import React from "react";
import WithCounter from "./withCounter";

const TotalBikes = ({ count, increment, decrement }) => {
  return (
    <div>
      <h3>I have total {count} bikes</h3>

      <button onClick={increment}>Buy</button>

      <button onClick={decrement}>Sell</button>
    </div>
  );
};

export default WithCounter(TotalBikes);
