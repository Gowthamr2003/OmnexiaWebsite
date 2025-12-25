import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaSearch, FaTimes } from "react-icons/fa";

const CareerSubheader = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Sync state with URL
  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const q = queryParams.get("q");
    if (q) {
      setSearchQuery(q);
      setIsSearchOpen(true); // Ensure search bar is open if there's a query
    } else {
      setSearchQuery("");
      // Optional: setIsSearchOpen(false) if we want to close it when cleared via URL, but maybe not if user cleared it.
    }
  }, [location.search]);

  const isActive = (path) => {
    return location.pathname === path ? "active" : "";
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/career?q=${encodeURIComponent(searchQuery)}`);
    } else {
      // If search is empty, go back to career page (reset filters)
      navigate("/career");
    }
    // Optional: Close search after submit if desired, but keeping it open might be better UX
  };

  const toggleSearch = () => {
    if (isSearchOpen) {
      // Closing: clear query and navigate to reset
      setSearchQuery("");
      navigate("/career");
      setIsSearchOpen(false);
    } else {
      // Opening
      setIsSearchOpen(true);
    }
  };

  const subheaderStyle = {
    padding: "10px 0",
    backgroundColor: "transparent",
    marginTop: "30px",
    position: "relative", // For absolute positioning of search bar if needed
  };

  const listStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "30px",
    margin: 0,
    padding: 0,
    listStyle: "none",
  };

  const linkStyle = {
    color: "#555",
    textDecoration: "none",
    fontSize: "0.95rem",
    fontWeight: "400",
    padding: "5px 10px",
    transition: "color 0.3s ease",
    display: "flex",
    alignItems: "center",
  };

  const activeLinkStyle = {
    ...linkStyle,
    color: "#000",
    borderBottom: "2px solid #666",
    paddingBottom: "2px",
  };

  const searchInputStyle = {
    border: "none",
    borderBottom: "1px solid #555",
    background: "transparent",
    padding: "5px",
    fontSize: "0.95rem",
    color: "#333",
    outline: "none",
    width: "200px",
    transition: "width 0.3s ease",
  };

  return (
    <div className="career-subheader" style={subheaderStyle}>
      <div className="container">
        <ul style={listStyle}>
          <li>
            <Link
              to="/career"
              style={
                location.pathname === "/career" ? activeLinkStyle : linkStyle
              }
            >
              Jobs
            </Link>
          </li>
          <li style={{ color: "#ccc", margin: "0 5px" }}>|</li>
          <li>
            <Link
              to="/status"
              style={isActive("/status") ? activeLinkStyle : linkStyle}
            >
              View Application Status
            </Link>
          </li>
          <li style={{ color: "#ccc", margin: "0 5px" }}>|</li>
          <li>
            <Link
              to="/verify"
              style={isActive("/verify") ? activeLinkStyle : linkStyle}
            >
              Verify Certificate
            </Link>
          </li>
          <li style={{ color: "#ccc", margin: "0 5px" }}>|</li>
          <li>
            <Link
              to="/certificate"
              style={isActive("/certificate") ? activeLinkStyle : linkStyle}
            >
              Download Certificate
            </Link>
          </li>
          <li style={{ marginLeft: "10px" }}>
            {isSearchOpen ? (
              <form
                onSubmit={handleSearchSubmit}
                style={{ display: "flex", alignItems: "center" }}
              >
                <input
                  type="text"
                  placeholder="Search jobs..."
                  value={searchQuery}
                  onChange={(e) => {
                    const value = e.target.value;
                    setSearchQuery(value);
                    if (value === "") {
                      navigate("/career");
                    }
                  }}
                  style={searchInputStyle}
                  autoFocus
                />
                <button
                  type="button"
                  onClick={toggleSearch}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    marginLeft: "5px",
                    color: "#555",
                  }}
                >
                  <FaTimes size={14} />
                </button>
              </form>
            ) : (
              <button
                onClick={toggleSearch}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "#555",
                  display: "flex",
                  alignItems: "center",
                  padding: "5px",
                }}
              >
                <FaSearch size={14} />
              </button>
            )}
          </li>
        </ul>
      </div>
    </div>
  );
};

export default CareerSubheader;
