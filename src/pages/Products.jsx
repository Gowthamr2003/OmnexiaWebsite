import React from "react";
import { Link } from "react-router-dom";

const Products = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Our Innovations</h1>
          <p>
            Building products that shape the future of technology and human
            interaction.
          </p>
        </div>
      </section>

      {/* Products Content */}
      <section className="products">
        <div className="container">
          <div className="content-block">
            <div className="section-title">FLAGSHIP PRODUCTS</div>
            <h2>Solutions That Make a Difference</h2>
            <div className="products-grid">
              <div className="product-card">
                <span className="product-tag">COMING SOON</span>
                <h3>Omexia AI</h3>
                <p>
                  An enterprise-grade AI solution designed to transform
                  businesses. Detailed features remain confidential.
                </p>
                <Link to="/contact" className="btn">
                  Know More
                </Link>
              </div>
              <div className="product-card">
                <span className="product-tag">COMING SOON</span>
                <h3>Project Nova</h3>
                <p>
                  A revolutionary technology platform currently under stealth
                  development.
                </p>
                <Link to="/contact" className="btn">
                  Know More
                </Link>
              </div>
              {/* <div className="product-card">
                                <span className="product-tag">DEVELOPMENT</span>
                                <h3>Soosial App</h3>
                                <p>A next-generation social media platform focused on meaningful connections and privacy.</p>
                                <Link to="/contact" className="btn">Know More</Link>
                            </div> */}
            </div>
          </div>

          <div className="content-block">
            <div className="section-title">INDUSTRY SOLUTIONS</div>
            <h2>Tailored for Your Business Needs</h2>
            <div className="services-grid">
              <div className="service-card">
                <div className="service-icon">
                  <i className="fas fa-university"></i>
                </div>
                <h3>Finance & Banking</h3>
                <p>
                  Secure, compliant solutions for financial institutions
                  including mobile banking apps, fraud detection systems, and
                  blockchain implementations.
                </p>
              </div>
              <div className="service-card">
                <div className="service-icon">
                  <i className="fas fa-heartbeat"></i>
                </div>
                <h3>Healthcare</h3>
                <p>
                  Digital health platforms, telemedicine solutions, electronic
                  health records, and medical imaging analysis powered by AI.
                </p>
              </div>
              <div className="service-card">
                <div className="service-icon">
                  <i className="fas fa-graduation-cap"></i>
                </div>
                <h3>Education</h3>
                <p>
                  Learning management systems, virtual classrooms, adaptive
                  learning platforms, and educational content management
                  solutions.
                </p>
              </div>
            </div>
          </div>

          <div className="content-block">
            <div className="section-title">TECHNOLOGY STACK</div>
            <h2>Built With Modern Technologies</h2>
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
        </div>
      </section>
    </>
  );
};

export default Products;
