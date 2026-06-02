import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function BillingStaff() {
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
          <img src="/logo.png" alt="Logo" />
          <h2>MedCare</h2>
        </div>

        <ul>
          <li>
            <button onClick={() => setActivePage("home")}>Home</button>
          </li>

          <li>
            <button onClick={() => setActivePage("profile")}>Profile</button>
          </li>

          <li>
            <button onClick={() => setActivePage("notifications")}>
              Notifications
            </button>
          </li>

          <li>
            <button onClick={logout}>Logout</button>
          </li>
        </ul>
      </nav>

      {/* MAIN */}
      <div className="main-container">

        {/* SIDEBAR */}
        <div className="sidebar">
          <h2>Billing Staff</h2>

          <ul>
            <li>
              <button onClick={() => setActivePage("dashboard")}>
                Dashboard
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("generateBills")}>
                Generate Bills
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("payments")}>
                Patient Payments
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("insurance")}>
                Insurance Claims
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("pending")}>
                Pending Payments
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("revenue")}>
                Revenue Reports
              </button>
            </li>

            <li>
              <button onClick={() => setActivePage("transactions")}>
                Transactions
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
              <h2>Welcome Billing Staff</h2>
              <p>
                Welcome to MedCare Billing Management System.
                Manage bills, payments, insurance claims and revenue reports.
              </p>
            </div>
          )}

          {activePage === "profile" && (
            <div className="table-section">
              <h2>Profile</h2>
              <p>Name : Billing Staff</p>
              <p>Email : billing@medcare.com</p>
              <p>Role : Billing Department</p>
            </div>
          )}

          {activePage === "notifications" && (
            <div className="table-section">
              <h2>Notifications</h2>
              <ul>
                <li>New bill generated.</li>
                <li>Insurance claim approved.</li>
                <li>Pending payment reminder.</li>
              </ul>
            </div>
          )}

          {activePage === "dashboard" && (
            <>
              <h1>Billing Dashboard</h1>

              <div className="card-container">

                <div className="card">
                  <h3>Total Bills Today</h3>
                  <p>85</p>
                </div>

                <div className="card">
                  <h3>Payments Received</h3>
                  <p>₹1,25,000</p>
                </div>

                <div className="card">
                  <h3>Pending Payments</h3>
                  <p>18</p>
                </div>

                <div className="card">
                  <h3>Insurance Claims</h3>
                  <p>12</p>
                </div>

              </div>

              <div className="table-section">
                <h2>Recent Billing Records</h2>

                <table>
                  <thead>
                    <tr>
                      <th>Bill ID</th>
                      <th>Patient</th>
                      <th>Amount</th>
                      <th>Payment Mode</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr>
                      <td>B101</td>
                      <td>Arun Kumar</td>
                      <td>₹4,500</td>
                      <td>UPI</td>
                      <td>Paid</td>
                    </tr>

                    <tr>
                      <td>B102</td>
                      <td>Divya</td>
                      <td>₹2,300</td>
                      <td>Cash</td>
                      <td>Pending</td>
                    </tr>

                    <tr>
                      <td>B103</td>
                      <td>Kiran</td>
                      <td>₹8,900</td>
                      <td>Insurance</td>
                      <td>Processing</td>
                    </tr>

                    <tr>
                      <td>B104</td>
                      <td>Revathi</td>
                      <td>₹1,500</td>
                      <td>Card</td>
                      <td>Paid</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}

          {activePage === "generateBills" && (
            <div className="form-section">
              <h2>Generate Patient Bill</h2>

              <div className="form-group">
                <label>Patient ID</label>
                <input type="text" placeholder="Enter Patient ID" />
              </div>

              <div className="form-group">
                <label>Patient Name</label>
                <input type="text" placeholder="Enter Patient Name" />
              </div>

              <div className="form-group">
                <label>Department</label>

                <select>
                  <option>Cardiology</option>
                  <option>Neurology</option>
                  <option>Orthopedics</option>
                  <option>General Medicine</option>
                  <option>Pediatrics</option>
                  <option>ENT</option>
                  <option>Gynecology</option>
                  <option>Urology</option>
                  <option>Dermatology</option>
                  <option>Psychiatry</option>
                  <option>Radiology</option>
                  <option>Oncology</option>
                </select>
              </div>

              <div className="form-group">
                <label>Total Amount</label>
                <input type="number" placeholder="Enter Amount" />
              </div>

              <div className="form-group">
                <label>Remarks</label>
                <textarea rows="4" placeholder="Enter Remarks"></textarea>
              </div>

              <button className="btn">Generate Bill</button>
            </div>
          )}

          {activePage === "payments" && (
            <div className="table-section">
              <h2>Patient Payments</h2>
              <p>View all patient payment details here.</p>
            </div>
          )}

          {activePage === "insurance" && (
            <div className="table-section">
              <h2>Insurance Claims</h2>
              <p>Manage insurance claims here.</p>
            </div>
          )}

          {activePage === "pending" && (
            <div className="table-section">
              <h2>Pending Payments</h2>
              <p>List of pending patient payments.</p>
            </div>
          )}

          {activePage === "revenue" && (
            <div className="table-section">
              <h2>Revenue Reports</h2>
              <p>Monthly and yearly revenue reports.</p>
            </div>
          )}

          {activePage === "transactions" && (
            <div className="table-section">
              <h2>Transactions</h2>
              <p>Transaction history.</p>
            </div>
          )}

          {activePage === "settings" && (
            <div className="table-section">
              <h2>Settings</h2>
              <p>Department Settings</p>
            </div>
          )}

        </div>
      </div>
    </>
  );
}

export default BillingStaff;