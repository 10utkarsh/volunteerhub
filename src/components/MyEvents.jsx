import { useEffect, useState } from "react";

export default function MyEvents() {
  const [events, setEvents] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetch(`http://localhost:8080/api/participation/my-events/${user.id}`)
      .then((res) => res.json())
      .then(setEvents)
      .catch(console.error);
  }, [user.id]);

  const statusStyles = {
    PENDING: "bg-yellow-100 text-yellow-700",
    APPROVED: "bg-green-100 text-green-700",
    REJECTED: "bg-red-100 text-red-700",
    CANCELLED: "bg-gray-100 text-gray-600",
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          My Events
        </h1>
        <p className="text-gray-600 mt-1">
          Track your volunteer applications and participation
        </p>
      </div>

      {/* Events List */}
      {events.length === 0 ? (
        <div className="bg-white p-6 rounded-xl shadow-sm border text-gray-600">
          You haven’t applied to any events yet.
        </div>
      ) : (
        <div className="space-y-4">
          {events.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-sm border p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
            >
              {/* Event Info */}
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-gray-900">
                  {item.event.title}
                </h3>

                <div className="text-sm text-gray-500 space-y-1">
                  <p>
                    📍 {item.event.city}, {item.event.area}
                  </p>
                  <p>
                    📅 {item.event.startDate} → {item.event.endDate}
                  </p>
                </div>
              </div>

              {/* Status + Action */}
              <div className="flex items-center gap-4">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyles[item.status]}`}
                >
                  {item.status}
                </span>

                {item.status === "PENDING" && (
                  <button
                    className="text-sm text-red-600 hover:underline"
                    onClick={() =>
                      alert("Cancel logic will be wired next 🚀")
                    }
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
