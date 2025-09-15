import { useParams } from "react-router-dom";
import "../../assets/css/Product.css";
import products from "../../data/products.json";

const ProductId = () => {
  const { id } = useParams();
  const product = products.find(p => String(p.id) === String(id));

  if (!product) {
    return (
      <div className="product-details-container">
        <div className="product-not-found">
          <div className="not-found-icon">
            <i className="fas fa-exclamation-triangle"></i>
          </div>
          <h2>Product Not Found</h2>
          <p>The product you're looking for doesn't exist or has been removed.</p>
          <button 
            className="back-to-products-btn"
            onClick={() => window.history.back()}
          >
            <i className="fas fa-arrow-left"></i>
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="product-details-container">
      <div className="product-details-wrapper">
        <div className="product-details-image-section">
          <div className="product-main-image">
            <img src={product.images} alt={product.name} />
            {product.stock === 0 && (
              <div className="product-unavailable-badge">
                <span>Out of Stock</span>
              </div>
            )}
          </div>
        </div>
        
        <div className="product-details-info-section">
          <div className="product-category-badge">{product.category}</div>
          
          <h1 className="product-details-title">{product.name}</h1>
          
          <div className="product-pricing-section">
            <span className="product-main-price">${product.price.toFixed(2)}</span>
            <div className="product-stock-info">
              <i className="fas fa-box"></i>
              <span className={`stock-status ${product.stock === 0 ? 'out-of-stock' : product.stock < 10 ? 'low-stock' : 'in-stock'}`}>
                {product.stock === 0 ? 'Out of Stock' : `${product.stock} items available`}
              </span>
            </div>
          </div>

          {product.description && (
            <div className="product-description-section">
              <h3>Description</h3>
              <p className="product-description-text">{product.description}</p>
            </div>
          )}

          <div className="product-metadata-section">
            <h3>Product Information</h3>
            <div className="product-meta-grid">
              <div className="meta-item">
                <span className="meta-label">Category:</span>
                <span className="meta-value">{product.category}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Availability:</span>
                <span className="meta-value">
                  {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>
            </div>
          </div>

          <div className="product-purchase-section">
            <div className="quantity-selector">
              <label htmlFor="product-quantity" className="quantity-label">
                <i className="fas fa-calculator"></i>
                Quantity:
              </label>
              <div className="quantity-controls">
                <button type="button" className="quantity-btn decrease">
                  <i className="fas fa-minus"></i>
                </button>
                <input 
                  id="product-quantity" 
                  type="number" 
                  min={1} 
                  max={product.stock}
                  defaultValue={1}
                  className="quantity-input"
                  disabled={product.stock === 0}
                />
                <button type="button" className="quantity-btn increase">
                  <i className="fas fa-plus"></i>
                </button>
              </div>
            </div>
            
            <div className="purchase-actions">
              <button 
                className="add-to-cart-btn" 
                type="button"
                disabled={product.stock === 0}
              >
                <i className="fas fa-shopping-cart"></i>
                {product.stock === 0 ? 'Currently Unavailable' : 'Add to Cart'}
              </button>
              
              <button 
                className="buy-now-btn" 
                type="button"
                disabled={product.stock === 0}
              >
                <i className="fas fa-bolt"></i>
                Buy Now
              </button>
            </div>
          </div>

          <div className="product-actions-secondary">
            <button className="wishlist-btn" type="button">
              <i className="far fa-heart"></i>
              Add to Wishlist
            </button>
            
            <button className="share-btn" type="button">
              <i className="fas fa-share-alt"></i>
              Share Product
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductId;