import "../../../assets/css/FooterVet.css";

const FooterVet = () => {
  return (
    <>
      <footer className="footer-vet">
        <div className="footer-container">
          <div className="footer-content">
            {/* Company Info Section */}
            <div className="footer-section company-section">
              <h3 className="footer-logo">VetCare</h3>
              <p className="footer-description">
                Professional veterinary management system for modern clinics and
                hospitals. Trusted by veterinarians worldwide.
              </p>
              <div className="footer-social-links">
                <a href="#" className="footer-social-link" aria-label="Facebook">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="#" className="footer-social-link" aria-label="Instagram">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="#" className="footer-social-link" aria-label="Twitter">
                  <i className="fab fa-twitter"></i>
                </a>
                <a href="#" className="footer-social-link" aria-label="LinkedIn">
                  <i className="fab fa-linkedin-in"></i>
                </a>
              </div>
            </div>

            {/* Quick Links Section */}
            <div className="footer-section">
              <h4 className="footer-heading">Quick Links</h4>
              <ul className="footer-links">
                <li className="footer-link-item">
                  <a href="#" className="footer-link">Dashboard</a>
                </li>
                <li className="footer-link-item">
                  <a href="#" className="footer-link">Appointments</a>
                </li>
                <li className="footer-link-item">
                  <a href="#" className="footer-link">Patient Records</a>
                </li>
                <li className="footer-link-item">
                  <a href="#" className="footer-link">Billing</a>
                </li>
                <li className="footer-link-item">
                  <a href="#" className="footer-link">Reports</a>
                </li>
              </ul>
            </div>

            {/* Support Section */}
            <div className="footer-section">
              <h4 className="footer-heading">Support</h4>
              <ul className="footer-links">
                <li className="footer-link-item">
                  <a href="#" className="footer-link">Help Center</a>
                </li>
                <li className="footer-link-item">
                  <a href="#" className="footer-link">Documentation</a>
                </li>
                <li className="footer-link-item">
                  <a href="#" className="footer-link">Contact Support</a>
                </li>
                <li className="footer-link-item">
                  <a href="#" className="footer-link">Training</a>
                </li>
                <li className="footer-link-item">
                  <a href="#" className="footer-link">API Reference</a>
                </li>
              </ul>
            </div>

            {/* Contact Info Section */}
            <div className="footer-section">
              <h4 className="footer-heading">Contact Info</h4>
              <ul className="contact-info">
                <li className="contact-item">
                  <span className="contact-icon">📞</span>
                  <span>(84) 28 1234 5678</span>
                </li>
                <li className="contact-item">
                  <span className="contact-icon">✉️</span>
                  <span>support@vetcare.com</span>
                </li>
                <li className="contact-item">
                  <span className="contact-icon">📍</span>
                  <span>Ho Chi Minh City, Vietnam</span>
                </li>
                <li className="contact-item">
                  <span className="contact-icon">🕒</span>
                  <span>24/7 Support Available</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="footer-bottom">
            <div className="footer-bottom-content">
              <p className="footer-copyright">
                © 2025 VetCare. All rights reserved.
              </p>
              <div className="footer-legal-links">
                <a href="#" className="legal-link">Privacy Policy</a>
                <a href="#" className="legal-link">Terms of Service</a>
                <a href="#" className="legal-link">Cookie Policy</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default FooterVet;