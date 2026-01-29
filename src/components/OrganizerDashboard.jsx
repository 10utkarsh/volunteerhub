export default function OrganizerDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="space-y-10">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Organizer Dashboard
        </h1>
        <p className="text-gray-600 mt-1">
          Welcome back, {user?.name}! 👋
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <p className="text-sm text-gray-500">Events Created</p>
          <p className="text-3xl font-bold text-purple-600 mt-2">—</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border p-6">
          <p className="text-sm text-gray-500">Total Applicants</p>
          <p className="text-3xl font-bold text-blue-600 mt-2">—</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border p-6">
          <p className="text-sm text-gray-500">Approved Volunteers</p>
          <p className="text-3xl font-bold text-green-600 mt-2">—</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border p-6">
          <p className="text-sm text-gray-500">Upcoming Events</p>
          <p className="text-3xl font-bold text-orange-600 mt-2">—</p>
        </div>
      </div>

      {/* Activity Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Volunteer Participation */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">
            Volunteer Participation
          </h2>
          <p className="text-sm text-gray-600">
            Track how many volunteers are applying and getting approved
            for your events.
          </p>
        </div>

        {/* Event Progress */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">
            Event Progress
          </h2>
          <p className="text-sm text-gray-600">
            Monitor the status and completion of your events.
          </p>
        </div>
      </div>

      {/* Completion Info */}
      <div className="bg-white rounded-xl shadow-sm border p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-2">
          Event Completion
        </h2>
        <p className="text-sm text-gray-600">
          Completed events and overall impact will be shown here.
        </p>
      </div>
    </div>
  );
}
