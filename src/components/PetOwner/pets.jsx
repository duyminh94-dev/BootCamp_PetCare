import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import resultPets from "../../data/pets.json";
import "../../assets/css/pets.css";

const Pets = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(9);

    // Function to get items per page based on screen size
    const getItemsPerPage = () => {
        const width = window.innerWidth;
        if (width >= 1024) return 9; // Desktop: 9 items
        if (width >= 768) return 6;  // Tablet: 6 items
        return 3; // Mobile: 3 items
    };

    // Update items per page on window resize
    useEffect(() => {
        const handleResize = () => {
            const newItemsPerPage = getItemsPerPage();
            if (newItemsPerPage !== itemsPerPage) {
                setItemsPerPage(newItemsPerPage);
                setCurrentPage(1); // Reset to first page when changing items per page
            }
        };

        // Set initial items per page
        handleResize();
        
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [itemsPerPage]);

    // Calculate pagination
    const totalPages = Math.ceil(resultPets.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentPets = resultPets.slice(startIndex, endIndex);

    // Pagination handlers
    const goToPage = (page) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const goToPrevious = () => {
        if (currentPage > 1) {
            goToPage(currentPage - 1);
        }
    };

    const goToNext = () => {
        if (currentPage < totalPages) {
            goToPage(currentPage + 1);
        }
    };

    // Generate page numbers for pagination
    const getPageNumbers = () => {
        const pageNumbers = [];
        const maxVisiblePages = 5;
        
        let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
        let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
        
        if (endPage - startPage + 1 < maxVisiblePages) {
            startPage = Math.max(1, endPage - maxVisiblePages + 1);
        }
        
        for (let i = startPage; i <= endPage; i++) {
            pageNumbers.push(i);
        }
        
        return pageNumbers;
    };

    return (
        <div className="pets-list">
            <div className="pets-page-header">
                <h2 className="pets-list__title">Our Pets</h2>
                <div className="pets-info">
                    <span className="pets-count">
                        Showing {startIndex + 1}-{Math.min(endIndex, resultPets.length)} of {resultPets.length} pets
                    </span>
                    <span className="pets-per-page-info">
                        ({itemsPerPage} per page)
                    </span>
                </div>
            </div>

            <div className="pets-grid">
                {currentPets.map(pet => (
                    <Link to={`/owner/pets/${pet.id}`} key={pet.id} className="pet-card">
                        <div className="pet-card__image">
                            <img src={pet.images} alt={pet.name} />
                        </div>
                        <div className="pet-card__body">
                            <div className="pet-card__id">Pet ID: #{pet.id}</div>
                            <h3 className="pet-card__name">{pet.name}</h3>
                            <p className="pet-card__meta">
                                <i className="fas fa-paw"></i>
                                {pet.type === 'dog' ? 'Dog' : 'Cat'}
                            </p>
                            <p className="pet-card__meta">
                                <i className="fas fa-tag"></i>
                                {pet.breed}
                            </p>
                            <p className="pet-card__meta">
                                <i className="fas fa-birthday-cake"></i>
                                {pet.age} old
                            </p>
                            <p className="pet-card__meta">
                                <i className={`fas ${pet.sex === 'male' ? 'fa-mars' : 'fa-venus'}`}></i>
                                {pet.sex === 'male' ? 'Male' : 'Female'}
                            </p>
                            <div className="pet-card__actions">
                                <span className="view-profile-btn">View Profile</span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="pagination-container">
                    <div className="pagination-wrapper">
                        {/* Previous Button */}
                        <button 
                            className={`pagination-btn prev-btn ${currentPage === 1 ? 'disabled' : ''}`}
                            onClick={goToPrevious}
                            disabled={currentPage === 1}
                        >
                            <i className="fas fa-chevron-left"></i>
                            Previous
                        </button>

                        {/* Page Numbers */}
                        <div className="page-numbers">
                            {/* First page */}
                            {getPageNumbers()[0] > 1 && (
                                <>
                                    <button 
                                        className="page-number-btn"
                                        onClick={() => goToPage(1)}
                                    >
                                        1
                                    </button>
                                    {getPageNumbers()[0] > 2 && <span className="page-dots">...</span>}
                                </>
                            )}

                            {/* Visible page numbers */}
                            {getPageNumbers().map(pageNum => (
                                <button
                                    key={pageNum}
                                    className={`page-number-btn ${currentPage === pageNum ? 'active' : ''}`}
                                    onClick={() => goToPage(pageNum)}
                                >
                                    {pageNum}
                                </button>
                            ))}

                            {/* Last page */}
                            {getPageNumbers()[getPageNumbers().length - 1] < totalPages && (
                                <>
                                    {getPageNumbers()[getPageNumbers().length - 1] < totalPages - 1 && (
                                        <span className="page-dots">...</span>
                                    )}
                                    <button 
                                        className="page-number-btn"
                                        onClick={() => goToPage(totalPages)}
                                    >
                                        {totalPages}
                                    </button>
                                </>
                            )}
                        </div>

                        {/* Next Button */}
                        <button 
                            className={`pagination-btn next-btn ${currentPage === totalPages ? 'disabled' : ''}`}
                            onClick={goToNext}
                            disabled={currentPage === totalPages}
                        >
                            Next
                            <i className="fas fa-chevron-right"></i>
                        </button>
                    </div>

                    {/* Page Info */}
                    <div className="pagination-info">
                        Page {currentPage} of {totalPages}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Pets;