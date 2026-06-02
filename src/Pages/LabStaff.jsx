import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Assets/Css/LabStaff.css";

function LabStaff() {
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
            <button onClick={logout}>
              Logout
            </button>
          </li>
        </ul>
      </nav>

      {/* MAIN CONTAINER */}
      <div className="main-container">

        {/* SIDEBAR */}
        <div className="sidebar">

          <h2>Lab Staff</h2>

          <ul>
            <li>
              <button onClick={() => setActivePage("dashboard")}>
                Dashboard
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("requests")}>
                Test Requests
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("sample")}>
                Sample Collection
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("processing")}>
                Lab Processing
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("reports")}>
                Test Reports
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("emergency")}>
                Emergency Tests
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("equipment")}>
                Equipment Status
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
              <h2>Welcome Lab Staff</h2>

              <p>
                Welcome to MedCare Laboratory Management System.
                Manage test requests, reports and samples here.
              </p>
            </div>
          )}

          {activePage === "profile" && (
            <div className="table-section">

              <h2>Profile</h2>

              <p><strong>Name:</strong> Lab Technician</p>
              <p><strong>Department:</strong> Laboratory</p>
              <p><strong>Email:</strong> lab@medcare.com</p>
              <p><strong>Phone:</strong> +91 9876543210</p>

            </div>
          )}

          {activePage === "notifications" && (
            <div className="table-section">

              <h2>Notifications</h2>

              <ul>
                <li>New test request received.</li>
                <li>COVID report uploaded.</li>
                <li>Emergency sample received.</li>
                <li>Equipment maintenance due.</li>
              </ul>

            </div>
          )}

          {activePage === "dashboard" && (
            <>
              <h1>Lab Staff Dashboard</h1>

              <div className="card-container">

                <div className="card">
                  <h3>Total Requests</h3>
                  <p>125</p>
                </div>

                <div className="card">
                  <h3>Pending Tests</h3>
                  <p>18</p>
                </div>

                <div className="card">
                  <h3>Completed Tests</h3>
                  <p>107</p>
                </div>

                <div className="card">
                  <h3>Emergency Cases</h3>
                  <p>4</p>
                </div>

              </div>

              <div className="table-section">

                <h2>Today's Test Requests</h2>

                <table>

                  <thead>
                    <tr>
                      <th>Patient ID</th>
                      <th>Patient Name</th>
                      <th>Test</th>
                      <th>Priority</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>

                    <tr>
                      <td>P101</td>
                      <td>Arun Kumar</td>
                      <td>Blood Test</td>
                      <td>Normal</td>
                      <td>Collected</td>
                    </tr>

                    <tr>
                      <td>P102</td>
                      <td>Divya</td>
                      <td>Urine Test</td>
                      <td>Normal</td>
                      <td>Pending</td>
                    </tr>

                    <tr>
                      <td>P103</td>
                      <td>Ramesh</td>
                      <td>COVID Test</td>
                      <td>Urgent</td>
                      <td>Urgent</td>
                    </tr>

                    <tr>
                      <td>P104</td>
                      <td>Kavya</td>
                      <td>Thyroid Test</td>
                      <td>Normal</td>
                      <td>Completed</td>
                    </tr>

                  </tbody>

                </table>

              </div>

              <div className="report-section">

                <h2>Recent Lab Reports</h2>

                <p>
                  Blood test reports, thyroid reports and
                  COVID screening reports uploaded.
                </p>

              </div>
            </>
          )}

          {activePage === "requests" && (
            <div className="table-section">

              <h2>Test Requests</h2>

              <p>View all patient test requests.</p>

            </div>
          )}

          {activePage === "sample" && (
            <div className="table-section">

              <h2>Sample Collection</h2>

              <p>Manage blood, urine and other samples.</p>

            </div>
          )}

          {activePage === "processing" && (
            <div className="table-section">

              <h2>Lab Processing</h2>

              <p>Tests currently under processing.</p>

            </div>
          )}

          {activePage === "reports" && (
            <div className="form-section">

              <h2>Upload Lab Report</h2>

              <div className="form-group">
                <label>Patient ID</label>
                <input
                  type="text"
                  placeholder="Enter Patient ID"
                />
              </div>

              <div className="form-group">
                <label>Test Type</label>
                <select>
                  <option>Blood Test</option>
                  <option>Urine Test</option>
                  <option>Thyroid Test</option>
                  <option>COVID Test</option>
                </select>
              </div>

              <div className="form-group">
                <label>Remarks</label>
                <textarea
                  rows="4"
                  placeholder="Enter remarks"
                ></textarea>
              </div>

              <button className="btn">
                Upload Report
              </button>

            </div>
          )}

          {activePage === "emergency" && (
            <div className="table-section">

              <h2>Emergency Tests</h2>

              <p>4 emergency test cases pending.</p>

            </div>
          )}

          {activePage === "equipment" && (
            <div className="table-section">

              <h2>Equipment Status</h2>

              <p>All laboratory equipment operational.</p>

            </div>
          )}

          {activePage === "settings" && (
            <div className="table-section">

              <h2>Settings</h2>

              <p>Laboratory Settings</p>
              <p>Notification Settings</p>
              <p>Profile Settings</p>

            </div>
          )}

        </div>

      </div>
    </>
  );
}

export default LabStaff;