import React, { useState } from "react";
import { PriorityContext } from "./PriorityContext";
import LeftChild from "./LeftChild";
import RightChild from "./RightChild";

const PriorityMain = () => {
  const [task, settask] = useState([]);

  const addTask = (newTask) => {
    settask((prev) => [...prev, newTask]);
  };

  return (
    <div style={{ backgroundColor: "#cedb13" }}>
      <h3 style={{ textAlign: "center" }}>Parent Component</h3>

      <PriorityContext.Provider value={{ task, addTask }}>
        <section
          style={{
            display: "flex",
            justifyContent: "space-evenly",
            alignItems: "flex-start",
            gap: "30px",
          }}
        >
          <LeftChild />
          <RightChild />
        </section>
      </PriorityContext.Provider>
    </div>
  );
};

export default PriorityMain;
