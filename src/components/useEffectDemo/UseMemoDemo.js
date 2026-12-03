import React, { useMemo, useState } from "react";

const UseMemoDemo = () => {
  const [num, setNum] = useState(0);
  const [inputValue, setInputValue] = useState("");

  // useMemo caches the calculated result
  const result = useMemo(() => {
    console.log("useMemo executed");

    // Calculate the square of the number
    return num * num;
  }, [num]); // Recalculate when num changes

  // Get the input value from the input field
  const valueInput = (event) => {
    setInputValue(event.target.value);
  };

  // Update num when the submit button is clicked
  const handleClick = () => {
    setNum(Number(inputValue));
  };

  return (
    <div>
      <h3>The calculation is: {result}</h3>

      <input
        type="number"
        required
        placeholder="Enter your number"
        value={inputValue}
        onChange={valueInput}
      />

      <button onClick={handleClick}>Submit</button>
    </div>
  );
};

export default UseMemoDemo;
