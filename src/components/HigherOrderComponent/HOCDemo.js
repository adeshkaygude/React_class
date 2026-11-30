import React from "react";
import TotalBikes from "./TotalBikes";
import TotalCars from "./TotalCars";

const HOCDemo = () => {
  return (
    <div>
      <TotalBikes />
      <hr />
      <TotalCars />
    </div>
  );
};

export default HOCDemo;
