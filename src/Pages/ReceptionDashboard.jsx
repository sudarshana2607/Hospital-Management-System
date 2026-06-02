import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Assets/Css/ReceptionStaff.css";

function ReceptionDashboard() {
  const navigate = useNavigate();

  const [activePage, setActivePage] = useState("dashboard");

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <>
      {/* NAVBAR */}
      <nav>
        <div className="logo">
          <img src="/logo.png" alt="logo" />
          <h2>MedCare</h2>
        </div>

        <ul>
          <li>
            <button onClick={() => setActivePage("home")}>
              Home
            </button>
          </li>

          <li>
            <button onClick={() => setActivePage("profile")}>
              Profile
            </button>
          </li>

          <li>
            <button onClick={() => setActivePage("notifications")}>
              Notifications
            </button>
          </li>

          <li>
            <button onClick={handleLogout}>
              Logout
            </button>
          </li>
        </ul>
      </nav>

      <div className="main-container">

        {/* SIDEBAR */}
        <div className="sidebar">

          <h2>Reception Staff</h2>

          <ul>
            <li>
              <button onClick={() => setActivePage("dashboard")}>
                Dashboard
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("registration")}>
                Patient Registration
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("appointments")}>
                Appointments
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("billing")}>
                Billing
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("emergency")}>
                Emergency Admission
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("visitors")}>
                Visitor Management
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("support")}>
                Support
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("settings")}>
                Settings
              </button>
            </li>
          </ul>

        </div>

        {/* CONTENT */}
        <div className="dashboard">

          {activePage === "home" && (
            <div className="table-section">
              <h2>Welcome Reception Staff</h2>
              <p>
                Welcome to MedCare Reception Management System.
              </p>
            </div>
          )}

          {activePage === "profile" && (
            <div className="table-section">
              <h2>Profile</h2>
              <p>Name : Reception Staff</p>
              <p>Email : reception@medcare.com</p>
              <p>Role : Reception Department</p>
            </div>
          )}

          {activePage === "notifications" && (
            <div className="table-section">
              <h2>Notifications</h2>

              <ul>
                <li>New patient registered.</li>
                <li>Appointment booked.</li>
                <li>Emergency patient admitted.</li>
              </ul>
            </div>
          )}

          {activePage === "dashboard" && (
            <>
              <h1>Reception Dashboard</h1>

              <div className="card-container">

                <div className="card">
                  <h3>New Patients</h3>
                  <p>28</p>
                </div>

                <div className="card">
                  <h3>Today's Appointments</h3>
                  <p>64</p>
                </div>

                <div className="card">
                  <h3>Emergency Admissions</h3>
                  <p>7</p>
                </div>

                <div className="card">
                  <h3>Pending Bills</h3>
                  <p>15</p>
                </div>

              </div>

              <div className="table-section">

                <h2>Today's Appointments</h2>

                <table>

                  <thead>
                    <tr>
                      <th>Patient ID</th>
                      <th>Patient Name</th>
                      <th>Doctor</th>
                      <th>Time</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>

                    <tr>
                      <td>P101</td>
                      <td>Arun Kumar</td>
                      <td>Dr. Kavya</td>
                      <td>10:00 AM</td>
                      <td>Checked In</td>
                    </tr>

                    <tr>
                      <td>P102</td>
                      <td>Divya</td>
                      <td>Dr. Joseph</td>
                      <td>11:30 AM</td>
                      <td>Waiting</td>
                    </tr>

                    <tr>
                      <td>P103</td>
                      <td>Kiran</td>
                      <td>Dr. Shreya</td>
                      <td>12:00 PM</td>
                      <td>Emergency</td>
                    </tr>

                  </tbody>

                </table>

              </div>
            </>
          )}

          {activePage === "registration" && (
            <div className="form-section">

              <h2>Patient Registration</h2>

              <div className="form-group">
                <label>Patient Name</label>
                <input
                  type="text"
                  placeholder="Enter Patient Name"
                />
              </div>

              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="text"
                  placeholder="Enter Phone Number"
                />
              </div>

              <div className="form-group">
                <label>Department</label>

                <select>
                  <option>Cardiology</option>
                  <option>Neurology</option>
                  <option>Orthopedics</option>
                  <option>Pediatrics</option>
                  <option>Dermatology</option>
                </select>
              </div>

              <button className="btn">
                Register Patient
              </button>

            </div>
          )}

          {activePage === "appointments" && (
            <div className="table-section">
              <h2>Appointments</h2>
              <p>Manage patient appointments here.</p>
            </div>
          )}

          {activePage === "billing" && (
            <div className="table-section">
              <h2>Billing</h2>
              <p>Manage patient billing records.</p>
            </div>
          )}

          {activePage === "emergency" && (
            <div className="table-section">
              <h2>Emergency Admission</h2>
              <p>Emergency patient admission details.</p>
            </div>
          )}

          {activePage === "visitors" && (
            <div className="table-section">
              <h2>Visitor Management</h2>
              <p>Visitor entry and exit records.</p>
            </div>
          )}

          {activePage === "support" && (
            <div className="table-section">
              <h2>Support</h2>
              <p>Reception support services.</p>
            </div>
          )}

          {activePage === "settings" && (
            <div className="table-section">
              <h2>Settings</h2>
              <p>Department : Reception</p>
              <p>Email : reception@medcare.com</p>
            </div>
          )}

        </div>

      </div>
    </>
  );
}

export default ReceptionDashboard;