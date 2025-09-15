import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import "../../assets/css/mainOwner.css";
import resultOwner from "../../data/ownerpets.json";
import resultPets from "../../data/pets.json";
import resultProducts from "../../data/products.json";
import resultShelters from "../../data/shelters.json";

const Main = () => {
  const [currentProductIndex, setCurrentProductIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  
  const productsPerSlide = 1;
  const limitedProducts = resultProducts.slice(0, 6); // Increased to 6 products
  const totalProductSlides = Math.ceil(limitedProducts.length / productsPerSlide);

  const nextProductSlide = () => {
    setCurrentProductIndex((prevIndex) => 
      prevIndex === totalProductSlides - 1 ? 0 : prevIndex + 1
    );
  };

  const prevProductSlide = () => {
    setCurrentProductIndex((prevIndex) => 
      prevIndex === 0 ? totalProductSlides - 1 : prevIndex - 1
    );
  };

  const goToProductSlide = (index) => {
    setCurrentProductIndex(index);
  };

  // Auto-play functionality with improved timing
  useEffect(() => {
    if (totalProductSlides > 1 && !isPaused) {
      const interval = setInterval(() => {
        setCurrentProductIndex((prevIndex) => 
          prevIndex === totalProductSlides - 1 ? 0 : prevIndex + 1
        );
      }, 4000); // Increased to 4 seconds

      return () => clearInterval(interval);
    }
  }, [totalProductSlides, isPaused]);

  // Animation on load
  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="main-wrapper">
      {/* Begin: Hero About Section */}
      <section className="hero-about">
        <div className="hero-background">
          <div className="hero-overlay"></div>
          <div className="floating-elements">
            <div className="floating-element element-1"></div>
            <div className="floating-element element-2"></div>
            <div className="floating-element element-3"></div>
          </div>
        </div>
        
        <div className="hero-content">
          <div className="hero-text-content fade-in-up">
            <h1 className="hero-title">
              <span className="title-gradient">Team Pet Care</span>
            </h1>
            <p className="hero-description">
              Welcome to <strong>PetCare</strong>! We are passionate about
              helping pet owners with resources, tips, and trusted products.
            </p>
            <p className="hero-subdescription">
              Our mission is to create a better experience for pet lovers
              everywhere.
            </p>
            <div className="hero-cta">
              <Link to="/owner/about-team" className="cta-button primary">
                Meet Our Team
              </Link>
              <Link to="/owner/pets" className="cta-button secondary">
                View Our Pets
              </Link>
            </div>
          </div>
        </div>

        <div className="team-cards-section">
          <div className="container-fluid">
            <div className="team-grid">
              {resultOwner.slice(0, 3).map((item, index) => (
                <div key={item.id} className={`team-card-wrapper fade-in-up delay-${index + 1}`}>
                  <Link to={`/owner/about-team/${item.id}`} className="team-card-link">
                    <div className="team-card">
                      <div className="team-image-wrapper">
                        <img src={item.images} alt={item.name} className="team-image" />
                        <div className="team-overlay">
                          <div className="team-overlay-content">
                            <span className="view-profile">View Profile</span>
                          </div>
                        </div>
                      </div>
                      <div className="team-info">
                        <h3 className="team-name">{item.name}</h3>
                        <p className="team-description">
                          Pet Care specialist providing expert resources, tips,
                          and trusted products for your beloved pets.
                        </p>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* End: Hero About Section */}

      {/* Begin: Pet Care Section */}
      <section className="pets-section">
        <div className="container-fluid">
          <div className="section-header">
            <h2 className="section-title">
              <span className="title-accent">Our Lovely</span> Pets
            </h2>
            <p className="section-subtitle">
              Meet our adorable companions waiting for their forever homes
            </p>
          </div>
          
          <div className="pets-grid">
            {resultPets.slice(0, 3).map((pet, index) => (
              <div key={pet.id} className={`pet-card-wrapper fade-in-up delay-${index + 1}`}>
                <Link to={`/owner/pets/${pet.id}`} className="pet-card-link">
                  <div className="pet-card">
                    <div className="pet-image-wrapper">
                      <img src={pet.images} alt={pet.name} className="pet-image" />
                      <div className="pet-overlay">
                        <div className="pet-badge">Available</div>
                        <div className="pet-overlay-content">
                          <span className="meet-pet">Meet {pet.name}</span>
                        </div>
                      </div>
                    </div>
                    <div className="pet-info">
                      <h3 className="pet-name">{pet.name}</h3>
                      <div className="pet-details">
                        <span className="pet-detail">
                          <i className="fas fa-paw"></i>
                          {pet.breed}
                        </span>
                        <span className="pet-detail">
                          <i className="fas fa-birthday-cake"></i>
                          {pet.age}
                        </span>
                        <span className="pet-detail">
                          <i className="fas fa-venus-mars"></i>
                          {pet.sex}
                        </span>
                        <span className="pet-detail">
                          <i className="fas fa-weight"></i>
                          {pet.note}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
          
          <div className="section-footer">
            <Link to="/owner/pets" className="view-all-button">
              View All Pets
              <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </section>
      {/* End: Pet Care Section */}

      {/* Begin: Products Carousel Section */}
      <section className="products-section">
        <div className="container-fluid">
          <div className="section-header">
            <h2 className="section-title">
              Premium <span className="title-accent">Pet Products</span>
            </h2>
            <p className="section-subtitle">
              Discover high-quality products for your beloved pets
            </p>
          </div>

          <div 
            className="modern-carousel"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="carousel-wrapper">
              <div 
                className="carousel-track" 
                style={{ transform: `translateX(-${currentProductIndex * 100}%)` }}
              >
                {Array.from({ length: totalProductSlides }).map((_, slideIndex) => (
                  <div key={slideIndex} className="carousel-slide">
                    <div className="products-showcase">
                      {limitedProducts
                       .slice(slideIndex * productsPerSlide, (slideIndex + 1) * productsPerSlide)
                       .map((product) => (
                        <Link 
                          key={product.id} 
                          to={`/owner/products/${product.id}`}
                          className="product-card-link"
                        >
                          <div className="product-card">
                            <div className="product-image-wrapper">
                              <img src={product.images} alt={product.name} className="product-image" />
                              <div className="product-overlay">
                                <div className="product-overlay-content">
                                  <span className="view-details">View Details</span>
                                  <div className="product-quick-info">
                                    <span className="quick-price">${product.price}</span>
                                  </div>
                                </div>
                              </div>
                              <div className="product-badge">{product.category}</div>
                            </div>
                            <div className="product-info">
                              <h3 className="product-name">{product.name}</h3>
                              <p className="product-description">{product.description}</p>
                              <div className="product-footer">
                                <span className="product-price">${product.price}</span>
                                <span className="product-stock">
                                  <i className="fas fa-box"></i>
                                  {product.stock} left
                                </span>
                              </div>
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="carousel-navigation">
              <button className="nav-btn prev" onClick={prevProductSlide}>
                <i className="fas fa-chevron-left"></i>
              </button>
              <button className="nav-btn next" onClick={nextProductSlide}>
                <i className="fas fa-chevron-right"></i>
              </button>
            </div>

            <div className="carousel-indicators">
              {Array.from({ length: totalProductSlides }).map((_, index) => (
                <button
                  key={index}
                  className={`indicator ${index === currentProductIndex ? 'active' : ''}`}
                  onClick={() => goToProductSlide(index)}
                />
              ))}
            </div>
          </div>
          
          <div className="section-footer">
            <Link to="/owner/products" className="view-all-button">
              Shop All Products
              <i className="fas fa-shopping-cart"></i>
            </Link>
          </div>
        </div>
      </section>
      {/* End: Products Carousel Section */}

      {/* Begin: Emergency Shelters Section */}
      <section className="emergency-section">
        <div className="container-fluid">
          <div className="section-header emergency-header">
            <h2 className="section-title emergency-title">
              <i className="fas fa-heartbeat"></i>
              Emergency <span className="title-accent">Shelters</span>
            </h2>
            <p className="section-subtitle emergency-subtitle">
              Find immediate help for your pets in emergency situations
            </p>
          </div>
          
          <div className="emergency-grid">
            {resultShelters.slice(0, 2).map((shelter, index) => (
              <div key={shelter.id} className={`emergency-card-wrapper fade-in-up delay-${index + 1}`}>
                <Link to={`/owner/emergency/${shelter.id}`} className="emergency-card-link">
                  <div className="emergency-card">
                    <div className="emergency-image-wrapper">
                      <img src={shelter.images} alt={shelter.name} className="emergency-image" />
                      <div className="emergency-overlay">
                        <div className="emergency-badge-overlay">
                          <div className="pulse-ring"></div>
                          <div className="emergency-icon">
                            <i className="fas fa-ambulance"></i>
                          </div>
                        </div>
                        <div className="emergency-overlay-content">
                          <h3 className="shelter-name-overlay">{shelter.name}</h3>
                          <p className="shelter-location-overlay">
                            <i className="fas fa-map-marker-alt"></i>
                            {shelter.location}
                          </p>
                          <div className="emergency-status">
                            <span className="status-badge available">24/7 Available</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="emergency-info">
                      <h3 className="emergency-name">{shelter.name}</h3>
                      <div className="emergency-details">
                        <p className="emergency-location">
                          <i className="fas fa-map-marker-alt"></i>
                          {shelter.location}
                        </p>
                        <p className="emergency-contact">
                          <i className="fas fa-phone"></i>
                          {shelter.contact}
                        </p>
                      </div>
                      <button className="emergency-contact-btn">
                        <i className="fas fa-phone-alt"></i>
                        Emergency Contact
                      </button>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
          
          <div className="section-footer">
            <Link to="/owner/emergency" className="view-all-button emergency">
              View All Shelters
              <i className="fas fa-hospital"></i>
            </Link>
          </div>
        </div>
      </section>
      {/* End: Emergency Shelters Section */}
    </div>
  );
};

export default Main;