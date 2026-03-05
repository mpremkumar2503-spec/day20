import { useState } from "react";

function CounterBatching() {
  const [count, setCount] = useState(0);

  const wrongUpdate = () => {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
    console.log("Wrong:", count);
  };

  const correctUpdate = () => {
    setCount(prev => prev + 1);
    setCount(prev => prev + 1);
    setCount(prev => prev + 1);
    console.log("Correct:", count);
  };

  return (
    <div>
      <h3>Count: {count}</h3>

      <button onClick={wrongUpdate}>Wrong +3</button>
      <button onClick={correctUpdate}>Correct +3</button>
    </div>
  );
}

export default CounterBatching;