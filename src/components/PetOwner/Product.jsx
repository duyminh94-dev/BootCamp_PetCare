import { useMemo, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import resultProduct from "../../data/products.json";
import "../../assets/css/Product.css";

const Product = () => {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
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

  const categories = useMemo(() => {
    const set = new Set(resultProduct.map(p => p.category));
    return ["all", ...Array.from(set)];
  }, []);

  const filtered = useMemo(() => {
    const byQ = (p) => p.name.toLowerCase().includes(q.toLowerCase());
    const byCat = (p) => cat === "all" || p.category === cat;
    return resultProduct.filter(p => byQ(p) && byCat(p));
  }, [q, cat]);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [q, cat]);

  // Calculate pagination
  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentProducts = filtered.slice(startIndex, endIndex);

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
    <div className="products-page">
      <div className="products-page-header">
        <h2 className="products-title">Pet Products</h2>
        
        <div className="products-filters">
          <div className="filter-search">
            <i className="fas fa-search"></i>
            <input 
              value={q} 
              onChange={e => setQ(e.target.value)} 
              placeholder="Search products..." 
            />
          </div>
          
          <div className="filter-category">
            <i className="fas fa-filter"></i>
            <select value={cat} onChange={e => setCat(e.target.value)}>
              {categories.map(c => (
                <option key={c} value={c}>
                  {c === "all" ? "All Categories" : c.charAt(0).toUpperCase() + c.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="products-results-info">
          {filtered.length > 0 ? (
            <>
              <span className="products-count">
                Showing {startIndex + 1}-{Math.min(endIndex, filtered.length)} of {filtered.length} products
              </span>
              <span className="products-per-page-info">
                ({itemsPerPage} per page)
              </span>
            </>
          ) : (
            <span className="no-results">No products found</span>
          )}
        </div>
      </div>

      {currentProducts.length > 0 ? (
        <div className="products-grid">
          {currentProducts.map(p => (
            <div key={p.id} className="product-card">
              <div className="product-card__image">
                <img src={p.images} alt={p.name} />
                {p.stock === 0 && (
                  <div className="out-of-stock-overlay">
                    <span>Out of Stock</span>
                  </div>
                )}
              </div>
              <div className="product-card__body">
                <span className="product-card__badge">{p.category}</span>
                <h3 className="product-card__name">{p.name}</h3>
                <div className="product-card__row">
                  <span className="product-card__price">${p.price.toFixed(2)}</span>
                  <span className={`product-card__stock ${p.stock === 0 ? 'out-of-stock' : p.stock < 10 ? 'low-stock' : ''}`}>
                    {p.stock === 0 ? 'Out of Stock' : `Stock: ${p.stock}`}
                  </span>
                </div>
                <div className="product-card__actions">
                  <Link to={`/owner/products/${p.id}`} className="btn-secondary">
                    <i className="fas fa-eye"></i>
                    Details
                  </Link>
                  <button 
                    className="btn-primary" 
                    type="button"
                    disabled
                  >
                    <i className="fas fa-shopping-cart"></i>
                    {p.stock === 0 ? 'Unavailable' : 'Buy Now'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="no-products-found">
          <div className="no-products-icon">
            <i className="fas fa-search"></i>
          </div>
          <h3>No products found</h3>
          <p>Try adjusting your search or filter criteria</p>
          <button 
            className="btn-primary"
            onClick={() => {
              setQ("");
              setCat("all");
            }}
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && currentProducts.length > 0 && (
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

export default Product;