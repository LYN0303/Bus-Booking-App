import React from "react";
import { useSelector } from "react-redux";
import PageTitle from "../components/PageTitle";

function Profile() {
  const { user } = useSelector((state) => state.users);

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="profile-container">
      <PageTitle title="My Profile" />
      
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div className="profile-info">
            <h2>{user.name}</h2>
            <p>{user.isAdmin ? "Administrator" : "User"}</p>
          </div>
        </div>

        <div className="profile-details">
          <div className="profile-detail-item">
            <div className="profile-detail-label">Full Name</div>
            <div className="profile-detail-value">{user.name}</div>
          </div>

          <div className="profile-detail-item">
            <div className="profile-detail-label">Email Address</div>
            <div className="profile-detail-value">{user.email}</div>
          </div>

          <div className="profile-detail-item">
            <div className="profile-detail-label">Account Type</div>
            <div className="profile-detail-value">
              {user.isAdmin ? "Administrator" : "Standard User"}
            </div>
          </div>

          <div className="profile-detail-item">
            <div className="profile-detail-label">Member Since</div>
            <div className="profile-detail-value">
              {new Date(user.createdAt || Date.now()).toLocaleDateString('fr-FR', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;