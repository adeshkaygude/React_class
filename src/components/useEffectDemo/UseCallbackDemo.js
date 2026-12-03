import React, { useCallback, useState, memo } from "react";

const UseCallbackDemo = () => {
  console.log("UseCallbackDemo");

  const [text, setText] = useState("");
  const [count, setCount] = useState(0);

  const getCount = useCallback(() => {
    return count;
  }, [count]);

  return (
    <div>
      <h3>UseCallback , Count : {count}</h3>

      <button onClick={() => setCount(count + 1)}>++</button>

      <button onClick={() => setCount(count - 1)}>--</button>

      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <Child count={count} getCount={getCount} />
    </div>
  );
};

const Child = memo(({ count, getCount }) => {
  console.log("Child UseCallback");

  const c = getCount();

  return (
    <div>
      <h3>
        Child : Count : {count} _ {c}
      </h3>
    </div>
  );
});

export default UseCallbackDemo;
