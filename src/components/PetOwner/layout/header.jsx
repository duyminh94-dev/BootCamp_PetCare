import { Link } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../../assets/css/Header.css";
import Cookies from "js-cookie";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const navigate = useNavigate();
  
  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  const userName = Cookies.get("userName");

  const handleLogout = () => {
    // Clear cookies
    Cookies.remove("userName");
    // Navigate to home page
    navigate("/");
  };

  const openLogoutModal = () => {
    setShowLogoutModal(true);
    closeMenu(); // Close mobile menu if open
  };

  const closeLogoutModal = () => {
    setShowLogoutModal(false);
  };

  return (
    <div className="owner-background-header">
      <div className="container-fluid">
        <div className="owner-header">
          <div className="container-header">
            <div className="owner-header-logo">
              <Link to={"/owner"}>
                <img src="/images/logo.png" alt="logo" />
                <h1 className="owner-title">Owner Pets</h1>
              </Link>
            </div>
          </div>
          <div className="owner-navbar-header">
            {/* Desktop navbar */}
            <nav className="owner-navbar-desktop">
              <ul>
                <li>
                  <Link to={"/owner/about-team"}>About Team</Link>
                </li>
                <li>
                  <Link to={"/owner/pets"}>Pets</Link>
                </li>
                <li>
                  <Link to={"/owner/products"}>Products Pets</Link>
                </li>
                <li>
                  <Link to={"/owner/emergency"}>Emergency</Link>
                </li>
                <li>
                  <Link to={"/owner/feedback"}>FeedBack</Link>
                </li>
                <li>
                  <Link to={"/owner/contact"}>Contact</Link>
                </li>
              </ul>
            </nav>
            
            {/* User info and logout */}
            <div className="owner-user-section">
              <div className="owner-user-info">
                <p className="owner-info">
                  <i className="fas fa-user"></i>
                  {userName}
                </p>
              </div>
              <button 
                className="owner-logout-btn"
                onClick={openLogoutModal}
                title="Logout"
              >
                <i className="fas fa-sign-out-alt"></i>
                <span className="owner-logout-text">Logout</span>
              </button>
            </div>

            {/* Toggle button for mobile */}
            <button
              className={`owner-navbar-toggle${menuOpen ? " owner-active" : ""}`}
              aria-label="Toggle menu"
              onClick={toggleMenu}
            >
              <span className="owner-bar"></span>
              <span className="owner-bar"></span>
              <span className="owner-bar"></span>
            </button>
          </div>
          
          {/* Mobile menu */}
          <nav className={`owner-navbar-mobile${menuOpen ? " owner-open" : ""}`}>
            <ul>
              <li>
                <Link to={"/owner/about-team"} onClick={closeMenu}>
                  <i className="fas fa-users"></i>
                  About Team
                </Link>
              </li>
              <li>
                <Link to={"/owner/pets"} onClick={closeMenu}>
                  <i className="fas fa-paw"></i>
                  Pets
                </Link>
              </li>
              <li>
                <Link to={"/owner/products"} onClick={closeMenu}>
                  <i className="fas fa-shopping-bag"></i>
                  Products Pets
                </Link>
              </li>
              <li>
                <Link to={"/owner/emergency"} onClick={closeMenu}>
                  <i className="fas fa-ambulance"></i>
                  Emergency
                </Link>
              </li>
              <li>
                <Link to={"/owner/feedback"} onClick={closeMenu}>
                  <i className="fas fa-comment"></i>
                  FeedBack
                </Link>
              </li>
              <li>
                <Link to={"/owner/contact"} onClick={closeMenu}>
                  <i className="fas fa-envelope"></i>
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      {/* Logout Confirmation Modal */}
      {showLogoutModal && (
        <div className="owner-logout-modal-overlay" onClick={closeLogoutModal}>
          <div className="owner-logout-modal" onClick={(e) => e.stopPropagation()}>
            <div className="owner-logout-modal-header">
              <h3>Confirm Logout</h3>
              <button 
                className="owner-modal-close-btn"
                onClick={closeLogoutModal}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="owner-logout-modal-body">
              <div className="owner-logout-icon">
                <i className="fas fa-sign-out-alt"></i>
              </div>
              <p>Are you sure you want to logout?</p>
              <small>You will be redirected to the home page.</small>
            </div>
            <div className="owner-logout-modal-actions">
              <button 
                className="owner-btn-cancel"
                onClick={closeLogoutModal}
              >
                Cancel
              </button>
              <button 
                className="owner-btn-logout"
                onClick={handleLogout}
              >
                <i className="fas fa-sign-out-alt"></i>
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;