import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Assets/Css/Nurse.css";

function NurseDashboard() {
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

      {/* MAIN */}
      <div className="main-container">

        {/* SIDEBAR */}
        <div className="sidebar">

          <h3>Nurse Panel</h3>

          <ul>
            <li>
              <button onClick={() => setActivePage("dashboard")}>
                Dashboard
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("patients")}>
                Assigned Patients
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("vitals")}>
                Vital Signs
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("medication")}>
                Medication Records
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("ward")}>
                Ward Management
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("emergency")}>
                Emergency Support
              </button>
            </li>
          </ul>

        </div>

        {/* CONTENT */}
        <div className="dashboard">

          {activePage === "home" && (
            <div className="table-section">
              <h2>Welcome Nurse</h2>

              <p>
                Welcome to MedCare Nurse Management System.
              </p>

              <p>
                Manage patients, medicines, wards and emergency support.
              </p>
            </div>
          )}

          {activePage === "profile" && (
            <div className="profile">

              <h2>Nurse Details</h2>

              <p><strong>Name:</strong> Nurse Anitha</p>
              <p><strong>Nurse ID:</strong> N201</p>
              <p><strong>Department:</strong> General Ward</p>
              <p><strong>Shift:</strong> Morning Shift</p>
              <p><strong>Contact:</strong> +91 9876543210</p>

            </div>
          )}

          {activePage === "notifications" && (
            <div className="table-section">

              <h2>Notifications</h2>

              <ul>
                <li>Medicine schedule updated.</li>
                <li>Emergency call received.</li>
                <li>New patient assigned.</li>
                <li>Ward B bed available.</li>
              </ul>

            </div>
          )}

          {activePage === "dashboard" && (
            <>
              <div className="dashboard-title">
                <h1>Nurse Dashboard</h1>
              </div>

              <div className="card-container">

                <div className="card">
                  <h2>Assigned Patients</h2>
                  <p>18</p>
                </div>

                <div className="card">
                  <h2>Medicines Given</h2>
                  <p>34</p>
                </div>

                <div className="card">
                  <h2>Emergency Calls</h2>
                  <p>3</p>
                </div>

                <div className="card">
                  <h2>Active Wards</h2>
                  <p>5</p>
                </div>

              </div>

              <div className="table-section">

                <h2>Assigned Patients</h2>

                <table>

                  <thead>
                    <tr>
                      <th>Patient ID</th>
                      <th>Patient Name</th>
                      <th>Ward</th>
                      <th>Condition</th>
                      <th>Doctor</th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr>
                      <td>P101</td>
                      <td>Ravi Kumar</td>
                      <td>Ward A</td>
                      <td>Recovering</td>
                      <td>Dr. Kavya</td>
                    </tr>

                    <tr>
                      <td>P102</td>
                      <td>Divya</td>
                      <td>Ward B</td>
                      <td>Critical</td>
                      <td>Dr. Shreya</td>
                    </tr>

                    <tr>
                      <td>P103</td>
                      <td>Kiran</td>
                      <td>Ward A</td>
                      <td>Stable</td>
                      <td>Dr. Joseph</td>
                    </tr>

                    <tr>
                      <td>P104</td>
                      <td>Priya</td>
                      <td>Ward C</td>
                      <td>Observation</td>
                      <td>Dr. Kavya</td>
                    </tr>
                  </tbody>

                </table>

              </div>
            </>
          )}

          {activePage === "patients" && (
            <div className="table-section">
              <h2>Assigned Patients</h2>
              <p>Patient records are available here.</p>
            </div>
          )}

          {activePage === "vitals" && (
            <div className="table-section">
              <h2>Vital Signs</h2>
              <p>Monitor temperature, pulse and blood pressure.</p>
            </div>
          )}

          {activePage === "medication" && (
            <div className="table-section">
              <h2>Medication Records</h2>
              <p>Medicine schedules and administration records.</p>
            </div>
          )}

          {activePage === "ward" && (
            <div className="table-section">
              <h2>Ward Management</h2>
              <p>Manage wards and patient allocation.</p>
            </div>
          )}

          {activePage === "emergency" && (
            <div className="table-section">
              <h2>Emergency Support</h2>
              <p>Current emergency cases and assistance details.</p>
            </div>
          )}

        </div>

      </div>
    </>
  );
}

export default NurseDashboard;