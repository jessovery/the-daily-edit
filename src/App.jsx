import { useState, useContext } from "react";
import { UserContext } from "./UserContext";
import Register from "./pages/Register.jsx";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import AddEvent from "./pages/AddEvent.jsx";
import Help from "./pages/Help.jsx";
import "./App.css";

function App() {
  const { user, setUser } = useContext(UserContext);
  const [page, setPage] = useState("register");
  const [selectedEvent, setSelectedEvent] = useState(null);

  // Only the edit page needs a copy of an existing event.
  function showPage(nextPage) {
    setSelectedEvent(null);
    setPage(nextPage);
    window.scrollTo(0, 0);
  }

  function editEvent(item) {
    setSelectedEvent(item);
    setPage("edit");
    window.scrollTo(0, 0);
  }

  function logOut() {
    setUser(null);
    showPage("login");
  }

  return (
    <>
      <header>
        <div className="bar">
          <h1>
            The Daily <em>Edit</em>
          </h1>
          <nav aria-label="Main">
            {user && (
              <>
                <button
                  className={page === "dashboard" ? "active" : ""}
                  onClick={() => showPage("dashboard")}
                >
                  Dashboard
                </button>
                <button
                  className={page === "add" ? "active" : ""}
                  onClick={() => showPage("add")}
                >
                  Add event
                </button>
              </>
            )}
            {!user && (
              <>
                <button
                  className={page === "register" ? "active" : ""}
                  onClick={() => showPage("register")}
                >
                  Register
                </button>
                <button
                  className={page === "login" ? "active" : ""}
                  onClick={() => showPage("login")}
                >
                  Log in
                </button>
              </>
            )}
            <button
              className={page === "help" ? "active" : ""}
              onClick={() => showPage("help")}
            >
              Help
            </button>
            {user && <button onClick={logOut}>Log out</button>}
          </nav>
        </div>
      </header>
      <main>
        {page === "help" && <Help />}
        {!user && page === "register" && <Register />}
        {!user && page === "login" && (
          <Login onLogin={() => showPage("dashboard")} />
        )}
        {user && page === "dashboard" && (
          <Dashboard onEdit={editEvent} onAdd={() => showPage("add")} />
        )}
        {user && (page === "add" || page === "edit") && (
          <AddEvent
            key={page}
            selectedEvent={selectedEvent}
            onClose={() => showPage("dashboard")}
          />
        )}
      </main>
    </>
  );
}

export default App;
