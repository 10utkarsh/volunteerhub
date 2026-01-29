import { useEffect, useState } from "react";

export default function Applicants() {
  const [applications, setApplications] = useState([]);
  const user = JSON.parse(localStorage.getItem("user") || "null");

  useEffect(() => {
    if (!user?.id) return;

    fetch(`http://localhost:8080/api/events/organizer/${user.id}`)
      .then((res) => res.json())
      .then(async (events) => {
        const all = [];

        for (const event of events) {
          const res = await fetch(
            `http://localhost:8080/api/participation/event/${event.id}`
          );
          const data = await res.json();

          data.forEach((p) => {
            all.push({
              ...p,
              eventTitle: event.title,
            });
          });
        }

        setApplications(all);
      });
  }, []);

  const markAttendance = async (id, attended) => {
    try {
      await fetch(
        `http://localhost:8080/api/participation/attendance/${id}?attended=${attended}`,
        { method: "PUT" }
      );

      setApplications((prev) =>
        prev.map((a) =>
          a.id === id ? { ...a, attended } : a
        )
      );
    } catch (err) {
      alert("Failed to mark attendance");
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Applicants</h2>

      {applications.length === 0 && <p>No applicants yet</p>}

      {applications.map((a) => (
        <div
          key={a.id}
          className="bg-white p-4 rounded-lg shadow flex justify-between items-center"
        >
          <div>
            <p className="font-semibold">
              {a.volunteer?.name}
            </p>

            <p className="text-sm text-gray-600">
              Event: {a.eventTitle}
            </p>

            <span
              className={`inline-block mt-1 px-2 py-1 text-xs rounded ${
                a.status === "APPROVED"
                  ? "bg-green-100 text-green-700"
                  : a.status === "REJECTED"
                  ? "bg-red-100 text-red-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {a.status}
            </span>
          </div>

          {/* ATTENDANCE ACTIONS */}
          {a.status === "APPROVED" && (
            <div className="flex gap-2">
              <button
                disabled={a.attended !== null}
                onClick={() => markAttendance(a.id, true)}
                className={`px-3 py-1 rounded text-white ${
                  a.attended === true
                    ? "bg-green-600"
                    : "bg-green-500 hover:bg-green-600"
                }`}
              >
                Present
              </button>

              <button
                disabled={a.attended !== null}
                onClick={() => markAttendance(a.id, false)}
                className={`px-3 py-1 rounded text-white ${
                  a.attended === false
                    ? "bg-red-600"
                    : "bg-red-500 hover:bg-red-600"
                }`}
              >
                Absent
              </button>
            </div>
          )}

          {/* ATTENDANCE STATUS */}
          {a.attended !== null && (
            <span
              className={`text-sm font-semibold ${
                a.attended
                  ? "text-green-600"
                  : "text-red-600"
              }`}
            >
              {a.attended ? "Attended" : "Absent"}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
