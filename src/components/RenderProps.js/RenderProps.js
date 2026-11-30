import React, { useState } from "react";

const Counter = ({ render, children }) => {
  const [count, setCount] = useState(0);

  const increment = () => setCount((prev) => prev + 1);

  const decrement = () => setCount((prev) => prev - 1);

  return (
    <div>
      {render
        ? render(count, increment, decrement)
        : children(count, increment, decrement)}
    </div>
  );
};

const RenderProps = () => {
  return (
    <div>
      <h2>Render Props Demo</h2>

      <Counter
        render={(count, increment, decrement) => (
          <TotalBikes
            count={count}
            increment={increment}
            decrement={decrement}
          />
        )}
      />
    </div>
  );
};

const TotalBikes = ({ count, increment, decrement }) => {
  return (
    <div>
      <h3>Total Bikes: {count}</h3>

      <button onClick={increment}>Buy</button>

      <button onClick={decrement}>Sell</button>
    </div>
  );
};

export default RenderProps;
