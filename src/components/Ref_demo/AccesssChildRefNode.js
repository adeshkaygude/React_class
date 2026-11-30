import React, { useRef, useState, createRef } from "react";
import FunctionChild from "./FunctionChild";

const AccesssChildRefNode = () => {
  console.log("AccessChildRefNode - Parent");

  // Step 1: State तयार करणे
  const [count, setcount] = useState(0);

  // Step 2: createRef() वापरून Ref तयार करणे
  const childRef = createRef();

  // Step 3: useRef() मध्ये Object Store करणे
  const containerRef = useRef({ count: 0 });

  // Step 4: Child Ref आणि Container Ref Console मध्ये दाखवणे
  const print = () => {
    console.log("childRef:", childRef);
    console.log("containerRef:", containerRef.current);
  };

  // Step 5: useRef मधील Count Update करणे
  const updatevalue = () => {
    containerRef.current.count += 1;

    console.log("Updated Ref Count:", containerRef.current.count);
  };

  return (
    <div>
      <h3>
        Access Child Node
        <br />
        State: {count}
        <br />
        Ref: {containerRef.current.count}
      </h3>

      {/* State Increment */}
      <button onClick={() => setcount((count) => count + 1)}>++</button>

      {/* State Decrement */}
      <button onClick={() => setcount((count) => count - 1)}>--</button>

      {/* Ref Count Update */}
      <button onClick={updatevalue}>Update Ref</button>

      {/* Ref Console मध्ये दाखवणे */}
      <button onClick={print}>Print Ref</button>

      {/* Child Component */}
      <FunctionChild ref={childRef} />
    </div>
  );
};

export default AccesssChildRefNode;
