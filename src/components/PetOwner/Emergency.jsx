import resultShelter from "../../data/shelters.json";
import { Link } from "react-router-dom";
import "../../assets/css/Emergency.css";
const Emergency = () => {
    return ( 
        <div className="emergency-page">
            <h1 className="emergency-page__title">Emergency Shelters</h1>
            <p className="emergency-page__subtitle">Find help for your pets in emergency situations</p>

            <div className="emergency-grid">
                {resultShelter.map((shelter) => (
                    <Link key={shelter.id} to={`/owner/emergency/${shelter.id}`} className="emergency-cards">
                        <div className="emergency-card__hero">
                            <img src={shelter.images || shelter.pets?.[0]?.image} alt={shelter.name} />
                            <div className="emergency-card__overlay">
                                <h2 className="emergency-card__headline">{(shelter.name || "").toUpperCase()}</h2>
                                <div className="emergency-card__pin">📍 {shelter.location}</div>
                                <div className="emergency-card__badge">Emergency</div>
                            </div>
                        </div>
                        <div className="emergency-card__body">
                            <h3 className="emergency-card__name">{shelter.name}</h3>
                            <p className="emergency-card__meta">📍 {shelter.location}</p>
                            <p className="emergency-card__meta">📧 {shelter.contact}</p>
                        </div>
                        <button type="button" className="emergency-card__btn">Contact Shelter</button>
                    </Link>
                ))}
            </div>
        </div>
     );
}
 
export default Emergency;