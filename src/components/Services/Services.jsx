import { services } from '../../data/services';
import OptimizedImage from '../OptimizedImage/OptimizedImage';
import './Services.css';

const Services = () => {
  const scrollToContact = (serviceType) => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // Store service type in sessionStorage for form pre-selection
      if (serviceType) {
        sessionStorage.setItem('selectedService', serviceType);
      }
    }
  };

  return (
    <section id="services">
      {services.map((service, index) => (
        <section key={service.id} className={index % 2 === 1 ? 'bg-light' : ''}>
          <div className="container">
            <div className="section-title">
              <h2>{service.title}</h2>
            </div>
            <div className="card service-card" style={{ textAlign: 'left' }}>
              <OptimizedImage 
                src={service.image} 
                alt={service.title} 
                className="service-img" 
                loading="lazy" 
                decoding="async"
                fetchPriority={index === 0 ? "high" : "low"}
              />
              <p className="mb-1">{service.description}</p>
              <ul className="mb-2" style={{ listStyleType: 'disc', paddingLeft: '20px' }}>
                {service.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
              <button 
                className="btn btn-primary" 
                onClick={() => scrollToContact(service.serviceType)}
              >
                {service.ctaText}
              </button>
            </div>
          </div>
        </section>
      ))}
    </section>
  );
};

export default Services;


