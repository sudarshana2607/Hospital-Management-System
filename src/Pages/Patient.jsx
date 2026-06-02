import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Assets/Css/Patient.css";

function Patient() {
  const navigate = useNavigate();

  const [activePage, setActivePage] = useState("dashboard");

  const logout = () => {
    navigate("/");
  };

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg fixed-top">
        <div className="container-fluid d-flex justify-content-between align-items-center">

          <div className="logo">
            <h2>MedCare</h2>
          </div>

          <ul className="navbar-nav d-flex flex-row gap-3">

            <li className="nav-item">
              <button
                className="nav-link btn btn-link"
                onClick={() => setActivePage("home")}
              >
                Home
              </button>
            </li>

            <li className="nav-item">
              <button
                className="nav-link btn btn-link"
                onClick={() => setActivePage("profile")}
              >
                Profile
              </button>
            </li>

            <li className="nav-item">
              <button
                className="nav-link btn btn-link"
                onClick={() => setActivePage("notifications")}
              >
                Notification
              </button>
            </li>

            <li className="nav-item">
              <button
                className="nav-link btn btn-link"
                onClick={logout}
              >
                Logout
              </button>
            </li>

          </ul>

        </div>
      </nav>

      {/* MAIN */}
      <div className="main-container">

        {/* SIDEBAR */}
        <div className="sidebar">

          <h3>Patient Panel</h3>

          <ul>

            <li>
              <button onClick={() => setActivePage("dashboard")}>
                Dashboard
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("history")}>
                Medical History
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("appointment")}>
                Appointment
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("reports")}>
                Medical Report
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("prescription")}>
                Prescription
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("billing")}>
                Billing
              </button>
            </li>

          </ul>

        </div>

        {/* CONTENT */}
        <div className="dashboard">

          {activePage === "home" && (
            <div className="table-section">
              <h2>Welcome Patient</h2>

              <p>
                Welcome to MedCare Hospital Management System.
              </p>

              <p>
                View appointments, reports, prescriptions and billing details.
              </p>
            </div>
          )}

          {activePage === "profile" && (
            <div className="profile">

              <h2>Patient Details</h2>

              <p>Name: Revathi</p>
              <p>Age: 32</p>
              <p>Blood Group: O+</p>
              <p>Phone: +91 9876543210</p>
              <p>Email: revathi@gmail.com</p>

            </div>
          )}

          {activePage === "notifications" && (
            <div className="table-section">

              <h2>Notifications</h2>

              <ul>
                <li>Upcoming appointment tomorrow.</li>
                <li>Medical report uploaded.</li>
                <li>Prescription updated.</li>
              </ul>

            </div>
          )}

          {activePage === "dashboard" && (
            <>
              <div className="card-container">

                <div className="card">
                  <h2>Upcoming Appointments</h2>
                  <p>2</p>
                </div>

                <div className="card">
                  <h2>Medical Reports</h2>
                  <p>5</p>
                </div>

                <div className="card">
                  <h2>Prescriptions</h2>
                  <p>3</p>
                </div>

                <div className="card">
                  <h2>Doctors Consulted</h2>
                  <p>3</p>
                </div>

              </div>

              <div className="table-section">

                <table className="table table-striped table-hover">

                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Doctor</th>
                      <th>Department</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>

                    <tr>
                      <td>1</td>
                      <td>Dr. Kavya</td>
                      <td>Cardiology</td>
                      <td>Completed</td>
                    </tr>

                    <tr>
                      <td>2</td>
                      <td>Dr. Shreya</td>
                      <td>Neurology</td>
                      <td>Upcoming</td>
                    </tr>

                    <tr>
                      <td>3</td>
                      <td>Dr. Joseph</td>
                      <td>Orthopedics</td>
                      <td>Pending</td>
                    </tr>

                  </tbody>

                </table>

              </div>
            </>
          )}

          {activePage === "history" && (
            <div className="table-section">
              <h2>Medical History</h2>
              <p>Previous treatments and consultation history.</p>
            </div>
          )}

          {activePage === "appointment" && (
            <div className="table-section">
              <h2>Appointments</h2>
              <p>Upcoming and previous appointments.</p>
            </div>
          )}

          {activePage === "reports" && (
            <div className="table-section">
              <h2>Medical Reports</h2>
              <p>Blood test, scan and diagnostic reports.</p>
            </div>
          )}

          {activePage === "prescription" && (
            <div className="table-section">
              <h2>Prescription</h2>
              <p>Current medicines prescribed by doctors.</p>
            </div>
          )}

          {activePage === "billing" && (
            <div className="table-section">
              <h2>Billing</h2>
              <p>Hospital bills and payment details.</p>
            </div>
          )}

        </div>

      </div>
    </>
  );
}

export default Patient;