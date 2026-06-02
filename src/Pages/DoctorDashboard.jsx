import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Assets/Css/Doctor.css";

function DoctorDashboard() {
  const navigate = useNavigate();

  const [activePage, setActivePage] = useState("dashboard");

  const logout = () => {
    navigate("/");
  };

  return (
    <>
      {/* NAVBAR */}
      <nav>
        <div className="logo">
          <img src="/logo.png" alt="MedCare Logo" />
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
            <button onClick={logout}>
              Logout
            </button>
          </li>
        </ul>
      </nav>

      {/* MAIN */}
      <div className="main-container">

        {/* SIDEBAR */}
        <div className="sidebar">

          <h3>Doctor Panel</h3>

          <ul>
            <li>
              <button onClick={() => setActivePage("dashboard")}>
                Dashboard
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("patients")}>
                My Patients
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("appointments")}>
                Appointments
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("schedule")}>
                Schedule
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("reports")}>
                Reports
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("emergency")}>
                Emergency Cases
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
              <h2>Welcome Doctor</h2>

              <p>
                Welcome to MedCare Hospital Management System.
                Manage patients, appointments and reports from here.
              </p>
            </div>
          )}

          {activePage === "profile" && (
            <div className="profile">

              <h2>Doctor Profile</h2>

              <p><strong>Name:</strong> Dr. Shreya</p>
              <p><strong>Department:</strong> Neurology</p>
              <p><strong>Experience:</strong> 6 Years</p>
              <p><strong>Phone:</strong> +91 9876543210</p>
              <p><strong>Email:</strong> shreya@gmail.com</p>

            </div>
          )}

          {activePage === "notifications" && (
            <div className="table-section">

              <h2>Notifications</h2>

              <ul>
                <li>New appointment booked.</li>
                <li>Patient report uploaded.</li>
                <li>Emergency case assigned.</li>
                <li>Schedule updated.</li>
              </ul>

            </div>
          )}

          {activePage === "dashboard" && (
            <>
              <div className="dashboard-title">
                <h1>Doctor Dashboard</h1>
              </div>

              <div className="card-container">

                <div className="card">
                  <h2>Total Patients</h2>
                  <p>32 Patients Registered</p>
                </div>

                <div className="card">
                  <h2>Today's Appointments</h2>
                  <p>12 Appointments Scheduled</p>
                </div>

                <div className="card">
                  <h2>Pending Reports</h2>
                  <p>6 Reports Pending Review</p>
                </div>

                <div className="card">
                  <h2>Emergency Cases</h2>
                  <p>3 Emergency Patients</p>
                </div>

              </div>

              <div className="table-section">

                <h2>Today's Appointments</h2>

                <table>

                  <thead>
                    <tr>
                      <th>Patient</th>
                      <th>Condition</th>
                      <th>Time</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>

                    <tr>
                      <td>Arun Kumar</td>
                      <td>Cold & Fever</td>
                      <td>10:00 AM</td>
                      <td>Completed</td>
                    </tr>

                    <tr>
                      <td>Priya</td>
                      <td>Headache</td>
                      <td>11:30 AM</td>
                      <td>Pending</td>
                    </tr>

                    <tr>
                      <td>Rahul</td>
                      <td>Diabetes Checkup</td>
                      <td>1:00 PM</td>
                      <td>Scheduled</td>
                    </tr>

                    <tr>
                      <td>Sneha</td>
                      <td>Heart Checkup</td>
                      <td>3:00 PM</td>
                      <td>In Progress</td>
                    </tr>

                  </tbody>

                </table>

              </div>
            </>
          )}

          {activePage === "patients" && (
            <div className="table-section">

              <h2>My Patients</h2>

              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Disease</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td>P101</td>
                    <td>Arun Kumar</td>
                    <td>Fever</td>
                  </tr>

                  <tr>
                    <td>P102</td>
                    <td>Priya</td>
                    <td>Migraine</td>
                  </tr>
                </tbody>
              </table>

            </div>
          )}

          {activePage === "appointments" && (
            <div className="table-section">

              <h2>Appointments</h2>

              <p>Total Appointments Today : 12</p>

            </div>
          )}

          {activePage === "schedule" && (
            <div className="table-section">

              <h2>Doctor Schedule</h2>

              <p>09:00 AM - OP Consultation</p>
              <p>01:00 PM - Ward Visit</p>
              <p>03:00 PM - Emergency Round</p>

            </div>
          )}

          {activePage === "reports" && (
            <div className="table-section">

              <h2>Reports</h2>

              <ul>
                <li>Patient Diagnosis Report</li>
                <li>Lab Test Report</li>
                <li>Monthly Consultation Report</li>
              </ul>

            </div>
          )}

          {activePage === "emergency" && (
            <div className="table-section">

              <h2>Emergency Cases</h2>

              <p>3 Active Emergency Cases Assigned.</p>

            </div>
          )}

          {activePage === "settings" && (
            <div className="table-section">

              <h2>Settings</h2>

              <p>Notification Settings</p>
              <p>Profile Settings</p>
              <p>Password Settings</p>

            </div>
          )}

        </div>

      </div>
    </>
  );
}

export default DoctorDashboard;