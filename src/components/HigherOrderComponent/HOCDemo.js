import React from "react";
import TotalBikes from "./TotalBikes";
import TotalCars from "./TotalCars";

const HOCDemo = () => {
  return (
    <div>
      <h2>Higher Order Component Demo</h2>

      <hr />

      <TotalBikes />

      <hr />

      <TotalCars />
    </div>
  );
};

export default HOCDemo;
