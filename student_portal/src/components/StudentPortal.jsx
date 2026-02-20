import { useState } from "react";
import axios from "axios";
import "./StudentPortal.css";

export default function StudentPortal() {
  const [htNumber, setHtNumber] = useState("");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  const fetchDetails = async () => {
    if (!htNumber.trim()) {
      setError("Enter valid Hall Ticket Number");
      return;
    }

    try {
      setError("");
      const res = await axios.post("http://localhost:5000/api/student/validate", {
        ht_number: htNumber.toUpperCase(),
      });

      if (res.data.success) {
        setData(res.data);
      } else {
        setError(res.data.message);
        setData(null);
      }
    } catch (err) {
      setError("Server Error. Try again!");
      setData(null);
    }
  };

  return (
    <div className="page-container">
<div className="floating-glass-bg">
  <div className="glass-circle circle1"></div>
  <div className="glass-circle circle2"></div>
  <div className="glass-circle circle3"></div>
  <div className="glass-circle circle4"></div>
  <div className="glass-circle circle5"></div>
  <div className="glass-circle circle1"></div>
  <div className="glass-circle circle2"></div>
  <div className="glass-circle circle3"></div>
  <div className="glass-circle circle4"></div>
  <div className="glass-circle circle5"></div>
  
</div>
<div className="animated-bg"></div>
      {/* HEADER */}
      <div className="header-bar">
        <img src="/logo.jpeg" className="header-logo" alt=" Logo" />
        <h3 className="header-text"> Student Portal</h3>
      </div>

      {/* MAIN CENTER BOX */}
      <div className="center-wrapper">
        <div className="main-card">

          <h1 className="title"> Student Portal</h1>
          <p className="subtitle">Enter Hall Ticket Number to view details</p>

          {/* INPUT + BUTTON */}
          <div className="form-row">
            <input
              type="text"
              className="input-box"
              placeholder="E.g. 23HU1A0501"
              value={htNumber}
              onChange={(e) => setHtNumber(e.target.value)}
            />

            <button className="btn" onClick={fetchDetails}>
              Details
            </button>
          </div>

          {/* ERROR MESSAGE */}
          {error && <p className="error-text">{error}</p>}

          {/* RESULTS */}
          {data && (
            <div className="result-card">
              <h2 className="section-title">Student Details</h2>

              <p><strong>Name:</strong> {data.name}</p>
              <p><strong>Hall Ticket:</strong> {data.ht_number}</p>
              <p><strong>Batch:</strong> {data.batch}</p>
              <p><strong>Year & Branch:</strong> {data.year} – {data.branch}</p>
              <p><strong>Program:</strong> {data.program}</p>

              <hr />

              <h2 className="section-title">Academic Details</h2>
              <p><strong>CGPA:</strong> {data.cgpa}</p>

          <p>
  <strong>Backlogs:</strong>{" "}
  {Number(data.backlogs ?? data.backlogs_count) > 0 ? (
    <span className="danger">{Number(data.backlogs ?? data.backlogs_count)}</span>
  ) : (
    <span className="success">No Backlogs</span>
  )}
</p>

              <hr />

              <h2 className="section-title">Fee Details</h2>

              <p>
                <strong>College Fee:</strong>{" "}
                {data.college_due > 0 ? (
                  <span className="danger">₹{data.college_due}</span>
                ) : (
                  <span className="success">Paid</span>
                )}
              </p>

              <p>
                <strong>Transport Fee:</strong>{" "}
                {data.transport_due > 0 ? (
                  <span className="danger">₹{data.transport_due}</span>
                ) : (
                  <span className="success">Paid</span>
                )}
              </p>

              <p>
                <strong>Misc Fee:</strong>{" "}
                {data.misc_due > 0 ? (
                  <span className="danger">₹{data.misc_due}</span>
                ) : (
                  <span className="success">Paid</span>
                )}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* FOOTER */}
      <div className="footer">
        © 2026 RV Institute of Technology. All Rights Reserved.
      </div>
    </div>
  );
}