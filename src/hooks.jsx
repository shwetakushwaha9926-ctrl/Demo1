import React, { useState } from "react";

const Hooks = () => {
  const [count, setCount] = useState(0);

  return (
    <div id="count">
      <p>Welcome to React {count}</p>
      <button onClick={() => setCount(count + 1)}>Add</button>
      <button onClick={() => setCount(count * 2)}>Multiply</button>
    </div>
  );
};

export default Hooks;




