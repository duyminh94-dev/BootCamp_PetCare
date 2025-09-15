import { useParams, Link } from "react-router-dom";
import shelters from "../../data/shelters.json";
import "../../assets/css/Emergency.css";

const EmergencyId = () => {
    const { id } = useParams();
    const shelter = shelters.find((s) => String(s.id) === String(id));

    if (!shelter) {
        return (
            <div className="emergency-detail">
                <h2>Shelter not found</h2>
                <Link to="/owner/emergency" className="emergency-card__btn">Back to list</Link>
            </div>
        );
    }

    return ( 
        <div className="emergency-detail">
            <div className="emergency-detail__hero">
                <img src={shelter.images || shelter.pets?.[0]?.image} alt={shelter.name} />
                <div className="emergency-card__overlay">
                    <h1 className="emergency-card__headline">{(shelter.name || "").toUpperCase()}</h1>
                    <div className="emergency-card__pin">📍 {shelter.location}</div>
                    <div className="emergency-card__badge">Emergency</div>
                </div>
            </div>

            <div className="emergency-detail__body">
                <h2>{shelter.name}</h2>
                <p>📍 {shelter.location}</p>
                <p>📧 {shelter.contact}</p>
                {shelter.description && <p>{shelter.description}</p>}
                <div className="emergency-detail__actions">
                    <a href={`mailto:${shelter.contact}`} className="emergency-card__btn">Email</a>
                    <Link to="/owner/emergency" className="emergency-card__btn">Back</Link>
                </div>
            </div>

            {Array.isArray(shelter.pets) && shelter.pets.length > 0 && (
                <div className="emergency-pets">
                    <h3 className="emergency-pets__title">Pets in Shelter</h3>
                    <div className="emergency-pets__grid">
                        {shelter.pets.map((pet, idx) => (
                            <div key={idx} className="emergency-pet">
                                <div className="emergency-pet__image">
                                    <img src={pet.image} alt={pet.name} />
                                </div>
                                <div className="emergency-pet__info">
                                    <h4 className="emergency-pet__name">{pet.name}</h4>
                                    <p className="emergency-pet__meta">Type: {pet.type}</p>
                                    <p className="emergency-pet__meta">Breed: {pet.breed}</p>
                                    {pet.age !== undefined && <p className="emergency-pet__meta">Age: {pet.age}</p>}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
     );
}
 
export default EmergencyId;