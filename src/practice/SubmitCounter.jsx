import { useState } from "react";

function SubmitCounter() {

  const [count, setCount] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();

    setCount(prev => prev + 1);
  };

  return (
    <div>

      <form onSubmit={handleSubmit}>
        <button type="submit">Submit Form</button>
      </form>

      <h3>Submitted: {count} times</h3>

    </div>
  );
}

export default SubmitCounter;