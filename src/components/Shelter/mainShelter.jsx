import React, { useState } from "react";
import resultShelter from "../../data/shelters.json";
import resultPets from "../../data/pets.json";
import "../../assets/css/mainShelter.css";
import { Link } from "react-router-dom";

const MainShelter = ({ userName }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        shelter: '',
        message: ''
    });

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        alert('Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi sớm nhất.');
        setFormData({
            name: '',
            email: '',
            phone: '',
            shelter: '',
            message: ''
        });
    };

    const getAllPetImages = () => {
        const petImages = [];
        
        resultPets.forEach(pet => {
            petImages.push({
                id: pet.id,
                name: pet.name,
                type: pet.type,
                breed: pet.breed,
                image: pet.images
            });
        });
        
        resultShelter.forEach(shelter => {
            shelter.pets.forEach(pet => {
                petImages.push({
                    id: `shelter-${shelter.id}-${pet.name}`,
                    name: pet.name,
                    type: pet.type,
                    breed: pet.breed,
                    image: pet.image
                });
            });
        });
        
        return petImages;
    };

    const upcomingEvents = [
        {
            id: 1,
            title: "Pet Adoption Day",
            date: "2025-09-20",
            time: "10:00 AM - 4:00 PM",
            location: "Happy Paws Shelter - Hanoi",
            description: "Join us for a special adoption event featuring many adorable pets looking for their forever homes.",
            pets: ["Booby", "Luna"]
        },
        {
            id: 2,
            title: "Vaccination Drive",
            date: "2025-09-25",
            time: "9:00 AM - 3:00 PM",
            location: "Green Hope Shelter - Da Nang",
            description: "Free vaccination program for rescued pets and community animals.",
            pets: ["Buddy", "Coco"]
        },
        {
            id: 3,
            title: "Pet Training Workshop",
            date: "2025-10-01",
            time: "2:00 PM - 5:00 PM",
            location: "Forever Friends Shelter - Ho Chi Minh City",
            description: "Learn basic training techniques and pet care tips from professional trainers.",
            pets: ["Max", "Luna"]
        }
    ];

    const pastEvents = [
        {
            id: 1,
            title: "Summer Adoption Festival",
            date: "2025-08-15",
            location: "Happy Paws Shelter - Hanoi",
            description: "Successfully found homes for 15 pets during our summer festival.",
            result: "15 pets adopted",
            image: "/images/Siamese.jpg"
        },
        {
            id: 2,
            title: "Community Health Check",
            date: "2025-08-01",
            location: "Green Hope Shelter - Da Nang",
            description: "Provided free health checkups for over 50 community pets.",
            result: "50+ pets examined",
            image: "/images/Golden.jpg"
        }
    ];

    const successStories = [
        {
            id: 1,
            title: "Booby's New Beginning",
            story: "Booby was found abandoned on the streets of Hanoi, scared and malnourished. After months of care and rehabilitation at Happy Paws Shelter, he transformed into the most loving and energetic companion. Today, Booby lives happily with the Johnson family, where he enjoys daily runs in the park and has become the neighborhood's favorite dog. His journey from a scared stray to a beloved family member shows the incredible resilience of rescue animals.",
            petName: "Booby",
            adoptionDate: "2025-07-20",
            family: "The Johnson Family"
        },
        {
            id: 2,
            title: "Kitty's Perfect Match",
            story: "When Kitty first arrived at our shelter, she was extremely shy and would hide from everyone. Our dedicated volunteers spent weeks gaining her trust with gentle patience and love. After finding her perfect match with Ms. Sarah, a retired teacher who understood her need for quiet companionship, Kitty has blossomed into a confident and affectionate cat. She now spends her days basking in sunny windows and purring contentedly on Sarah's lap.",
            petName: "Kitty",
            adoptionDate: "2025-06-10",
            family: "Ms. Sarah Thompson"
        },
        {
            id: 3,
            title: "Luna's Adventure Begins",
            story: "Luna was just a tiny puppy when she was rescued from unsafe conditions. Despite her rough start, she showed incredible spirit and playfulness. The Martinez family fell in love with her energy and determination. Now, Luna is living her best life with two children who adore her, and she has become their adventure buddy for hiking trips and beach visits. Her story proves that every pet deserves a chance at happiness.",
            petName: "Luna",
            adoptionDate: "2025-08-05",
            family: "The Martinez Family"
        },
        {
            id: 4,
            title: "Max's Second Chance",
            story: "Max came to us as a senior cat who had lost his home when his elderly owner passed away. Many people overlook older pets, but Mr. David saw past Max's age to his gentle soul and loving nature. Now Max enjoys his golden years in a cozy apartment, receiving all the love and care he deserves. His story reminds us that senior pets make wonderful companions and deserve love at every stage of life.",
            petName: "Max",
            adoptionDate: "2025-05-15",
            family: "Mr. David Chen"
        }
    ];

    return (
        <main className="main-shelter-page">
            {/* Hero Section */}
            <section className="main-shelter-hero">
                <div className="main-shelter-hero-content">
                    <h1>Welcome to PetShelter {userName && `, ${userName}`}</h1>
                    <p className="main-shelter-hero-subtitle">Find immediate help for your pets in emergency situations</p>
                    <div className="main-shelter-hero-buttons">
                        <a href="#emergency" className="main-shelter-btn main-shelter-btn-emergency">Emergency Contact</a>
                        <a href="#gallery" className="main-shelter-btn main-shelter-btn-secondary">View Pets</a>
                    </div>
                </div>
            </section>

            {/* Gallery Section */}
            <section id="gallery" className="main-shelter-section main-shelter-gallery-section">
                <div className="main-shelter-container">
                    <h2 className="main-shelter-section-title">Pet Gallery</h2>
                    <p className="main-shelter-section-subtitle">Meet our adorable pets looking for loving homes</p>
                    <div className="main-shelter-gallery-grid">
                        {getAllPetImages().slice(0, 6).map((pet, index) => (
                             <Link 
                                key={pet.id || index} 
                                to={`/shelters/gallery/${pet.id || index}`} 
                                className="main-shelter-gallery-card-link"
                            >
                                <div className="main-shelter-gallery-card">
                                    <div className="main-shelter-image-container">
                                        <img src={pet.image} alt={pet.name} />
                                        <div className="main-shelter-overlay">
                                            <h3>{pet.name}</h3>
                                            <p>{pet.breed}</p>
                                            <span className="main-shelter-pet-type">{pet.type}</span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Success Stories Section */}
            <section id="success-stories" className="main-shelter-section main-shelter-success-stories-section">
                <div className="main-shelter-container">
                    <h2 className="main-shelter-section-title">Success Stories</h2>
                    <p className="main-shelter-section-subtitle">Heartwarming tales of pets who found their forever homes</p>
                    <div className="main-shelter-stories-grid">
                        {successStories.map(story => (
                            <div key={story.id} className="main-shelter-story-card">
                                <div className="main-shelter-story-header">
                                    <h3>{story.title}</h3>
                                    <div className="main-shelter-story-meta">
                                        <span className="main-shelter-adoption-date">Adopted: {story.adoptionDate}</span>
                                        <span className="main-shelter-family">{story.family}</span>
                                    </div>
                                </div>
                                <p className="main-shelter-story-content">{story.story}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Events Section */}
            <section id="events" className="main-shelter-section main-shelter-events-section">
                <div className="main-shelter-container">
                    <h2 className="main-shelter-section-title">Events</h2>
                    
                    {/* Upcoming Events */}
                    <div className="main-shelter-events-category">
                        <h3 className="main-shelter-category-title">Upcoming Events</h3>
                        <div className="main-shelter-events-grid">
                            {upcomingEvents.map(event => (
                                <div key={event.id} className="main-shelter-event-card main-shelter-upcoming">
                                    <div className="main-shelter-event-date">
                                        <span className="main-shelter-day">{new Date(event.date).getDate()}</span>
                                        <span className="main-shelter-month">
                                            {new Date(event.date).toLocaleDateString('en', { month: 'short' })}
                                        </span>
                                    </div>
                                    <div className="main-shelter-event-details">
                                        <h4>{event.title}</h4>
                                        <p className="main-shelter-event-time">{event.time}</p>
                                        <p className="main-shelter-event-location">{event.location}</p>
                                        <p className="main-shelter-event-description">{event.description}</p>
                                        <div className="main-shelter-featured-pets">
                                            <strong>Featured Pets: </strong>
                                            {event.pets.join(', ')}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Past Events */}
                    <div className="main-shelter-events-category">
                        <h3 className="main-shelter-category-title">Past Events</h3>
                        <div className="main-shelter-events-grid">
                            {pastEvents.map(event => (
                                <div key={event.id} className="main-shelter-event-card main-shelter-past">
                                    <div className="main-shelter-event-image">
                                        <img src={event.image} alt={event.title} />
                                    </div>
                                    <div className="main-shelter-event-details">
                                        <h4>{event.title}</h4>
                                        <p className="main-shelter-event-date-past">{event.date}</p>
                                        <p className="main-shelter-event-location">{event.location}</p>
                                        <p className="main-shelter-event-description">{event.description}</p>
                                        <div className="main-shelter-event-result">
                                            <strong>Result: </strong>
                                            {event.result}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="main-shelter-section main-shelter-contact-section">
                <div className="main-shelter-container">
                    <h2 className="main-shelter-section-title">Shelter Contact</h2>
                    <div className="main-shelter-locations-section">
                        <h3>
                            <a href="#shelter-locations" className="main-shelter-locations-link" id="shelter-locations">Our Shelter Locations</a>
                        </h3>
                        <div className="main-shelter-grid">
                            {resultShelter.map(shelter => (
                                <div key={shelter.id} className="main-shelter-info">
                                    <div className="main-shelter-image">
                                        <img src={shelter.images} alt={shelter.name} />
                                    </div>
                                    <div className="main-shelter-details">
                                        <h4>{shelter.name}</h4>
                                        <p className="main-shelter-location">📍 {shelter.location}</p>
                                        <p className="main-shelter-contact">📧 {shelter.contact}</p>
                                        <a href="#emergency" className="main-shelter-emergency-link">Emergency Contact</a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="main-shelter-form-section">
                        <h3>Contact Form</h3>
                        <div className="main-shelter-form-container">
                            <form className="main-shelter-form" onSubmit={handleSubmit}>
                                <div className="main-shelter-form-row">
                                    <div className="main-shelter-form-group">
                                        <label htmlFor="name">Full Name *</label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>
                                    
                                    <div className="main-shelter-form-group">
                                        <label htmlFor="email">Email Address *</label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="main-shelter-form-row">
                                    <div className="main-shelter-form-group">
                                        <label htmlFor="phone">Phone Number</label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                    
                                    <div className="main-shelter-form-group">
                                        <label htmlFor="shelter">Preferred Shelter</label>
                                        <select
                                            id="shelter"
                                            name="shelter"
                                            value={formData.shelter}
                                            onChange={handleInputChange}
                                        >
                                            <option value="">Select a shelter</option>
                                            {resultShelter.map(shelter => (
                                                <option key={shelter.id} value={shelter.name}>
                                                    {shelter.name} - {shelter.location}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                                
                                <div className="main-shelter-form-group">
                                    <label htmlFor="message">Message *</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows="5"
                                        value={formData.message}
                                        onChange={handleInputChange}
                                        placeholder="Tell us about your inquiry, preferred pet type, or any questions you have..."
                                        required
                                    ></textarea>
                                </div>
                                
                                <button type="submit" className="main-shelter-btn main-shelter-btn-primary main-shelter-submit-btn">
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}

export default MainShelter;