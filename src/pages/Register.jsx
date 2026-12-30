import { useState, useContext } from "react";
import { UserContext } from "../UserContext";

function Register() {
  // Access registered users from the shared user context.
  const { registeredUsers, setRegisteredUsers } = useContext(UserContext);
  // Store the registration details as the user types.
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // Store validation messages to display to the user.
  const [error, setError] = useState("");
  // Store a message when registration is successful.
  const [success, setSuccess] = useState("");

  // Prevent the page from refreshing when the form is submitted.
  function handleSubmit(event) {
    event.preventDefault();
    // Clear previous errors before checking the form again.
    setError("");
    setSuccess("");
    // Check that the name is not empty or only spaces.
    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }
    // Prevent users from registering with a username consisting only of spaces.
    if (!username.trim()) {
      setError("Please enter a valid username");
      return;
    }

    // Prevent users from registering with a password consisting only of spaces.
    if (!password.trim()) {
      setError("Please enter a valid password");
      return;
    }

    // Check whether the username is already registered.
    for (let i = 0; i < registeredUsers.length; i++) {
      if (registeredUsers[i].username === username.trim()) {
        setError("This username is already taken.");
        return;
      }
    }
    // Create an object containing the new user's details.
    const newUser = {
      name: name.trim(),
      email: email.trim(),
      username: username.trim(),
      password: password,
    };

    // Add the new user without changing the original array.
    setRegisteredUsers([...registeredUsers, newUser]);

    // Confirm that the account has been created.
    setSuccess("Your account has been created successfully");

    // Clear the form after successful registration.
    setName("");
    setEmail("");
    setUsername("");
    setPassword("");
  }
  return (
    <section className="registration">
      <h2>Create your account</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Full name</label>
        <input
          type="text"
          id="name"
          name="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />
        <label htmlFor="email">Email address</label>
        <input
          type="email"
          id="email"
          name="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
        <label htmlFor="username">Username</label>
        <input
          type="text"
          id="username"
          name="username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          required
        />
        <label htmlFor="password">Password</label>
        <input
          type="password"
          id="password"
          name="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        {error && <p>{error}</p>}
        {success && <p>{success}</p>}

        <button type="submit">Create account</button>
      </form>
    </section>
  );
}

export default Register;
