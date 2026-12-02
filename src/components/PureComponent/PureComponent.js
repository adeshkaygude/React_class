import React, { useState } from "react";
import ClassChild from "./classChild";
import FunChild from "./FunChild";

const PureComponent = () => {
  const [count, setCount] = useState(0);
  const [city, setCity] = useState("pune");
  const [text, setText] = useState("");

  console.log("Parent Component");

  // Child component ला object स्वरूपात props पाठवण्यासाठी
  const location = { city, counter: "India" };

  // Child component ला function props म्हणून पाठवण्यासाठी
  const greet = (name) => {
    alert("Hello " + name);
  };

  return (
    <div>
      <h3>Parent Component : {count}</h3>

      <button onClick={() => setCount(count + 1)}>Increment</button>

      <button onClick={() => setCity(text)}>Set City</button>

      <input
        type="text"
        value={text}
        placeholder="Enter city"
        onChange={(e) => setText(e.target.value)}
      />

      <hr />

      {/* Class Child Component */}
      <ClassChild count={count} city={city} location={location} greet={greet} />

      <hr />

      {/* Functional Child Component */}
      <FunChild count={count} city={city} location={location} greet={greet} />
    </div>
  );
};

export default PureComponent;
