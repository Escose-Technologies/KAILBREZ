import {
  FaWater,
  FaTools,
  FaSink,
  FaPaintRoller,
  FaSolarPanel,
  FaArrowRight
} from 'react-icons/fa';
import { industries } from '../../data/industries';
import './Industries.css';

const iconMap = {
  faWater: FaWater,
  faTools: FaTools,
  faSink: FaSink,
  faPaintRoller: FaPaintRoller,
  faSolarPanel: FaSolarPanel
};

const Industries = () => {
  const scrollToService = (slug) => {
    const element = document.getElementById(slug) || document.getElementById('services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="industries">
      <div className="container">
        <div className="section-title">
          <h2>Our Industries</h2>
          <p>Five industries, one promise — quality material, honest guidance and dependable service.</p>
        </div>
        <div className="card-grid industries-grid">
          {industries.map((industry) => {
            const IconComponent = iconMap[industry.icon];
            return (
              <button
                type="button"
                key={industry.id}
                className="card industry-card"
                onClick={() => scrollToService(industry.slug)}
                aria-label={`View ${industry.title}`}
              >
                <span className="card-icon">
                  <IconComponent aria-hidden="true" />
                </span>
                <h3>{industry.title}</h3>
                <p>{industry.description}</p>
                <span className="industry-link">
                  View details <FaArrowRight aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Industries;
