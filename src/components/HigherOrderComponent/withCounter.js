import React, { useState } from "react";

const WithCounter = (WrappedComponent) => {
  return function NewComponent() {
    const [count, setCount] = useState(0);

    const increment = () => setCount((prev) => prev + 1);

    const decrement = () => setCount((prev) => prev - 1);

    return (
      <WrappedComponent
        count={count}
        increment={increment}
        decrement={decrement}
      />
    );
  };
};

export default WithCounter;
