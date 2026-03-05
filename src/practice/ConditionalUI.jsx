import { useState } from "react";

function ConditionalUI() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>

      {isLoggedIn && <h2>Welcome User</h2>}
      {!isLoggedIn && <h2>Please Login</h2>}

      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        Toggle Login
      </button>

    </div>
  );
}

export default ConditionalUI;