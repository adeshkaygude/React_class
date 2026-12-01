import React, { useState } from "react";
import { PriorityContext } from "./PriorityContext";
import RightComponent from "./RightComponent";
import LeftComponent from "./LeftComponent";

const PriorityMain = () => {
  const [task, settask] = useState([]);
  const addTask = (newTask) => {
    settask((prev) => [...prev, newTask]);
  };
  return (
    <div>
      <h3> parent component </h3>
      <PriorityContext.Provider value={{ task, addTask }}>
        <LeftComponent />
        <RightComponent />
      </PriorityContext.Provider>
    </div>
  );
};

export default PriorityMain;
