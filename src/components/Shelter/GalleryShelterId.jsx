import { useParams, useNavigate, Link } from "react-router-dom";
import resultPets from "../../data/pets.json";
import "../../assets/css/GalleryId.css";

const GalleryShelterId = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    
    // Find pet by ID
    const pet = resultPets.find(pet => pet.id === parseInt(id));
    
    // Handle back navigation
    const handleBack = () => {
        // Check if there's history to go back to
        if (window.history.length > 1) {
            navigate(-1); // Go back to previous page
        } else {
            navigate('/shelters/gallery'); // Go to gallery page as fallback
        }
    };

    // If pet not found
    if (!pet) {
        return (
            <div className="pet-profile-container">
                <div className="pet-profile-header">
                    <button className="back-btn" onClick={handleBack}>
                        <i className="fas fa-arrow-left"></i>
                        Back to Gallery
                    </button>
                </div>
                <div className="not-found">
                    <h2>Pet Not Found</h2>
                    <p>The pet with this ID does not exist.</p>
                    <Link to="/shelters/gallery" className="btn-primary" style={{
                        display: 'inline-block',
                        textDecoration: 'none',
                        marginTop: '20px',
                        padding: '12px 24px',
                        backgroundColor: '#667eea',
                        color: 'white',
                        borderRadius: '8px',
                        transition: 'all 0.3s ease'
                    }}>
                        Browse All Pets
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="pet-profile-container">
            <div className="pet-profile-header">
                <div className="header-controls">
                    <button className="back-btn" onClick={handleBack}>
                        <i className="fas fa-arrow-left"></i>
                        Back to Gallery
                    </button>
                    
                    {/* Alternative: Direct link to gallery */}
                    <Link to="/shelters/gallery" className="gallery-link-btn">
                        <i className="fas fa-th-large"></i>
                        View All Pets
                    </Link>
                </div>
            </div>

            <div className="pet-profile-content">
                <div className="pet-image-section">
                    <div className="main-image">
                        <img 
                            src={pet.images || "/api/placeholder/400/400"} 
                            alt={pet.name}
                            className="pet-main-img"
                            onError={(e) => {
                                e.target.src = pet.type === 'dog' 
                                    ? 'https://via.placeholder.com/400x400/FFB6C1/000000?text=🐕'
                                    : 'https://via.placeholder.com/400x400/FFB6C1/000000?text=🐱';
                            }}
                        />
                    </div>
                </div>

                <div className="pet-info-section">
                    <div className="pet-basic-info">
                        <h1 className="pet-name">{pet.name}</h1>
                        <div className="pet-type">
                            <span className={`type-badge ${pet.type}`}>
                                {pet.type === 'dog' ? '🐕 Dog' : '🐱 Cat'}
                            </span>
                        </div>
                    </div>

                    <div className="pet-details">
                        <div className="detail-grid">
                            <div className="detail-item">
                                <label>Breed:</label>
                                <span>{pet.breed || 'Mixed'}</span>
                            </div>
                            <div className="detail-item">
                                <label>Age:</label>
                                <span>{pet.age || 'Unknown'}</span>
                            </div>
                            <div className="detail-item">
                                <label>Gender:</label>
                                <span>{pet.sex === 'male' ? 'Male' : pet.sex === 'female' ? 'Female' : 'Unknown'}</span>
                            </div>
                            <div className="detail-item">
                                <label>Type:</label>
                                <span>{pet.type === 'dog' ? 'Dog' : 'Cat'}</span>
                            </div>
                        </div>
                    </div>

                    {pet.note && (
                        <div className="pet-description">
                            <h3>About {pet.name}</h3>
                            <p>{pet.note}</p>
                        </div>
                    )}

                    {pet.vaccination && pet.vaccination.length > 0 && (
                        <div className="vaccination-info">
                            <h3>Vaccination Status</h3>
                            <div className="vaccination-list">
                                {pet.vaccination.map((vaccine, index) => (
                                    <div key={index} className="vaccine-item">
                                        <i className="fas fa-check-circle"></i>
                                        <span>{vaccine}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {pet.feedingGuide && pet.feedingGuide.length > 0 && (
                        <div className="feeding-guide">
                            <h3>Feeding Guide</h3>
                            <div className="feeding-stages">
                                {pet.feedingGuide.map((guide, index) => (
                                    <div key={index} className="feeding-stage">
                                        <h4>{guide.stage}</h4>
                                        <p>{guide.guide}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {pet.tips && (
                        <div className="pet-tips">
                            <h3>Care Tips</h3>
                            <div className="tips-sections">
                                {pet.tips.health && (
                                    <div className="tips-category">
                                        <h4>Health Tips</h4>
                                        <ul>
                                            {pet.tips.health.map((tip, index) => (
                                                <li key={index}>{tip}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                                {pet.tips.training && (
                                    <div className="tips-category">
                                        <h4>Training Tips</h4>
                                        <ul>
                                            {pet.tips.training.map((tip, index) => (
                                                <li key={index}>{tip}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    <div className="adoption-section">
                        <div className="adoption-buttons">
                            <button className="btn-primary adopt-btn">
                                <i className="fas fa-heart"></i>
                                Adopt {pet.name}
                            </button>
                            <button className="btn-secondary favorite-btn">
                                <i className="far fa-heart"></i>
                                Add to Favorites
                            </button>
                            <button className="btn-secondary share-btn">
                                <i className="fas fa-share"></i>
                                Share
                            </button>
                        </div>
                    </div>

                    {/* Back to Gallery button at bottom */}
                    <div className="bottom-navigation">
                        <Link to="/shelters/gallery" className="bottom-back-btn">
                            <i className="fas fa-arrow-left"></i>
                            Back to All Pets
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default GalleryShelterId;