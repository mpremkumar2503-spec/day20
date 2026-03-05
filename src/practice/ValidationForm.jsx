import { useState } from "react";

function ValidationForm() {

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      setError("All fields required");
      return;
    }

    if (!form.email.includes("@")) {
      setError("Invalid email");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must be 6 characters");
      return;
    }

    setError("Form Submitted Successfully");
  };

  return (
    <form onSubmit={handleSubmit}>

      <input name="email" placeholder="Email" onChange={handleChange}/>
      <input name="password" placeholder="Password" onChange={handleChange}/>

      <button type="submit">Submit</button>

      <p>{error}</p>

    </form>
  );
}

export default ValidationForm;