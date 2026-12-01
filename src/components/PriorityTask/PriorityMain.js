import React, { useState } from "react";
import { PriorityContext } from "./PriorityContext";
import LeftChild from "./LeftChild";
import RightChild from "./RightChild";

const PriorityMain = () => {
  // Task साठी state तयार केला
  const [task, settask] = useState([]);

  // नवीन task add करण्यासाठी function
  const addTask = (newTask) => {
    settask((prev) => [...prev, newTask]);
  };

  return (
    <div>
      <h3 style={{ textAlign: "center" }}>Parent Component</h3>

      {/* State आणि function Context द्वारे share केले */}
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
