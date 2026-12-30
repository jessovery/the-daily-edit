import Register from "./pages/Register.jsx";
import "./App.css";
import { useState, useContext } from "react";
import { UserContext } from "./UserContext";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";

function App() {
  // Access the currently logged-in user.
  const { user } = useContext(UserContext);
  // Keep track of which page the user is viewing.
  const [page, setPage] = useState("register");
  // Display a personalised greeting after successful login.
  if (user) {
    return (
      <main>
        <h1>The Daily Edit</h1>
        <Dashboard />
      </main>
    );
  }
  return (
    <main>
      <h1>The Daily Edit</h1>
      <nav>
        <button onClick={() => setPage("register")}>Register</button>

        <button onClick={() => setPage("login")}>Login</button>
      </nav>
      {page === "register" && <Register />}
      {page === "login" && <Login />}
    </main>
  );
}

export default App;
