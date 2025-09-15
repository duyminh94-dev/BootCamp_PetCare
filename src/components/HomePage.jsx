import React, { useState } from "react";
import "../assets/css/HomePage.css";
import { useNavigate } from "react-router-dom";

const HomePage = ({ setUserName }) => {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  // Validation functions
  const validateName = (name) => {
    const errors = {};
    if (!name.trim()) {
      errors.name = "Name is required";
    } else if (name.trim().length < 2) {
      errors.name = "Name must be at least 2 characters long";
    } else if (name.trim().length > 50) {
      errors.name = "Name must be less than 50 characters";
    } else if (!/^[a-zA-Z\s'-]+$/.test(name.trim())) {
      errors.name = "Name can only contain letters, spaces, hyphens, and apostrophes";
    }
    return errors;
  };

  const validateRole = (role) => {
    const errors = {};
    if (!role) {
      errors.role = "Please select a role";
    }
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setErrors({});
    
    const nameErrors = validateName(name);
    const roleErrors = validateRole(role);
    const allErrors = { ...nameErrors, ...roleErrors };
    
    if (Object.keys(allErrors).length > 0) {
      setErrors(allErrors);
      setIsSubmitting(false);
      return;
    }

    await new Promise(resolve => setTimeout(resolve, 800));
    
    setUserName(name.trim());
    
    if (role === 'owner') navigate('/owner');
    if (role === 'vets') navigate('/vets');
    if (role === 'shelters') navigate('/shelters');
    
    setIsSubmitting(false);
  };

  const handleNameChange = (e) => {
    const value = e.target.value;
    setName(value);
    
    if (errors.name) {
      setErrors(prev => ({ ...prev, name: "" }));
    }
  };

  const handleRoleChange = (e) => {
    const value = e.target.value;
    setRole(value);
    if (errors.role) {
      setErrors(prev => ({ ...prev, role: "" }));
    }
  };

  const roleOptions = [
    {
      value: "owner",
      label: "Pet Owner",
      icon: "fas fa-paw",
      description: "Manage your beloved pets"
    },
    {
      value: "vets",
      label: "Veterinarian",
      icon: "fas fa-user-md",
      description: "Professional pet healthcare"
    },
    {
      value: "shelters",
      label: "Animal Shelter",
      icon: "fas fa-home",
      description: "Rescue & adoption center"
    }
  ];

  return (
    <div className="homepage-background">
      <div className="homepage-overlay"></div>
      <div className="homepage-container">
        <div className="homepage-content">
          
          {/* Logo Section */}
          <div className="homepage-logo-section">
            <div className="homepage-logo">
              <img src="/images/logo.png" alt="FurEver Care Logo" />
            </div>
            <div className="homepage-branding">
              <h1 className="homepage-title">Welcome to FurEver Care</h1>
              <h2 className="homepage-subtitle">Your Trusted Companion for All Things Pet Care</h2>
              <p className="homepage-tagline">They Deserve Forever Love</p>
            </div>
          </div>

          {/* Form Section */}
          <div className="homepage-form-container">
            <div className="homepage-form-card">
              <div className="form-header">
                <h3>Get Started</h3>
                <p>Choose your role to continue</p>
              </div>

              <form onSubmit={handleSubmit} className="homepage-form">
                {/* Name Input */}
                <div className="input-section">
                  <label className="input-label">
                    <i className="fas fa-user"></i>
                    Your Name
                  </label>
                  <div className="input-wrapper">
                    <input 
                      type="text" 
                      className={`form-input ${errors.name ? 'error' : ''}`} 
                      name="name" 
                      value={name} 
                      onChange={handleNameChange}
                      placeholder="Enter your full name"
                      disabled={isSubmitting}
                    />
                    {errors.name && (
                      <div className="error-message">
                        <i className="fas fa-exclamation-triangle"></i>
                        {errors.name}
                      </div>
                    )}
                  </div>
                </div>

                {/* Role Selection */}
                <div className="role-selection-section">
                  <label className="input-label">
                    <i className="fas fa-users"></i>
                    Select Your Role
                  </label>
                  <div className="role-options">
                    {roleOptions.map((option) => (
                      <label 
                        key={option.value}
                        className={`role-option ${role === option.value ? 'selected' : ''}`}
                      >
                        <input 
                          className="role-radio" 
                          type="radio" 
                          value={option.value} 
                          checked={role === option.value}
                          onChange={handleRoleChange}
                          disabled={isSubmitting}
                        />
                        <div className="role-card">
                          <div className="role-icon">
                            <i className={option.icon}></i>
                          </div>
                          <div className="role-info">
                            <h4>{option.label}</h4>
                            <p>{option.description}</p>
                          </div>
                          <div className="role-check">
                            <i className="fas fa-check"></i>
                          </div>
                        </div>
                      </label>
                    ))}
                  </div>
                  {errors.role && (
                    <div className="error-message">
                      <i className="fas fa-exclamation-triangle"></i>
                      {errors.role}
                    </div>
                  )}
                </div>

                {/* Submit Button */}
                <div className="submit-section">
                  <button 
                    type="submit" 
                    className={`submit-button ${isSubmitting ? 'loading' : ''}`}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <i className="fas fa-spinner fa-spin"></i>
                        Processing...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-arrow-right"></i>
                        Continue
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Features Section */}
          <div className="homepage-features">
            <div className="feature-item">
              <i className="fas fa-heart"></i>
              <span>Loving Care</span>
            </div>
            <div className="feature-item">
              <i className="fas fa-shield-alt"></i>
              <span>Safe Environment</span>
            </div>
            <div className="feature-item">
              <i className="fas fa-clock"></i>
              <span>24/7 Support</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;