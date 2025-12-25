import React, { useState } from "react";
import api from "../api";
import { Link } from "react-router-dom";
import CareerSubheader from "../components/CareerSubheader";

const Certificate = () => {
  const [uniqueId, setUniqueId] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!uniqueId || !email) {
      setError("Please enter both Unique ID and Email.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess(false);

    // Simulate download process
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      // In a real app, this would trigger a file download from a URL
      // window.location.href = response.data.downloadUrl;
    }, 1500);
  };

  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>Join Our Team</h1>
          <p>
            Build the future with us. Explore exciting career opportunities at
            Omnexia.
          </p>
          <CareerSubheader />
        </div>
      </section>

      <section className="form-section">
        <div className="container">
          <div
            className="form-container"
            style={{ maxWidth: "600px", margin: "0 auto" }}
          >
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Certificate ID / Intern ID</label>
                <input
                  type="text"
                  value={uniqueId}
                  onChange={(e) => setUniqueId(e.target.value)}
                  placeholder="e.g. OMNT031225001"
                  required
                />
              </div>
              <div className="form-group">
                <label>Registered Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your registered email"
                  required
                />
              </div>
              <div className="form-group" style={{ textAlign: "center" }}>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading ? "Processing..." : "Download Certificate"}
                </button>
              </div>
            </form>

            <div style={{ marginTop: "20px", textAlign: "center" }}>
              <p>
                Need to authenticate a certificate?{" "}
                <Link
                  to="/verify"
                  style={{ color: "#fff", textDecoration: "underline" }}
                >
                  Go to Verify Page
                </Link>
              </p>
            </div>

            {error && (
              <div
                style={{
                  color: "#ff6b6b",
                  textAlign: "center",
                  marginTop: "20px",
                }}
              >
                {error}
              </div>
            )}

            {success && (
              <div
                style={{
                  color: "#28a745",
                  textAlign: "center",
                  marginTop: "20px",
                  padding: "15px",
                  background: "rgba(40, 167, 69, 0.1)",
                  borderRadius: "8px",
                  border: "1px solid #28a745",
                }}
              >
                <strong>Success!</strong> Your certificate is downloading...
                <br />
                <small>Check your Downloads folder.</small>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default Certificate;
