import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import "../styles/style.css";
import "../styles/responsive.css";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        navRef.current &&
        !navRef.current.contains(event.target) &&
        !event.target.closest(".mobile-menu-toggle")
      ) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const isActive = (path) => {
    if (location.pathname === "/" && path === "/index.html") return "active"; // Map legacy index.html to root
    return location.pathname === path ? "active" : "";
  };

  const isServicesPage = location.pathname === "/services";

  return (
    <header style={{ padding: isScrolled ? "10px 0" : "15px 0" }} className={isServicesPage ? "services-page-header" : ""}>
      <div className="container header-container">
        <div className="logo-container">
          <Link to="/" onClick={closeMenu}>
            <img
              src="/images/logo.png"
              alt="Omnexia Technology Logo"
              className="logo-img"
            />
          </Link>
        </div>
        <div className="mobile-menu-toggle" onClick={toggleMenu}>
          <i className="fas fa-bars"></i>
        </div>
        <nav ref={navRef} className={isMenuOpen ? "active" : ""}>
          <ul>
            <li>
              <Link
                to="/"
                className={`nav-link ${
                  location.pathname === "/" ? "active" : ""
                }`}
                onClick={closeMenu}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className={`nav-link ${
                  location.pathname === "/about" ? "active" : ""
                }`}
                onClick={closeMenu}
              >
                About
              </Link>
            </li>
            <li>
              <Link
                to="/products"
                className={`nav-link ${
                  location.pathname === "/products" ? "active" : ""
                }`}
                onClick={closeMenu}
              >
                Products
              </Link>
            </li>
            <li>
              <Link
                to="/services"
                className={`nav-link ${
                  location.pathname === "/services" ? "active" : ""
                }`}
                onClick={closeMenu}
              >
                Services
              </Link>
            </li>
            <li>
              <Link
                to="/career"
                className={`nav-link ${
                  location.pathname === "/career" ? "active" : ""
                }`}
                onClick={closeMenu}
              >
                Career
              </Link>
            </li>

            <li>
              <Link
                to="/contact"
                className={`nav-link ${
                  location.pathname === "/contact" ? "active" : ""
                }`}
                onClick={closeMenu}
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
