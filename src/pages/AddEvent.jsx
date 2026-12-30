import { useState, useContext } from "react";
import { EventContext } from "../EventContext";
import { UserContext } from "../UserContext";

function AddEvent({ selectedEvent, onClose }) {
  // Access the logged-in user and the shared events array.
  const { user } = useContext(UserContext);
  const { events, setEvents } = useContext(EventContext);

  // Keep the draft separate from the events saved in Context.
  const [eventName, setEventName] = useState(
    selectedEvent ? selectedEvent.eventName : "",
  );
  const [date, setDate] = useState(selectedEvent ? selectedEvent.date : "");
  const [time, setTime] = useState(selectedEvent ? selectedEvent.time : "");
  const [description, setDescription] = useState(
    selectedEvent ? selectedEvent.description : "",
  );
  const [location, setLocation] = useState(
    selectedEvent ? selectedEvent.location : "",
  );

  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (!eventName.trim()) {
      setError("Please enter an event name.");
      return;
    }

    // Keep the same ID when editing so only the selected event changes.
    const newEvent = {
      id: selectedEvent ? selectedEvent.id : Date.now(),
      username: user.username,
      eventName: eventName.trim(),
      date: date,
      time: time,
      description: description.trim(),
      location: location.trim(),
    };

    if (selectedEvent) {
      const updatedEvents = events.map((item) => {
        if (item.id === selectedEvent.id && item.username === user.username) {
          return newEvent;
        }
        return item;
      });
      setEvents(updatedEvents);
    } else {
      setEvents([...events, newEvent]);
    }
    onClose();
  }

  return (
    <section className="event-form">
      <p className="label">My agenda</p>
      <h2>{selectedEvent ? "Edit event" : "Add event"}</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="eventName">Event name</label>
        <input
          type="text"
          id="eventName"
          name="eventName"
          value={eventName}
          onChange={(event) => setEventName(event.target.value)}
          required
        />

        <label htmlFor="date">Date</label>
        <input
          type="date"
          id="date"
          name="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          required
        />

        <label htmlFor="time">Time</label>
        <input
          type="time"
          id="time"
          name="time"
          value={time}
          onChange={(event) => setTime(event.target.value)}
          required
        />

        <label htmlFor="description">Description (optional)</label>
        <textarea
          id="description"
          name="description"
          rows="3"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />

        <label htmlFor="location">Location (optional)</label>
        <input
          type="text"
          id="location"
          name="location"
          value={location}
          onChange={(event) => setLocation(event.target.value)}
        />

        {error && <p role="alert">{error}</p>}
        <div className="actions">
          <button type="submit">
            {selectedEvent ? "Save changes" : "Save event"}
          </button>
          <button type="button" className="secondary" onClick={onClose}>
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}

export default AddEvent;
