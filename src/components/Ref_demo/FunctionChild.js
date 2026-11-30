import React, { forwardRef, useImperativeHandle } from "react";

const FunctionChild = forwardRef((props, ref) => {
  // Child मधील Method
  const m1 = () => {
    console.log("Hello from Child m1");
  };

  // Parent ला m1 Method Access देणे
  useImperativeHandle(ref, () => ({
    m1,
  }));

  return (
    <div>
      <h3>Function Child</h3>
    </div>
  );
});

export default FunctionChild;
