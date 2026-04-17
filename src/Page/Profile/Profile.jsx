import React, { useState } from "react";
import "./Profile.css";

export default function Profile() {
  const storedUser = JSON.parse(localStorage.getItem("user"));

  const [isEditing, setIsEditing] = useState(false);
  const [fullName, setFullName] = useState(storedUser?.fullName || "");
  const [email, setEmail] = useState(storedUser?.email || "");
  const [password, setPassword] = useState(storedUser?.password || "");
  const [profilePic, setProfilePic] = useState(storedUser?.profilePic || "");

  const handleSave = () => {
const updatedUser = { ...storedUser, fullName, email, password, profilePic };

    localStorage.setItem("user", JSON.stringify(updatedUser));

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const updatedUsers = users.map((u) =>
      u.email === storedUser.email ? updatedUser : u
    );

    localStorage.setItem("users", JSON.stringify(updatedUsers));

    setIsEditing(false);
  };

  return (
    <div className="profile-container">
      <div className="profile-avatar-big">
  {profilePic ? (
    <img src={profilePic} alt="profile" />
  ) : (
    <span> USER PROFILE👤</span>
  )}
</div>


      <div className="profile-card">
        {isEditing ? (
          <>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Full Name"
              className="profile-input"
            />

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="profile-input"
            />

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="New Password"
              className="profile-input"
            />
            <label className="upload-label">
  📷 Change Profile Photo
  <input
    type="file"
    accept="image/*"
    onChange={(e) => {
      const file = e.target.files[0];
      const reader = new FileReader();

      reader.onloadend = () => {
        setProfilePic(reader.result);
      };

      if (file) reader.readAsDataURL(file);
    }}
  />
</label>

            <button onClick={handleSave} className="profile-btn save-btn">
              Save
            </button>

            <button
              onClick={() => setIsEditing(false)}
              className="profile-btn cancel-btn"
            >
              Cancel
            </button>
          </>
        ) : (
          <div className="profile-info">
            <p><strong>Name:</strong> {storedUser?.fullName}</p>
            <p><strong>Email:</strong> {storedUser?.email}</p>
            <p><strong>Password:</strong> ******</p>


            <button
              onClick={() => setIsEditing(true)}
              className="profile-btn edit-btn"
            >
              Edit Profile
            </button>
          </div>
        )}
      </div>
    </div>
  );
}