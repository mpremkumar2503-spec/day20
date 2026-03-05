import { useState } from "react";

function ArrayPrev() {

  const [numbers, setNumbers] = useState([]);

  const addNumber = () => {
    setNumbers(prev => [...prev, prev.length + 1]);
  };

  return (
    <div>

      <button onClick={addNumber}>
        Add Number
      </button>

      {numbers.map((num, index) => (
        <p key={index}>{num}</p>
      ))}

    </div>
  );
}

export default ArrayPrev;