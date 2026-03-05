import { useState } from "react";

function ImmutableObject() {

  const [user, setUser] = useState({
    name: "",
    age: ""
  });

  const wrongUpdate = () => {
    user.name = "Prem";
    setUser(user);
  };

  const correctUpdate = () => {
    setUser({
      ...user,
      name: "Prem"
    });
  };

  return (
    <div>

      <h3>Name: {user.name}</h3>
      <h3>Age: {user.age}</h3>

      <button onClick={wrongUpdate}>Wrong Update</button>
      <button onClick={correctUpdate}>Correct Update</button>

    </div>
  );
}

export default ImmutableObject;