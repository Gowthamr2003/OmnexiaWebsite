import React from "react";

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for your message! We will get back to you soon.");
    e.target.reset();
  };

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Get In Touch</h1>
          <p>Ready to transform your business? Let's start a conversation.</p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="contact">
        <div className="container">
          <div className="content-block">
            <div className="section-title">CONTACT US</div>
            <h2>Let's Build Something Amazing Together</h2>
            <div className="contact-content">
              <div className="contact-info">
                <p>
                  We'd love to hear from you. Whether you have a project in
                  mind, want to explore partnership opportunities, or simply
                  have questions about our services, our team is here to help.
                </p>
                <p>
                  <strong>Email:</strong> omnexiatechnology@gmail.com
                </p>
                <p>
                  <strong>Phone:</strong> +91 78985986551
                </p>
                <p>
                  <strong>Address:</strong> KR Puram Banglore -560036
                </p>
                <p>
                  <strong>Business Hours:</strong> Monday - Friday, 9:00 AM -
                  6:00 PM IST
                </p>

                <div className="social-links">
                  <a href="#">
                    <i className="fab fa-linkedin-in"></i>
                  </a>
                  <a href="#">
                    <i className="fab fa-twitter"></i>
                  </a>
                  <a href="#">
                    <i className="fab fa-facebook-f"></i>
                  </a>
                  <a href="#">
                    <i className="fab fa-instagram"></i>
                  </a>
                </div>

                <div style={{ marginTop: "40px" }}>
                  <h3>Why Choose Omnexia?</h3>
                  <ul style={{ listStyle: "none", paddingLeft: 0 }}>
                    <li style={{ marginBottom: "10px" }}>
                      <i
                        className="fas fa-check"
                        style={{ color: "#0066cc", marginRight: "10px" }}
                      ></i>{" "}
                      5+ Years of Experience
                    </li>
                    <li style={{ marginBottom: "10px" }}>
                      <i
                        className="fas fa-check"
                        style={{ color: "#0066cc", marginRight: "10px" }}
                      ></i>{" "}
                      100+ Projects Completed
                    </li>
                    <li style={{ marginBottom: "10px" }}>
                      <i
                        className="fas fa-check"
                        style={{ color: "#0066cc", marginRight: "10px" }}
                      ></i>{" "}
                      75+ Happy Clients
                    </li>
                    <li style={{ marginBottom: "10px" }}>
                      <i
                        className="fas fa-check"
                        style={{ color: "#0066cc", marginRight: "10px" }}
                      ></i>{" "}
                      Fast & Reliable Delivery
                    </li>
                    <li style={{ marginBottom: "10px" }}>
                      <i
                        className="fas fa-check"
                        style={{ color: "#0066cc", marginRight: "10px" }}
                      ></i>{" "}
                      24/7 Support
                    </li>
                  </ul>
                </div>
              </div>
              <div className="contact-form">
                <form
                  action="https://api.web3forms.com/submit"
                  method="POST"
                  onSubmit={handleSubmit}
                >
                  {/* Web3Forms Access Key */}
                  <input
                    type="hidden"
                    name="access_key"
                    value="f172388a-8221-4490-8c4b-c76d492e6e97"
                  />

                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input type="text" id="name" name="name" required />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input type="email" id="email" name="email" required />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input type="tel" id="phone" name="phone" />
                  </div>

                  <div className="form-group">
                    <label htmlFor="company">Company</label>
                    <input type="text" id="company" name="company" />
                  </div>

                  <div className="form-group">
                    <label htmlFor="service">Service Interested In *</label>
                    <select id="service" name="service" required>
                      <option value="">Select a service</option>
                      <option value="app-development">App Development</option>
                      <option value="web-development">Web Development</option>
                      <option value="graphic-design">Graphic Design</option>
                      <option value="digital-marketing">
                        Digital Marketing
                      </option>
                      <option value="hr-solutions">HR Solutions</option>
                      <option value="it-consulting">IT Consulting</option>
                      <option value="ai-solutions">AI Solutions</option>
                      <option value="enterprise-software">
                        Enterprise Software
                      </option>
                      <option value="others">Others</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="budget">Project Budget</label>
                    <select id="budget" name="budget">
                      <option value="">Select budget range</option>
                      <option value="less-than-50k">Less than ₹50,000</option>
                      <option value="50k-1lakh">₹50,000 - ₹1,00,000</option>
                      <option value="1lakh-5lakh">₹1,00,000 - ₹5,00,000</option>
                      <option value="5lakh-plus">₹5,00,000+</option>
                      <option value="not-sure">Not sure</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="timeline">Project Timeline</label>
                    <select id="timeline" name="timeline">
                      <option value="">Select timeline</option>
                      <option value="1-month">1 Month</option>
                      <option value="1-3-months">1-3 Months</option>
                      <option value="3-6-months">3-6 Months</option>
                      <option value="6-months-plus">6+ Months</option>
                      <option value="not-sure">Not sure</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Project Details *</label>
                    <textarea
                      id="message"
                      name="message"
                      rows="6"
                      placeholder="Please describe your project requirements, goals, and any specific features you need..."
                      required
                    ></textarea>
                  </div>

                  <button type="submit" className="btn btn-primary">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>

          <div className="content-block">
            <div className="section-title">FAST RESPONSE GUARANTEE</div>
            <h2>We Respond Within 24 Hours</h2>
            <div className="services-grid">
              <div className="service-card">
                <div className="service-icon">
                  <i className="fas fa-clock"></i>
                </div>
                <h3>Quick Response</h3>
                <p>
                  We guarantee to respond to all inquiries within 24 hours
                  during business days.
                </p>
              </div>
              <div className="service-card">
                <div className="service-icon">
                  <i className="fas fa-comments"></i>
                </div>
                <h3>Free Consultation</h3>
                <p>
                  Get a free 30-minute consultation to discuss your project
                  requirements and goals.
                </p>
              </div>
              <div className="service-card">
                <div className="service-icon">
                  <i className="fas fa-file-alt"></i>
                </div>
                <h3>Detailed Proposal</h3>
                <p>
                  Receive a comprehensive project proposal with timeline and
                  cost estimates.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
