import { useState } from "react";

function MultiInputForm() {

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div>

      <input name="username" placeholder="Username" onChange={handleChange}/>
      <input name="email" placeholder="Email" onChange={handleChange}/>
      <input name="password" placeholder="Password" onChange={handleChange}/>

      <h3>{form.username}</h3>
      <h3>{form.email}</h3>
      <h3>{form.password}</h3>

    </div>
  );
}

export default MultiInputForm;