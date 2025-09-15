import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../../../assets/css/HeaderShelter.css";
import Cookies from "js-cookie";

const HeaderShelter = ({ userName }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [showLogoutModal, setShowLogoutModal] = useState(false);
    const navigate = useNavigate();

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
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

    // Handle logo click to close mobile menu if open
    const handleLogoClick = () => {
        if (isMenuOpen) {
            setIsMenuOpen(false);
        }
    };

    return (
        <>
            <header className="shelter-header">
                <div className="shelter-header-container">
                    {/* Logo with Link */}
                    <Link 
                        to="/shelters" 
                        className="shelter-header-logo-link"
                        onClick={handleLogoClick}
                        title="Go to Home"
                    >
                        <div className="shelter-header-logo">
                            <span className="shelter-header-logo-icon">🐾</span>
                            <span className="shelter-header-logo-text">PetShelter</span>
                        </div>
                    </Link>
                    
                    <nav className={`shelter-header-nav ${isMenuOpen ? 'shelter-header-nav-open' : ''}`}>
                        <ul className="shelter-header-nav-list">
                            <li>
                                <Link 
                                    to="/shelters" 
                                    className="shelter-header-nav-link"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    <i className="fas fa-home"></i>
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link 
                                    to="/shelters/gallery" 
                                    className="shelter-header-nav-link"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    <i className="fas fa-images"></i>
                                    Gallery
                                </Link>
                            </li>
                            <li>
                                <Link 
                                    to="/shelters/story" 
                                    className="shelter-header-nav-link"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    <i className="fas fa-heart"></i>
                                    Success Stories
                                </Link>
                            </li>
                            <li>
                                <Link 
                                    to="/shelters/events" 
                                    className="shelter-header-nav-link"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    <i className="fas fa-calendar"></i>
                                    Events
                                </Link>
                            </li>
                            <li>
                                <Link 
                                    to="/shelters/contact" 
                                    className="shelter-header-nav-link"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    <i className="fas fa-envelope"></i>
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </nav>
                    
                    <div className="shelter-user-section">
                        <div className="shelter-user-info">
                            <span className="shelter-header-user-icon">👤</span>
                            <span className="shelter-header-user-name">{userName}</span>
                        </div>
                        <button 
                            className="shelter-logout-btn"
                            onClick={openLogoutModal}
                            title="Logout"
                        >
                            <i className="fas fa-sign-out-alt"></i>
                            <span className="shelter-logout-text">Logout</span>
                        </button>
                    </div>

                    <button 
                        className={`shelter-header-menu-toggle ${isMenuOpen ? 'shelter-header-menu-open' : ''}`}
                        onClick={toggleMenu}
                        aria-label="Toggle menu"
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>
            </header>

            {/* Logout Modal */}
            {showLogoutModal && (
                <div className="shelter-logout-modal-overlay" onClick={closeLogoutModal}>
                    <div className="shelter-logout-modal" onClick={(e) => e.stopPropagation()}>
                        <div className="shelter-logout-modal-header">
                            <h3>Confirm Logout</h3>
                            <button 
                                className="shelter-modal-close-btn"
                                onClick={closeLogoutModal}
                            >
                                <i className="fas fa-times"></i>
                            </button>
                        </div>
                        <div className="shelter-logout-modal-body">
                            <div className="shelter-logout-icon">
                                <i className="fas fa-paw"></i>
                            </div>
                            <p>Are you sure you want to logout from PetShelter?</p>
                            <small>You will be redirected to the home page and your session will end.</small>
                        </div>
                        <div className="shelter-logout-modal-actions">
                            <button 
                                className="shelter-btn-cancel"
                                onClick={closeLogoutModal}
                            >
                                Cancel
                            </button>
                            <button 
                                className="shelter-btn-logout"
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

export default HeaderShelter;