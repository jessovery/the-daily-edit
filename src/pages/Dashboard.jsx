import { useContext, useState, useEffect } from "react";
import { UserContext } from "../UserContext";
import { EventContext } from "../EventContext";

// Read the date and time together in the user's local time zone.
function eventDate(item) {
  return new Date(item.date + "T" + item.time);
}

function Dashboard({ onAdd, onEdit }) {
  const { user } = useContext(UserContext);
  const { events, setEvents } = useContext(EventContext);
  const [showPast, setShowPast] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [now, setNow] = useState(() => Date.now());

  // Keep the agenda current if the dashboard stays open.
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(timer);
  }, []);

  // Filter first so sorting this list never changes the shared array.
  const userEvents = events.filter((item) => item.username === user.username);
  const upcoming = userEvents.filter((item) => eventDate(item) >= now);
  const past = userEvents.filter((item) => eventDate(item) < now);
  upcoming.sort((a, b) => eventDate(a) - eventDate(b));
  past.sort((a, b) => eventDate(b) - eventDate(a));
  const visibleEvents = showPast ? past : upcoming;

  function deleteEvent(id) {
    // Keep all other events, including those belonging to other users.
    setEvents(
      events.filter(
        (item) => item.id !== id || item.username !== user.username,
      ),
    );
    setDeleteId(null);
  }

  return (
    <section className="dashboard">
      <div className="intro">
        <div>
          <p className="label">My agenda</p>
          <h2>
            Welcome, <em>{user.name}</em>
          </h2>
          <p className="note">
            Your plans are saved until you refresh this page.
          </p>
        </div>
        <button onClick={onAdd}>Add event</button>
      </div>
      <div className="list-heading">
        <h3>{showPast ? "Past events" : "Upcoming events"}</h3>
        <button
          className="text-button"
          onClick={() => {
            setShowPast(!showPast);
            setDeleteId(null);
          }}
        >
          {showPast ? "View upcoming" : "View past"}
        </button>
      </div>
      {visibleEvents.length === 0 && (
        <p className="empty">
          {showPast
            ? "You have no past events."
            : "You have no upcoming events. Select Add event to plan your first one."}
        </p>
      )}
      {visibleEvents.map((item) => {
        const date = eventDate(item);
        return (
          <article key={item.id}>
            <div className="date">
              <strong>{date.getDate()}</strong>
              {date.toLocaleDateString("en-GB", {
                month: "short",
                year: "numeric",
              })}
            </div>
            <div className="details">
              <p className="label">
                {date.toLocaleDateString("en-GB", { weekday: "long" })} ·{" "}
                {item.time}
              </p>
              <h4>{item.eventName}</h4>
              {item.location && (
                <p>
                  <strong>Location</strong> {item.location}
                </p>
              )}
              {item.description && <p>{item.description}</p>}
            </div>
            {deleteId === item.id ? (
              <div className="actions">
                <span>Delete this event?</span>
                <button className="danger" onClick={() => deleteEvent(item.id)}>
                  Confirm delete
                </button>
                <button
                  className="text-button"
                  onClick={() => setDeleteId(null)}
                >
                  Cancel
                </button>
              </div>
            ) : (
              <div className="actions">
                <button className="secondary" onClick={() => onEdit(item)}>
                  Edit
                </button>
                <button
                  className="text-button"
                  onClick={() => setDeleteId(item.id)}
                >
                  Delete
                </button>
              </div>
            )}
          </article>
        );
      })}
    </section>
  );
}

export default Dashboard;
