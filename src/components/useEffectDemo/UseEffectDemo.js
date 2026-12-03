import React, { useEffect, useState } from "react";

const UseEffectDemo = () => {
  const [show, setshow] = useState(true);

  return (
    <div>
      <h3>Use Effect Demo</h3>

      <button onClick={() => setshow(!show)}>
        {show ? "Hide Child" : "Show Child"}
      </button>

      {show && <Child />}
    </div>
  );
};

const Child = () => {
  const [time, settime] = useState("");

  // 1. Mounting
  useEffect(() => {
    console.log("Mounting...");

    const timer = setInterval(() => {
      settime(new Date().toLocaleTimeString());
    }, 1000);

    // Timer cleanup
    return () => clearInterval(timer);
  }, []);

  // 2. Updating
  useEffect(() => {
    console.log("Updating...", time);
  }, [time]);

  // 3. Unmounting
  useEffect(() => {
    return () => {
      console.log("Unmounting...");
    };
  }, []);

  return (
    <div>
      <h3>Child Component Timer: {time}</h3>
    </div>
  );
};

export default UseEffectDemo;
