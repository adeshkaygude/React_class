import React, { useState } from "react";

const WithCounter = (WrappedComponent) => {
  const EnhansedComponent = () => {
    const [count, setCount] = useState(0);

    const increase = () => setCount((prev) => prev + 1);
    const decrease = () => setCount((prev) => prev - 1);
    return (
      <WrappedComponent count={count} increase={increase} decrease={decrease} />
    );
  };
  return EnhansedComponent;
};

export default WithCounter;
