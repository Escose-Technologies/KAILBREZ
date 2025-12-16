import { FaShieldAlt, FaStar, FaUsers } from 'react-icons/fa';
import './WhyChooseUs.css';

const WhyChooseUs = () => {
  const features = [
    {
      icon: FaShieldAlt,
      title: 'Trust & Integrity',
      description: 'We build relationships based on transparency and honest business practices.'
    },
    {
      icon: FaStar,
      title: 'Premium Quality',
      description: 'Uncompromising standards in every product and service we offer.'
    },
    {
      icon: FaUsers,
      title: 'Customer First',
      description: 'Your satisfaction is our priority, with dedicated support and tailored solutions.'
    }
  ];

  return (
    <section className="bg-light">
      <div className="container">
        <div className="section-title">
          <h2>Why Choose Us</h2>
          <p>Delivering excellence through integrity, innovation, and customer-centric solutions.</p>
        </div>
        <div className="card-grid">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div key={index} className="card">
                <div className="card-icon">
                  <IconComponent />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;


