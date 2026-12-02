import React, { useContext } from "react";
import { PriorityContext } from "./PriorityContext";

const LeftChild = () => {
  const { task } = useContext(PriorityContext);

  return (
    <div
      style={{
        backgroundColor: "rgb(234, 234, 148)",
        padding: 10,
        margin: 10,
        borderRadius: 5,
        width: "50%",
      }}
    >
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
