import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./profile.css";
import Navbar from "../user/Navbar.jsx";
import { BookIcon, RepoIcon } from "@primer/octicons-react";
import HeatMapProfile from "./HeatMap.jsx";
import { useAuth } from "../../authContext";

const Profile = () => {
  const navigate = useNavigate();
  const [userDetails, setUserDetails] = useState({ username: "username" });
  const { setCurrentUser } = useAuth();

  // Fetch user details on mount
  useEffect(() => {
    const fetchUserDetails = async () => {
      const userId = localStorage.getItem("userId");

      if (userId) {
        try {
          const response = await axios.get(
            `http://localhost:3000/userProfile/${userId}`
          );
          setUserDetails(response.data);
        } catch (err) {
          console.error("Cannot fetch user details: ", err);
        }
      }
    };
    fetchUserDetails();
  }, []);

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    setCurrentUser(null);
    window.location.href = "/auth";
  };

  return (
    <>
      <Navbar />

      {/* ✅ Custom GitHub-style navigation bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          borderBottom: "1px solid #30363d",
          padding: "10px 20px",
          backgroundColor: "#0d1117",
          gap: "25px",
        }}
      >
        <button
          style={{
            background: "none",
            border: "none",
            color: "white",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "15px",
            fontWeight: "500",
            borderBottom: "2px solid white",
            cursor: "pointer",
          }}
        >
          <BookIcon size={16} />
          Overview
        </button>

        <button
          onClick={() => navigate("/repo")}
          style={{
            background: "none",
            border: "none",
            color: "whitesmoke",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "15px",
            fontWeight: "500",
            cursor: "pointer",
          }}
        >
          <RepoIcon size={16} />
          Starred Repositories
        </button>
      </div>

      {/* ✅ Logout Button */}
      <button
        onClick={handleLogout}
        style={{
          position: "fixed",
          bottom: "50px",
          right: "50px",
          backgroundColor: "#1f6feb",
          color: "white",
          border: "none",
          padding: "10px 20px",
          borderRadius: "8px",
          cursor: "pointer",
        }}
        id="logout"
      >
        Logout
      </button>

      {/* ✅ Profile Section */}
      <div className="profile-page-wrapper">
        <div className="user-profile-section">
          <div className="profile-image"></div>

          <div className="name">
            <h3>{userDetails.username}</h3>
          </div>

          <button className="follow-btn">Follow</button>

          <div className="follower">
            <p>10 Followers</p>
            <p>3 Following</p>
          </div>
        </div>

        <div className="heat-map-section">
          <HeatMapProfile />
        </div>
      </div>
    </>
  );
};

export default Profile;
