import React, { useRef, useState } from "react";

const CountdownWatch = () => {
  const [inputTime, setInputTime] = useState("");
  const [time, setTime] = useState(0);

  const timerRef = useRef(null);

  const startWatch = () => {
    if (timerRef.current !== null) {
      return;
    }

    const currentTime = time > 0 ? time : Number(inputTime);

    if (currentTime <= 0 || !Number.isFinite(currentTime)) {
      alert("Please enter valid time");
      return;
    }

    if (time === 0) {
      setTime(currentTime);
    }

    timerRef.current = setInterval(() => {
      setTime((prevTime) => {
        if (prevTime <= 1) {
          clearInterval(timerRef.current);
          timerRef.current = null;
          return 0;
        }

        return prevTime - 1;
      });
    }, 1000);
  };

  const stopWatch = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;
  };

  const resetWatch = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;

    setTime(0);
    setInputTime("");
  };

  return (
    <div style={{ textAlign: "center", padding: "30px" }}>
      <h2>Countdown Watch</h2>

      <input
        type="number"
        placeholder="Enter time in seconds"
        value={inputTime}
        onChange={(e) => setInputTime(e.target.value)}
      />

      <h1>{time} Seconds</h1>

      <button onClick={startWatch}>Start</button>

      <button onClick={stopWatch}>Stop</button>

      <button onClick={resetWatch}>Reset</button>
    </div>
  );
};

export default CountdownWatch;
