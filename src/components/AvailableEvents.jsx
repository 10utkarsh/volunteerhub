import { useEffect, useState } from "react";

export default function AvailableEvents() {
  const [events, setEvents] = useState([]);
  const [appliedEvents, setAppliedEvents] = useState([]);
  const [loadingId, setLoadingId] = useState(null);

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const volunteerId = user?.id;

  // 🔹 Load all events
  useEffect(() => {
    fetch("http://localhost:8080/api/events/all")
      .then((res) => res.json())
      .then(setEvents)
      .catch(console.error);
  }, []);

  // 🔹 Load already applied events (important!)
  useEffect(() => {
    if (!volunteerId) return;

    fetch(`http://localhost:8080/api/participation/my-events/${volunteerId}`)
      .then((res) => res.json())
      .then((data) => {
        const ids = data.map((p) => p.event.id);
        setAppliedEvents(ids);
      })
      .catch(console.error);
  }, [volunteerId]);

  // 🔹 Apply logic
  const applyForEvent = async (eventId) => {
    if (!volunteerId) {
      alert("Please login as Volunteer");
      return;
    }

    if (appliedEvents.includes(eventId)) {
      alert("You have already applied for this event ✅");
      return;
    }

    setLoadingId(eventId);

    try {
      const res = await fetch(
        `http://localhost:8080/api/participation/join/${volunteerId}/${eventId}`,
        { method: "POST" }
      );

      if (!res.ok) {
        alert("You have already applied for this event ✅");
      } else {
        alert("Applied successfully 🎉");
        setAppliedEvents((prev) => [...prev, eventId]);
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong ❌");
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Available Events
        </h1>
        <p className="text-gray-600 mt-1">
          Browse and apply to volunteer opportunities
        </p>
      </div>

      {/* Events */}
      {events.length === 0 ? (
        <div className="bg-white p-6 rounded-xl shadow border text-gray-600">
          No events available.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => {
            const alreadyApplied = appliedEvents.includes(event.id);

            return (
              <div
                key={event.id}
                className="bg-white rounded-xl shadow border flex flex-col"
              >
                <div className="p-6 flex-1 space-y-3">
                  <h3 className="text-lg font-semibold">
                    {event.title}
                  </h3>

                  <span className="inline-block text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">
                    {event.category}
                  </span>

                  <p className="text-sm text-gray-600">
                    {event.description}
                  </p>

                  <p className="text-sm text-gray-500">
                    📍 {event.city}, {event.area}
                  </p>

                  <p className="text-sm text-gray-500">
                    📅 {event.startDate} → {event.endDate}
                  </p>
                </div>

                <div className="p-4 border-t">
                  <button
                    disabled={alreadyApplied || loadingId === event.id}
                    onClick={() => applyForEvent(event.id)}
                    className={`w-full py-2 rounded-md text-sm font-medium transition
                      ${
                        alreadyApplied
                          ? "bg-gray-400 text-white cursor-not-allowed"
                          : "bg-purple-600 hover:bg-purple-700 text-white"
                      }`}
                  >
                    {alreadyApplied
                      ? "Already Applied"
                      : loadingId === event.id
                      ? "Applying..."
                      : "Apply Now"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
