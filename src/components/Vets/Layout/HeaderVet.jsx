import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../../assets/css/HeaderVet.css";
import Cookies from "js-cookie";

const HeaderVet = ({ userName }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 900);
      if (window.innerWidth >= 900) {
        setIsMenuOpen(false);
      }
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);

    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  const toggleMenu = () => {
    if (isMobile) {
      setIsMenuOpen(!isMenuOpen);
    }
  };

  const handleLogout = () => {
    Cookies.remove("userName");
    navigate("/");
  };

  const openLogoutModal = () => {
    setShowLogoutModal(true);
    setIsMenuOpen(false);
  };

  const closeLogoutModal = () => {
    setShowLogoutModal(false);
  };

  return (
    <>
      <header className="header-vet">
        <div className="header-container">
          <div className="header-content">
            <div className="header-brand">
              <Link to="/vets" className="header-logo">
                VetCare
              </Link>
              {/* <span className="header-subtitle">
                Veterinary Management System
              </span> */}
            </div>

            {/* <nav className="header-nav">
              <a href="#" className="nav-link">
                Dashboard
              </a>
              <a href="#" className="nav-link">
                Appointments
              </a>
              <a href="#" className="nav-link">
                Patients
              </a>
              <a href="#" className="nav-link">
                Reports
              </a>
            </nav> */}

            <div className="header-actions">
              <div className="user-profile">
                <div className="profile-info">
                  <div className="profile-avatar">Dr</div>
                  <span className="profile-name">{userName || "Dr. Nguyen"}</span>
                </div>
                <button 
                  className="vet-logout-btn"
                  onClick={openLogoutModal}
                  title="Logout"
                >
                  <i className="fas fa-sign-out-alt"></i>
                  <span className="vet-logout-text">Logout</span>
                </button>
              </div>

              <button className="mobile-menu-button" onClick={toggleMenu}>
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d={
                      isMenuOpen
                        ? "M6 18L18 6M6 6l12 12"
                        : "M4 6h16M4 12h16M4 18h16"
                    }
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* {isMobile && (
            <nav className={`mobile-nav ${isMenuOpen ? "active" : ""}`}>
              <div className="mobile-nav-links">
                <a
                  href="#"
                  className="mobile-nav-link"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <i className="fas fa-tachometer-alt"></i>
                  Dashboard
                </a>
                <a
                  href="#"
                  className="mobile-nav-link"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <i className="fas fa-calendar-check"></i>
                  Appointments
                </a>
                <a
                  href="#"
                  className="mobile-nav-link"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <i className="fas fa-paw"></i>
                  Patients
                </a>
                <a
                  href="#"
                  className="mobile-nav-link"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <i className="fas fa-chart-bar"></i>
                  Reports
                </a>
              </div>
            </nav>
          )} */}
        </div>
      </header>

      {/* Logout Modal */}
      {showLogoutModal && (
        <div className="vet-logout-modal-overlay" onClick={closeLogoutModal}>
          <div className="vet-logout-modal" onClick={(e) => e.stopPropagation()}>
            <div className="vet-logout-modal-header">
              <h3>Confirm Logout</h3>
              <button 
                className="vet-modal-close-btn"
                onClick={closeLogoutModal}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="vet-logout-modal-body">
              <div className="vet-logout-icon">
                <i className="fas fa-user-md"></i>
              </div>
              <p>Are you sure you want to logout from VetCare?</p>
              <small>Your session will be ended and you'll return to the home page.</small>
            </div>
            <div className="vet-logout-modal-actions">
              <button 
                className="vet-btn-cancel"
                onClick={closeLogoutModal}
              >
                Cancel
              </button>
              <button 
                className="vet-btn-logout"
                onClick={handleLogout}
              >
                <i className="fas fa-sign-out-alt"></i>
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default HeaderVet;