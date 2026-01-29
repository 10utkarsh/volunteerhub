import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "VOLUNTEER",
    contactNumber: "",
    gender: "",
    age: "",
    city: "",
  });

  const [msg, setMsg] = useState("");

  const submit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:8080/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (!res.ok) {
      setMsg(await res.text());
      return;
    }

    setMsg("Registered successfully ✅");
    setTimeout(() => navigate("/login"), 1000);
  };

  return (
    <div className="page">
      <div className="auth-box">
        <h2>Register</h2>

        <form onSubmit={submit} className="space-y-3">
          <input
            placeholder="Name"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />

          <input
            type="email"
            placeholder="Email"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />

          <input
            placeholder="Contact Number"
            onChange={(e) =>
              setForm({ ...form, contactNumber: e.target.value })
            }
            required
          />

          <input
            type="number"
            placeholder="Age"
            onChange={(e) => setForm({ ...form, age: e.target.value })}
            required
          />

          <input
            placeholder="City"
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            required
          />

          <select
            onChange={(e) => setForm({ ...form, gender: e.target.value })}
            required
          >
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>

          <select
            onChange={(e) => setForm({ ...form, role: e.target.value })}
          >
            <option value="VOLUNTEER">Volunteer</option>
            <option value="ORGANIZER">Organizer</option>
          </select>

          <button>Register</button>
        </form>

        {msg && <p className="error">{msg}</p>}

        <p className="switch">
          Already registered? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
