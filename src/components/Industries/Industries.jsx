import { 
  FaWater, 
  FaTools, 
  FaSink, 
  FaPaintRoller, 
  FaSolarPanel, 
  FaBuilding, 
  FaHotel 
} from 'react-icons/fa';
import { industries } from '../../data/industries';
import './Industries.css';

const iconMap = {
  faWater: FaWater,
  faTools: FaTools,
  faSink: FaSink,
  faPaintRoller: FaPaintRoller,
  faSolarPanel: FaSolarPanel,
  faBuilding: FaBuilding,
  faHotel: FaHotel
};

const Industries = () => {
  const scrollToServices = () => {
    const element = document.getElementById('services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section>
      <div className="container">
        <div className="section-title">
          <h2>Our Industries</h2>
          <p>Diverse expertise powering growth and development.</p>
        </div>
        <div className="card-grid">
          {industries.map((industry) => {
            const IconComponent = iconMap[industry.icon];
            return (
              <div key={industry.id} className="card" onClick={scrollToServices} style={{ cursor: 'pointer' }}>
                <div className="card-icon">
                  <IconComponent />
                </div>
                <h3>{industry.title}</h3>
                <p>{industry.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Industries;


