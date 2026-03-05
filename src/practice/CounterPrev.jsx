import { useState } from "react";

function CounterPrev() {

  const [count, setCount] = useState(0);

  const increase = () => {
    setCount(prev => prev + 5);
  };

  return (
    <div>
      <h2>{count}</h2>

      <button onClick={increase}>
        Increase by 5
      </button>
    </div>
  );
}

export default CounterPrev;