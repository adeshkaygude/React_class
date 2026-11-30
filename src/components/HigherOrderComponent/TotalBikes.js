import React from "react";
import WithCounter from "./withCounter";

const TotalBikes = ({ count, increase, decrease }) => {
  return (
    <div>
      <h3> I have total bikes: {count} </h3>
      <button onClick={() => increase()}>increase</button>
      <button onClick={() => decrease()}>decrease</button>
    </div>
  );
};

export default WithCounter(TotalBikes);
