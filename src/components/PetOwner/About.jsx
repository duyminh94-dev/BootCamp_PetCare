import "../../assets/css/AboutTeam.css";
import { Link } from "react-router-dom";
import resultOwner from "../../data/ownerpets.json";
const AboutTeam = () => {
  return (
    <>
      <div className="about-team">
        <h1 className="title">About Team</h1>
        <div className="container-about">

          <div className="about-right">
            
            <img src="/images/owner-team.jpg" alt="" />
          </div>

          <div className="about-left">
            <p className="content">
              Taking care of pets is not just about keeping them healthy, but
              also about giving them love, joy, and companionship in every
              moment.
            </p>
            <p className="content">
              Because pets are not just friends, but also a part of our hearts,
              let PetCare join you in bringing them the very best.
            </p>
          </div>
        </div>
        
        {/* our team */}
        <div className="team-wrapper">
          <h2 className="team-heading">Our Team Members</h2>
          <div className="team-grid">
            {resultOwner.map((owner) => (
              <Link key={owner.id} to={`/owner/about-team/${owner.id}`} className="team-item">
                <div className="team-avatar">
                  <img src={owner.images} alt={owner.name} />
                </div>
                <p className="team-role">Owner</p>
                <h3 className="team-name">{owner.name}</h3>
                <p className="team-position">{owner.address}</p>
                <p className="team-desc">{owner.email}</p>
                <div className="team-socials">
                  <i className="fa-brands fa-facebook"></i>
                  <i className="fa-brands fa-twitter"></i>
                  <i className="fa-brands fa-youtube"></i>
                  <i className="fa-brands fa-linkedin"></i>
                </div>
              </Link>
            ))}
          </div>
        </div>
        {/* end our team */}
      </div>
    </>
  );
};

export default AboutTeam;
