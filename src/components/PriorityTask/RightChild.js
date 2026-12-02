import React from "react";
import FormData from "./FormData";

const RightChild = () => {
  return (
    <div
      style={{
        backgroundColor: "rgba(235, 25, 232, 0.2)",
        padding: 10,
        margin: 10,
        borderRadius: 5,
        width: "50%",
      }}
    >
      <h3 style={{ textAlign: "center" }}>Right Child</h3>
      <section
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <FormData />
      </section>
    </div>
  );
};

export default RightChild;
