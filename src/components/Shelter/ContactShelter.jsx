import { useState } from "react";
import "../../assets/css/ContactShelter.css";

const ContactShelter = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        inquiryType: 'general'
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitMessage, setSubmitMessage] = useState('');

    const shelterInfo = {
        name: "Happy Paws Animal Shelter",
        address: "123 Pet Street, District 1, Ho Chi Minh City, Vietnam",
        phone: "+84 28 1234 5678",
        email: "info@happypaws.vn",
        website: "www.happypaws.vn",
        hours: {
            weekdays: "9:00 AM - 6:00 PM",
            weekends: "10:00 AM - 4:00 PM"
        },
        socialMedia: {
            facebook: "facebook.com/happypaws",
            instagram: "@happypaws_shelter",
            twitter: "@happypaws_vn"
        }
    };

    const branches = [
        {
            id: 1,
            name: "Main Shelter - Ho Chi Minh City",
            address: "123 Pet Street, District 1, HCMC",
            phone: "+84 28 1234 5678",
            email: "hcmc@happypaws.vn"
        },
        {
            id: 2,
            name: "Hanoi Branch",
            address: "456 Animal Avenue, Ba Dinh District, Hanoi",
            phone: "+84 24 8765 4321",
            email: "hanoi@happypaws.vn"
        },
        {
            id: 3,
            name: "Da Nang Branch",
            address: "789 Rescue Road, Hai Chau District, Da Nang",
            phone: "+84 236 5555 1234",
            email: "danang@happypaws.vn"
        }
    ];

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        // Simulate form submission
        setTimeout(() => {
            setSubmitMessage('Thank you for your message! We will get back to you within 24 hours.');
            setIsSubmitting(false);
            setFormData({
                name: '',
                email: '',
                phone: '',
                subject: '',
                message: '',
                inquiryType: 'general'
            });
            
            // Clear success message after 5 seconds
            setTimeout(() => {
                setSubmitMessage('');
            }, 5000);
        }, 1500);
    };

    return (
        <div className="contact-page-wrapper">
            <div className="contact-hero-section">
                <h1>Contact Us</h1>
                <p>We're here to help you and the animals in need. Get in touch with us!</p>
            </div>

            <div className="contact-content-grid">
                {/* Contact Information Section */}
                <div className="contact-info-section">
                    <div className="shelter-main-info">
                        <h2>Get in Touch</h2>
                        <div className="shelter-details-card">
                            <h3>{shelterInfo.name}</h3>
                            
                            <div className="contact-item">
                                <i className="fas fa-map-marker-alt"></i>
                                <span>{shelterInfo.address}</span>
                            </div>
                            
                            <div className="contact-item">
                                <i className="fas fa-phone"></i>
                                <span>{shelterInfo.phone}</span>
                            </div>
                            
                            <div className="contact-item">
                                <i className="fas fa-envelope"></i>
                                <span>{shelterInfo.email}</span>
                            </div>
                            
                            <div className="contact-item">
                                <i className="fas fa-globe"></i>
                                <span>{shelterInfo.website}</span>
                            </div>
                        </div>

                        <div className="operating-hours">
                            <h3>Operating Hours</h3>
                            <div className="hours-info">
                                <div className="hours-row">
                                    <span>Monday - Friday:</span>
                                    <span>{shelterInfo.hours.weekdays}</span>
                                </div>
                                <div className="hours-row">
                                    <span>Saturday - Sunday:</span>
                                    <span>{shelterInfo.hours.weekends}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Branch Locations */}
                    <div className="branch-locations">
                        <h2>Our Locations</h2>
                        {branches.map(branch => (
                            <div key={branch.id} className="branch-card">
                                <h4>{branch.name}</h4>
                                <div className="branch-contact">
                                    <div className="branch-detail">
                                        <i className="fas fa-map-marker-alt"></i>
                                        <span>{branch.address}</span>
                                    </div>
                                    <div className="branch-detail">
                                        <i className="fas fa-phone"></i>
                                        <span>{branch.phone}</span>
                                    </div>
                                    <div className="branch-detail">
                                        <i className="fas fa-envelope"></i>
                                        <span>{branch.email}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Contact Form Section */}
                <div className="contact-form-section">
                    <div className="form-container">
                        <h2>Send us a Message</h2>
                        <p>Have questions? We'd love to hear from you!</p>

                        {submitMessage && (
                            <div className="success-message">
                                <i className="fas fa-check-circle"></i>
                                {submitMessage}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="contact-form">
                            <div className="form-row">
                                <div className="input-group">
                                    <label htmlFor="name">Full Name *</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        required
                                        placeholder="Enter your full name"
                                    />
                                </div>

                                <div className="input-group">
                                    <label htmlFor="email">Email Address *</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        required
                                        placeholder="Enter your email"
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="input-group">
                                    <label htmlFor="phone">Phone Number</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        placeholder="Enter your phone number"
                                    />
                                </div>

                                <div className="input-group">
                                    <label htmlFor="inquiryType">Inquiry Type</label>
                                    <select
                                        id="inquiryType"
                                        name="inquiryType"
                                        value={formData.inquiryType}
                                        onChange={handleInputChange}
                                    >
                                        <option value="general">General Inquiry</option>
                                        <option value="adoption">Pet Adoption</option>
                                        <option value="volunteer">Volunteer</option>
                                        <option value="donation">Donation</option>
                                        <option value="surrender">Pet Surrender</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                            </div>

                            <div className="input-group">
                                <label htmlFor="subject">Subject *</label>
                                <input
                                    type="text"
                                    id="subject"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleInputChange}
                                    required
                                    placeholder="Brief subject of your message"
                                />
                            </div>

                            <div className="input-group">
                                <label htmlFor="message">Message *</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleInputChange}
                                    required
                                    rows="6"
                                    placeholder="Please tell us how we can help you..."
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className={`submit-button ${isSubmitting ? 'submitting' : ''}`}
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? (
                                    <>
                                        <i className="fas fa-spinner fa-spin"></i>
                                        Sending...
                                    </>
                                ) : (
                                    <>
                                        <i className="fas fa-paper-plane"></i>
                                        Send Message
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            {/* Emergency Contact */}
            <div className="urgent-help-section">
                <div className="urgent-help-info">
                    <h3>Emergency Animal Rescue</h3>
                    <p>If you've found an injured or abandoned animal that needs immediate help</p>
                    <div className="urgent-hotline">
                        <i className="fas fa-phone-alt"></i>
                        <span>Emergency Hotline: +84 90 123 4567</span>
                    </div>
                    <small>Available 24/7 for emergency situations</small>
                </div>
            </div>
        </div>
    );
};

export default ContactShelter;