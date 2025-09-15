import React, { useEffect, useState } from "react";
import resultPets from "../../data/pets.json";
import "../../assets/css/GalleryShelter.css";
import { Link } from "react-router-dom";

const GalleryShelter = () => {
    const [pets] = useState(resultPets); // Use data from pets.json
    const [filteredPets, setFilteredPets] = useState(resultPets);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedType, setSelectedType] = useState('all');
    const [selectedBreed, setSelectedBreed] = useState('all');
    const [selectedAge, setSelectedAge] = useState('all');
    const [currentPage, setCurrentPage] = useState(1);
    const [showFilters, setShowFilters] = useState(false);
    const [favoriteList, setFavoriteList] = useState([]);
    
    const petsPerPage = 9;

    // Get breed and age ranges from real data
    const breeds = [...new Set(pets.map(pet => pet.breed))];
    const ageRanges = ['0-1 year', '1-3 years', '3+ years'];

    // Filter pets effect
    useEffect(() => {
        let filtered = pets;

        // Filter by search term
        if (searchTerm) {
            filtered = filtered.filter(pet =>
                pet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                pet.breed.toLowerCase().includes(searchTerm.toLowerCase()) ||
                pet.note.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        // Filter by type
        if (selectedType !== 'all') {
            filtered = filtered.filter(pet => pet.type === selectedType);
        }

        // Filter by breed
        if (selectedBreed !== 'all') {
            filtered = filtered.filter(pet => pet.breed === selectedBreed);
        }

        // Filter by age
        if (selectedAge !== 'all') {
            filtered = filtered.filter(pet => {
                let age;
                if (typeof pet.age === 'string') {
                    if (pet.age.includes('month')) {
                        const months = parseInt(pet.age);
                        age = months / 12;
                    } else {
                        age = parseFloat(pet.age);
                    }
                } else {
                    age = pet.age;
                }

                switch (selectedAge) {
                    case '0-1 year':
                        return age <= 1;
                    case '1-3 years':
                        return age > 1 && age <= 3;
                    case '3+ years':
                        return age > 3;
                    default:
                        return true;
                }
            });
        }

        setFilteredPets(filtered);
        setCurrentPage(1);
    }, [searchTerm, selectedType, selectedBreed, selectedAge, pets]);

    // Calculate pets for current page
    const indexOfLastPet = currentPage * petsPerPage;
    const indexOfFirstPet = indexOfLastPet - petsPerPage;
    const currentPets = filteredPets.slice(indexOfFirstPet, indexOfLastPet);
    const totalPages = Math.ceil(filteredPets.length / petsPerPage);

    // Handle page change
    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Handle favorite toggle with event stopping
    const toggleFavorite = (e, petId) => {
        e.preventDefault(); // Prevent Link navigation
        e.stopPropagation(); // Stop event bubbling
        setFavoriteList(prev => 
            prev.includes(petId) 
                ? prev.filter(id => id !== petId)
                : [...prev, petId]
        );
    };

    // Reset filters
    const resetFilters = () => {
        setSearchTerm('');
        setSelectedType('all');
        setSelectedBreed('all');
        setSelectedAge('all');
    };

    // Format age display
    const formatAge = (age) => {
        if (typeof age === 'string') {
            if (age.includes('month')) {
                return age.replace('months', 'months').replace('month', 'month');
            }
            return age;
        }
        return `${age} ${age === 1 ? 'year' : 'years'}`;
    };

    // Format vaccination count
    const formatVaccination = (vaccinations) => {
        if (!vaccinations || vaccinations.length === 0) {
            return "Not vaccinated";
        }
        return `${vaccinations.length} shot(s)`;
    };

    // Handle image error
    const handleImageError = (e, petType) => {
        e.target.src = petType === 'dog' 
            ? 'https://via.placeholder.com/300x200/FFB6C1/000000?text=🐕'
            : 'https://via.placeholder.com/300x200/FFB6C1/000000?text=🐱';
    };

    return (
        <div className="gallery-shelter">
            {/* Controls */}
            <div className="controls">
                {/* Search and Filter Row */}
                <div className="search-filter-row">
                    {/* Search Bar */}
                    <div className="search-container">
                        <span className="search-icon">🔍</span>
                        <input
                            type="text"
                            placeholder="Search by name, breed, or description..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="search-input"
                        />
                    </div>

                    {/* Filter Toggle */}
                    <div className="filter-toggle-container">
                        <button
                            onClick={() => setShowFilters(!showFilters)}
                            className="filter-toggle"
                        >
                            <span className="filter-icon">⚙️</span>
                            {showFilters ? 'Hide Filters' : 'Show Filters'}
                        </button>
                    </div>
                </div>

                {/* Filters */}
                {showFilters && (
                    <div className="filters">
                        <div className="filter-grid">
                            {/* Type Filter */}
                            <div className="filter-group">
                                <label className="filter-label">Pet Type</label>
                                <select
                                    value={selectedType}
                                    onChange={(e) => setSelectedType(e.target.value)}
                                    className="filter-select"
                                >
                                    <option value="all">All</option>
                                    <option value="dog">Dog 🐕</option>
                                    <option value="cat">Cat 🐱</option>
                                </select>
                            </div>

                            {/* Breed Filter */}
                            <div className="filter-group">
                                <label className="filter-label">Breed</label>
                                <select
                                    value={selectedBreed}
                                    onChange={(e) => setSelectedBreed(e.target.value)}
                                    className="filter-select"
                                >
                                    <option value="all">All Breeds</option>
                                    {breeds.map(breed => (
                                        <option key={breed} value={breed}>{breed}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Age Filter */}
                            <div className="filter-group">
                                <label className="filter-label">Age</label>
                                <select
                                    value={selectedAge}
                                    onChange={(e) => setSelectedAge(e.target.value)}
                                    className="filter-select"
                                >
                                    <option value="all">All Ages</option>
                                    {ageRanges.map(range => (
                                        <option key={range} value={range}>{range}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Reset Button */}
                            <div className="filter-group">
                                <label className="filter-label">&nbsp;</label>
                                <button
                                    onClick={resetFilters}
                                    className="reset-btn"
                                >
                                    Reset
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Results count */}
                <div className="results-count">
                    <p>
                        Found <span className="count-number">{filteredPets.length}</span> pets
                    </p>
                </div>
            </div>

            {/* Main Content */}
            <div className="main-content">
                {currentPets.length > 0 ? (
                    <>
                        {/* Pets Grid */}
                        <div className="pets-grid">
                            {currentPets.map((pet, index) => (
                                <div 
                                    key={pet.id || pet._id}
                                    className="pet-card-container"
                                    style={{ animationDelay: `${index * 100}ms` }}
                                >
                                    <Link
                                        to={`/shelters/gallery/${pet.id || pet._id}`}
                                        className="pet-card-link"
                                    >
                                        <div className="pet-card">
                                            {/* Pet Image */}
                                            <div className="pet-image-container">
                                                <img
                                                    src={pet.images}
                                                    alt={pet.name}
                                                    className="pet-image"
                                                    onError={(e) => handleImageError(e, pet.type)}
                                                />
                                                <div className="pet-type-badge-container">
                                                    <span className={`pet-type-badge ${pet.type === 'dog' ? 'pet-type-dog' : 'pet-type-cat'}`}>
                                                        {pet.type === 'dog' ? '🐕 Dog' : '🐱 Cat'}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Pet Info */}
                                            <div className="pet-info">
                                                <div className="pet-header">
                                                    <h3 className="pet-name">{pet.name}</h3>
                                                    <span className={`pet-sex ${pet.sex === 'male' ? 'sex-male' : 'sex-female'}`}>
                                                        {pet.sex === 'male' ? '♂ Male' : '♀ Female'}
                                                    </span>
                                                </div>

                                                <div className="pet-details">
                                                    <div className="pet-detail">
                                                        <span className="pet-detail-icon">📋</span>
                                                        <span className="pet-detail-text">{pet.breed}</span>
                                                    </div>
                                                    <div className="pet-detail">
                                                        <span className="pet-detail-icon">📅</span>
                                                        <span className="pet-detail-text">{formatAge(pet.age)}</span>
                                                    </div>
                                                    <div className="pet-detail">
                                                        <span className="pet-detail-icon">🛡️</span>
                                                        <span className="pet-detail-text">{formatVaccination(pet.vaccination)}</span>
                                                    </div>
                                                </div>

                                                <p className="pet-description">{pet.note}</p>

                                                <button className="detail-btn">
                                                    Pet Details
                                                </button>
                                            </div>
                                        </div>
                                    </Link>
                                    
                                    {/* Favorite Button - Outside of Link */}
                                    <button
                                        onClick={(e) => toggleFavorite(e, pet.id || pet._id)}
                                        className={`favorite-btn ${favoriteList.includes(pet.id || pet._id) ? 'active' : ''}`}
                                    >
                                        ❤️
                                    </button>
                                </div>
                            ))}
                        </div>

                        {/* Pagination */}
                        {totalPages > 1 && (
                            <div className="pagination">
                                <button
                                    onClick={() => handlePageChange(currentPage - 1)}
                                    disabled={currentPage === 1}
                                    className="page-btn prev-btn"
                                >
                                    <span className="page-arrow">◀</span>
                                    Previous
                                </button>

                                {[...Array(totalPages)].map((_, index) => {
                                    const page = index + 1;
                                    if (page === 1 || page === totalPages || (page >= currentPage - 2 && page <= currentPage + 2)) {
                                        return (
                                            <button
                                                key={page}
                                                onClick={() => handlePageChange(page)}
                                                className={`page-btn ${currentPage === page ? 'active' : ''}`}
                                            >
                                                {page}
                                            </button>
                                        );
                                    } else if (page === currentPage - 3 || page === currentPage + 3) {
                                        return <span key={page} className="page-dots">...</span>;
                                    }
                                    return null;
                                })}

                                <button
                                    onClick={() => handlePageChange(currentPage + 1)}
                                    disabled={currentPage === totalPages}
                                    className="page-btn next-btn"
                                >
                                    Next
                                    <span className="page-arrow">▶</span>
                                </button>
                            </div>
                        )}
                    </>
                ) : (
                    /* No Results */
                    <div className="no-results">
                        <div className="no-results-icon">🐾</div>
                        <h3 className="no-results-title">No pets found</h3>
                        <p className="no-results-text">Try changing the filters or search keywords</p>
                        <button
                            onClick={resetFilters}
                            className="no-results-btn"
                        >
                            Reset Filters
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default GalleryShelter;