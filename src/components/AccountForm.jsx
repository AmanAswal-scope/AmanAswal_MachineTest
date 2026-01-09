import { useState } from "react";
import game from "../assets/images/game.png";
import "../styles/global.css";

function AccountForm() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    username: "",
    dob: "",
    email: "",
    phone: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="row align-items-center">
      {/* LEFT PROFILE */}
      <div className="col-md-4 text-center">
        <div className="profile-card">
          <div className="hex-avatar">
            <img
              src={game}
              alt="profile"
            />
          </div>

          <h6 className="text-pink mt-3">First Last</h6>
          <small className="text-pink mt-3">Name</small>
        </div>
      </div>

      {/* RIGHT FORM */}
      <div className="col-md-8">
        <div className="account-form-grid">
          {/* Row 1 */}
          <div className="form-line left">
            <span className="dot"></span>
            <input
              name="firstName"
              placeholder="First Name"
              value={form.firstName}
              onChange={handleChange}
            />
          </div>

          <div className="form-line right">
            <input
              name="lastName"
              placeholder="Last Name"
              value={form.lastName}
              onChange={handleChange}
            />
            <span className="dot"></span>
          </div>

          {/* Row 2 */}
          <div className="form-line left">
            <span className="dot"></span>
            <input
              name="username"
              placeholder="User Name"
              value={form.username}
              onChange={handleChange}
            />
          </div>

          <div className="form-line right">
            <input
              type="date"
              name="dob"
              value={form.dob}
              onChange={handleChange}
            />
            <span className="dot"></span>
          </div>

          {/* Row 3 */}
          <div className="form-line left">
            <span className="dot"></span>
            <input
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-line right">
            <input
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
            />
            <span className="dot"></span>
          </div>
        </div>

        {/* BUTTON */}
        <div className="text-end mt-4">
          <button className="btn btn-pink">
            Play Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default AccountForm;
