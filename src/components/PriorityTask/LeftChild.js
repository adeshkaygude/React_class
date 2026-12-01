import React, { useContext } from "react";
import { PriorityContext } from "./PriorityContext";

const LeftChild = () => {
  // Context मधून task access केला
  const { task } = useContext(PriorityContext);

  return (
    <div>
      <h3>Left Child - Task List</h3>

      {task.map((item) => (
        <div
          key={item.taskName}
          style={{
            backgroundColor:
              item.priority === "low"
                ? "green"
                : item.priority === "middle"
                  ? "red"
                  : "white",

            color: item.priority ? "white" : "black",
            border: "1px solid gray",
            padding: "15px",
            margin: "10px",
            borderRadius: "8px",
          }}
        >
          <h4>taskName: {item.taskName}</h4>
          <h4>Priority: {item.priority || "No Priority"}</h4>

          <p>Description: {item.description}</p>
        </div>
      ))}
    </div>
  );
};

export default LeftChild;
