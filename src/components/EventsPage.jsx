import { useEffect, useState } from "react";

function EventsPage() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/events/all")
      .then(res => res.json())
      .then(data => setEvents(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div
      style={{
        padding: "40px",
        backgroundColor: "#f4f6f8",
        minHeight: "100vh",
        color: "#111"
      }}
    >
      <h1>All Events</h1>

      {events.length === 0 && <p>No events found</p>}

      {events.map(event => (
        <div
          key={event.id}
          style={{
            background: "white",
            padding: "20px",
            marginBottom: "15px",
            borderRadius: "10px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
          }}
        >
          <h3>{event.title}</h3>
          <p>{event.description}</p>
          <p><b>Location:</b> {event.location}</p>
        </div>
      ))}
    </div>
  );
}

export default EventsPage;
