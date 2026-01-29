import { useState } from "react";

export default function CreateEvent() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [form, setForm] = useState({
    title: "",
    category: "",
    description: "",

    startDate: "",
    endDate: "",
    startTime: "",
    endTime: "",

    locationName: "",
    address: "",
    city: "",
    area: "",
    mapLink: "",

    requiredVolunteers: "",
    skills: "",
    minAge: "",
    genderPreference: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitEvent = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(
        `http://localhost:8080/api/events/create/${user.id}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );

      if (!res.ok) throw new Error("Failed");

      alert("✅ Event created successfully");
    } catch {
      alert("❌ Failed to create event");
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">Create Event</h2>

      <form
        onSubmit={submitEvent}
        className="bg-white rounded-xl shadow p-8 space-y-8"
      >
        {/* BASIC INFO */}
        <section>
          <h3 className="text-xl font-semibold mb-4">Basic Information</h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              name="title"
              placeholder="Event Title"
              className="input"
              onChange={handleChange}
              required
            />

            <select
              name="category"
              className="input"
              onChange={handleChange}
              required
            >
              <option value="">Select Category</option>
              <option>Cleanup</option>
              <option>Disaster Relief</option>
              <option>Infrastructure</option>
              <option>Awareness Program</option>
            </select>

            <textarea
              name="description"
              placeholder="Event Description"
              className="input md:col-span-3"
              rows="3"
              onChange={handleChange}
              required
            />
          </div>
        </section>

        {/* DATE & TIME */}
        <section>
          <h3 className="text-xl font-semibold mb-4">Date & Time</h3>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <input type="date" name="startDate" className="input" onChange={handleChange} />
            <input type="date" name="endDate" className="input" onChange={handleChange} />
            <input type="time" name="startTime" className="input" onChange={handleChange} />
            <input type="time" name="endTime" className="input" onChange={handleChange} />
          </div>
        </section>

        {/* LOCATION */}
        <section>
          <h3 className="text-xl font-semibold mb-4">Location</h3>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <input name="locationName" placeholder="Location Name" className="input" onChange={handleChange} />
            <input name="address" placeholder="Address" className="input" onChange={handleChange} />
            <input name="city" placeholder="City" className="input" onChange={handleChange} />
            <input name="area" placeholder="Area / Zone" className="input" onChange={handleChange} />
            <input name="mapLink" placeholder="Map Link (optional)" className="input" onChange={handleChange} />
          </div>
        </section>

        {/* VOLUNTEER REQUIREMENTS */}
        <section>
          <h3 className="text-xl font-semibold mb-4">Volunteer Requirements</h3>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <input
              type="number"
              name="requiredVolunteers"
              placeholder="Required Volunteers"
              className="input"
              onChange={handleChange}
              required
            />

            <input
              name="skills"
              placeholder="Skills Required (optional)"
              className="input"
              onChange={handleChange}
            />

            <input
              type="number"
              name="minAge"
              placeholder="Minimum Age"
              className="input"
              onChange={handleChange}
            />

            <select
              name="genderPreference"
              className="input"
              onChange={handleChange}
            >
              <option value="">Gender Preference</option>
              <option>Any</option>
              <option>Male</option>
              <option>Female</option>
            </select>
          </div>
        </section>

        {/* SUBMIT */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="bg-purple-600 text-white px-8 py-3 rounded-lg hover:bg-purple-700 transition font-semibold"
          >
            Create Event
          </button>
        </div>
      </form>
    </div>
  );
}
