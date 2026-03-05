import { useState } from "react";

function BatchUpdate() {

  const [count, setCount] = useState(0);

  const update = () => {
    setCount(prev => prev + 1);
    setCount(prev => prev + 1);
    setCount(prev => prev + 1);
  };

  return (
    <div>

      <h2>{count}</h2>

      <button onClick={update}>
        Add 3
      </button>

    </div>
  );
}

export default BatchUpdate;