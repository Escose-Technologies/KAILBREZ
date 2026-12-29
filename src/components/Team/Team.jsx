import { FaPhone, FaEnvelope } from 'react-icons/fa';
import { team } from '../../data/team';
import './Team.css';

const Team = () => {
  return (
    <section id="team">
      {/* Founders */}
      <section>
        <div className="container">
          <div className="section-title">
            <h2>Founders & Directors</h2>
          </div>
          <div className="card-grid" style={{ justifyContent: 'center', marginBottom: '4rem', maxWidth: '800px', margin: '0 auto 4rem' }}>
            {team.founders.map((member) => (
              <div key={member.id} className="team-card">
                <img src={member.image} alt={`${member.name}, ${member.role} at KailBrez Group`} className="team-img" loading="lazy" width="600" height="600" />
                <div className="team-info">
                  <h3>{member.name}</h3>
                  <span className="team-role">{member.role}</span>
                  <p>{member.description}</p>
                  <div className="team-contact">
                    <a href="tel:+918740867051" aria-label={`Call ${member.name}`}>
                      <FaPhone />
                    </a>
                    <a href="mailto:info@kailbrez.com" aria-label={`Email ${member.name}`}>
                      <FaEnvelope />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Executive Team */}
      <section className="bg-light">
        <div className="container">
          <div className="section-title">
            <h2>Executive Team</h2>
          </div>
          <div className="card-grid">
            {team.executives.map((member) => (
              <div key={member.id} className="team-card">
                <img 
                  src={member.image} 
                  alt={`${member.name}, ${member.role} at KailBrez Group`} 
                  className={`team-img ${member.name === 'Ratan Choudhary' ? 'team-img-zoom-out' : ''}`} 
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                />
                <div className="team-info">
                  <h3>{member.name}</h3>
                  <span className="team-role">{member.role}</span>
                  <p>{member.description}</p>
                  <div className="team-contact">
                    <a href="tel:+918740867051" aria-label={`Call ${member.name}`}>
                      <FaPhone />
                    </a>
                    <a href="mailto:info@kailbrez.com" aria-label={`Email ${member.name}`}>
                      <FaEnvelope />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </section>
  );
};

export default Team;

