import { useState } from "react";

function Register() {
  // Store the registration details as the user types.
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // Prevent the page from refreshing when the form is submitted.
  function handleSubmit(event) {
    event.preventDefault();
  }
  return (
    <section className="registration">
      <h2>Create your account</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Full name</label>
        <input type="text" id="name" name="name" value={name} onChange={(event) => setName(event.target.value)} required />
        <label htmlFor="email">Email address</label>
        <input type="email" id="email" name="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        <label htmlFor="username">Username</label>
        <input type="text" id="username" name="username" value={username} onChange={(event) => setUsername(event.target.value)} required />
        <label htmlFor="password">Password</label>
        <input type="password" id="password" name="password"  value={password} onChange={(event) => setPassword(event.target.value)}  required />

        <button type="submit">Create account</button>
      </form>
    </section>
  )
}

export default Register
