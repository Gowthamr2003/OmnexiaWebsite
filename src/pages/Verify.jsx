import React, { useState } from "react";
import api from "../api";
import CareerSubheader from "../components/CareerSubheader";

const Verify = () => {
  const [uniqueId, setUniqueId] = useState("");
  const [certificate, setCertificate] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setCertificate(null);

    try {
      const response = await api.post("verify/", { unique_id: uniqueId });
      setCertificate(response.data);
    } catch (err) {
      setError(
        err.response?.data?.error ||
          "Invalid Unique ID or Certificate not found."
      );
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
            style={{ maxWidth: "800px", margin: "0 auto" }}
          >
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Certificate ID (Application ID)</label>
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
                  {loading ? "Verifying..." : "Verify Certificate"}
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

            {certificate && (
              <div
                style={{
                  marginTop: "40px",
                  padding: "30px",
                  background: "#fff",
                  color: "#333",
                  borderRadius: "10px",
                  border: "1px solid #ddd",
                }}
              >
                <div style={{ textAlign: "center", marginBottom: "30px" }}>
                  <img
                    src="/static/images/logo.png"
                    alt="Omnexia"
                    style={{ height: "50px", marginBottom: "20px" }}
                  />
                  <h2
                    style={{
                      color: "#2c2c2c",
                      borderBottom: "2px solid #2c2c2c",
                      paddingBottom: "10px",
                      display: "inline-block",
                    }}
                  >
                    Certificate of Completion
                  </h2>
                </div>

                <div style={{ textAlign: "center", lineHeight: "2" }}>
                  <p>This is to certify that</p>
                  <h3 style={{ fontSize: "1.8rem", margin: "10px 0" }}>
                    {certificate.full_name}
                  </h3>
                  <p>
                    has successfully completed an internship program at Omnexia
                    Technology.
                  </p>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "20px",
                      marginTop: "30px",
                      textAlign: "left",
                    }}
                  >
                    <div>
                      <p>
                        <strong>Duration:</strong>{" "}
                        {certificate.internship_duration}
                      </p>
                      <p>
                        <strong>Issue Date:</strong>{" "}
                        {certificate.certificate_issue_date}
                      </p>
                    </div>
                    <div>
                      <p>
                        <strong>Performance Score:</strong>{" "}
                        {certificate.performance_score}/10.0
                      </p>
                      <p>
                        <strong>Certificate ID:</strong> {certificate.unique_id}
                      </p>
                    </div>
                  </div>

                  <div style={{ marginTop: "30px", textAlign: "left" }}>
                    <p>
                      <strong>Skills Demonstrated:</strong>{" "}
                      {certificate.skills_learned}
                    </p>
                    <p>
                      <strong>Projects Completed:</strong>{" "}
                      {certificate.projects_completed}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default Verify;
