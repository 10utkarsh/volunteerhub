import { useEffect, useState } from "react";

export default function Attendance() {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const [records, setRecords] = useState([]);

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
            if (p.status === "APPROVED") {
              all.push({
                ...p,
                eventTitle: event.title,
              });
            }
          });
        }

        setRecords(all);
      });
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">
        Attendance Tracking
      </h1>

      {records.length === 0 && (
        <p>No attendance records yet.</p>
      )}

      {records.map((r) => (
        <div
          key={r.id}
          className="bg-white p-4 rounded-lg shadow flex justify-between items-center"
        >
          <div>
            <p className="font-semibold">
              {r.volunteer?.name}
            </p>
            <p className="text-sm text-gray-600">
              Event: {r.eventTitle}
            </p>
          </div>

          <span
            className={`px-3 py-1 rounded text-sm font-semibold ${
              r.attended === true
                ? "bg-green-100 text-green-700"
                : r.attended === false
                ? "bg-red-100 text-red-700"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            {r.attended === true
              ? "Present"
              : r.attended === false
              ? "Absent"
              : "Not Marked"}
          </span>
        </div>
      ))}
    </div>
  );
}
