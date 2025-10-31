import { useState } from 'react';
import Child from './child';  

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        Hello React  
        <Child data={count} setCount={setCount} /><br />
        <button onClick={() => setCount(count + 1)}>Add</button>
        <button onClick={() => setCount(count * 2)}>Multiply</button>
      </div>
    </>
  );
}

export default App;
