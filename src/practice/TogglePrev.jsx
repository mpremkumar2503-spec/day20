import { useState } from "react";

function TogglePrev() {

  const [isVisible, setVisible] = useState(true);

  const toggle = () => {
    setVisible(prev => !prev);
  };

  return (
    <div>

      {isVisible && <h2>Hello React</h2>}

      <button onClick={toggle}>
        Toggle
      </button>

    </div>
  );
}

export default TogglePrev;