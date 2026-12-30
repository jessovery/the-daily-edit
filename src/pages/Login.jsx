import { useState, useContext } from "react";
import { UserContext } from "../UserContext";

function Login({ onLogin }) {
  // Access registered accounts and update the logged-in user.
  const { registeredUsers, setUser } = useContext(UserContext);

  // Store the login details.
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // Store login error messages.
  const [error, setError] = useState("");

  // Handle the login form submission.
  function handleSubmit(event) {
    event.preventDefault();

    // Clear previous login errors.
    setError("");

    // Check the login details against registered accounts.
    for (let i = 0; i < registeredUsers.length; i++) {
      const account = registeredUsers[i];

      if (
        account.username === username.trim() &&
        account.password === password
      ) {
        // Store the logged-in user's details.
        setUser({
          name: account.name,
          email: account.email,
          username: account.username,
        });
        onLogin();
        return;
      }
    }

    // Display an error if no matching account is found.
    setError("Incorrect username or password.");
  }

  return (
    <section className="registration">
      <div className="print" aria-hidden="true"></div>
      <div className="account">
        <p className="label">Personal event planner</p>
        <h2>Log in to your account</h2>

        <form onSubmit={handleSubmit}>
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
            autoComplete="off"
            type="password"
            id="password"
            name="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />

          {error && <p role="alert">{error}</p>}

          <button type="submit">Log in</button>
        </form>
        <p className="note">
          Practice account only. Use a made-up password. Refreshing clears all
          accounts and events.
        </p>
      </div>
    </section>
  );
}

export default Login;
