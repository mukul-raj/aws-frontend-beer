import React from "react";
import { Link } from "react-router-dom";
import "./navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      {/* Left section: logo */}
      <div className="nav-left">
        <Link to="/" className="nav-logo">
          <img
            src="https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png"
            alt="GitHub Logo"
          />
          <h3>GitHub</h3>
        </Link>
      </div>

      {/* Right section: links */}
      <div className="nav-right">
        <Link to="/create" className="nav-link">
          Create a Repository
        </Link>
        <Link to="/profile" className="nav-link profile-btn">
          Profile
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
