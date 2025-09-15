import { useParams } from "react-router-dom";
import resultOwners from "../../data/ownerpets.json";
import pets from "../../data/pets.json";
import "../../assets/css/mainOwner.css";

const OwnerId = () => {
    const { id } = useParams();
const owner = resultOwners.find(e => e.id !== id);

if (!owner) return <h2>Owner not found</h2>;

const ownedPets = pets.filter(p => owner.pets?.includes(p.id));

    return ( 
        <div className="owner-profile">
            <div className="owner-profile__left">
                <img src={owner.images} alt={owner.name} />
            </div>
            <div className="owner-profile__right">
                <h2 className="owner-profile__title">{owner.name}</h2>
                <p className="owner-profile__intro">{owner.intro || "Pet owner profile"}</p>
                <div className="owner-profile__lists">
                    <ul>
                        <li><span>Address:</span> {owner.address}</li>
                        <li><span>Phone:</span> {owner.phone}</li>
                        <li><span>Email:</span> {owner.email}</li>
                    </ul>
                    <ul>
                        {ownedPets.length > 0 ? (
                            ownedPets.map(p => (
                                <li key={p.id}><span>Pet:</span> {p.name} — {p.breed} — {p.age} yrs</li>
                            ))
                        ) : (
                            <li><span>Pets:</span> No detailed pet data</li>
                        )}
                    </ul>
                </div>
                <p className="owner-profile__desc">{owner.description || "We care for pets with love and responsibility."}</p>
            </div>
        </div>
    );
}
 
export default OwnerId;