import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../../assets/css/profileVet.css";
import resultVet from "../../data/vets.json";
import caseStudies from "../../data/caseStudies.json";

const ProfileVet = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const [currentVet, setCurrentVet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Get vetId from URL params
  const { id } = useParams();
  const navigate = useNavigate();

  const [timeSlots] = useState([
    { id: 1, day: "Monday", time: "08:00 - 17:00", status: "available" },
    { id: 2, day: "Tuesday", time: "08:00 - 17:00", status: "available" },
    { id: 3, day: "Wednesday", time: "08:00 - 12:00", status: "limited" },
    { id: 4, day: "Thursday", time: "08:00 - 17:00", status: "available" },
    { id: 5, day: "Friday", time: "08:00 - 17:00", status: "available" },
    { id: 6, day: "Saturday", time: "09:00 - 13:00", status: "limited" },
  ]);

  // Load vet data based on ID
  useEffect(() => {
    const loadVetData = () => {
      try {
        setLoading(true);
        setError(null);
        
        const vet = resultVet.find(v => v.id.toString() === id.toString());
        
        if (!vet) {
          setError("Doctor information not found");
          return;
        }
        
        setCurrentVet(vet);
      } catch (err) {
        setError("An error occurred while loading doctor information");
        console.error("Error loading vet data:", err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      setTimeout(loadVetData, 300);
    } else {
      setError("Invalid doctor ID");
      setLoading(false);
    }
  }, [id]);

  const getInitials = (name) => {
    if (!name) return "VET";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  // Loading state
  if (loading) {
    return (
      <div className="vet-profile-page">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading doctor information...</p>
          <small>ID: {id}</small>
        </div>
      </div>
    );
  }

  // Error state
  if (error || !currentVet) {
    return (
      <div className="vet-profile-page">
        <div className="error-container">
          <div className="error-icon">⚠️</div>
          <h3>Unable to load information</h3>
          <p>{error || "Doctor does not exist"}</p>
          <small>Searching for ID: {id}</small>
          <br />
          <small>Available IDs: {resultVet.map(v => v.id).join(', ')}</small>
          <br />
          <button 
            className="btn-primary" 
            onClick={() => navigate('/vets')}
            style={{ marginTop: '1rem' }}
          >
            Back to list
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="vet-profile-page">
      {/* Page Header */}
      <div className="page-header">
        <button 
          className="back-button-compact"
          onClick={() => navigate('/vets')}
          title="Back to list"
        >
          ← Back
        </button>
        <h1 className="page-title">Veterinarian Profile</h1>
        <p className="page-description">
          Detailed information and schedule of the doctor
        </p>
      </div>

      {/* Navigation Tabs */}
      <div className="tabs-container">
        <div className="tabs-nav">
          <button
            onClick={() => setActiveTab("profile")}
            className={`tab-button ${activeTab === "profile" ? "active" : ""}`}
          >
            Profile
          </button>
          <button
            onClick={() => setActiveTab("timeSlots")}
            className={`tab-button ${activeTab === "timeSlots" ? "active" : ""}`}
          >
            Schedule
          </button>
          <button
            onClick={() => setActiveTab("caseStudies")}
            className={`tab-button ${activeTab === "caseStudies" ? "active" : ""}`}
          >
            Case Studies
          </button>
        </div>

        {/* Tab Content */}
        <div className="tab-content">
          {/* Profile Tab */}
          {activeTab === "profile" && (
            <div className="profile-grid">
              {/* Profile Information */}
              <div className="profile-info-section">
                <div className="profile-header">
                  <div className="profile-avatar-container">
                    {currentVet.images ? (
                      <img
                        src={currentVet.images}
                        alt={currentVet.name}
                        className="profile-avatar-large"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.nextSibling.style.display = 'flex';
                        }}
                      />
                    ) : null}
                    <div 
                      className="profile-avatar-large"
                      style={{ display: currentVet.images ? 'none' : 'flex' }}
                    >
                      {getInitials(currentVet.name)}
                    </div>
                  </div>
                  
                  <div className="vet-basic-info">
                    <h2 className="vet-name">{currentVet.name}</h2>
                    <p className="vet-specialty">{currentVet.specialization}</p>
                    <div className="vet-rating">
                      <span className="rating-stars">⭐⭐⭐⭐⭐</span>
                      <span className="rating-number">4.9</span>
                    </div>
                  </div>
                </div>

                <div className="profile-details">
                  <div className="detail-card">
                    <h4 className="detail-title">
                      <span>👨‍⚕️</span>
                      Experience
                    </h4>
                    <div className="detail-content">
                      {currentVet.experience}
                    </div>
                  </div>

                  <div className="detail-card">
                    <h4 className="detail-title">
                      <span>📝</span>
                      About
                    </h4>
                    <div className="detail-content">
                      {currentVet.bio}
                    </div>
                  </div>

                  <div className="detail-card">
                    <h4 className="detail-title">
                      <span>📞</span>
                      Contact Information
                    </h4>
                    <div className="contact-info">
                      <div className="contact-item">
                        <span className="contact-icon">📱</span>
                        <span>{currentVet.contact}</span>
                      </div>
                      <div className="contact-item">
                        <span className="contact-icon">✉️</span>
                        <span>{currentVet.email}</span>
                      </div>
                    </div>
                  </div>

                  <div className="detail-card">
                    <h4 className="detail-title">
                      <span>🎯</span>
                      Specialization
                    </h4>
                    <div className="specializations-list">
                      <div className="specialization-tag">
                        {currentVet.specialization}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="profile-stats-section">
                <h3 className="stats-title">📊 Statistics</h3>
                
                <div className="stat-card">
                  <div className="stat-icon">🐕</div>
                  <div className="stat-info">
                    <h4 className="stat-number">500+</h4>
                    <p className="stat-label">Patients treated</p>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon">⭐</div>
                  <div className="stat-info">
                    <h4 className="stat-number">4.9</h4>
                    <p className="stat-label">Average rating</p>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon">🏆</div>
                  <div className="stat-info">
                    <h4 className="stat-number">8</h4>
                    <p className="stat-label">Years of experience</p>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon">📈</div>
                  <div className="stat-info">
                    <h4 className="stat-number">96%</h4>
                    <p className="stat-label">Success rate</p>
                  </div>
                </div>

                {/* Services */}
                <div className="services-section">
                  <h4 className="services-title">🩺 Services</h4>
                  <div className="services-list">
                    <div className="service-item">🔍 General Check-up</div>
                    <div className="service-item">💉 Vaccination</div>
                    <div className="service-item">🏥 Surgery</div>
                    <div className="service-item">🩹 Emergency Care</div>
                    <div className="service-item">🦷 Dental Care</div>
                    <div className="service-item">🔬 Laboratory Tests</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Schedule Tab */}
          {activeTab === "timeSlots" && (
            <div>
              <div className="time-slots-header">
                <h2 className="time-slots-title">📅 Weekly Schedule</h2>
                <div className="schedule-info">
                  <span className="availability-note">
                    Appointments and consultations available
                  </span>
                </div>
              </div>

              <div className="slots-grid">
                {timeSlots.map((slot) => (
                  <div key={slot.id} className="slot-card">
                    <div className="slot-header">
                      <h3 className="slot-day">{slot.day}</h3>
                      <span className={`slot-status ${slot.status}`}>
                        {slot.status === "available" ? "✅ Available" : "⚠️ Limited"}
                      </span>
                    </div>
                    <p className="slot-time">🕐 {slot.time}</p>
                    <div className="slot-info">
                      {slot.status === "available" ? (
                        <p className="slot-note">Available all day for appointments</p>
                      ) : (
                        <p className="slot-note">Limited availability - please call ahead</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Case Studies Tab */}
          {activeTab === "caseStudies" && (
            <div>
              <div className="case-studies-header">
                <h2 className="case-studies-title">📋 Successful Case Studies</h2>
                <div className="cases-info">
                  <span className="cases-note">
                    Real cases with positive treatment outcomes
                  </span>
                </div>
              </div>

              <div className="case-studies-list">
                {caseStudies.map((caseStudy, index) => (
                  <div key={caseStudy.id} className="case-study-card">
                    <div className="case-header">
                      <div className="case-title-section">
                        <h3 className="case-title">
                          📄 Case #{index + 1}: {caseStudy.title}
                        </h3>
                        <div className="case-meta">
                          <div className="case-date">
                            📅 {caseStudy.date}
                          </div>
                          <span className={`case-type ${caseStudy.type.toLowerCase()}`}>
                            {caseStudy.type}
                          </span>
                        </div>
                      </div>
                      <div className="case-outcome-badge">
                        <span className="outcome-icon">✅</span>
                        <span>Successful</span>
                      </div>
                    </div>

                    <div className="case-content">
                      <div className="case-section">
                        <h4 className="case-section-title">📋 Case Description</h4>
                        <p className="case-section-content">
                          {caseStudy.description}
                        </p>
                      </div>

                      <div className="case-section">
                        <h4 className="case-section-title">✅ Treatment Outcome</h4>
                        <p className="case-section-content">
                          {caseStudy.outcome}
                        </p>
                      </div>

                      {caseStudy.treatment && (
                        <div className="case-section">
                          <h4 className="case-section-title">💊 Treatment Method</h4>
                          <p className="case-section-content">
                            {caseStudy.treatment}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileVet;
