import { useParams } from "react-router-dom";
import { useState } from "react";
import resultPets from "../../data/pets.json";
import "../../assets/css/pets.css";

const TABS = [
  "Pet Profile",
  "Feeding Guide",
  "Grooming Videos",
  "Health Tips",
  "Training Tips",
];

const PetsId = () => {
    const { id } = useParams();
    const pet = resultPets.find(p => String(p.id) === String(id)) || {};
    const [activeTab, setActiveTab] = useState(TABS[0]);

    return ( 
        <div className="pets-tabs">
            <div className="tabs-header">
                {TABS.map(tab => (
                    <button
                        key={tab}
                        className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                        onClick={() => setActiveTab(tab)}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {activeTab === "Pet Profile" && (
                <div className="tab-panel">
                    <div className="pet-profile">
                        <img src={pet.images} alt={pet.name} />
                        <div className="pet-meta">
                            <h2>{pet.name}</h2>
                            <p><span>Breed:</span> {pet.breed}</p>
                            <p><span>Age:</span> {pet.age}</p>
                            <p><span>Gender:</span> {pet.sex || pet.gender}</p>
                            <p><span>Note:</span> {pet.note}</p>
                            <p><span>Vaccination:</span> {pet.vaccination?.join(', ')}</p>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === "Feeding Guide" && (
                <div className="tab-panel">
                    <ul className="bullet-list">
                        {pet.feedingGuide?.map((g, idx) => (
                            <li key={idx}><strong>{g.stage}:</strong> {g.guide}</li>
                        ))}
                    </ul>
                </div>
            )}

            {activeTab === "Grooming Videos" && (() => {
                const raw = pet.videos;
                const list = Array.isArray(raw) ? raw : (raw ? [raw] : []);
                const toEmbed = (url) => {
                    if (!url) return "";
                    let u = url.trim();
                    if (u.includes("youtu.be/")) {
                        const id = u.split("youtu.be/")[1].split(/[?&]/)[0];
                        return `https://www.youtube.com/embed/${id}`;
                    }
                    if (u.includes("watch?v=")) {
                        return u.replace("watch?v=", "embed/");
                    }
                    return u; // already embed url
                };
                return list.length ? (
                    <div className="tab-panel video-grid">
                        {list.map((v, idx) => (
                            <iframe
                                key={idx}
                                width="100%"
                                height="315"
                                src={toEmbed(v)}
                                title={`groom-video-${idx}`}
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        ))}
                    </div>
                ) : (
                    <div className="tab-panel"><p>No grooming videos in data.</p></div>
                );
            })()}

            {activeTab === "Health Tips" && (
                <div className="tab-panel">
                    <ul className="bullet-list">
                        {pet.tips?.health?.map((t, idx) => (
                            <li key={idx}>{t}</li>
                        ))}
                    </ul>
                </div>
            )}

            {activeTab === "Training Tips" && (
                <div className="tab-panel">
                    <ul className="bullet-list">
                        {pet.tips?.training?.map((t, idx) => (
                            <li key={idx}>{t}</li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
     );
}
 
export default PetsId;