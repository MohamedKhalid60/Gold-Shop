import React from "react";
import { FaUser } from "react-icons/fa";
import { Link } from "react-router-dom";

import "./Navbar.css";
const navbar = () => {
  return (
    <>
      <nav className="navbar navbar-expand-lg">
        <div className="container-fluid position-relative">
          {/* Icon - Left */}
          <div>
            <Link to="/profile">
              <FaUser size={35} color="gold" />
            </Link>
          </div>

          {/* Toggler Button */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
            color="white"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className="collapse navbar-collapse justify-content-end"
            id="navbarSupportedContent"
          >
            {/* Title - Center */}
            <h3 className="position-absolute start-50 translate-middle-x m-0 text-center">
              مؤسسه حسين ابراهيم حسين للمجوهرات
            </h3>

            {/* Logo - Right */}
            <Link className="navbar-brand ms-auto" to="/">
              <img
                src={require("../../assets/img/logo.png")}
                width={60}
                alt="Logo"
              />
            </Link>
          </div>
        </div>
        <Link
          className="navbar-brand ms-auto"
          to="/dashboard"
          style={{ color: "gold" }}
        >
          <h2>dashboard</h2>
        </Link>
      </nav>
    </>
  );
};

export default navbar;
