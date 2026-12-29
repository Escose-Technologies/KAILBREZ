import { FaCheckCircle } from 'react-icons/fa';
import { services } from '../../data/services';
import './Services.css';

const Services = () => {
  const scrollToContact = (serviceType) => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (serviceType) {
        sessionStorage.setItem('selectedService', serviceType);
        window.dispatchEvent(new CustomEvent('kailbrez-service', { detail: serviceType }));
      }
    }
  };

  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="section-title">
          <h2>Our Services</h2>
          <p>From borewell drilling to solar — complete solutions with material and support from one place.</p>
        </div>
      </div>
      {services.map((service, index) => (
        <article
          key={service.id}
          id={service.slug}
          className={`service-block ${index % 2 === 1 ? 'bg-light' : ''}`}
        >
          <div className="container service-layout">
            <div className="service-media">
              <img
                src={service.image}
                alt={service.imageAlt}
                className="service-img"
                width="800"
                height="560"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="service-body">
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature, idx) => (
                  <li key={idx}>
                    <FaCheckCircle aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => scrollToContact(service.serviceType)}
              >
                {service.ctaText}
              </button>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
};

export default Services;
