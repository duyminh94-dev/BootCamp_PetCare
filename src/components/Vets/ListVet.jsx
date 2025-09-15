import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import resultVets from '../../data/vets.json';
import '../../assets/css/ListVets.css';

const ListVet = () => {
    const [vets, setVets] = useState([]);
    const [filteredVets, setFilteredVets] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        // Simulate loading effect
        setTimeout(() => {
            setVets(resultVets);
            setFilteredVets(resultVets);
            setLoading(false);
        }, 500);
    }, []);

    useEffect(() => {
        const filtered = vets.filter(vet =>
            vet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            vet.specialization.toLowerCase().includes(searchTerm.toLowerCase()) ||
            vet.bio.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredVets(filtered);
    }, [searchTerm, vets]);

    const handleVetClick = (vetId) => {
        navigate(`/vets/${vetId}`);
    };

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loading-spinner"></div>
                <p>Loading list of veterinarians...</p>
            </div>
        );
    }

    return (
        <div className="list-vet-container">
            <div className="header-section">
                <h1 className="page-title">Veterinarians List</h1>
                <p className="page-subtitle">Search and choose the right vet for your pet</p>
            </div>

            <div className="search-section">
                <div className="search-container">
                    <div className="search-input-wrapper">
                        <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <circle cx="11" cy="11" r="8"/>
                            <path d="21 21l-4.35-4.35"/>
                        </svg>
                        <input
                            type="text"
                            placeholder="Search by name, specialization..."
                            value={searchTerm}
                            onChange={handleSearchChange}
                            className="search-input"
                        />
                        {searchTerm && (
                            <button 
                                className="clear-search"
                                onClick={() => setSearchTerm('')}
                            >
                                ×
                            </button>
                        )}
                    </div>
                </div>
                <div className="search-results-count">
                    {filteredVets.length} veterinarians found
                </div>
            </div>

            <div className="vets-grid">
                {filteredVets.length === 0 ? (
                    <div className="no-results">
                        <div className="no-results-icon">🔍</div>
                        <h3>No veterinarians found</h3>
                        <p>Try changing your search keywords</p>
                    </div>
                ) : (
                    filteredVets.map((vet) => (
                        <div
                            key={vet.id}
                            className="vet-card"
                            onClick={() => handleVetClick(vet.id)}
                        >
                            <div className="vet-image-container">
                                <img
                                    src={vet.images}
                                    alt={vet.name}
                                    className="vet-image"
                                    onError={(e) => {
                                        e.target.src = 'https://via.placeholder.com/300x200?text=Doctor+Image';
                                    }}
                                />
                                <div className="vet-badge">
                                    <span className="badge-text">Expert</span>
                                </div>
                            </div>

                            <div className="vet-content">
                                <div className="vet-header">
                                    <h3 className="vet-name">{vet.name}</h3>
                                    <div className="vet-rating">
                                        ⭐⭐⭐⭐⭐
                                    </div>
                                </div>

                                <div className="vet-specialization">
                                    <span className="specialization-tag">
                                        {vet.specialization}
                                    </span>
                                </div>

                                <p className="vet-experience">{vet.experience}</p>

                                <div className="vet-bio">
                                    <p>{vet.bio.substring(0, 100)}...</p>
                                </div>

                                <div className="vet-contact">
                                    <div className="contact-item">
                                        <span className="contact-icon">📞</span>
                                        <span>{vet.contact}</span>
                                    </div>
                                    <div className="contact-item">
                                        <span className="contact-icon">✉️</span>
                                        <span>{vet.email}</span>
                                    </div>
                                </div>

                                <div className="vet-slots">
                                    <h4>Available Time Slots:</h4>
                                    <div className="slots-container">
                                        {vet.availableSlots.map((slot, index) => (
                                            <span key={index} className="slot-tag">
                                                {slot}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="vet-actions">
                                    <button className="btn-primary">
                                        View Details
                                    </button>
                                    <button className="btn-secondary">
                                        Book Appointment
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default ListVet;
