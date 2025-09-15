import React, { useState, useEffect } from "react";
import "../../../assets/css/FooterShelter.css";

const FooterShelter = () => {
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const formatTime = (date) => {
        const options = {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour12: false
        };
        return date.toLocaleString('en-GB', options).replace(',', '');
    };

    return ( 
        <footer className="shelter-footer">
            <div className="shelter-footer-container">
                {/* Footer Main Content */}
                <div className="shelter-footer-main">
                    {/* Contact Us Column */}
                    <div className="shelter-footer-column">
                        <h3 className="shelter-footer-title">Contact Us</h3>
                        <div className="shelter-contact-list">
                            <div className="shelter-contact-item">
                                <span className="shelter-contact-icon">📞</span>
                                <span>0123-456-789</span>
                            </div>
                            <div className="shelter-contact-item">
                                <span className="shelter-contact-icon">📧</span>
                                <span>shelter@example.com</span>
                            </div>
                            <div className="shelter-contact-item">
                                <span className="shelter-contact-icon">📍</span>
                                <span>Ho Chi Minh, Vietnam</span>
                            </div>
                        </div>
                    </div>

                    {/* Our Services Column */}
                    <div className="shelter-footer-column">
                        <h3 className="shelter-footer-title">Our Services</h3>
                        <div className="shelter-services-list">
                            <div className="shelter-service-item">
                                <span className="shelter-service-icon">🏠</span>
                                <span>Pet Adoption</span>
                            </div>
                            <div className="shelter-service-item">
                                <span className="shelter-service-icon">🧡</span>
                                <span>Pet Care</span>
                            </div>
                            <div className="shelter-service-item">
                                <span className="shelter-service-icon">💬</span>
                                <span>Feedback</span>
                            </div>
                            <div className="shelter-service-item">
                                <span className="shelter-service-icon">🚨</span>
                                <span>Emergency</span>
                            </div>
                        </div>
                    </div>

                    {/* Find Us Column */}
                    <div className="shelter-footer-column">
                        <h3 className="shelter-footer-title">Find Us</h3>
                        <div className="shelter-map-container">
                            <iframe 
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.4967741808434!2d106.69574731533616!3d10.772991892319895!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f4b3330bca5%3A0x8a3d1e5d7f2b8c9d!2sHo%20Chi%20Minh%20City%2C%20Vietnam!5e0!3m2!1sen!2s!4v1642123456789!5m2!1sen!2s"
                                width="100%" 
                                height="150" 
                                style={{border: 0, borderRadius: '10px'}} 
                                allowFullScreen="" 
                                loading="lazy"
                                title="PetShelter Location"
                            ></iframe>
                        </div>
                    </div>
                </div>

                {/* Footer Bottom */}
                <div className="shelter-footer-bottom">
                    {/* Current Time */}
                    <div className="shelter-footer-time">
                        <span className="shelter-time-icon">🕒</span>
                        <span className="shelter-time-value">{formatTime(currentTime)}</span>
                    </div>

                    {/* Copyright */}
                    <div className="shelter-footer-copyright">
                        <span>&copy; 2025 PetShelter. All rights reserved.</span>
                    </div>

                    {/* Social Media */}
                    <div className="shelter-footer-social">
                        <a href="#" className="shelter-social-link">
                            <span>📘</span>
                        </a>
                        <a href="#" className="shelter-social-link">
                            <span>📷</span>
                        </a>
                        <a href="#" className="shelter-social-link">
                            <span>🐦</span>
                        </a>
                        <a href="#" className="shelter-social-link">
                            <span>📺</span>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
     );
}
 
export default FooterShelter;