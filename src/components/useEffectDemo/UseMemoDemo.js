import React, { useMemo, useState } from "react";

const UseMemoDemo = () => {
  const [num, setnum] = useState(0);

  const result = useMemo(() => {
    return num * num;
  }, [num]);
  return (
    <div>
      <h3> Use Memo Demo is : {result}</h3>
      <input
        type="number"
        onChange={(event) => setnum(parseInt(event.target.value))}
      />
    </div>
  );
};

export default UseMemoDemo;
