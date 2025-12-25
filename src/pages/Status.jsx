import React, { useState } from "react";
import api from "../api";
import CareerSubheader from "../components/CareerSubheader";

const Status = () => {
  const [uniqueId, setUniqueId] = useState("");
  const [application, setApplication] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setApplication(null);

    try {
      const response = await api.post("status/", { unique_id: uniqueId });
      setApplication(response.data);
    } catch (err) {
      setError("Invalid Unique ID. Please check and try again.");
    } finally {
      setLoading(false);
    }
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
                <label>Application Unique ID</label>
                <input
                  type="text"
                  value={uniqueId}
                  onChange={(e) => setUniqueId(e.target.value)}
                  placeholder="e.g. OMNT031225001"
                  required
                />
              </div>
              <div className="form-group" style={{ textAlign: "center" }}>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading ? "Checking..." : "Check Status"}
                </button>
              </div>
            </form>

            {error && (
              <div
                style={{ color: "red", textAlign: "center", marginTop: "20px" }}
              >
                {error}
              </div>
            )}

            {application && (
              <div
                style={{
                  marginTop: "40px",
                  padding: "20px",
                  background: "rgba(255,255,255,0.1)",
                  borderRadius: "10px",
                }}
              >
                <h3 style={{ textAlign: "center", marginBottom: "20px" }}>
                  Application Details
                </h3>
                <p>
                  <strong>Name:</strong> {application.first_name}{" "}
                  {application.last_name}
                </p>
                <p>
                  <strong>Applied For:</strong>{" "}
                  {application.job_opening
                    ? "Specific Role"
                    : "General Application"}
                </p>
                <p>
                  <strong>Status:</strong>{" "}
                  <span
                    className="status-badge"
                    style={{
                      padding: "5px 10px",
                      borderRadius: "5px",
                      background: "#2c2c2c",
                      color: "white",
                    }}
                  >
                    {application.status.toUpperCase()}
                  </span>
                </p>
                <p>
                  <strong>Applied On:</strong>{" "}
                  {new Date(application.applied_date).toLocaleDateString()}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default Status;
