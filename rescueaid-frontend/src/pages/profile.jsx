import { Link } from "react-router-dom";
import "../App.css";

function Profile() {
  return (
    <div className="profile-page">
      {/* Header */}
      <div className="profile-header">
        <h1>My Profile</h1>
        <p>Manage your personal information and account details.</p>
      </div>

      {/* Profile Card */}
      <div className="profile-card">
        <div className="profile-avatar">👤</div>

        <h2>Personal Information</h2>
        <p className="profile-subtitle">
          View and manage your RescueAid account.
        </p>

        <div className="profile-form">
          <div className="profile-field">
            <label>Username</label>
            <input type="text" placeholder="Username" disabled />
          </div>

          <div className="profile-field">
            <label>First Name</label>
            <input type="text" placeholder="First Name" />
          </div>

          <div className="profile-field">
            <label>Last Name</label>
            <input type="text" placeholder="Last Name" />
          </div>

          <div className="profile-field">
            <label>Email Address</label>
            <input type="email" placeholder="Email Address" />
          </div>

          <div className="profile-field">
            <label>Phone Number</label>
            <input type="text" placeholder="Phone Number" />
          </div>

          <div className="profile-field full-width">
            <label>Address</label>
            <textarea placeholder="Enter your address" rows="3" />
          </div>

          <div className="profile-field full-width">
            <label>Date of Birth</label>
            <input
              type="date"
              name="date_of_birth"
              max={new Date().toISOString().split("T")[0]}
              required
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="profile-actions">
          <button className="profile-save-btn">Save Changes</button>

          <Link to="/" className="profile-back-btn">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Profile;
