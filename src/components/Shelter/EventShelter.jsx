import { useState } from "react";
import "../../assets/css/EventShelter.css";

const EventShelter = () => {
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [showModal, setShowModal] = useState(false);

    const upcomingEvents = [
        {
            id: 1,
            title: "Pet Adoption Day",
            date: "2025-09-20",
            time: "10:00 AM - 4:00 PM",
            location: "Happy Paws Shelter - Hanoi",
            description: "Join us for a special adoption event featuring many adorable pets looking for their forever homes.",
            pets: ["Booby", "Luna"],
            category: "Adoption",
            organizer: "Happy Paws Shelter",
            contact: "info@happypaws.vn",
            requirements: "No special requirements - all are welcome!",
            detailDescription: "This special adoption day will feature over 20 rescued pets looking for loving homes. Our team will be available to help you find the perfect companion. We'll also have free pet care consultations and adoption counseling."
        },
        {
            id: 2,
            title: "Vaccination Drive",
            date: "2025-09-25",
            time: "9:00 AM - 3:00 PM",
            location: "Green Hope Shelter - Da Nang",
            description: "Free vaccination program for rescued pets and community animals.",
            pets: ["Buddy", "Coco"],
            category: "Health",
            organizer: "Green Hope Shelter",
            contact: "health@greenhope.vn",
            requirements: "Bring your pet's health records if available",
            detailDescription: "Professional veterinarians will provide free vaccinations for rabies, parvovirus, and other essential vaccines. This drive aims to improve the health of community animals and prevent disease spread."
        },
        {
            id: 3,
            title: "Pet Training Workshop",
            date: "2025-10-01",
            time: "2:00 PM - 5:00 PM",
            location: "Forever Friends Shelter - Ho Chi Minh City",
            description: "Learn basic training techniques and pet care tips from professional trainers.",
            pets: ["Max", "Luna"],
            category: "Education",
            organizer: "Forever Friends Shelter",
            contact: "training@foreverfriends.vn",
            requirements: "Bring your own pet for hands-on training",
            detailDescription: "Expert trainers will teach basic commands, house training, socialization techniques, and behavioral management. Perfect for new pet owners or those looking to improve their pet's behavior."
        }
    ];

    const pastEvents = [
        {
            id: 4,
            title: "Summer Pet Festival",
            date: "2025-08-15",
            time: "11:00 AM - 6:00 PM",
            location: "Central Park - Hanoi",
            description: "A fun-filled day with pet games, contests, and adoption opportunities.",
            pets: ["Charlie", "Bella"],
            category: "Festival",
            organizer: "Multiple Shelters",
            attendees: 150,
            adoptions: 8
        },
        {
            id: 5,
            title: "Pet Health Seminar",
            date: "2025-07-10",
            time: "1:00 PM - 4:00 PM",
            location: "Community Center - Da Nang",
            description: "Educational seminar about pet nutrition and preventive care.",
            pets: [],
            category: "Education",
            organizer: "Vet Association",
            attendees: 75,
            adoptions: 0
        }
    ];

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const isUpcoming = (dateString) => {
        const eventDate = new Date(dateString);
        const today = new Date();
        return eventDate >= today;
    };

    const handleViewDetails = (event) => {
        setSelectedEvent(event);
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setSelectedEvent(null);
    };

    const EventCard = ({ event, isPast = false }) => (
        <div className="event-item">
            <div className="event-header">
                <h3 className="event-name">{event.title}</h3>
                <span className={`event-category ${event.category.toLowerCase()}`}>
                    {event.category}
                </span>
            </div>

            <div className="event-details">
                <div className="event-datetime">
                    <div className="event-date">
                        <i className="fas fa-calendar"></i>
                        {formatDate(event.date)}
                    </div>
                    <div className="event-time">
                        <i className="fas fa-clock"></i>
                        {event.time}
                    </div>
                </div>

                <div className="event-location">
                    <i className="fas fa-map-marker-alt"></i>
                    {event.location}
                </div>

                <div className="event-summary">
                    {event.description}
                </div>

                {event.pets && event.pets.length > 0 && (
                    <div className="event-pets">
                        <strong>Featured Pets:</strong> {event.pets.join(", ")}
                    </div>
                )}

                {isPast && (
                    <div className="event-results">
                        <span>Attendees: {event.attendees}</span>
                        {event.adoptions > 0 && <span>Successful Adoptions: {event.adoptions}</span>}
                    </div>
                )}
            </div>

            <div className="event-actions">
                <button 
                    className="btn-details"
                    onClick={() => handleViewDetails(event)}
                >
                    View Details
                </button>
                {!isPast && (
                    <button className="btn-register">
                        Register Now
                    </button>
                )}
            </div>
        </div>
    );

    return (
        <div className="events-main-container">
            <div className="events-page-header">
                <h1>Shelter Events</h1>
                <p>Join us in making a difference for animals in need</p>
            </div>

            {/* Upcoming Events */}
            <section className="events-section">
                <h2 className="section-heading">Upcoming Events</h2>
                <div className="events-grid">
                    {upcomingEvents.map(event => (
                        <EventCard key={event.id} event={event} />
                    ))}
                </div>
            </section>

            {/* Past Events */}
            <section className="events-section">
                <h2 className="section-heading">Past Events</h2>
                <div className="events-grid">
                    {pastEvents.map(event => (
                        <EventCard key={event.id} event={event} isPast={true} />
                    ))}
                </div>
            </section>

            {/* Event Details Modal */}
            {showModal && selectedEvent && (
                <div className="modal-overlay" onClick={closeModal}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>{selectedEvent.title}</h2>
                            <button className="modal-close" onClick={closeModal}>
                                <i className="fas fa-times"></i>
                            </button>
                        </div>

                        <div className="modal-body">
                            <div className="modal-event-info">
                                <div className="modal-detail-row">
                                    <strong>Date:</strong> {formatDate(selectedEvent.date)}
                                </div>
                                <div className="modal-detail-row">
                                    <strong>Time:</strong> {selectedEvent.time}
                                </div>
                                <div className="modal-detail-row">
                                    <strong>Location:</strong> {selectedEvent.location}
                                </div>
                                <div className="modal-detail-row">
                                    <strong>Organizer:</strong> {selectedEvent.organizer}
                                </div>
                                <div className="modal-detail-row">
                                    <strong>Contact:</strong> {selectedEvent.contact}
                                </div>
                            </div>

                            {selectedEvent.detailDescription && (
                                <div className="modal-description">
                                    <h3>About This Event</h3>
                                    <p>{selectedEvent.detailDescription}</p>
                                </div>
                            )}

                            {selectedEvent.requirements && (
                                <div className="modal-requirements">
                                    <h3>Requirements</h3>
                                    <p>{selectedEvent.requirements}</p>
                                </div>
                            )}

                            {selectedEvent.pets && selectedEvent.pets.length > 0 && (
                                <div className="modal-pets">
                                    <h3>Featured Pets</h3>
                                    <p>{selectedEvent.pets.join(", ")}</p>
                                </div>
                            )}
                        </div>

                        <div className="modal-footer">
                            {isUpcoming(selectedEvent.date) && (
                                <button className="btn-modal-register">
                                    Register for This Event
                                </button>
                            )}
                            <button className="btn-modal-close" onClick={closeModal}>
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default EventShelter;