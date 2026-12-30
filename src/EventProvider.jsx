import { useState } from "react";
import { EventContext } from "./EventContext";

// Manage events across the application.
export const EventProvider = ({ children }) => {
  // Store events in an empty array initially.
  const [events, setEvents] = useState([]);

  // Share events with the components inside the provider.
  return (
    <EventContext.Provider value={{ events, setEvents }}>
      {children}
    </EventContext.Provider>
  );
};
