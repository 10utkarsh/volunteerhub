export default function VolunteerDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  // Temporary static counts (we’ll connect backend later)
  const stats = [
    {
      title: "Available Events",
      count: 12,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      title: "Applied Events",
      count: 5,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      title: "Approved Events",
      count: 3,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      title: "Pending Requests",
      count: 2,
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Volunteer Dashboard
        </h1>
        <p className="text-gray-600 mt-1">
          Welcome back, {user?.name}! 👋
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((item) => (
          <div
            key={item.title}
            className={`rounded-xl p-6 shadow-sm border bg-white hover:shadow-md transition`}
          >
            <p className="text-sm text-gray-500">{item.title}</p>
            <p className={`text-4xl font-bold mt-2 ${item.color}`}>
              {item.count}
            </p>
          </div>
        ))}
      </div>

      {/* Quick Info Section */}
      <div className="bg-white rounded-xl shadow-sm border p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-2">
          What you can do next
        </h2>
        <ul className="list-disc list-inside text-gray-600 space-y-1">
          <li>Browse and apply to new volunteer events</li>
          <li>Track your application status</li>
          <li>View approved events you’ve joined</li>
        </ul>
      </div>
    </div>
  );
}
