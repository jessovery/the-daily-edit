import { useContext } from "react";
import { UserContext } from "../UserContext";

function Dashboard() {
  // Access the logged-in user's information.
  const { user } = useContext(UserContext);

  return (
    <section className="dashboard">
      <h2>Welcome, {user.name}</h2>
      <h3>Upcoming events</h3>
      <p>You have no upcoming events.</p>
    </section>
  );
}

export default Dashboard;