import React, { useMemo, useState } from "react";

const UseMemoDemo = () => {
  // Store the submitted number
  const [number, setNumber] = useState(0);

  // Store the input field value
  const [input, setInput] = useState("");

  // Calculate the square using useMemo
  const result = useMemo(() => {
    console.log("useMemo executed");

    return number * number;
  }, [number]); // Recalculate only when number changes

  // Handle input field changes
  const handlInput = (event) => {
    setInput(event.target.value);
  };

  // Submit the input value
  const handleSubmit = () => {
    if (input.trim() !== "") {
      setNumber(Number(input));
    }
  };

  return (
    <div>
      <h3>Calculation value is: {result}</h3>

      {/* Get a number from the user */}
      <input
        type="number"
        required
        placeholder="Enter a number"
        value={input}
        onChange={handlInput}
      />

      {/* Calculate the result on button click */}
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
};

export default UseMemoDemo;
