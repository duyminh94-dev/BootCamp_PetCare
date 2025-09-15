import { Link } from "react-router-dom";
import "../../../assets/css/footer.css";
import React, { useEffect, useState } from "react";

const Footer = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div id="pet-footer">
      <div className="pet-footer-content">
        <div className="pet-container-footer">
          <div className="pet-footer-section pet-contact">
            <h2>Contact Us</h2>
            <ul>
              <li>
                <i className="fas fa-phone"></i>
                <Link to="tel:0123-456-789">0123-456-789</Link>
              </li>
              <li>
                <i className="fas fa-envelope"></i>
                <Link to="mailto:an.vet@example.com">an.vet@example.com</Link>
              </li>
              <li>
                <i className="fas fa-map-marker-alt"></i>
                <Link to="https://maps.app.goo.gl/wAVKxcodyDyVEB4G7">
                  Ho Chi Minh, Vietnam
                </Link>
              </li>
            </ul>
          </div>

          <div className="pet-footer-section pet-our-services">
            <h2>Our Services</h2>
            <ul>
              <li>
                <Link to="products">
                  <i className="fas fa-shopping-bag"></i>
                  Pets Products
                </Link>
              </li>
              <li>
                <Link to="profile">
                  <i className="fas fa-heart"></i>
                  Pets Care
                </Link>
              </li>
              <li>
                <Link to="feedback">
                  <i className="fas fa-comment"></i>
                  Feedback
                </Link>
              </li>
              <li>
                <Link to="emergency">
                  <i className="fas fa-ambulance"></i>
                  Emergency
                </Link>
              </li>
            </ul>
          </div>

          <div className="pet-footer-section pet-map-section">
            <h2>Find Us</h2>
            <div className="pet-container-map">
              <div className="pet-map-wrapper">
                <iframe
                  title="pet-clinic-location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.003703284457!2d106.63500087404608!3d10.80650055864295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752df7b6d03d6f%3A0xabc123456789abcd!2s21%20Bis%20H%E1%BA%ADu%20Giang%2C%20T%C3%A2n%20Ph%C3%BA%2C%20TP.HCM!5e0!3m2!1svi!2s!4v1694369999999!5m2!1svi!2s"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </div>

        <div className="pet-footer-bottom">
          <div className="pet-realtime-clock">
            <i className="fas fa-clock"></i>
            <span className="pet-clock-value">{currentTime.toLocaleString('vi-VN', {
              timeZone: 'Asia/Ho_Chi_Minh',
              hour12: false
            })}</span>
          </div>

          <div className="pet-footer-social">
            <div className="pet-social-icons">
              <a href="#" aria-label="Facebook">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" aria-label="Instagram">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" aria-label="Twitter">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" aria-label="YouTube">
                <i className="fab fa-youtube"></i>
              </a>
            </div>
          </div>

          <div className="pet-footer-copyright">
            <p>&copy; 2025 Owner Pets. All rights reserved.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;