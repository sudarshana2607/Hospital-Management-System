import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Assets/Css/PharmacyStaff.css";

function PharmacyDashboard() {
  const navigate = useNavigate();

  const [activePage, setActivePage] = useState("dashboard");

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <>
      {/* Navbar */}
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

      <div className="pharmacy main-container">

        {/* Sidebar */}
        <div className="sidebar">

          <h2>Pharmacy Staff</h2>

          <ul>

            <li>
              <button onClick={() => setActivePage("dashboard")}>
                Dashboard
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("prescription")}>
                Prescription Requests
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("dispense")}>
                Dispense Medicines
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("inventory")}>
                Inventory
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("lowstock")}>
                Low Stock Alerts
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("suppliers")}>
                Suppliers
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("billing")}>
                Billing Support
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("settings")}>
                Settings
              </button>
            </li>

          </ul>

        </div>

        {/* Content */}
        <div className="pharmacy dashboard">

          {activePage === "home" && (
            <div className="pharmacy table-section">
              <h2>Welcome Pharmacy Staff</h2>
              <p>
                Welcome to MedCare Pharmacy Management System.
              </p>
            </div>
          )}

          {activePage === "profile" && (
            <div className="pharmacy table-section">
              <h2>Profile</h2>
              <p>Name : Pharmacy Staff</p>
              <p>Email : pharmacy@medcare.com</p>
              <p>Department : Pharmacy</p>
            </div>
          )}

          {activePage === "notifications" && (
            <div className="pharmacy table-section">
              <h2>Notifications</h2>
              <ul>
                <li>New prescription received.</li>
                <li>Medicine stock updated.</li>
                <li>Low stock alert generated.</li>
              </ul>
            </div>
          )}

          {activePage === "dashboard" && (
            <>
              <h1>Pharmacy Dashboard</h1>

              <div className="pharmacy card-container">

                <div className="card">
                  <h3>Total Prescriptions</h3>
                  <p>245</p>
                </div>

                <div className="card">
                  <h3>Medicines Dispensed</h3>
                  <p>198</p>
                </div>

                <div className="card">
                  <h3>Available Medicines</h3>
                  <p>520</p>
                </div>

                <div className="card">
                  <h3>Low Stock Items</h3>
                  <p>12</p>
                </div>

              </div>

              <div className="pharmacy table-section">

                <h2>Prescription Requests</h2>

                <table>

                  <thead>
                    <tr>
                      <th>Prescription ID</th>
                      <th>Patient</th>
                      <th>Doctor</th>
                      <th>Medicine</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>

                    <tr>
                      <td>PR101</td>
                      <td>Arun Kumar</td>
                      <td>Dr. Kavya</td>
                      <td>Paracetamol</td>
                      <td>Dispensed</td>
                    </tr>

                    <tr>
                      <td>PR102</td>
                      <td>Divya</td>
                      <td>Dr. Joseph</td>
                      <td>Amoxicillin</td>
                      <td>Pending</td>
                    </tr>

                    <tr>
                      <td>PR103</td>
                      <td>Kiran</td>
                      <td>Dr. Shreya</td>
                      <td>Insulin</td>
                      <td>Urgent</td>
                    </tr>

                  </tbody>

                </table>

              </div>
            </>
          )}

          {activePage === "prescription" && (
            <div className="table-section">
              <h2>Prescription Requests</h2>
              <p>View all incoming prescriptions.</p>
            </div>
          )}

          {activePage === "dispense" && (
            <div className="form-section">

              <h2>Issue Medicine</h2>

              <div className="form-group">
                <label>Patient ID</label>
                <input type="text" />
              </div>

              <div className="form-group">
                <label>Medicine Name</label>
                <input type="text" />
              </div>

              <div className="form-group">
                <label>Quantity</label>
                <input type="number" />
              </div>

              <button className="btn">
                Issue Medicine
              </button>

            </div>
          )}

          {activePage === "inventory" && (
            <div className="table-section">
              <h2>Inventory</h2>
              <p>Total Medicines Available : 520</p>
            </div>
          )}

          {activePage === "lowstock" && (
            <div className="table-section">
              <h2>Low Stock Alerts</h2>
              <ul>
                <li>Paracetamol - 12 left</li>
                <li>Insulin - 5 left</li>
                <li>Vitamin D - 8 left</li>
              </ul>
            </div>
          )}

          {activePage === "suppliers" && (
            <div className="table-section">
              <h2>Suppliers</h2>
              <p>ABC Pharma</p>
              <p>MedLife Suppliers</p>
              <p>HealthCare Pvt Ltd</p>
            </div>
          )}

          {activePage === "billing" && (
            <div className="table-section">
              <h2>Billing Support</h2>
              <p>Medicine billing records available.</p>
            </div>
          )}

          {activePage === "settings" && (
            <div className="table-section">
              <h2>Settings</h2>
              <p>Department : Pharmacy</p>
              <p>Email : pharmacy@medcare.com</p>
            </div>
          )}

        </div>

      </div>
    </>
  );
}

export default PharmacyDashboard;