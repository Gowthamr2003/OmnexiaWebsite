import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Where Innovation Meets Intelligent Technology</h1>
          <p>
            Minimal solutions. Maximum impact. Omnexia builds the architecture
            of tomorrow. As India's fastest growing tech startup, we're
            revolutionizing how businesses leverage technology.
          </p>
          <Link to="/about" className="btn">
            Discover Our Vision
          </Link>
          <Link
            to="/career"
            className="btn btn-primary"
            style={{ marginLeft: "10px" }}
          >
            Join Our Team
          </Link>
        </div>
      </section>

      {/* SAAS Features Section */}
      <section className="saas-features">
        <div className="container">
          <div className="section-title">ENTERPRISE SOLUTIONS</div>
          <h2>Powerful SAAS Platform Features</h2>
          <p>
            Our comprehensive SAAS platform offers everything your business
            needs to thrive in the digital age.
          </p>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-cloud"></i>
              </div>
              <h3>Cloud Infrastructure</h3>
              <p>
                Scalable, secure cloud infrastructure that grows with your
                business, ensuring maximum uptime and performance.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h3>Enterprise Security</h3>
              <p>
                Military-grade security protocols to protect your data and
                ensure compliance with industry regulations.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-chart-bar"></i>
              </div>
              <h3>Advanced Analytics</h3>
              <p>
                Real-time analytics and reporting tools to help you make
                data-driven decisions and optimize performance.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-robot"></i>
              </div>
              <h3>AI Automation</h3>
              <p>
                Intelligent automation powered by AI to streamline workflows and
                reduce manual tasks across your organization.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-mobile-alt"></i>
              </div>
              <h3>Mobile Optimization</h3>
              <p>
                Fully responsive design that works seamlessly across all
                devices, ensuring productivity on the go.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-sync"></i>
              </div>
              <h3>Continuous Updates</h3>
              <p>
                Regular feature updates and improvements based on user feedback
                and emerging technologies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about">
        <div className="container">
          <div className="section-title">WHY CHOOSE OMNEXIA</div>
          <h2>Transforming Businesses Through Innovation</h2>
          <div className="about-content">
            <div className="about-text">
              <p>
                At Omnexia Technology, we don't just provide services - we
                architect digital transformations that redefine how businesses
                operate in the modern world. Our approach combines deep
                technical expertise with strategic vision to deliver solutions
                that drive real business value.
              </p>
              <p>
                Founded by visionary entrepreneur Hariom Singh, Omnexia has
                grown from a startup to a leading technology partner for
                businesses across industries. Our team of experts brings
                together diverse perspectives and specialized skills to tackle
                complex challenges and create elegant solutions.
              </p>
              <p>
                As one of India's fastest growing technology startups, we've
                achieved remarkable milestones in a short span of time. Our
                commitment to innovation, quality, and customer satisfaction has
                positioned us as a trusted partner for businesses looking to
                leverage cutting-edge technology.
              </p>
              <Link to="/services" className="btn">
                Explore Our Services
              </Link>
            </div>
            <div className="about-image">
              <div style={{ textAlign: "center" }}>
                <i
                  className="fas fa-lightbulb"
                  style={{ fontSize: "4rem", marginBottom: "20px" }}
                ></i>
                <p>Innovation at the Core</p>
              </div>
            </div>
          </div>

          <div className="stats">
            <div className="stat-card">
              <div className="stat-number">100+</div>
              <div className="stat-label">Projects Completed</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">75+</div>
              <div className="stat-label">Happy Clients</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">5+</div>
              <div className="stat-label">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="founder">
        <div className="container">
          <div className="section-title">MEET OUR FOUNDER</div>
          <h2>Hariom Singh</h2>
          <div className="founder-content">
            <div className="founder-image">
              <img
                src="images/founder.jpg"
                alt="Hariom Singh - Founder of Omnexia Technology"
              />
            </div>
            <div className="founder-text">
              <p>
                Hariom Singh is the founder and CEO of Omnexia Technology, a
                growing startup dedicated to building smart, secure, and
                future-ready software solutions for India. With a strong passion
                for innovation and over <strong>5+ years of experience</strong>{" "}
                in technology and digital development, he started Omnexia with a
                clear mission—to create technology that truly understands the
                needs of Indian users and businesses.
              </p>

              <p>
                His journey began with a powerful idea: India should not depend
                on foreign software for its growth. Omnexia aims to develop
                world-class digital solutions that are made in India, for India,
                and designed around the challenges, scale, and diversity of the
                nation.
              </p>

              <div className="founder-quote">
                <p>
                  "Our mission is to build next-generation Indian software that
                  empowers businesses, supports innovation, and strengthens
                  India's digital independence. At Omnexia, we believe India
                  deserves technology built for its people, its industries, and
                  its future."
                </p>
              </div>

              <p>
                Under his leadership, Omnexia is focusing on web development,
                application development, AI-powered tools, and enterprise
                solutions tailored for Indian startups, MSMEs, and enterprises.
                Hariom envisions Omnexia becoming a trusted force in India's
                journey toward digital self-reliance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Stack Section */}
      <section className="tech-stack">
        <div className="container">
          <div className="section-title">OUR TECHNOLOGY STACK</div>
          <h2>Built With Cutting-Edge Technologies</h2>
          <p>
            We leverage the latest technologies to build robust, scalable, and
            future-proof solutions for our clients.
          </p>

          <div className="tech-grid">
            <div className="tech-item">
              <div className="tech-icon">
                <i className="fab fa-react"></i>
              </div>
              <h4>React</h4>
            </div>
            <div className="tech-item">
              <div className="tech-icon">
                <i className="fab fa-node-js"></i>
              </div>
              <h4>Node.js</h4>
            </div>
            <div className="tech-item">
              <div className="tech-icon">
                <i className="fab fa-python"></i>
              </div>
              <h4>Python</h4>
            </div>
            <div className="tech-item">
              <div className="tech-icon">
                <i className="fas fa-database"></i>
              </div>
              <h4>MongoDB</h4>
            </div>
            <div className="tech-item">
              <div className="tech-icon">
                <i className="fab fa-aws"></i>
              </div>
              <h4>AWS</h4>
            </div>
            <div className="tech-item">
              <div className="tech-icon">
                <i className="fab fa-google"></i>
              </div>
              <h4>Google Cloud</h4>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
