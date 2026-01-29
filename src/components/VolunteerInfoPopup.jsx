export default function VolunteerInfoPopup({ volunteer }) {
  if (!volunteer) return null;

  return (
    <div className="absolute z-50 bg-white rounded-xl shadow-xl border w-80 p-4">
      <h3 className="text-lg font-semibold mb-3">
        Volunteer Details
      </h3>

      <div className="space-y-1 text-sm text-gray-700">
        <p><b>Name:</b> {volunteer.name}</p>
        <p><b>Email:</b> {volunteer.email}</p>
        <p><b>Phone:</b> {volunteer.contactNumber}</p>
        <p><b>Gender:</b> {volunteer.gender}</p>
        <p><b>Age:</b> {volunteer.age}</p>
        <p><b>City:</b> {volunteer.city}</p>
      </div>
    </div>
  );
}
