import { Routes, Route, Navigate } from "react-router-dom";
import Attendance from "./components/Attendance";

import Login from "./components/Login";
import Register from "./components/Register";
import ProtectedRoute from "./components/ProtectedRoute";

// Organizer
import Organizer from "./components/Organizer";
import OrganizerDashboard from "./components/OrganizerDashboard";
import CreateEvent from "./components/CreateEvent";
import Applicants from "./components/Applicants";

// Volunteer
import Volunteer from "./components/Volunteer";
import VolunteerDashboard from "./components/VolunteerDashboard";
import AvailableEvents from "./components/AvailableEvents";
import MyEvents from "./components/MyEvents";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/organizer"
        element={
          <ProtectedRoute role="ORGANIZER">
            <Organizer />
          </ProtectedRoute>
          
        }
      >

        <Route index element={<OrganizerDashboard />} />
        <Route path="create" element={<CreateEvent />} />
        <Route path="applicants" element={<Applicants />} />
        <Route path="attendance" element={<Attendance />} />

      </Route>

      <Route
        path="/volunteer"
        element={
          <ProtectedRoute role="VOLUNTEER">
            <Volunteer />
          </ProtectedRoute>
        }
      >
        <Route index element={<VolunteerDashboard />} />
        <Route path="events" element={<AvailableEvents />} />
        <Route path="my-events" element={<MyEvents />} />
      </Route>

      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
}
